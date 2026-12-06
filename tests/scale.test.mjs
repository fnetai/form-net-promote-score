// Run with: frun test   (after fnode build)
import { test } from 'node:test';
import assert from 'node:assert/strict';

import { React, lib, draw, act } from './env.mjs';

const Form = lib.default;
const h = React.createElement;

const q = (selector) => document.querySelector(selector);
const all = (selector) => [...document.querySelectorAll(selector)];
const numbers = () => all('[data-option]');
const number = (n) => numbers().find(element => element.textContent === String(n));
const click = (element) => act(async () => { element.dispatchEvent(new window.MouseEvent('click', { bubbles: true })); });
const key = (element, name) => act(async () => {
  element.dispatchEvent(new window.KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true }));
});
const ok = () => click(q('.asya-button'));
const picked = () => numbers().filter(element => element.getAttribute('aria-checked') === 'true').map(element => element.textContent);

async function show(input, more = {}) {
  const answers = [];
  const screen = await draw(h(Form, { title: 'Q', input, actionAnswer: (value) => answers.push(value), ...more }));
  return { answers, screen };
}

test('as it comes: 0 to 10, with the words of the Net Promoter Score under the ends', async () => {
  const { answers, screen } = await show(undefined);

  assert.deepEqual(numbers().map(element => element.textContent), ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10']);
  assert.equal(q('[role="radiogroup"]') !== null, true);
  assert.deepEqual(all('.asya-label').map(element => element.textContent), ['0 · Not likely at all', '10 · Extremely likely']);
  assert.equal(number(0).getAttribute('aria-label'), '0, Not likely at all');
  assert.equal(number(10).getAttribute('aria-label'), '10, Extremely likely');

  await click(number(9));
  assert.deepEqual(picked(), ['9']);
  await ok();
  assert.deepEqual(answers, [9], 'the answer is a number');
  await screen.remove();
});

test('other ends and other words: any opinion scale', async () => {
  const { answers, screen } = await show({ min: 1, max: 5, labels: { low: 'Not at all', high: 'Very much' } });
  assert.deepEqual(numbers().map(element => element.textContent), ['1', '2', '3', '4', '5']);
  assert.deepEqual(all('.asya-label').map(element => element.textContent), ['1 · Not at all', '5 · Very much']);
  await click(number(4));
  await ok();
  assert.deepEqual(answers, [4]);
  await screen.remove();

  const plain = await show({ min: 0, max: 100, step: 25, labels: false });
  assert.deepEqual(numbers().map(element => element.textContent), ['0', '25', '50', '75', '100']);
  assert.equal(all('.asya-label').length, 0);
  await plain.screen.remove();
});

test('the value to start with, and required', async () => {
  let { answers, screen } = await show({ value: 7 });
  assert.deepEqual(picked(), ['7']);
  await ok();
  assert.deepEqual(answers, [7]);
  await screen.remove();

  ({ answers, screen } = await show({ required: true }));
  await ok();
  assert.equal(q('.asya-message').textContent, 'Please fill this in.');
  await click(number(0));
  await ok();
  assert.deepEqual(answers, [0], '0 is an answer');
  await screen.remove();

  ({ answers, screen } = await show({}));
  await ok();
  assert.deepEqual(answers, [undefined], 'not required: no number is sent as no answer');
  await screen.remove();
});

test('the keyboard: a digit picks, two digits make 10, arrows move and pick, Enter sends', async () => {
  const { answers, screen } = await show({});

  await key(numbers()[0], '7');
  assert.deepEqual(picked(), ['7']);
  assert.equal(document.activeElement, number(7));

  await key(number(7), '1');
  await key(number(1), '0');
  assert.deepEqual(picked(), ['10']);

  await key(number(10), 'ArrowLeft');
  assert.deepEqual(picked(), ['9']);
  await key(number(9), 'ArrowRight');
  await key(number(10), 'ArrowRight');
  assert.deepEqual(picked(), ['10'], 'it stops at the end');

  await key(number(10), 'Enter');
  assert.deepEqual(answers, [10]);
  await screen.remove();
});

test('one number takes Tab: the picked one, or the first', async () => {
  const { screen } = await show({});
  assert.equal(numbers().filter(element => element.tabIndex === 0).length, 1);
  assert.equal(numbers()[0].tabIndex, 0);
  await click(number(6));
  assert.equal(number(6).tabIndex, 0);
  assert.equal(numbers()[0].tabIndex, -1);
  await screen.remove();
});

test('advance: picking a number sends it at once', async () => {
  const { answers, screen } = await show({ advance: true });
  await click(number(8));
  assert.deepEqual(answers, [8]);
  await screen.remove();
});

test('each number gets the width of a finger, and the row wraps', async () => {
  const { screen } = await show({});
  assert.equal(q('[role="radiogroup"]').style.gridTemplateColumns, 'repeat(auto-fit, minmax(2.75rem, 1fr))');
  await screen.remove();
});

test('without actionAnswer sending says the step is done; onChange hears each pick', async () => {
  const calls = [];
  const heard = [];
  const screen = await draw(h(Form, { title: 'Q', input: { onChange: (change) => heard.push(change.value) }, actionClick: () => calls.push('done') }));
  await click(number(3));
  await ok();
  assert.deepEqual(heard, [3]);
  assert.deepEqual(calls, ['done']);
  await screen.remove();
});
