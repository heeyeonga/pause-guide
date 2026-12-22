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
    const area = button.closest('.address-block, .wifi-connect, .delivery-app-address');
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

const facilities = document.querySelector('#facilities');
if (facilities) {
  const openLinkedFacility = () => {
    const guide = document.getElementById(location.hash.slice(1));
    if (!(guide instanceof HTMLDetailsElement) || !facilities.contains(guide)) return;
    const parent = guide.parentElement.closest('details');
    if (parent && facilities.contains(parent)) parent.open = true;
    guide.open = true;
  };
  openLinkedFacility();
  window.addEventListener('hashchange', openLinkedFacility);
}

const heatDialog = document.querySelector('.heat-dialog');
if (heatDialog?.showModal) {
  const zoomImage = heatDialog.querySelector('img');
  facilities?.querySelectorAll('[data-zoom]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      zoomImage.alt = link.querySelector('img').alt;
      zoomImage.src = link.href;
      heatDialog.showModal();
    });
  });
}
