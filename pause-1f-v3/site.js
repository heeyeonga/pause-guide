document.addEventListener('click', (event) => {
  const languageLink = event.target.closest('a[data-site-language]');
  if (!languageLink) return;
  try { localStorage.setItem('pause-1f-language', languageLink.dataset.siteLanguage); } catch (_) {}
});

document.addEventListener('click', async (event) => {
  const button = event.target.closest('.copy-button');
  if (!button) return;

  const original = button.innerHTML;
  const isHeroAddress = Boolean(button.closest('.hero-mobile-address'));
  const section = button.closest('.address-block, .hero-panel');
  const status = section?.querySelector('.copy-status, .hero-copy-status');

  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(button.dataset.copy);
    } else {
      const field = document.createElement('textarea');
      field.value = button.dataset.copy;
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.append(field);
      field.select();
      const copied = document.execCommand('copy');
      field.remove();
      if (!copied) throw new Error('Copy failed');
    }
    if (!isHeroAddress) button.textContent = document.body.dataset.copied;
    if (status) status.textContent = document.body.dataset.copied;
    window.setTimeout(() => {
      button.innerHTML = original;
      if (isHeroAddress && status) status.textContent = '';
    }, 2200);
  } catch {
    if (status) status.textContent = document.body.dataset.copyError;
  }
});
