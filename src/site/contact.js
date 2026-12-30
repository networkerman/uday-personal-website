// The contact form. It sends to the same address as before: VITE_CONTACT_WEBHOOK_URL,
// and when that isn't set or doesn't answer, it opens the visitor's own email app.
const HOOK = import.meta.env.VITE_CONTACT_WEBHOOK_URL || '';
const EMAIL = 'networker.udayan@gmail.com';
const form = document.getElementById('contact-form');
const note = document.getElementById('contact-note');
const button = form.querySelector('button');

async function deliver(data) {
  if (!HOOK) return false;
  try {
    const res = await fetch(HOOK, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, submittedAt: new Date().toISOString() }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, v.trim()]));
  const empty = Object.keys(data).find((k) => !data[k]);
  if (empty) {
    form.elements[empty].value = '';
    form.reportValidity();
    return;
  }
  button.disabled = true;
  button.textContent = 'Sending';
  note.textContent = '';
  const sent = await deliver(data);
  button.disabled = false;
  button.textContent = 'Send message';
  if (sent) {
    form.reset();
    note.textContent = 'Sent. Thanks for writing, I’ll get back to you soon.';
    return;
  }
  // Not delivered: hand over to the visitor's email app and keep what they typed.
  const body = `${data.message}\n\n${data.name}\n${data.email}`;
  window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;
  note.textContent = `One more step: send the email that just opened. If nothing opened, write to ${EMAIL}.`;
});
