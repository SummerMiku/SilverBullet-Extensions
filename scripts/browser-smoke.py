"""Exercise the packaged extension on synthetic pages in a disposable container."""
import json
import runpy
import subprocess
import time
import uuid
import zipfile
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.request import urlopen

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
FIXTURES = ROOT / 'extensions/StudyMath/tests/fixtures'
OUT = ROOT / 'output/playwright'
LANGUAGE_TEST = runpy.run_path(str(ROOT / 'extensions/UILanguage/tests/browser.py'))
IMAGE = 'ghcr.io/silverbulletmd/silverbullet:3.0.1-slim'


def docker(*args):
    return subprocess.check_output(['docker', *args], text=True).strip()


def setup(folder):
    spaces = {}
    version = json.loads((ROOT / 'package.json').read_text())['version']
    for name in ('before', 'after', 'language'):
        spaces[str(uuid.uuid4())] = dict(
            name=name, folder='spaces/' + name, binding={'prefix': '/' + name},
            access='write', readOnly=False, indexPage='index',
            shell={'enabled': False, 'whitelist': []},
        )
        space = folder / 'spaces' / name
        if name == 'language':
            LANGUAGE_TEST['seed'](space, ROOT / 'dist' / f'UILanguage-v{version}.zip')
            continue
        space.mkdir(parents=True)
        (space / 'Example.md').write_bytes((FIXTURES / 'demo.md').read_bytes())
    with zipfile.ZipFile(ROOT / 'dist' / f'StudyMath-v{version}.zip') as package:
        assert package.testzip() is None
        assert all(item == 'StudyMath.md' or item.startswith('StudyMath/') for item in package.namelist())
        package.extractall(folder / 'spaces/after/Library')
    for file, data in [('spaces', spaces), ('users', {}), ('server', {'runtimeApi': False, 'mcp': False})]:
        (folder / (file + '.json')).write_text(json.dumps(data), encoding='utf8')


def run_browser(base):
    OUT.mkdir(exist_ok=True, parents=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        context = browser.new_context(viewport={'width': 1140, 'height': 1440}, color_scheme='light')
        context.grant_permissions(['clipboard-write', 'clipboard-read'], origin=base)
        for name, count in [('before', 0), ('after', 7)]:
            page = context.new_page()
            page.on('pageerror', lambda error: print('Page error:', error))
            page.goto(base + '/' + name + '/Example')
            page.locator('.cm-content').get_by_text('Estimating a sample mean').first.wait_for(timeout=15000)
            if count:
                page.wait_for_function("document.querySelectorAll('.katex').length === 7", timeout=14000)
            page.evaluate('document.fonts.ready')
            page.wait_for_timeout(600)
            print(name, 'equations:', page.locator('.katex').count())
            assert page.locator('.katex').count() == count
            assert page.locator('.katex-error').count() == 0
            page.screenshot(path=OUT / (name + '.png'),
                            clip={'x': 165, 'y': 54, 'width': 810, 'height': 556})
            if not count:
                page.close()

        def doc():
            return page.evaluate('window.client.editorView.state.doc.toString()')

        def paste(text, html=None):
            page.evaluate("""async ([text, html]) => {
              const data = {'text/plain':new Blob([text], {type:'text/plain'})};
              if (html) data['text/html'] = new Blob([html], {type:'text/html'});
              await navigator.clipboard.write([new ClipboardItem(data)]);
            }""", [text, html])
            page.keyboard.press('Control+v')
            page.wait_for_timeout(300)

        page.locator('.cm-content').click()
        page.keyboard.press('Control+End')
        page.keyboard.press('Enter')
        page.keyboard.press('Enter')
        paste(r'行内 \(\beta\) 和 \[ A=\frac{1}{2} \]')
        assert '行内 $\\beta$' in doc() and '$$\nA=\\frac{1}{2}\n$$' in doc()
        page.keyboard.press('Enter')
        page.keyboard.press('Enter')
        paste('fallback', (FIXTURES / 'mixed.html').read_text(encoding='utf8'))
        assert '**示例** $\\beta_1$' in doc() and '$$\nz=\\frac{a}{b}\n$$' in doc()
        assert r'print("\[literal\]")' in doc()
        page.keyboard.press('Enter')
        page.keyboard.press('Enter')
        previous = doc()
        paste('duplicate glyphs', (FIXTURES / 'rendered.html').read_text(encoding='utf8'))
        edited = doc()
        assert 'duplicate glyphs' not in edited and 'SBM' not in edited
        assert '$\\alpha_1$' in edited and '$$\n\\sum_i x_i\n$$' in edited
        page.keyboard.press('Control+z')
        assert doc() == previous
        page.keyboard.press('Control+y')
        assert doc() == edited
        page.keyboard.press('Control+Home')
        page.wait_for_timeout(3200)
        page.reload()
        page.wait_for_function("document.querySelectorAll('.katex').length === 13", timeout=15000)
        assert doc() == edited and page.locator('.katex-error').count() == 0
        print('PASS: text, HTML, TeX annotations, code, undo, redo and reload (13 equations)')
        LANGUAGE_TEST['check'](browser, base, OUT)
        browser.close()


def main():
    with TemporaryDirectory() as tmp:
        folder = Path(tmp)
        setup(folder)
        container = docker('create', '-p', '127.0.0.1::3000', IMAGE)
        try:
            docker('cp', str(folder), container + ':/data')
            docker('start', container)
            base = 'http://' + docker('port', container, '3000/tcp')
            for _ in range(25):
                try:
                    with urlopen(base + '/before/', timeout=2) as response:
                        if response.status == 200:
                            break
                except OSError:
                    time.sleep(.4)
            else:
                raise RuntimeError('Test server did not start')
            run_browser(base)
        finally:
            docker('rm', '-f', container)


if __name__ == '__main__':
    main()
