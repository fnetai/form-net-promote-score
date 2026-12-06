---
tags:
  - form-net-promote-score
  - flownet
  - index
  - form
  - ux

summary: |
  The index for `@fnet/form-net-promote-score` (repo `fnetai/form-net-promote-score`): the
  Flownet form for a question answered with a number on a scale: the Net Promoter Score
  question as it comes, any opinion scale with other ends and words. It names the reference
  document, the tests and the demo page.

queries:
  # Questions
  - "What is the fnetai/form-net-promote-score repo?"
  - "Where is the documentation of @fnet/form-net-promote-score?"
  - "Which version of @fnet/form-net-promote-score do these documents describe?"

  # Noun/keyword phrases
  - "Index of @fnet/form-net-promote-score documents"
  - "fnetai/form-net-promote-score documents"

  # Imperative/task forms
  - "Find the document for a score or an opinion scale in a form"
---

# `@fnet/form-net-promote-score`

The Flownet form for a question that is answered with a number on a scale. As it comes it
is the Net Promoter Score question, 0 to 10; with `min`, `max` and `labels` it is any opinion
scale. It is the frame of a screen (`@fnet/react-layout-asya`) with a row of numbers in it.

The documents describe `@fnet/form-net-promote-score` 0.2.9, on `@fnet/react-layout-asya`
0.2.3, built with the Flownet CLI after 1.28.0.

## Documents

| Document | Holds |
| --- | --- |
| `expert/reference/form-net-promote-score.md` | the reference: the step in a flow and its result, every key of `input`, how the row fits a phone, the keyboard, what changed from 0.2.8, limits, symptoms |

## Sources

| Folder | Holds |
| --- | --- |
| `src/` | `index.js`: the form |
| `tests/` | `scale.test.mjs`: numbers picked with the mouse and the keyboard in a DOM |
| `app/` | a demo page with three scales |
