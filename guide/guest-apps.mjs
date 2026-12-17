export const street = '서울특별시 동대문구 천호대로29가길 38-2';
export const shortEnglishAddress = '1F, 38-2 Cheonho-daero 29ga-gil';
const addresses = [
  { lang: 'ko', value: `${street}, 1층` },
  { lang: 'en', value: '1F, 38-2, Cheonho-daero 29ga-gil, Dongdaemun-gu, Seoul, Republic of Korea' },
];

const downloads = {
  taxi: [
    {
      name: 'Uber Taxi',
      icon: 'assets/brand/uber-taxi-icon.png',
      ios: 'https://apps.apple.com/kr/app/id368677368',
      android: 'https://play.google.com/store/apps/details?id=com.ubercab',
    },
    {
      name: 'k.ride',
      icon: 'assets/brand/kride-icon.png',
      ios: 'https://apps.apple.com/app/id6474654222',
      android: 'https://play.google.com/store/apps/details?id=com.kakaomobility.kride',
    },
  ],
  delivery: [
    {
      name: 'Shuttle Delivery',
      icon: 'assets/brand/shuttle-icon.jpg',
      ios: 'https://apps.apple.com/us/app/shuttle-food-delivery-korea/id1220751968',
      android: 'https://play.google.com/store/apps/details?id=com.goshuttle',
    },
    {
      name: 'Baemin',
      icon: 'assets/brand/baemin-icon.jpg',
      ios: 'https://apps.apple.com/kr/app/id378084485',
      android: 'https://play.google.com/store/apps/details?id=com.sampleapp',
    },
  ],
};

const guideCopy = {
  ko: {
    ko: '한글 주소', en: '영문 주소', copy: '복사', copied: '주소를 복사했어요.',
    manual: '주소를 선택했어요. 기기의 복사 메뉴를 이용해 주세요.',
    taxi: '택시 호출 앱', delivery: '음식 배달 앱', back: '빠른 메뉴로',
    address: '앱에 입력할 숙소 주소', baemin: '배달의민족',
    baeminLanguage: '배민의 언어는 마이배민 → 환경설정 → 언어 설정 및 변경에서 바꿀 수 있어요.',
    region: '앱 설치 가능 여부는 스토어 계정의 국가나 지역에 따라 달라질 수 있어요.',
  },
  en: {
    ko: 'Korean address', en: 'English address', copy: 'Copy', copied: 'Address copied.',
    manual: 'The address is selected. Use your device’s copy command.',
    taxi: 'Taxi apps', delivery: 'Food delivery apps', back: 'Back to quick links',
    address: 'Address to enter in the app', baemin: 'Baemin',
    baeminLanguage: 'In Baemin, change the language under My Baemin → Settings → Language.',
    region: 'App availability depends on your store account’s country or region.',
  },
  'zh-cn': {
    ko: '韩文地址', en: '英文地址', copy: '复制', copied: '地址已复制。',
    manual: '已选中地址，请使用设备的复制菜单。',
    taxi: '打车应用', delivery: '外卖应用', back: '返回快捷菜单',
    address: '可填入应用的住宿地址', baemin: 'Baemin（배달의민족）',
    baeminLanguage: '在 Baemin 中，通过「마이배민」→「환경설정」→「언어 설정 및 변경」切换语言。',
    region: '应用能否下载取决于应用商店账号所在的国家或地区。',
  },
  ja: {
    ko: '韓国語の住所', en: '英語の住所', copy: 'コピー', copied: '住所をコピーしました。',
    manual: '住所を選択しました。端末のコピー機能をお使いください。',
    taxi: 'タクシー配車アプリ', delivery: 'フードデリバリーアプリ', back: 'クイックメニューに戻る',
    address: 'アプリに入力する宿泊先の住所', baemin: 'Baemin（배달의민족）',
    baeminLanguage: 'Baeminの言語は「마이배민」→「환경설정」→「언어 설정 및 변경」で切り替えられます。',
    region: 'アプリを入手できるかどうかは、ストアアカウントの国や地域によって異なります。',
  },
};

export function renderCopyAddresses(key) {
  const copy = guideCopy[key];
  return renderCopyFields(key, addresses.map((address) => ({ ...address, label: copy[address.lang] })), copy);
}

export function renderCopyFields(key, fields, { copied, manual }) {
  const { copy } = guideCopy[key];
  return `<div class="copy-fields" data-copied="${copied}" data-copy-manual="${manual}">
${fields.map(({ lang, label, value }) => `          <div class="copy-field">
            <div>
              <p class="copy-label">${label}</p>
              <p class="copy-value"${lang ? ` lang="${lang}"` : ''}>${value}</p>
            </div>
            <button class="copy-button" type="button" aria-label="${copy} · ${label}" hidden>${copy}</button>
          </div>`).join('\n')}
          <p class="copy-status" role="status"></p>
        </div>`;
}

export function renderAppPanels(key) {
  const copy = guideCopy[key];
  return Object.entries(downloads).map(([service, apps]) => {
    const rows = apps.map((app) => {
      const title = app.name === 'Baemin' ? copy.baemin : app.name;
      const ios = key === 'zh-cn' && app.name === 'Uber Taxi'
        ? 'https://apps.apple.com/cn/app/id368677368'
        : app.ios;
      return `        <li>
          <strong>${title}</strong>${app.icon ? `\n          <img class="app-icon" src="${app.icon}" width="72" height="72" alt="" loading="lazy" decoding="async">` : ''}
          <span class="store-links">
            <a href="${ios}" aria-label="${title} · App Store">App Store</a>
            <a href="${app.android}" aria-label="${title} · Google Play">Google Play</a>
          </span>
        </li>`;
    }).join('\n');
    return `    <section class="app-panel" id="${service}-apps" aria-labelledby="${service}-apps-title">
      <a class="app-panel-back" href="#quick-links"><span aria-hidden="true">←</span> ${copy.back}</a>
      <h2 id="${service}-apps-title">${copy[service]}</h2>
      <ul class="app-downloads">
${rows}
      </ul>
      <p class="app-note">${copy.region}</p>${service === 'delivery' ? `\n      <p class="app-note">${copy.baeminLanguage}</p>` : ''}
      <h3 class="app-address-title">${copy.address}</h3>
      ${renderCopyAddresses(key)}
    </section>`;
  }).join('\n');
}
