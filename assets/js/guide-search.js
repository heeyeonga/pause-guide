import './room-gallery.js';

const quickLinks = document.querySelector('#quick-links');
const winterCard = document.querySelector('.winter-card');
if (quickLinks && winterCard) winterCard.before(quickLinks);

const languageLinks = [...document.querySelectorAll('.language-options a')];
function keepGuideSectionOnLanguageChange() {
  for (const link of languageLinks) {
    const path = link.getAttribute('href').split('#')[0];
    link.href = `${path}${location.hash}`;
  }
}
keepGuideSectionOnLanguageChange();
window.addEventListener('hashchange', keepGuideSectionOnLanguageChange);

const facilityIcons = {
  ac: 'M12 2v20 M2 12h20 M4.9 4.9l14.2 14.2 M19.1 4.9 4.9 19.1',
  heating: 'M3 19h18 M6 16c-2-2 2-3 0-5s0-3 1-5 M12 16c-2-2 2-3 0-5s0-3 1-5 M18 16c-2-2 2-3 0-5s0-3 1-5',
  'ceiling-fan': 'M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z M12 10c-4-6 1-9 4-5 M14 12c7-1 8 5 4 7 M11 14c-3 6-8 5-8 0',
  tv: 'M3 4h18v14H3z M8 21h8 M12 18v3',
  washer: 'M4 3h16v18H4z M7 6h.01 M10 6h.01 M12 10a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z',
  dryer: 'M4 3h16v18H4z M7 6h.01 M10 6h.01 M12 10a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z M10 14c1-1 3-1 4 0',
};
for (const link of document.querySelectorAll('#facilities .manual-links a')) {
  const route = link.getAttribute('href')?.split('/')[0];
  const path = facilityIcons[route];
  if (!path) continue;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.classList.add('manual-icon');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.6');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const outline = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  outline.setAttribute('d', path);
  svg.append(outline);
  const label = document.createElement('span');
  label.className = 'manual-label';
  label.textContent = link.textContent.replace('↗', '').trim();
  link.replaceChildren(svg, label);
}

const deliveryPanel = document.querySelector('#delivery-apps');
if (deliveryPanel) {
  const notices = {
    ko: {
      title: '배달 주문 전 확인',
      message: '주택 대문은 잠겨 있어요. 열어 주지 않으면 배달원이 안으로 들어와 음식을 전달할 수 없어요.',
      steps: ['벨이 울리면 인터폰 화면에서 배달원인지 확인하세요.', '화면 왼쪽 은색 인터폰의 위쪽 큰 버튼을 눌러 주택 대문을 열어 주세요.'],
      photoAlt: '실내 인터폰 위 벽면에 대문 안내문이 붙어 있는 합성 사진. 화면 왼쪽 은색 장치의 위쪽 큰 버튼에 열린 자물쇠 그림이 있습니다.',
      photoLink: '실내 인터폰 사진 크게 보기',
      photoCaption: '인터폰과 위쪽 안내문 · 사진을 눌러 크게 볼 수 있어요.',
      guide: '인터폰 안내문 크게 보기',
    },
    en: {
      title: 'Before ordering delivery',
      message: 'The house gate is locked. The rider cannot enter to hand over your food until you open it.',
      steps: ['When the bell rings, check the intercom screen to confirm the rider.', 'Press the large top button on the silver intercom to the left of the screen to open the house gate.'],
      photoAlt: 'Composite photo showing the main gate sign above the indoor intercom. The top button on the silver unit to the left of the screen has an unlocked padlock icon.',
      photoLink: 'Enlarge the indoor intercom photo',
      photoCaption: 'Intercom and sign above it · tap the photo to enlarge.',
      guide: 'View the intercom sign',
    },
    'zh-Hans': {
      title: '点外卖前请注意',
      message: '住宅大门是锁着的。不开门的话，外卖员无法进入送餐。',
      steps: ['门铃响时，先通过室内对讲机屏幕确认外卖员。', '按屏幕左侧银色对讲机上方的大按钮打开住宅大门。'],
      photoAlt: '合成照片：大门说明牌贴在室内对讲机上方。屏幕左侧银色装置上方的大按钮带有开锁图标。',
      photoLink: '放大室内对讲机照片',
      photoCaption: '室内对讲机和上方说明牌 · 点击照片可放大。',
      guide: '查看对讲机说明图',
    },
    ja: {
      title: 'デリバリー注文前にご確認ください',
      message: '建物の門は施錠されています。開けないと配達員は中に入れず、料理をお渡しできません。',
      steps: ['呼び出し音が鳴ったら、室内インターホンの画面で配達員を確認してください。', '画面左側の銀色のインターホンにある上の大きなボタンを押して門を開けてください。'],
      photoAlt: '合成写真：室内インターホンの上に門の案内板が貼られています。画面左側の銀色の装置にある上の大きなボタンには解錠マークがあります。',
      photoLink: '室内インターホンの写真を拡大',
      photoCaption: 'インターホンと上の案内板 · タップして拡大できます。',
      guide: 'インターホンの案内を見る',
    },
  };
  const notice = notices[document.documentElement.lang] ?? notices.en;
  const box = document.createElement('div');
  box.className = 'delivery-gate-note';
  const title = document.createElement('h3');
  title.textContent = notice.title;
  const message = document.createElement('p');
  message.textContent = notice.message;
  const steps = document.createElement('ol');
  steps.className = 'delivery-gate-steps';
  steps.replaceChildren(...notice.steps.map((step) => {
    const item = document.createElement('li');
    item.textContent = step;
    return item;
  }));
  const photo = document.createElement('figure');
  photo.className = 'delivery-gate-photo';
  const photoView = document.createElement('a');
  photoView.href = 'assets/guide/intercom-with-sign.webp';
  photoView.setAttribute('aria-label', notice.photoLink);
  const image = document.createElement('img');
  image.src = 'assets/guide/intercom-with-sign.webp';
  image.alt = notice.photoAlt;
  image.loading = 'lazy';
  image.decoding = 'async';
  const caption = document.createElement('figcaption');
  caption.textContent = notice.photoCaption;
  photoView.append(image);
  photo.append(photoView, caption);
  const guide = document.createElement('a');
  guide.className = 'delivery-gate-guide';
  guide.href = 'assets/guide/intercom-gate-sign.webp';
  guide.textContent = `${notice.guide} ↗`;
  box.append(title, message, steps, photo, guide);
  deliveryPanel.querySelector('h2')?.after(box);
}

const form = document.querySelector('.guide-search');
const query = form.querySelector('input');
const results = document.querySelector('.guide-search-results');
const status = results.querySelector('[role="status"]');
const entries = [...results.querySelectorAll('li')].map((row) => ({
  row,
  words: wordsIn(`${row.textContent} ${row.dataset.keywords}`).join(''),
}));

function wordsIn(value) {
  return value.normalize('NFKC').toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
}

function showResults() {
  const terms = wordsIn(query.value);
  results.hidden = terms.length === 0;
  if (results.hidden) {
    status.textContent = '';
    return;
  }

  let count = 0;
  for (const { row, words } of entries) {
    row.hidden = !terms.every((term) => words.includes(term));
    count += Number(!row.hidden);
  }

  status.textContent = count === 0
    ? results.dataset.empty
    : results.dataset.count.replace('{count}', count);
}

form.hidden = false;
query.addEventListener('input', showResults);
form.addEventListener('submit', (event) => {
  event.preventDefault();
  showResults();
});
showResults();
