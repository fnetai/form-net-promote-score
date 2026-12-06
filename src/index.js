import React from "react";
import Layout from "@fnet/react-layout-asya";

/**
 * A question that is answered with a number on a scale: how likely, how much, how good,
 * from one end to the other.
 *
 * It is the frame (@fnet/react-layout-asya) with a row of numbers in it. As it comes it is
 * the Net Promoter Score question: 0 to 10, from "Not likely at all" to "Extremely likely".
 * With other ends and other words it is any opinion scale. What is about the scale is under
 * `input`:
 *
 *   min, max     the two ends (0 and 10 unless given)
 *   step         the distance between two numbers (1 unless given)
 *   labels       { low, high }: the words under the two ends; false for none
 *   value        the number that is picked to start with
 *   required     true: nothing picked cannot be sent
 *   advance      true: picking a number sends it at once
 *   messages     the words to say, for another language
 *
 * The answer is the number.
 */

const LABELS = { low: 'Not likely at all', high: 'Extremely likely' };

export default (props) => {
  const input = props.input || {};

  const min = Number.isFinite(Number(input.min)) ? Number(input.min) : 0;
  const max = Number.isFinite(Number(input.max)) ? Number(input.max) : 10;
  const step = Number(input.step) > 0 ? Number(input.step) : 1;

  // The numbers of the scale. At most 21 of them: more would not fit a hand.
  const numbers = React.useMemo(() => {
    const list = [];
    for (let n = min; n <= max && list.length < 21; n = Number((n + step).toFixed(10))) list.push(n);
    return list;
  }, [min, max, step]);

  const labels = input.labels === false ? null : { ...LABELS, ...input.labels };

  const [value, setValue] = React.useState(numbers.includes(Number(input.value)) && input.value !== null && input.value !== '' ? Number(input.value) : undefined);

  const send = (answer) => {
    if (typeof props.actionAnswer === 'function') props.actionAnswer(answer);
    else props.actionClick?.();
  };

  const pick = (number) => {
    setValue(number);
    input.onChange?.({ value: number });
    if (input.advance === true) send(number);
  };

  // Where the keyboard is: one number takes Tab, the picked one or else the first.
  const group = React.useRef(null);
  const tabStop = value === undefined ? 0 : numbers.indexOf(value);
  const focusNumber = (index) => group.current?.querySelectorAll('[data-option]')[index]?.focus();

  // What was typed so far, to pick 10 by typing 1 and then 0.
  const typed = React.useRef({ text: '', at: 0 });

  const onKeyDown = (event) => {
    const at = [...(group.current?.querySelectorAll('[data-option]') || [])].indexOf(event.target);
    if (at === -1) return;

    if (event.key === 'ArrowRight' || event.key === 'ArrowUp' || event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      event.preventDefault();
      const to = Math.min(numbers.length - 1, Math.max(0, at + (event.key === 'ArrowRight' || event.key === 'ArrowUp' ? 1 : -1)));
      focusNumber(to);
      pick(numbers[to]);
      return;
    }

    if (event.key === ' ' || (event.key === 'Enter' && value !== numbers[at])) {
      event.preventDefault();
      pick(numbers[at]);
      return;
    }

    // A digit picks its number; two digits typed quickly pick the number they make.
    if (/^\d$/.test(event.key) && !event.ctrlKey && !event.metaKey && !event.altKey) {
      const now = Date.now();
      const text = now - typed.current.at < 800 ? typed.current.text + event.key : event.key;
      const index = numbers.indexOf(Number(text)) !== -1 ? numbers.indexOf(Number(text)) : numbers.indexOf(Number(event.key));
      typed.current = { text: numbers.indexOf(Number(text)) !== -1 ? text : event.key, at: now };
      if (index !== -1) {
        event.preventDefault();
        focusNumber(index);
        pick(numbers[index]);
      }
    }
  };

  return (
    <Layout
      {...props}
      answer={{ value, required: input.required === true, messages: input.messages, hint: input.hint }}
      actionAnswer={send}
    >
      <div
        ref={group}
        role="radiogroup"
        aria-label={typeof props.title === 'string' ? props.title : undefined}
        onKeyDown={onKeyDown}
        // As many in a row as fit with a finger's width each; the rest goes to the next row.
        style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(2.75rem, 1fr))', gap: '0.375rem', inlineSize: '100%' }}
      >
        {numbers.map((number, index) => (
          <div
            key={number}
            data-option=""
            className="asya-option"
            role="radio"
            aria-checked={value === number}
            aria-label={labels && (index === 0 || index === numbers.length - 1) ? `${number}, ${index === 0 ? labels.low : labels.high}` : String(number)}
            tabIndex={index === tabStop ? 0 : -1}
            onClick={() => pick(number)}
            style={{ justifyContent: 'center', padding: '0.5rem 0', fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}
          >
            {number}
          </div>
        ))}
      </div>

      {labels && (
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', marginTop: '0.5rem' }}>
          {/* Each with its number: on a narrow screen the row wraps, and the last number is
              then not at the end of a line. */}
          <span className="asya-label" style={{ margin: 0, fontWeight: 400 }}>{numbers[0]} · {labels.low}</span>
          <span className="asya-label" style={{ margin: 0, fontWeight: 400, textAlign: 'end' }}>{numbers[numbers.length - 1]} · {labels.high}</span>
        </div>
      )}
    </Layout>
  );
};
