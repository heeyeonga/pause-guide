document.addEventListener('click', (event) => {
  const languageLink = event.target.closest('a[data-site-language]');
  if (!languageLink) return;
  try { localStorage.setItem('pause-1f-language', languageLink.dataset.siteLanguage); } catch (_) {}
});

for (const button of document.querySelectorAll('.wifi-info .copy-button, .delivery-app-address .copy-button')) button.hidden = false;

document.addEventListener('click', async (event) => {
  const button = event.target.closest('.copy-button');
  if (!button) return;

  const original = button.innerHTML;
  const isHeroAddress = Boolean(button.closest('.hero-mobile-address'));
  const value = button.dataset.copy || button.closest('.copy-field')?.querySelector('.copy-value')?.textContent?.trim();
  if (!value) return;
  const section = button.closest('.address-block, .hero-panel, .wifi-info, .delivery-app-address');
  const status = section?.querySelector('.copy-status, .hero-copy-status');

  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
    } else {
      const field = document.createElement('textarea');
      field.value = value;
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
