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

const wifi = document.querySelector('.wifi-credentials');
if (wifi) {
  const credentials = {"five":"SK_WiFiGIGABE3C_5G","twoFour":"SK_WiFiGIGABE3C_2.4G","password":"IAP17@5217"};
  wifi.querySelectorAll('[data-wifi-value]').forEach(value => {
    value.textContent = credentials[value.dataset.wifiValue];
  });
  wifi.querySelectorAll('[data-wifi-copy]').forEach(button => {
    button.dataset.copy = credentials[button.dataset.wifiCopy];
  });
  wifi.hidden = false;
}

document.querySelectorAll('button[data-copy]').forEach(button => {
  button.addEventListener('click', async () => {
    const area = button.closest('.address-block, .wifi-connect');
    const status = area?.querySelector('[role="status"]');
    if (!status) return;
    const copiedMessage = area.dataset.copied ?? document.body.dataset.copied;
    const copyError = area.dataset.copyError ?? document.body.dataset.copyError;
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      status.textContent = copiedMessage;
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
      status.textContent = copied ? copiedMessage : copyError;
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
