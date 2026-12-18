const gallery = document.querySelector('.room-gallery');
const bedroom = gallery?.querySelector('a[href="assets/home/gallery/bedroom-1600.webp"]')?.closest('li');

if (bedroom) {
  for (const name of ['living', 'vanity']) {
    gallery.querySelector(`a[href="assets/home/gallery/${name}-1600.webp"]`)?.closest('li')?.remove();
  }

  const captions = {
    ko: ['방 1 · 퀸 침대 2개', '방 2 · 침대 1개', '방 3 · 다다미'],
    en: ['Room 1 · 2 queen beds', 'Room 2 · 1 bed', 'Room 3 · Tatami'],
    'zh-Hans': ['房间 1 · 2 张大床', '房间 2 · 1 张床', '房间 3 · 榻榻米'],
    ja: ['部屋 1 · クイーンベッド2台', '部屋 2 · ベッド1台', '部屋 3 · 畳'],
  }[document.documentElement.lang] ?? ['Room 1 · 2 queen beds', 'Room 2 · 1 bed', 'Room 3 · Tatami'];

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
