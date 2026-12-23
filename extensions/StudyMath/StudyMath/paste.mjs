import { convert, createMarkers, inCode, normalize } from './normalize.mjs';

const listener = Symbol.for('study.math.paste');
const mathNodes = '.katex-display,.katex,[data-math],[data-latex],math';
const annotation = 'annotation[encoding="application/x-tex"]';

function prepareHTML(html, markers) {
  // A detached template keeps pasted HTML inert. Prefer TeX to rendered glyphs.
  const template = document.createElement('template');
  template.innerHTML = html;
  const fragment = template.content;
  for (const node of fragment.querySelectorAll(mathNodes)) {
    if (!fragment.contains(node) || node.closest('pre,code')) continue;
    const body = (node.querySelector(annotation)?.textContent ||
      node.getAttribute('data-math') || node.getAttribute('data-latex'))?.trim();
    if (!body) continue;
    const display = node.matches('.katex-display,math[display="block"],[data-display="true"]') ||
      Boolean(node.querySelector('.katex-display,math[display="block"]'));
    node.replaceWith(markers.mark(body, display));
  }
  const nodes = document.createTreeWalker(fragment, NodeFilter.SHOW_TEXT);
  while (nodes.nextNode()) {
    const node = nodes.currentNode;
    if (!node.parentElement?.closest('code,pre,script,style,math,.katex')) {
      node.data = convert(node.data, markers.mark);
    }
  }
  return { html: template.innerHTML, code: Boolean(fragment.querySelector('pre,code')) };
}

function replaceSelection(view, text) {
  view.dispatch(view.state.replaceSelection(text), {
    scrollIntoView: true, userEvent: 'input.paste',
  });
}

// SilverBullet 3.0.1 inserts rich Markdown synchronously. Expand tokens in that
// single transaction so Undo cannot leave an intermediate page full of tokens.
export function withMarkdownPaste(view, markers, dispatchPaste) {
  const { from, to } = view.state.selection.main;
  const original = view.dispatch;
  const own = Object.hasOwn(view, 'dispatch');
  const before = view.state.doc;
  let handled = false;
  view.dispatch = function (...args) {
    const changes = args[0]?.changes;
    const change = changes?.[0] ?? changes;
    if (!changes) return original.apply(view, args);
    if (args.length !== 1 || (Array.isArray(changes) && changes.length !== 1) ||
        change?.from !== from || change.to !== to ||
        typeof change.insert !== 'string' || !change.insert.includes(markers.key)) {
      // Decline a different editor contract. The original paste can run normally.
      return;
    }
    handled = true;
    return original.call(view, view.state.replaceSelection(markers.expand(change.insert)), {
      scrollIntoView: true, userEvent: 'input.paste',
    });
  };
  try {
    dispatchPaste();
  } finally {
    if (own) view.dispatch = original;
    else delete view.dispatch;
  }
  return handled || before !== view.state.doc;
}

export function installPaste(win) {
  let nested;
  function paste(event) {
    const view = win.client?.editorView;
    const data = event.clipboardData;
    if (event === nested || !view?.contentDOM?.contains(event.target) ||
        view.state.readOnly || !data || event.defaultPrevented ||
        view.state.selection.ranges.length !== 1) return;

    const html = data.getData('text/html');
    const plain = data.getData('text/plain');
    const { from, to } = view.state.selection.main;
    if (!/katex|data-math|data-latex|application\/x-tex|\\[\[(]|\$/i.test(html + plain) ||
        inCode(view.state.sliceDoc(0, from))) return;

    const left = view.state.sliceDoc(Math.max(0, from - 2), from);
    const right = view.state.sliceDoc(to, Math.min(to + 2, view.state.doc.length));
    if (!html) {
      const fixed = normalize(plain, left, right);
      if (fixed === plain) return;
      replaceSelection(view, fixed);
    } else {
      const markers = createMarkers(left, right);
      const prepared = prepareHTML(html, markers);
      if (!markers.size) {
        if (prepared.code || !/\\[\[(]/.test(plain)) return;
        const fixed = normalize(plain, left, right);
        if (fixed === plain) return;
        replaceSelection(view, fixed);
      } else {
        const data = new DataTransfer();
        data.setData('text/html', prepared.html);
        data.setData('text/plain', plain);
        nested = new ClipboardEvent('paste', {
          bubbles: true, cancelable: true, clipboardData: data,
        });
        try {
          if (!withMarkdownPaste(view, markers, () => event.target.dispatchEvent(nested))) return;
        } finally {
          nested = undefined;
        }
      }
    }
    event.preventDefault();
    event.stopImmediatePropagation();
  }
  if (win[listener]) win.document.removeEventListener('paste', win[listener], true);
  win[listener] = paste;
  win.document.addEventListener('paste', paste, true);
}
