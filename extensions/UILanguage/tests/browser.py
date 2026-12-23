"""Drive the language toggle in an isolated space with deliberately ambiguous page names."""
from pathlib import Path
from zipfile import ZipFile


def seed(space, archive):
    space.mkdir(parents=True)
    with ZipFile(archive) as package:
        assert package.testzip() is None
        assert all(s == 'UILanguage.md' or s.startswith('UILanguage/') for s in package.namelist())
        package.extractall(space / 'Library')
    (space / 'Library' / 'Config.md').write_text('# Test configuration\n', encoding='utf8')
    for title in ['Search', 'Page', 'Configuration']:
        (space / (title + '.md')).write_text('# Search\n\nPage\n\n`Configuration`\n\nDelete\n', encoding='utf8')


def check(browser, base, out: Path):
    context = browser.new_context(viewport={'width': 1280, 'height': 820})
    page = context.new_page()
    page.set_default_timeout(12000)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.goto(base + '/language/Search')
    toggle = page.locator('#sb-ui-language')
    toggle.wait_for()
    page.locator('.cm-content').get_by_text('Configuration', exact=True).first.wait_for()
    doc = lambda: page.evaluate('window.client.editorView.state.doc.toString()')
    initial = doc()
    assert toggle.count() == 1
    assert page.locator('.sb-page-name-leaf').inner_text() == 'Search'
    assert toggle.get_attribute('aria-pressed') == 'true'
    assert page.locator('#sb-top .sb-actions button').nth(1).get_attribute('title').startswith('搜索')

    page.keyboard.press('Control+,')
    heading = page.locator('.sb-nav-title').first
    page.locator('.sb-wb-cfg-label').first.wait_for()
    assert heading.inner_text() == '工作台'
    assert page.locator('.sb-wb-cfg-label').first.inner_text() == '主题'
    page.screenshot(path=out / 'language-zh.png')
    toggle.click()
    assert heading.inner_text() == 'Workbench'
    assert page.locator('.sb-wb-cfg-label').first.inner_text() == 'Theme'
    assert initial == doc()
    page.reload()
    toggle.wait_for()
    assert toggle.get_attribute('aria-pressed') == 'false'
    assert page.locator('#sb-top .sb-actions button').nth(1).get_attribute('title').startswith('Search')
    toggle.click()
    page.reload()
    toggle.wait_for()
    assert toggle.get_attribute('aria-pressed') == 'true'
    assert toggle.count() == 1

    page.keyboard.press('Control+k')
    picker = page.locator('.sb-nav-root-modal')
    picker.wait_for()
    assert picker.locator('.sb-nav-title').inner_text() == '打开'
    assert picker.locator('.sb-nav-input').get_attribute('placeholder') == '页面'
    assert 'Page' in picker.locator('.sb-nav-primary').all_inner_texts()
    assert 'Configuration' in picker.locator('.sb-nav-primary').all_inner_texts()
    page.keyboard.press('Escape')
    page.keyboard.press('Control+/')
    picker.locator('[data-ui-command="页面 · 重命名"]').wait_for(state='attached')
    picker.locator('.sb-nav-input').fill('Page: Rename')
    picker.locator('[data-ui-command="页面 · 重命名"]').first.wait_for()
    page.keyboard.press('Escape')
    page.keyboard.press('Control+f')
    panel = page.locator('.cm-panel.cm-search')
    assert panel.locator('[name=search]').get_attribute('placeholder') == '查找'
    assert panel.locator('[name=replaceAll]').inner_text() == '全部替换'
    page.keyboard.press('Escape')
    assert initial == doc()
    assert page.locator('.sb-page-name-leaf').inner_text() == 'Search'
    for width in [390, 320]:
        page.set_viewport_size({'width': width, 'height': 844})
        box = toggle.bounding_box()
        assert box and box['x'] >= 0 and box['x'] + box['width'] <= width
        toggle.click()
    assert toggle.get_attribute('aria-pressed') == 'true'
    assert not errors, errors
    print('PASS: language switch, reload, protected page names and body, command search and narrow layouts')
    context.close()
