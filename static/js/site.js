document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('[data-lead-form]');
  if (!form) return;
  const startedAt = Date.now();
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const status = form.querySelector('.form-status');
    if (!form.checkValidity()) return form.reportValidity();
    status.textContent = 'Изпращане…';
    const body = Object.fromEntries(new FormData(form));
    body.consent = form.querySelector('[name="consent"]').checked;
    body.startedAt = startedAt;
    try {
      const response = await fetch('/api/lead', {method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Неуспешно изпращане.');
      form.reset(); status.textContent = data.message;
    } catch (error) { status.textContent = error.message || 'Неуспешно изпращане.'; }
  });
});
