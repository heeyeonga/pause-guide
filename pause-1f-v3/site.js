document.addEventListener('click', (event) => {
  const languageLink = event.target.closest('a[data-site-language]');
  if (!languageLink) return;
  try { localStorage.setItem('pause-1f-language', languageLink.dataset.siteLanguage); } catch (_) {}
});

// Keep the existing guide content, but make its entry points match guest tasks.
// This enhancement leaves the original links available if JavaScript is disabled.
const guideLabels = {
  ko: {
    browse: '필요한 정보 찾기', before: '도착 전', during: '머무는 동안', departure: '퇴실·도움',
    luggageShort: '짐 보관',
    address: '주소·지도', transport: '지하철·도보', airport: '공항에서 오는 길', parking: '주차',
    luggage: '체크인 전 짐 보관', checkin: '셀프 체크인', wifi: '와이파이',
    facilities: '냉난방·가전', delivery: '음식 배달·인터폰', waste: '쓰레기 배출',
    rooms: '방 사진', checkout: '체크아웃', help: '호스트에게 연락',
  },
  en: {
    browse: 'Find what you need', before: 'Before arrival', during: 'During your stay', departure: 'Check-out & help',
    luggageShort: 'Luggage',
    address: 'Address & maps', transport: 'Subway & walk', airport: 'From the airport', parking: 'Parking',
    luggage: 'Luggage before check-in', checkin: 'Self check-in', wifi: 'Wi-Fi',
    facilities: 'Heating, cooling & appliances', delivery: 'Delivery & intercom', waste: 'Waste disposal',
    rooms: 'Room photos', checkout: 'Check-out', help: 'Contact your host',
  },
  ja: {
    browse: '案内から探す', before: '到着前', during: '滞在中', departure: 'チェックアウト・相談',
    luggageShort: '荷物預かり',
    address: '住所・地図', transport: '地下鉄・徒歩', airport: '空港からのアクセス', parking: '駐車場',
    luggage: 'チェックイン前の荷物', checkin: 'セルフチェックイン', wifi: 'Wi-Fi',
    facilities: '冷暖房・家電', delivery: '出前・インターホン', waste: 'ゴミ出し',
    rooms: '部屋の写真', checkout: 'チェックアウト', help: 'ホストに連絡',
  },
  zh: {
    browse: '查找所需信息', before: '抵达前', during: '入住期间', departure: '退房与帮助',
    luggageShort: '行李寄存',
    address: '地址与地图', transport: '地铁与步行', airport: '从机场前往', parking: '停车',
    luggage: '入住前行李寄存', checkin: '自助入住', wifi: 'Wi-Fi',
    facilities: '空调、暖气与电器', delivery: '外卖与室内对讲机', waste: '垃圾分类',
    rooms: '房间照片', checkout: '退房', help: '联系房东',
  },
};

const guideIndex = document.querySelector('.quick-index');
if (guideIndex) {
  const language = document.documentElement.lang.toLowerCase();
  const labels = guideLabels[language.startsWith('zh') ? 'zh' : language] || guideLabels.en;
  const groups = [
    ['before', [['address', 'address'], ['transport', 'transport'], ['airport', 'airport'], ['parking', 'parking'], ['luggage', 'luggage'], ['checkin', 'checkin']]],
    ['during', [['wifi', 'wifi'], ['facilities', 'facilities'], ['delivery', 'delivery'], ['waste', 'waste'], ['rooms', 'rooms']]],
    ['departure', [['checkout', 'checkout'], ['help', 'help']]],
  ];
  const fragment = document.createDocumentFragment();
  groups.forEach(([groupKey, links], index) => {
    const group = document.createElement('div');
    group.className = 'quick-group';
    const heading = document.createElement('h3');
    const number = document.createElement('span');
    number.textContent = String(index + 1).padStart(2, '0');
    heading.append(number, document.createTextNode(labels[groupKey]));
    group.append(heading);
    links.forEach(([target, labelKey]) => {
      const link = document.createElement('a');
      link.href = `#${target}`;
      const label = document.createElement('span');
      label.textContent = labels[labelKey];
      const arrow = document.createElement('b');
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '↗';
      link.append(label, arrow);
      group.append(link);
    });
    fragment.append(group);
  });
  guideIndex.replaceChildren(fragment);
  document.querySelector('.parking-summary')?.setAttribute('id', 'parking');
  document.querySelector('.more-guide')?.setAttribute('id', 'help');
  const browseLink = document.querySelector('.hero-primary');
  if (browseLink) {
    browseLink.href = '#essentials';
    browseLink.firstChild.textContent = `${labels.browse} `;
  }
  const headerLink = document.querySelector('.nav-guide');
  if (headerLink) headerLink.firstChild.textContent = `${labels.browse} `;
  const mobileShortcuts = document.querySelector('.hero-mobile-actions');
  if (mobileShortcuts) {
    const shortcuts = [
      ['checkin', labels.checkin], ['wifi', labels.wifi],
      ['parking', labels.parking], ['luggage', labels.luggageShort],
    ];
    const fragment = document.createDocumentFragment();
    shortcuts.forEach(([target, label]) => {
      const link = document.createElement('a');
      link.href = `#${target}`;
      link.append(document.createTextNode(`${label} `));
      const arrow = document.createElement('span');
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '↗';
      link.append(arrow);
      fragment.append(link);
    });
    mobileShortcuts.replaceChildren(fragment);
  }
}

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
