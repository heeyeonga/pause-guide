const gallery = document.querySelector('.room-gallery');
const bedroom = gallery?.querySelector('a[href="assets/home/gallery/bedroom-1600.webp"]')?.closest('li');
const locale = document.documentElement.lang;

if (bedroom) {
  for (const name of ['living', 'vanity']) {
    gallery.querySelector(`a[href="assets/home/gallery/${name}-1600.webp"]`)?.closest('li')?.remove();
  }

  const captions = {
    ko: ['방 1 · 퀸 침대 2개', '방 2 · 침대 1개', '방 3 · 다다미'],
    en: ['Room 1 · 2 queen beds', 'Room 2 · 1 bed', 'Room 3 · Tatami'],
    'zh-Hans': ['房间 1 · 2 张大床', '房间 2 · 1 张床', '房间 3 · 榻榻米'],
    ja: ['部屋 1 · クイーンベッド2台', '部屋 2 · ベッド1台', '部屋 3 · 畳'],
  }[locale] ?? ['Room 1 · 2 queen beds', 'Room 2 · 1 bed', 'Room 3 · Tatami'];

  function setRoomPhoto(item, number, caption) {
    const link = item.querySelector('a');
    const image = link.querySelector('img');
    const label = link.querySelector('.room-gallery-caption');
    const arrow = document.createElement('span');
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '↗';

    link.href = `assets/home/gallery/room${number}-1600.webp`;
    image.src = `assets/home/gallery/room${number}-720.webp`;
    label.replaceChildren(document.createTextNode(caption), arrow);
  }

  setRoomPhoto(bedroom, 1, captions[0]);
  let previous = bedroom;
  for (const number of [2, 3]) {
    const item = bedroom.cloneNode(true);
    setRoomPhoto(item, number, captions[number - 1]);
    previous.after(item);
    previous = item;
  }
}

const roomLinks = [...(gallery?.querySelectorAll('a') ?? [])]
  .map((link) => ({ link, number: Number(/^assets\/home\/gallery\/room([1-3])-1600\.webp$/.exec(link.getAttribute('href') ?? '')?.[1]) }))
  .filter(({ number }) => number);

if (roomLinks.length) {
  const labels = {
    ko: { rooms: ['방 1', '방 2', '방 3'], close: '사진 닫기', previous: '이전 사진', next: '다음 사진' },
    en: { rooms: ['Room 1', 'Room 2', 'Room 3'], close: 'Close photos', previous: 'Previous photo', next: 'Next photo' },
    'zh-Hans': { rooms: ['房间 1', '房间 2', '房间 3'], close: '关闭照片', previous: '上一张照片', next: '下一张照片' },
    ja: { rooms: ['部屋 1', '部屋 2', '部屋 3'], close: '写真を閉じる', previous: '前の写真', next: '次の写真' },
  }[locale] ?? { rooms: ['Room 1', 'Room 2', 'Room 3'], close: 'Close photos', previous: 'Previous photo', next: 'Next photo' };

  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = 'assets/css/room-gallery.css';
  document.head.append(stylesheet);

  const dialog = document.createElement('dialog');
  dialog.className = 'room-lightbox';
  dialog.innerHTML = `
    <div class="room-lightbox-header">
      <strong class="room-lightbox-title"></strong>
      <button class="room-lightbox-close" type="button" aria-label="${labels.close}">×</button>
    </div>
    <div class="room-lightbox-stage">
      <img class="room-lightbox-photo" alt="">
      <button class="room-lightbox-previous" type="button" aria-label="${labels.previous}">‹</button>
      <button class="room-lightbox-next" type="button" aria-label="${labels.next}">›</button>
    </div>
    <div class="room-lightbox-counter" aria-live="polite"></div>
  `;
  document.body.append(dialog);

  const photo = dialog.querySelector('.room-lightbox-photo');
  const title = dialog.querySelector('.room-lightbox-title');
  const counter = dialog.querySelector('.room-lightbox-counter');
  const previous = dialog.querySelector('.room-lightbox-previous');
  const next = dialog.querySelector('.room-lightbox-next');
  const slides = [1, 2, 3];
  let room = 1;
  let position = 0;
  let opener;

  function photoPath(number, index) {
    return `assets/home/gallery/room${number}${index ? `-${index + 1}` : ''}-1600.webp`;
  }

  function showPhoto(index) {
    position = Math.max(0, Math.min(index, slides.length - 1));
    const roomTitle = labels.rooms[room - 1];
    photo.src = photoPath(room, position);
    photo.alt = `${roomTitle} · ${position + 1} / ${slides.length}`;
    counter.textContent = `${position + 1} / ${slides.length}`;
    previous.disabled = position === 0;
    next.disabled = position === slides.length - 1;

    if (position < slides.length - 1) {
      const preload = new Image();
      preload.src = photoPath(room, position + 1);
    }
  }

  for (const { link, number } of roomLinks) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (typeof dialog.showModal !== 'function') return;
      event.preventDefault();
      room = number;
      opener = link;
      title.textContent = labels.rooms[room - 1];
      dialog.setAttribute('aria-label', labels.rooms[room - 1]);
      showPhoto(0);
      dialog.showModal();
      document.body.classList.add('room-lightbox-open');
      dialog.querySelector('.room-lightbox-close').focus();
    });
  }

  previous.addEventListener('click', () => showPhoto(position - 1));
  next.addEventListener('click', () => showPhoto(position + 1));
  dialog.querySelector('.room-lightbox-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    document.body.classList.remove('room-lightbox-open');
    opener?.focus();
  });
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showPhoto(position + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });

  let touchStart;
  dialog.querySelector('.room-lightbox-stage').addEventListener('touchstart', (event) => {
    if (event.touches.length === 1) touchStart = { x: event.touches[0].clientX, y: event.touches[0].clientY };
  }, { passive: true });
  dialog.querySelector('.room-lightbox-stage').addEventListener('touchend', (event) => {
    if (!touchStart || event.changedTouches.length !== 1) return;
    const deltaX = event.changedTouches[0].clientX - touchStart.x;
    const deltaY = event.changedTouches[0].clientY - touchStart.y;
    touchStart = undefined;
    if (Math.abs(deltaX) > 50 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
      showPhoto(position + (deltaX < 0 ? 1 : -1));
    }
  }, { passive: true });
}
