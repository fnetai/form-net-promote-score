---
tags:
  - form-net-promote-score
  - form
  - question
  - scale
  - nps
  - opinion-scale
  - ux
  - typeform
  - flownet
  - reference

summary: |
  The reference for `@fnet/form-net-promote-score`: the Flownet form for a question that is
  answered with a number on a scale. As it comes it is the Net Promoter Score question, 0 to 10
  from "Not likely at all" to "Extremely likely"; with other ends and other words it is any
  opinion scale. The document covers the step in a flow and its result, every key of `input`,
  how the row fits a phone, the keyboard, what changed from 0.2.8, the limits and the symptoms.

queries:
  # Questions
  - "How do I ask a Net Promoter Score question in a flow?"
  - "What is @fnet/form-net-promote-score?"
  - "How do I ask for an opinion on a scale from 1 to 5?"
  - "How do I ask how likely someone is to recommend us?"
  - "How do I change the words under the ends of a scale?"
  - "How do I get the number that was picked on a scale?"
  - "How does a scale of eleven numbers fit a phone?"
  - "Which Typeform question types does the scale form cover?"

  # Noun/keyword phrases
  - "@fnet/form-net-promote-score"
  - "form: npm:@fnet/form-net-promote-score"
  - "NPS question"
  - "opinion scale"
  - "likert scale"
  - "input min max step labels"
  - "0 to 10 scale"

  # Imperative/task forms
  - "Ask for a score from 0 to 10"
  - "Ask for agreement on a scale of 1 to 7"
  - "Branch a flow on a score"

  # Symptoms
  - "the scale shows 0 to 10 but I want 1 to 5"
  - "the answer of the scale is undefined"
  - "the slider does not give its value to the flow"
---

# `@fnet/form-net-promote-score`

The reference for `@fnet/form-net-promote-score` 0.2.9, on `@fnet/react-layout-asya` 0.2.3,
built with the Flownet CLI after 1.28.0 and run with React 18.3. Each statement is a test in
`tests/scale.test.mjs`, which picks numbers in a DOM; the fit on a phone was measured in
Chrome.

## What it is for

Some questions are answered with a number between two ends: how likely, how much, how
good. The best known is the Net Promoter Score question, "How likely are you to recommend
us?", from 0 to 10.

The form is the frame of a screen (`@fnet/react-layout-asya`) with a row of numbers in it.
As it comes it is that question. With other ends and other words it is any opinion scale.

## In a flow

```yaml
main:
  steps:
    - score:
        form: npm:@fnet/form-net-promote-score
        props:
          title: How likely are you to recommend us to a friend?
          input:
            required: true
        result: score                 # a number from 0 to 10

    - coffee:
        form: npm:@fnet/form-net-promote-score
        props:
          title: How was the coffee?
          input:
            min: 1
            max: 5
            labels:
              low: Not good
              high: Very good
        result: coffee                # a number from 1 to 5
```

The person picks a number, then sends with the button or with Enter. The answer is the
number, as the result of the step (`result:`, from the Flownet CLI after 1.28.0). It is a
variable of the flow, so a later step can branch on it: the detractors of a score are
`v.score <= 6`, the promoters `v.score >= 9`.

## `input`

| Key | Is |
| --- | --- |
| `min`, `max` | the two ends: `0` and `10` unless given |
| `step` | the distance between two numbers: `1` unless given (`min: 0, max: 100, step: 25` gives five numbers) |
| `labels` | `{ low, high }`: the words under the two ends, `Not likely at all` and `Extremely likely` unless given; `false` for none |
| `value` | the number that is picked to start with |
| `required` | `true`: nothing picked cannot be sent |
| `advance` | `true`: picking a number sends it at once |
| `messages` | the words to say (`required`), for another language |
| `hint` | the words beside the button, or `false` for none |

`0` is an answer: a required scale is answered by picking it.

## On a phone

Each number is at least as wide as a finger needs (44 points) and 48 points high. As many
as fit go in a row and the rest goes to the next row. Measured:

| Screen | A number | Rows for 0 to 10 |
| --- | --- | --- |
| phone 390 wide | 52 × 48 | 2 (six and five) |
| phone sideways, half of 844 | 46 × 48 | 2 |
| desk | 53 × 48 | 1 |

Because the row may wrap, the words under the ends are written with their number:
`0 · Not likely at all` and `10 · Extremely likely`.

## The keyboard

At a desk the first number has the focus when the screen appears.

| Key | Does |
| --- | --- |
| a digit | picks that number. `1` and then `0`, typed within a moment, pick `10` |
| Arrow right, up | picks the next number; it stops at the end |
| Arrow left, down | picks the one before |
| Space | picks the number that has the focus |
| Enter | sends. On a number that is not picked it picks first; the next Enter sends |

The numbers are a `radiogroup` of `radio` for a screen reader, with `aria-checked`; the two
ends are read with their words (`0, Not likely at all`).

## What changed from 0.2.8

0.2.8 was a Material UI slider that showed a percentage from 0 to 100 in steps of 10, with
the words of the Net Promoter Score under it. It had no way to give its value to the flow.

| | 0.2.8 | 0.2.9 |
| --- | --- | --- |
| the control | a slider | a row of numbers to tap |
| the scale | 0% to 100% in steps (`step`, 10 unless given) | 0 to 10 unless `min`, `max`, `step` say otherwise |
| the answer | not given to the flow | the number, as the result of the step |
| the words | fixed | `labels` |
| new | | `min`, `max`, `labels`, `required`, `advance`, `messages`, the keyboard |

`input.value` and `input.step` are still read, on the new scale. A flow that showed 0.2.8
shows 0 to 10 now and not percentages. One that set `step: 10` gets two numbers, 0 and 10;
`min: 0, max: 100, step: 10` gives the old ones.

## Limits

- **At most 21 numbers.** A finer scale is a number field (`@fnet/form-text` with
  `type: number`).
- **Whole steps from `min`.** The numbers are `min`, `min + step`, and so on; `max` is one
  of them only when the steps reach it.
- Not measured: a real phone, a screen reader.

## Symptoms

| Symptom | Cause | Do |
| --- | --- | --- |
| the result is `undefined` | nothing was picked and the answer is not required; or the flow was built with a CLI up to 1.28.0 | `required: true`; build with a later CLI |
| the scale shows 0 to 10 and another was meant | `min` and `max` are not set | set them |
| the last number is missing | `max` is not reached by the steps from `min` | choose a `step` that reaches it |

## Looking at it

| Command | Does |
| --- | --- |
| `fnode build`, then `frun test` | `tests/scale.test.mjs` on the built package |
| `frun look` | serves the demo page; `?show=nps`, `opinion`, `agree` |
