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

const tourLink = document.querySelector('.room-tour-link');
const overviewTitles = { ko: '전경', en: 'Overview', 'zh-Hans': '全景', ja: '全景' };
const diningTitles = { ko: '다이닝', en: 'Dining', 'zh-Hans': '餐厅', ja: 'ダイニング' };
const photoCountLabels = {
  ko: (count) => `사진 ${count}장 보기`,
  en: (count) => `View ${count} photos`,
  'zh-Hans': (count) => `查看 ${count} 张照片`,
  ja: (count) => `写真${count}枚を見る`,
};
function showPhotoCount(link, count) {
  const action = link.querySelector('.room-tour-caption > span');
  if (!action) return;
  const arrow = action.querySelector('[aria-hidden="true"]');
  const label = (photoCountLabels[locale] ?? photoCountLabels.en)(count);
  action.replaceChildren(document.createTextNode(`${label} `), ...(arrow ? [arrow] : []));
}
let diningLink;

if (tourLink && gallery) {
  const tourImage = tourLink.querySelector('img');
  const tourTitle = tourLink.querySelector('.room-tour-caption strong');
  if (tourImage && tourTitle) {
    tourLink.href = 'assets/home/gallery/overview-v2-1-1600.webp';
    tourImage.src = 'assets/home/gallery/overview-v2-1-800.webp';
    tourImage.srcset = 'assets/home/gallery/overview-v2-1-800.webp 800w, assets/home/gallery/overview-v2-1-1600.webp 1600w';
    tourTitle.textContent = overviewTitles[locale] ?? overviewTitles.en;
    showPhotoCount(tourLink, 4);
  }

  diningLink = tourLink.cloneNode(true);
  diningLink.classList.add('room-tour-dining');
  diningLink.href = 'assets/home/gallery/dining-v3-1-1600.webp';
  const diningImage = diningLink.querySelector('img');
  diningImage.src = 'assets/home/gallery/dining-v3-1-800.webp';
  diningImage.srcset = 'assets/home/gallery/dining-v3-1-800.webp 800w, assets/home/gallery/dining-v3-1-1600.webp 1600w';
  diningLink.querySelector('.room-tour-caption strong').textContent = diningTitles[locale] ?? diningTitles.en;
  showPhotoCount(diningLink, 5);
  tourLink.after(diningLink);
}

const roomLinks = [...(gallery?.querySelectorAll('a') ?? [])]
  .map((link) => ({ link, number: Number(/^assets\/home\/gallery\/room([1-3])-1600\.webp$/.exec(link.getAttribute('href') ?? '')?.[1]) }))
  .filter(({ number }) => number);

const spaceLinks = [
  ...(diningLink ? [{ link: diningLink, space: 'dining' }] : []),
  ...roomLinks.map(({ link, number }) => ({ link, space: `room${number}` })),
  ...['kitchen', 'bathroom', 'laundry'].flatMap((space) => {
    const link = gallery?.querySelector(`a[href="assets/home/gallery/${space}-1600.webp"]`);
    return link ? [{ link, space }] : [];
  }),
  ...(tourLink ? [{ link: tourLink, space: 'overview' }] : []),
];

