import katex from './vendor/katex/katex.mjs';
import { installPaste } from './paste.mjs';

export function typeset(source, displayMode) {
  return katex.renderToString(source.trim(), {
    displayMode, trust: false, throwOnError: false, maxSize: 30, maxExpand: 1000,
  });
}

if (typeof document !== 'undefined') installPaste(window);
