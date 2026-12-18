import './room-gallery.js';

const deliveryPanel = document.querySelector('#delivery-apps');
if (deliveryPanel) {
  const notices = {
    ko: {
      title: '배달 주문 전 확인',
      message: '주택 대문은 잠겨 있어요. 배달원이 벨을 누르면 숙소 인터폰의 문 열기 버튼을 눌러 대문을 열어 주세요. 열어 주지 않으면 배달원이 안으로 들어와 음식을 전달할 수 없어요.',
      guide: '인터폰 사용법은 숙소에 비치된 안내문을 확인해 주세요.',
    },
    en: {
      title: 'Before ordering delivery',
      message: 'The house gate is locked. When the delivery rider rings the bell, press the door release button on the intercom inside the accommodation. Otherwise, the rider cannot enter to hand over your food.',
      guide: 'Please check the intercom instructions provided in the accommodation.',
    },
    'zh-Hans': {
      title: '点外卖前请注意',
      message: '住宅大门是锁着的。外卖员按门铃后，请按房内对讲机上的开门按钮打开大门。否则，外卖员无法进入送餐。',
      guide: '对讲机的使用方法请查看房内的说明。',
    },
    ja: {
      title: 'デリバリー注文前にご確認ください',
      message: '建物の門は施錠されています。配達員が呼び鈴を鳴らしたら、室内インターホンの解錠ボタンを押して門を開けてください。開けないと配達員は中に入れず、料理をお渡しできません。',
      guide: 'インターホンの使い方は室内の案内をご確認ください。',
    },
  };
  const notice = notices[document.documentElement.lang] ?? notices.en;
  const box = document.createElement('div');
  box.className = 'delivery-gate-note';
  const title = document.createElement('h3');
  title.textContent = notice.title;
  const message = document.createElement('p');
  message.textContent = notice.message;
  const guide = document.createElement('p');
  guide.className = 'delivery-gate-guide';
  guide.textContent = notice.guide;
  box.append(title, message, guide);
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
