---
links:
  '#41': https://github.com/dahlia/hongdown/issues/41
  '#42': https://github.com/dahlia/hongdown/pull/42
---
 -  Preserve the explicit escape before a bracketed reference link after
    wrapping it onto a list continuation line. Formatting the result again
    leaves it unchanged, so `hongdown --check` accepts the first output.
    [[#41], [#42]]
