document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('[data-lead-form]');
  if (!form) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const status = form.querySelector('.form-status');
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    status.textContent = 'Формата е само интерфейс на този етап и не изпраща данни.';
  });
});
