# StudyMath

Render TeX and normalize math on paste. See the [project guide](https://github.com/SummerMiku/SilverBullet-Extensions/tree/main/extensions/StudyMath).

```space-lua
-- boot: true
studyMath = js.import(system.getURLPrefix() .. ".fs/Library/StudyMath/math.mjs")
syntax.define {
  name = "StudyMathInline",
  startMarker = "\\$(?![{$])",
  endMarker = "\\$(?![{$])",
  mode = "inline",
  render = function(body)
    return widget.new {display = "inline", html = studyMath.typeset(body, false)}
  end
}
syntax.define {
  name = "StudyMathBlock",
  startMarker = "^\\$\\$$",
  endMarker = "^\\$\\$$",
  mode = "block",
  render = function(body)
    return widget.new {display = "block", html = studyMath.typeset(body, true)}
  end
}
```

```space-style
@import url(".fs/Library/StudyMath/vendor/katex/katex.min.css");

.sb-lua-wrapper:has(.katex),
.sb-lua-directive-inline:has(.katex),
.sb-lua-directive-inline:has(.katex) > .wrapper {
  border: none !important;
  box-shadow: none !important;
  outline: none !important;
}
.katex-display {
  overflow-x: auto;
  overflow-y: hidden;
  padding: .25em 0;
}
```
