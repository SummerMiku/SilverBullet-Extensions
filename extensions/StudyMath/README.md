# StudyMath

**v0.1.0 · beta** / [Installation](../../docs/installation.md) / [Tested versions](../../docs/compatibility.md)

StudyMath adds two math syntaxes to SilverBullet and normalizes equations at paste time.

| Clipboard input | Result |
| --- | --- |
| `\(x_i\)` | Inline Markdown math |
| `\[x_i\]` or `$$x_i$$` | Display block with markers on separate lines |
| KaTeX or MathML containing a TeX annotation | Original TeX instead of duplicated glyphs |
| Supported `data-math` or `data-latex` attributes | TeX extracted from the attribute |
| Backtick code spans and ordinary fenced code | Left as code |

### Authoring notes

Type dollar delimiters when writing by hand. The backslash conversion runs on paste. Existing pages are never rewritten automatically.

```markdown
The mean of $n$ samples is

$$
\bar{x}=\frac{1}{n}\sum_{i=1}^{n}x_i
$$
```

Move the cursor to a blank paragraph to see the rendered expression. For mixed content, try a regular paste first. If the source page provides better plain text, try pasting the copied Markdown as plain text.

### How it works

- [StudyMath.md](StudyMath.md) registers inline and block syntax through Space Lua and loads local styles.
- [math.mjs](StudyMath/math.mjs) renders with KaTeX, with trusted commands disabled.
- [normalize.mjs](StudyMath/normalize.mjs) recognizes delimiters, protects code, and separates display paragraphs.
- [paste.mjs](StudyMath/paste.mjs) temporarily protects math while SilverBullet converts rich HTML to Markdown. It restores the editor's dispatch method in a finally block so the insertion can be undone as one edit.

The listener only reads clipboard data provided by a paste event in the active editor. It does not poll the clipboard or call a remote conversion service.

### Troubleshooting

If all formulas stay as text, check the folder layout, reload the space, and try the example above. If an expression appears red, inspect its TeX. Some LaTeX commands are outside KaTeX's supported subset. Avoid running two extensions that claim the same dollar markers.

For restrictions on clipboard formats, see [compatibility](../../docs/compatibility.md).
