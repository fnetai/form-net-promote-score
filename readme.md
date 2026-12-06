# @fnet/form-net-promote-score

The Flownet form for a question that is answered with a number on a scale.

```yaml
- score:
    form: npm:@fnet/form-net-promote-score
    props:
      title: How likely are you to recommend us to a friend?
      input: { required: true }
    result: score            # a number from 0 to 10

- coffee:
    form: npm:@fnet/form-net-promote-score
    props:
      title: How was the coffee?
      input: { min: 1, max: 5, labels: { low: Not good, high: Very good } }
    result: coffee           # a number from 1 to 5
```

As it comes it is the Net Promoter Score question: 0 to 10, from "Not likely at all" to
"Extremely likely". `min`, `max`, `step` and `labels` make it any opinion scale.

- Each number is as wide as a finger needs; on a phone the row wraps into two.
- At a desk: a digit picks (1 then 0 picks 10), arrows move, Enter sends.
- The answer is the number, as the result of the step.

The reference:
[.justai/expert/reference/form-net-promote-score.md](https://github.com/fnetai/form-net-promote-score/blob/main/.justai/expert/reference/form-net-promote-score.md).
