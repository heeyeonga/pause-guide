const currentLanguage = document.querySelector('[data-site-language][aria-current="page"]');
if (currentLanguage) {
  try {
    localStorage.setItem('pause-2f-language', currentLanguage.dataset.siteLanguage);
  } catch {
    // A local file or private browser may disable storage.
  }
}

document.querySelectorAll('.language-options [data-site-language]').forEach(link => {
  link.addEventListener('click', () => {
    const url = new URL(link.href);
    url.hash = location.hash;
    link.href = url.href;
  });
});

document.querySelectorAll('button[data-copy]').forEach(button => {
  button.addEventListener('click', async () => {
    const area = button.closest('.address-block');
    const status = area?.querySelector('[role="status"]');
    if (!status) return;
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      status.textContent = document.body.dataset.copied;
    } catch {
      const field = document.createElement('textarea');
      field.value = button.dataset.copy;
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.append(field);
      field.select();
      let copied = false;
      try { copied = document.execCommand('copy'); } catch {}
      field.remove();
      button.focus();
      status.textContent = copied ? document.body.dataset.copied : document.body.dataset.copyError;
    }
  });
});

const heating = document.querySelector('details#heating');
if (heating) {
  const openLinkedHeating = () => {
    if (location.hash === '#heating') heating.open = true;
  };
  openLinkedHeating();
  window.addEventListener('hashchange', openLinkedHeating);
}

const heatDialog = document.querySelector('.heat-dialog');
const heatLink = document.querySelector('[data-zoom]');
if (heatLink && heatDialog?.showModal) {
  heatLink.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    heatDialog.querySelector('img').src = heatLink.href;
    heatDialog.showModal();
  });
}
