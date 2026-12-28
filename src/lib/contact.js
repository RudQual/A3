const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** One message per field that is wrong; an empty object means the form can be sent. */
export function validate({ name, email, message }) {
  const errors = {};
  if (name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!EMAIL.test(email.trim())) errors.email = 'Please enter a valid email address.';
  if (message.trim().length < 10) errors.message = 'Please write at least 10 characters.';
  return errors;
}

/**
 * Send the form as JSON to the address from the settings.
 * Throws when it was not accepted, so the page never says "sent" when it wasn't.
 */
export async function sendMessage(endpoint, form, fetchFn = fetch) {
  const response = await fetchFn(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ name: form.name.trim(), email: form.email.trim(), message: form.message.trim() }),
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error(`The form service answered ${response.status}`);
}
