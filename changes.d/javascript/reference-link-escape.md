---
links:
  '#41': https://github.com/dahlia/hongdown/issues/41
  '#42': https://github.com/dahlia/hongdown/pull/42
---
 -  Fixed `@hongdown/wasm` to keep the backslash before a bracketed reference
    link when wrapping it onto a list continuation line.  The Markdown from
    `await format(markdown)` now stays the same on a second pass.
    [[#41], [#42]]