if (spaceLinks.length) {
  const translations = {
    ko: {
      close: '사진 닫기', previous: '이전 사진', next: '다음 사진', amenities: '주요 시설·물품',
      spaces: {
        overview: { title: '전경', items: [] },
        room1: { title: '방 1', items: ['퀸 침대 2개', '서랍장'] },
        room2: { title: '방 2', items: ['침대 1개', '에어컨', '침대 옆 선반'] },
        room3: { title: '방 3', items: ['다다미', '소파', '테이블', 'TV', '에어컨'] },
        dining: { title: '다이닝', items: ['식탁', '의자', '천장 선풍기'] },
        kitchen: { title: '주방', items: ['냉장·냉동고', '전자레인지', '전기주전자', '인덕션', '싱크대', '냄비'] },
        bathroom: { title: '욕실', items: ['샤워기', '세면대', '거울', '샤워용품'] },
        laundry: { title: '세탁 공간', items: ['세탁기', '건조기'] },
      },
    },
    en: {
      close: 'Close photos', previous: 'Previous photo', next: 'Next photo', amenities: 'Main amenities',
      spaces: {
        overview: { title: 'Overview', items: [] },
        room1: { title: 'Room 1', items: ['2 queen beds', 'Chest of drawers'] },
        room2: { title: 'Room 2', items: ['1 bed', 'Air conditioner', 'Bedside shelf'] },
        room3: { title: 'Room 3', items: ['Tatami', 'Sofa', 'Table', 'TV', 'Air conditioner'] },
        dining: { title: 'Dining', items: ['Dining table', 'Chairs', 'Ceiling fan'] },
        kitchen: { title: 'Kitchen', items: ['Fridge and freezer', 'Microwave', 'Electric kettle', 'Induction hob', 'Sink', 'Cooking pot'] },
        bathroom: { title: 'Bathroom', items: ['Shower', 'Sink', 'Mirror', 'Shower toiletries'] },
        laundry: { title: 'Laundry', items: ['Washing machine', 'Dryer'] },
      },
    },
    'zh-Hans': {
      close: '关闭照片', previous: '上一张照片', next: '下一张照片', amenities: '主要设施与用品',
      spaces: {
        overview: { title: '全景', items: [] },
        room1: { title: '房间 1', items: ['2 张大床', '抽屉柜'] },
        room2: { title: '房间 2', items: ['1 张床', '空调', '床边置物架'] },
        room3: { title: '房间 3', items: ['榻榻米', '沙发', '茶几', '电视', '空调'] },
        dining: { title: '餐厅', items: ['餐桌', '椅子', '吊扇'] },
        kitchen: { title: '厨房', items: ['冰箱与冷冻室', '微波炉', '电热水壶', '电磁炉', '水槽', '锅'] },
        bathroom: { title: '浴室', items: ['淋浴设备', '洗手池', '镜子', '洗浴用品'] },
        laundry: { title: '洗衣区', items: ['洗衣机', '烘干机'] },
      },
    },
    ja: {
      close: '写真を閉じる', previous: '前の写真', next: '次の写真', amenities: '主な設備・備品',
      spaces: {
        overview: { title: '全景', items: [] },
        room1: { title: '部屋 1', items: ['クイーンベッド2台', 'チェスト'] },
        room2: { title: '部屋 2', items: ['ベッド1台', 'エアコン', 'ベッド横の棚'] },
        room3: { title: '部屋 3', items: ['畳', 'ソファ', 'テーブル', 'テレビ', 'エアコン'] },
        dining: { title: 'ダイニング', items: ['ダイニングテーブル', '椅子', 'シーリングファン'] },
        kitchen: { title: 'キッチン', items: ['冷蔵庫・冷凍室', '電子レンジ', '電気ケトル', 'IHコンロ', 'シンク', '鍋'] },
        bathroom: { title: 'バスルーム', items: ['シャワー', '洗面台', '鏡', 'シャワー用品'] },
        laundry: { title: 'ランドリー', items: ['洗濯機', '乾燥機'] },
      },
    },
  };
  const copy = translations[locale] ?? translations.en;
  const roomPhotos = (number) => [
    `assets/home/gallery/room${number}-1600.webp`,
    `assets/home/gallery/room${number}-2-1600.webp`,
    `assets/home/gallery/room${number}-3-1600.webp`,
  ];
  const photos = {
    room1: roomPhotos(1), room2: roomPhotos(2), room3: roomPhotos(3),
    overview: [
      'assets/home/gallery/overview-v2-1-1600.webp',
      'assets/home/gallery/dining-v2-1-1600.webp',
      'assets/home/gallery/overview-3-1600.webp',
      'assets/home/gallery/overview-2-1600.webp',
    ],
    dining: Array.from({ length: 5 }, (_, index) => `assets/home/gallery/dining-v3-${index + 1}-1600.webp`),
    kitchen: [
      'assets/home/gallery/kitchen-1600.webp',
      'assets/home/gallery/kitchen-2-1600.webp',
      'assets/home/gallery/kitchen-3-1600.webp',
    ],
    bathroom: [
      'assets/home/gallery/bathroom-1600.webp',
      'assets/home/gallery/bathroom-2-1600.webp',
      'assets/home/gallery/bathroom-3-1600.webp',
    ],
    laundry: ['assets/home/gallery/laundry-1600.webp'],
  };

  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = 'assets/css/room-gallery.css';
  document.head.append(stylesheet);

  const dialog = document.createElement('dialog');
  dialog.className = 'room-lightbox';
  dialog.innerHTML = `
    <div class="room-lightbox-header">
      <strong class="room-lightbox-title"></strong>
      <button class="room-lightbox-close" type="button" aria-label="${copy.close}">×</button>
    </div>
    <div class="room-lightbox-content">
      <div class="room-lightbox-stage">
        <img class="room-lightbox-photo" alt="">
        <button class="room-lightbox-previous" type="button" aria-label="${copy.previous}">‹</button>
        <button class="room-lightbox-next" type="button" aria-label="${copy.next}">›</button>
      </div>
      <div class="room-lightbox-counter" aria-live="polite"></div>
      <section class="room-lightbox-amenities">
        <h2 class="room-lightbox-amenities-title">${copy.amenities}</h2>
        <ul class="room-lightbox-amenities-list"></ul>
      </section>
    </div>
  `;
  document.body.append(dialog);

  const photo = dialog.querySelector('.room-lightbox-photo');
  const title = dialog.querySelector('.room-lightbox-title');
  const counter = dialog.querySelector('.room-lightbox-counter');
  const previous = dialog.querySelector('.room-lightbox-previous');
  const next = dialog.querySelector('.room-lightbox-next');
  const amenitiesPanel = dialog.querySelector('.room-lightbox-amenities');
  const amenities = dialog.querySelector('.room-lightbox-amenities-list');
  let activeSpace = 'room1';
  let position = 0;
  let opener;

  function showPhoto(index) {
    const slides = photos[activeSpace];
    position = Math.max(0, Math.min(index, slides.length - 1));
    photo.src = slides[position];
    photo.alt = `${copy.spaces[activeSpace].title} · ${position + 1} / ${slides.length}`;
    counter.textContent = `${position + 1} / ${slides.length}`;
    counter.hidden = slides.length === 1;
    previous.hidden = slides.length === 1;
    next.hidden = slides.length === 1;
    previous.disabled = position === 0;
    next.disabled = position === slides.length - 1;

    if (position < slides.length - 1) {
      const preload = new Image();
      preload.src = slides[position + 1];
    }
  }

  function openSpace(space, link) {
    activeSpace = space;
    opener = link;
    const details = copy.spaces[space];
    title.textContent = details.title;
    dialog.setAttribute('aria-label', details.title);
    amenities.replaceChildren(...details.items.map((item) => {
      const row = document.createElement('li');
      row.textContent = item;
      return row;
    }));
    amenitiesPanel.hidden = details.items.length === 0;
    showPhoto(0);
    dialog.showModal();
    document.body.classList.add('room-lightbox-open');
    dialog.querySelector('.room-lightbox-close').focus();
  }

  for (const { link, space } of spaceLinks) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (typeof dialog.showModal !== 'function') return;
      event.preventDefault();
      openSpace(space, link);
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
