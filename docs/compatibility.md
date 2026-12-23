# Compatibility

| Component | Scope |
| --- | --- |
| SilverBullet Server | Tested with `ghcr.io/silverbulletmd/silverbullet:3.0.1-slim` under a non-root space URL |
| Browser | Desktop Chromium via Playwright, with real clipboard writes and keyboard paste |
| Rendering | KaTeX 0.19.1, local WOFF2 fonts, trusted commands disabled |
| Runtime | A space that permits Space Lua, JavaScript modules and Space Style |
| Development | Node.js 20 or later. Node.js is unnecessary for manual installation. |

## UILanguage

Tested on SilverBullet Server 3.0.1-slim in desktop Chromium and simulated 320 and 390 pixel viewports. See the [language guide](../extensions/UILanguage/README.md) for translation coverage. The editor extension does not load on sign-in or server administration pages.

## Boundaries

- Clipboard tests use reproducible HTML and text fixtures. ChatGPT and other sites can change their copied markup. A selection containing only pixels, SVG paths or visual glyphs has no reliable TeX source.
- Paste normalization applies to one editor selection at a time. It does not repair already escaped content in existing pages. Code protection covers common Markdown fences and spans, with no full Markdown parser.
- Rich HTML with a formula split across several text nodes may fall back to plain text, losing formatting. Math in tables, nested lists and currency mixed with dollar math can be ambiguous.
- Browser synchronization and offline caching are controlled by SilverBullet. Mobile browsers, native desktop builds and fully offline use have not been validated for this version.
- The rich paste path relies on SilverBullet's synchronous editor dispatch. Re-run the [browser test](development.md) when changing SilverBullet versions.
