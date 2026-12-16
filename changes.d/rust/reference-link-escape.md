---
links:
  '#41': https://github.com/dahlia/hongdown/issues/41
  '#42': https://github.com/dahlia/hongdown/pull/42
---
 -  Fixed `hongdown::format()` to keep the backslash before a bracketed
    reference link when wrapping it onto a list continuation line.  Passing
    the returned string back to `format()` now produces the same string.
    [[#41], [#42]]
