import test from 'node:test';
import assert from 'node:assert/strict';
import { installPaste, withMarkdownPaste } from '../StudyMath/paste.mjs';
import { createMarkers } from '../StudyMath/normalize.mjs';

function editor() {
  const calls = [];
  const state = { doc: {}, selection: { main: { from: 1, to: 4 } },
    replaceSelection: text => ({ text }) };
  const proto = { dispatch: (...args) => calls.push(args) };
  return { view: Object.assign(Object.create(proto), { state }), calls };
}

test('commits one undoable transaction and restores inherited dispatch', () => {
  const { view, calls } = editor();
  const markers = createMarkers();
  const token = markers.mark('x_i', false);
  const dispatch = view.dispatch;
  assert.equal(withMarkdownPaste(view, markers, () => {
    view.dispatch({ changes: [{ from: 1, to: 4, insert: '**A** ' + token }] });
  }), true);
  assert.deepEqual(calls, [[{ text: '**A** $x_i$' }, { scrollIntoView: true, userEvent: 'input.paste' }]]);
  assert.equal(view.dispatch, dispatch);
  assert.equal(Object.hasOwn(view, 'dispatch'), false);
});

test('always restores dispatch, even if the rich paste handler fails', () => {
  const { view } = editor();
  const original = view.dispatch = () => {};
  assert.throws(() => withMarkdownPaste(view, createMarkers(), () => { throw Error('fixture'); }));
  assert.equal(view.dispatch, original);
});

test('a different dispatch contract falls back without inserting placeholders', () => {
  const { view, calls } = editor();
  const markers = createMarkers();
  const result = withMarkdownPaste(view, markers, () => {
    view.dispatch({ changes: { from: 0, to: 8, insert: markers.mark('x', false) } });
  });
  assert.equal(result, false);
  assert.equal(calls.length, 0);
});

test('reloading a library installs only one listener', () => {
  const listeners = new Set();
  const win = { document: {
    addEventListener: (_, fn) => listeners.add(fn),
    removeEventListener: (_, fn) => listeners.delete(fn),
  } };
  installPaste(win);
  installPaste(win);
  assert.equal(listeners.size, 1);
});
