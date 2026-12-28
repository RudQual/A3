import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sendMessage, validate } from '../src/lib/contact.js';

const form = { name: ' Asha ', email: 'asha@example.com', message: 'I would like to help.' };

test('accepts a complete form', () => {
  assert.deepEqual(validate(form), {});
});

test('names every field that is wrong', () => {
  assert.deepEqual(Object.keys(validate({ name: ' ', email: 'asha@', message: 'Hi' })), ['name', 'email', 'message']);
});

test('sends trimmed JSON', async () => {
  let call;
  await sendMessage('https://forms.example/x', form, async (url, options) => { call = { url, ...options }; return { ok: true }; });
  assert.equal(call.url, 'https://forms.example/x');
  assert.equal(call.method, 'POST');
  assert.equal(JSON.parse(call.body).name, 'Asha');
});

test('a refused message is an error, not a success', async () => {
  await assert.rejects(sendMessage('https://forms.example/x', form, async () => ({ ok: false, status: 500 })), /500/);
});
