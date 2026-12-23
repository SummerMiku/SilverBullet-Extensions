import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync, copyFileSync, mkdtempSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const root = fileURLToPath(new URL('../', import.meta.url));
const { version } = JSON.parse(readFileSync(join(root, 'package.json')));
const out = join(root, 'dist');
const vendor = 'StudyMath/vendor/katex/';

function copyKaTeX(source, stage) {
  mkdirSync(join(stage, vendor, 'fonts'), { recursive: true });
  const manifest = JSON.parse(readFileSync(join(root, 'scripts', 'assets.json')));
  for (const [name, expected] of Object.entries(manifest)) {
    const filename = join(source, vendor, name);
    const hash = createHash('sha256').update(readFileSync(filename)).digest('hex');
    if (hash !== expected) throw new Error('Unexpected vendor asset: ' + name);
    copyFileSync(filename, join(stage, vendor, name));
  }
  copyFileSync(join(root, 'THIRD_PARTY_NOTICES.md'), join(stage, 'StudyMath/NOTICES.txt'));
}

function pack(name, modules) {
  const archive = join(out, name + '-v' + version + '.zip');
  const stage = mkdtempSync(join(tmpdir(), name + '-build-'));
  const source = join(root, 'extensions', name);
  try {
    mkdirSync(join(stage, name));
    if (name === 'StudyMath') copyKaTeX(source, stage);
    const entry = name + '.md';
    copyFileSync(join(source, entry), join(stage, entry));
    for (const file of modules) {
      copyFileSync(join(source, name, file), join(stage, name, file));
    }
    copyFileSync(join(root, 'LICENSE'), join(stage, name, 'LICENSE'));
    rmSync(archive, { force: true });
    if (process.platform === 'win32') {
      execFileSync('tar.exe', ['-a', '-cf', archive, entry, name], { cwd: stage });
    } else {
      execFileSync('zip', ['-q', '-r', archive, entry, name], { cwd: stage });
    }
    console.log(archive);
  } finally {
    rmSync(stage, { recursive: true, force: true });
  }
}

mkdirSync(out, { recursive: true });
pack('StudyMath', ['math.mjs', 'paste.mjs', 'normalize.mjs']);
pack('UILanguage', ['ui.mjs', 'translate.mjs', 'zh-CN.mjs']);
