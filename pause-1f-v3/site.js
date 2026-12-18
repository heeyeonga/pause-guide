document.addEventListener('click', async (event) => {
  const button = event.target.closest('.copy-button');
  if (!button) return;

  const original = button.textContent;
  const section = button.closest('.address-block, .wifi-info');
  const status = section?.querySelector('.copy-status');

  try {
    await navigator.clipboard.writeText(button.dataset.copy);
    button.textContent = document.body.dataset.copied;
    if (status) status.textContent = document.body.dataset.copied;
    window.setTimeout(() => { button.textContent = original; }, 2200);
  } catch {
    if (status) status.textContent = document.body.dataset.copyError;
  }
});
