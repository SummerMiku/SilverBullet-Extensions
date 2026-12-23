# Interface language · 界面语言

Use the **中 EN** switch in the top bar to change the language for this browser.

```space-lua
-- boot: true
uiLanguage = js.import(system.getURLPrefix() .. ".fs/Library/UILanguage/ui.mjs")
```

```space-style
#sb-top #sb-ui-language {
  display: inline-flex;
  flex: none;
  align-items: center;
  align-self: center;
  justify-content: center;
  gap: 1px;
  padding: 2px;
  margin: 0 0 0 8px;
  border: 1px solid color-mix(in srgb, currentColor 19%, transparent);
  border-radius: 8px;
  background: color-mix(in srgb, currentColor 4%, transparent);
  color: inherit;
  font: 600 12px/1.2 system-ui, sans-serif;
  cursor: pointer;
  white-space: nowrap;
}
#sb-top #sb-ui-language > span {
  display: grid;
  place-items: center;
  min-width: 26px;
  height: 22px;
  border-radius: 5px;
  opacity: .68;
}
#sb-top #sb-ui-language > .active {
  background: var(--ui-accent-color, #16675f);
  color: #fff;
  opacity: 1;
}
#sb-top #sb-ui-language:hover { border-color: currentColor; }
#sb-top #sb-ui-language:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
@media (max-width: 560px) {
  #sb-top #sb-ui-language { margin-left: 3px; font-size: 11px; }
  #sb-top #sb-ui-language > span { min-width: 22px; height: 24px; }
}
html[data-sb-ui-zh] .sb-wb-cfg-title { flex-shrink: 0; white-space: nowrap; }
html[data-sb-ui-zh] .sb-wb-cfg-description { line-height: 1.5; }
html[data-sb-ui-zh] .sb-wb-cfg-category .sb-wb-muted { line-height: 1.5; }
.sb-nav-primary[data-ui-command]::before {
  content: attr(data-ui-command) "  ·  ";
  font-weight: 600;
}
```
