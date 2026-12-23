import { commandName, translate } from './translate.mjs';

// Do not walk arbitrary page text, results, file names, logs or widget content.
const labels = [
  '.cm-panel.cm-search button', '.cm-panel.cm-search label',
  '.sb-nav-title', '.sb-nav-help', '.sb-nav-empty', '.sb-nav-chip-hint:not(.sb-nav-chip-key)',
  '.sb-segment-label', '.sb-dock-menu-item', '.sb-dock-menu-item > span',
  '.sb-row-menu button', '.sb-row-menu button > span', '.sb-button',
  '.sb-prompt-buttons button', '.sb-notification-actions button', '.sb-select option[value]',
  '.sb-wb-sidebar-item > span', '.sb-wb-sidebar-child > span', '.sb-wb-cfg-title',
  '.sb-wb-cfg-label', '.sb-wb-cfg-description', '.sb-wb-muted', '.sb-wb-footer > span',
  '.sb-wbo-label', '.sb-wbo-link', '.sb-wbo-sub', '.sb-wbo-kv > dt', '.sb-wb-cfg-row dt',
  '.sb-wbq-bar', '.sb-wbq-link', '.sb-wbq-add', '.sb-wbq-label', '.sb-wbq-heading',
  '.sb-wbq-note', '.sb-wbq-narrow > span', '.sb-wbq-seg', '.sb-wbq-seg > button',
  '.sb-wbd-meta', '.sb-wbd-section > span', '.sb-wbq-tagpick > span',
  '.sb-wb-block-head > span', '.sb-wb-status', '.sb-wb-lib-title', '.sb-wb-lib-badge',
  '.sb-wb-lib-deps > span', '.sb-wb-lib-dep-state', '.sb-wbm-clean > span',
  '.sb-wbm-name', '.sb-wbm-explain',
].join(',');
const controls = [
  '.cm-panel.cm-search input', '.cm-panel.cm-search button',
  '#sb-top .sb-actions button', '.sb-sync-progress [title]', '.sb-nav-root button',
  '.sb-nav-root input', '.sb-nav-root select', '.sb-nav-root [aria-label]',
  '.sb-modal button', '.sb-row-menu', '.sb-prompt button', '.sb-dock-menu button',
  '.sb-selection-bubble button', '.sb-notification-dismiss', '.sb-widget-menu-button',
].join(',');
const excluded = '#sb-current-page, .cm-content, [contenteditable=true], pre, code, .wiki-link, .katex, .sb-wb-text, .sb-wb-preview, #sb-ui-language';
const targets = labels + ',' + controls + ',.sb-nav-primary';
const slot = Symbol.for('silverbullet.ui-language');

function install() {
  window[slot]?.();
  const storage = 'silverbullet.language:' + new URL(document.baseURI).pathname;
  let chinese = true;
  try { chinese = localStorage.getItem(storage) !== 'en'; } catch { /* Session only */ }
  const button = document.createElement('button');
  button.id = 'sb-ui-language';
  button.type = 'button';
  button.setAttribute('translate', 'no');
  for (const label of ['中', 'EN']) {
    const part = document.createElement('span');
    part.textContent = label;
    part.setAttribute('aria-hidden', 'true');
    button.appendChild(part);
  }
  function mount() {
    const actions = document.querySelector('#sb-top .sb-actions');
    if (actions && actions.nextElementSibling !== button) actions.after(button);
  }
  function paintButton() {
    document.documentElement.toggleAttribute('data-sb-ui-zh', chinese);
    button.children[0].classList.toggle('active', chinese);
    button.children[1].classList.toggle('active', !chinese);
    button.title = chinese ? '切换到英文 · Switch to English' : 'Switch to Chinese · 切换到中文';
    button.setAttribute('aria-label', button.title);
    button.setAttribute('aria-pressed', String(chinese));
    button.lang = chinese ? 'zh-CN' : 'en';
  }

  // Keep an original only while our translation is still on screen. Preact
  // may reuse an element for a different title or count on the next render.
  const originals = new WeakMap();
  function update(node, attr, translateValue) {
    const current = attr ? node.getAttribute(attr) : node.data;
    const entries = originals.get(node) || new Map();
    const saved = entries.get(attr);
    const source = saved && current === saved.output ? saved.source : current;
    const output = chinese && source ? translateValue(source) : source;
    if (source !== output) {
      entries.set(attr, { source, output });
      originals.set(node, entries);
    } else entries.delete(attr);
    if (output === current) return;
    if (attr) node.setAttribute(attr, output);
    else node.data = output;
  }

  function patch(el) {
    if (el.closest(excluded) || (el.closest('.cm-editor') && !el.closest('.cm-panel.cm-search'))) return;
    if (el.matches(controls)) {
      for (const attr of ['title', 'placeholder', 'aria-label']) update(el, attr, translate);
    }
    if (el.matches('.sb-nav-primary')) {
      const heading = el.closest('.sb-nav-root')?.querySelector('.sb-nav-title')?.textContent;
      const label = chinese && (heading === 'Run' || heading === '运行') && commandName(el.textContent.trim());
      // Keep native names/search highlights so English command search still works.
      if (label) el.setAttribute('data-ui-command', label);
      else el.removeAttribute('data-ui-command');
    } else if (el.matches(labels)) {
      const shortcut = el.matches('.sb-wb-cfg-label');
      for (const child of el.childNodes) {
        if (child.nodeType === Node.TEXT_NODE) update(child, null, value => translate(value, shortcut));
      }
    }
  }

  function refresh() {
    mount();
    paintButton();
    document.querySelectorAll(targets).forEach(patch);
  }
  const observer = new MutationObserver(records => {
    if (!button.isConnected || !button.previousElementSibling?.matches('.sb-actions')) mount();
    if (!chinese) return;
    const changed = new Set();
    for (const record of records) {
      const el = record.target.nodeType === Node.TEXT_NODE ? record.target.parentElement : record.target;
      if (!el || el.closest(excluded)) continue;
      if (el.matches(targets)) changed.add(el);
      const command = el.closest('.sb-nav-primary');
      if (command) changed.add(command);
      for (const node of record.addedNodes) {
        if (node.nodeType !== Node.ELEMENT_NODE || node.matches(excluded)) continue;
        if (node.matches(targets)) changed.add(node);
        node.querySelectorAll(targets).forEach(item => changed.add(item));
      }
    }
    for (const el of changed) if (el.isConnected) patch(el);
  });
  button.addEventListener('mousedown', e => e.preventDefault());
  button.addEventListener('click', e => {
    e.stopPropagation();
    chinese = !chinese;
    try { localStorage.setItem(storage, chinese ? 'zh-CN' : 'en'); } catch { /* Session only */ }
    refresh();
  });
  window[slot] = () => {
    observer.disconnect();
    chinese = false;
    document.querySelectorAll(targets).forEach(patch);
    button.remove();
    document.documentElement.removeAttribute('data-sb-ui-zh');
  };
  refresh();
  observer.observe(document.body, {
    subtree: true, childList: true, characterData: true,
    attributeFilter: ['title', 'placeholder', 'aria-label'],
  });
}

if (typeof document !== 'undefined') install();
