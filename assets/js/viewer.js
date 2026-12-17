const opener = document.getElementById('open-zoom');
const original = document.getElementById('guide-image');
const error = document.getElementById('image-error');
const dialog = document.getElementById('zoom-dialog');
const scroll = document.getElementById('zoom-scroll');
const enlarged = document.getElementById('zoom-image');
const decrease = document.getElementById('zoom-out');
const increase = document.getElementById('zoom-in');
const percent = document.getElementById('zoom-percent');
const backToGuide = document.getElementById('back-to-guide');
let zoom = 150;

if (backToGuide && document.referrer && history.length > 1) {
  const previous = new URL(document.referrer);
  const guestGuide = new URL(backToGuide.href);
  if (previous.origin === guestGuide.origin && previous.pathname === guestGuide.pathname) {
    backToGuide.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      history.back();
    });
  }
}

function displayImageError() {
  opener.hidden = true;
  error.hidden = false;
}

original.addEventListener('error', displayImageError);
if (original.complete && original.naturalWidth === 0) displayImageError();

function setZoom(amount, keepPosition) {
  const factor = amount / zoom;
  const centerX = scroll.scrollLeft + scroll.clientWidth / 2;
  const centerY = scroll.scrollTop + scroll.clientHeight / 2;
  zoom = amount;
  enlarged.style.width = `${zoom}%`;
  percent.textContent = `${zoom}%`;
  decrease.disabled = zoom <= 100;
  increase.disabled = zoom >= 300;
  if (keepPosition) {
    scroll.scrollLeft = centerX * factor - scroll.clientWidth / 2;
    scroll.scrollTop = centerY * factor - scroll.clientHeight / 2;
  } else {
    scroll.scrollLeft = 0;
    scroll.scrollTop = 0;
  }
}

opener.addEventListener('click', (event) => {
  if (!dialog.showModal || !original.naturalWidth || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  enlarged.src = original.currentSrc || original.src;
  dialog.showModal();
  setZoom(150, false);
});

decrease.addEventListener('click', () => setZoom(zoom - 50, true));
increase.addEventListener('click', () => setZoom(zoom + 50, true));

dialog.addEventListener('close', () => opener.focus({ preventScroll: true }));
