import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync, copyFileSync, mkdtempSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const root = fileURLToPath(new URL('../', import.meta.url));
const { version } = JSON.parse(readFileSync(join(root, 'package.json')));
const out = join(root, 'dist');
const archive = join(out, 'StudyMath-v' + version + '.zip');
const stage = mkdtempSync(join(tmpdir(), 'studymath-build-'));
const source = join(root, 'extensions', 'StudyMath');
const vendor = 'StudyMath/vendor/katex/';

try {
  mkdirSync(out, { recursive: true });
  mkdirSync(join(stage, vendor, 'fonts'), { recursive: true });
  const manifest = JSON.parse(readFileSync(join(root, 'scripts', 'assets.json')));
  for (const [name, expected] of Object.entries(manifest)) {
    const filename = join(source, vendor, name);
    const hash = createHash('sha256').update(readFileSync(filename)).digest('hex');
    if (hash !== expected) throw new Error('Unexpected vendor asset: ' + name);
    copyFileSync(filename, join(stage, vendor, name));
  }
  for (const file of ['StudyMath.md', 'StudyMath/math.mjs', 'StudyMath/paste.mjs', 'StudyMath/normalize.mjs']) {
    copyFileSync(join(source, file), join(stage, file));
  }
  for (const file of ['LICENSE', 'THIRD_PARTY_NOTICES.md']) {
    copyFileSync(join(root, file), join(stage, 'StudyMath', file === 'LICENSE' ? file : 'NOTICES.txt'));
  }
  rmSync(archive, { force: true });
  const files = ['StudyMath.md', 'StudyMath'];
  if (process.platform === 'win32') {
    execFileSync('tar.exe', ['-a', '-cf', archive, ...files], { cwd: stage });
  } else {
    execFileSync('zip', ['-q', '-r', archive, ...files], { cwd: stage });
  }
  console.log(archive);
} finally {
  rmSync(stage, { recursive: true, force: true });
}
