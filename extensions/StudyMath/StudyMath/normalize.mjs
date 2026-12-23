// Inline code and fenced blocks have precedence over delimiters.
// A missing closing fence protects the rest of a pasted snippet.
const tokens = /(^ {0,3}(`{3,}|~{3,})[^\n]*\n[\s\S]*?(?:^ {0,3}\2[`~]*[ \t]*(?=\n|$)|(?![\s\S]))|(`+)[^\n]*?\3)|(?<!\\)\\\[([\s\S]+?)\\\]|(?<!\\)\\\((.+?)\\\)|(?<![\\$])\$\$([\s\S]+?)\$\$|(?<![\\$])\$([^\n$]+?)\$(?![\d$])/gm;

export function convert(text, mark) {
  return text.replace(tokens, (all, code, fence, ticks, block, inline, dbl, single) => {
    if (code || (single && /^\s*\d+(?:[,.]\d+)?\s*$/.test(single))) return all;
    const body = (block ?? inline ?? dbl ?? single).trim();
    return body ? mark(body, block != null || dbl != null) : all;
  });
}

export function inCode(before) {
  let fence;
  for (const line of before.split('\n')) {
    const m = /^ {0,3}(`{3,}|~{3,})(.*)/.exec(line);
    if (!m) continue;
    if (!fence) fence = m[1];
    else if (m[1].startsWith(fence) && !m[2].trim()) fence = null;
  }
  const last = before.slice(before.lastIndexOf('\n') + 1);
  if (fence || /^ {0,3}`{3,}\s*$/.test(last)) return Boolean(fence);
  return (last.match(/`+/g) ?? []).length % 2 === 1;
}

// Alphanumeric placeholders survive the editor's HTML-to-Markdown converter.
// They are local to a single synchronous paste, never stored in the document.
export function createMarkers(left = '', right = '') {
  const nonce = crypto.getRandomValues(new Uint32Array(4)).join('X');
  const key = 'SBM' + nonce + 'X';
  const values = [];
  const mark = (body, display) => key + (values.push({ body, display }) - 1) + 'Z';
  const pad = text => !text || text.startsWith('\n\n') ? '' : text.startsWith('\n') ? '\n' : '\n\n';

  function expand(text) {
    return text.replace(new RegExp(key + '(\\d+)Z', 'g'), (match, i, pos) => {
      const { body, display } = values[i];
      if (!display) return '$' + body + '$';
      const pre = text.slice(Math.max(0, pos - 2), pos) || left;
      const post = text.slice(pos + match.length, pos + match.length + 2) || right;
      return pad([...pre].reverse().join('')) + '$$\n' + body + '\n$$' + pad(post);
    });
  }
  return { mark, expand, key, get size() { return values.length; } };
}

export function normalize(text, left, right) {
  const markers = createMarkers(left, right);
  return markers.expand(convert(text, markers.mark));
}
