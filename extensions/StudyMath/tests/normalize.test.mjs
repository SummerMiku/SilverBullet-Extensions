import test from 'node:test';
import assert from 'node:assert/strict';
import { normalize, inCode } from '../StudyMath/normalize.mjs';
import { typeset } from '../StudyMath/math.mjs';

test('converts inline math while retaining Chinese punctuation', () => {
  assert.equal(normalize('参数 \\( \\beta_1 \\)。'), '参数 $\\beta_1$。');
});

test('uses a separate paragraph for a display equation', () => {
  const expected = 'A\n\n$$\nx_i\n$$\n\nB';
  assert.equal(normalize('A\\[ x_i \\]B'), expected);
  assert.equal(normalize('A$$x_i$$B'), expected);
  assert.equal(normalize(expected), expected);
  assert.equal(normalize('\\[x_i\\]', 'A', 'B'), expected.slice(1, -1));
});

test('preserves escaped delimiters, dollar values and unfinished math', () => {
  for (const s of ['USD $12 and $24', '$ 12 $', '\\$x\\$', '\\\\[x\\\\]', '\\[open']) {
    assert.equal(normalize(s), s);
  }
});

test('keeps code intact including an unfinished fenced snippet', () => {
  const inline = '`\\(x\\)`';
  const block = '```python\nprint("\\[x\\]")\n```';
  const doc = [inline, block, '~~~\n\\(y\\)'].join('\n');
  assert.equal(normalize(doc), doc);
  assert.equal(normalize(block + '\n\\(a\\)'), block + '\n$a$');
  assert.equal(inCode(block), false);
  assert.equal(inCode('~~~~js\n~~~\n'), true);
  assert.equal(inCode('text `x'), true);
});

test('handles multiline aligned math without losing row breaks', () => {
  const tex = String.raw`\begin{aligned}
x&=1\\
y&=2
\end{aligned}`;
  assert.equal(normalize('\\[' + tex + '\\]'), '$$\n' + tex + '\n$$');
  assert.doesNotMatch(typeset(tex, true), /katex-error/);
});

test('renders valid expressions, confines invalid input and disables trusted HTML', () => {
  assert.match(typeset('\\frac{1}{2}', true), /katex-display/);
  assert.match(typeset('\\frac{', false), /katex-error/);
  assert.doesNotMatch(typeset('\\htmlClass{unexpected}{x}', false), /class="unexpected"/);
});
