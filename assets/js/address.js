for (const button of document.querySelectorAll('.copy-button')) {
  const value = button.closest('.copy-address').querySelector('.address-value');
  const group = button.closest('.copy-addresses');
  const status = group.querySelector('.copy-status');
  button.hidden = false;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(value.textContent.trim());
      status.textContent = group.dataset.copied;
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(value);
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = group.dataset.copyManual;
    }
  });
}
