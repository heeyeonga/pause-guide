import { homeCopy } from './home-content.mjs';
import { renderLanguageMenu } from './language-menu.mjs';
import { nearbyCopy, places } from './nearby-content.mjs';
import { winterCopy, winterPlaces } from './winter-content.mjs';
import { renderAppPanels, renderCopyAddresses, renderCopyFields, shortEnglishAddress, street } from './guest-apps.mjs';
import { conciergeCopy } from './concierge-content.mjs';
import { renderWalkingRoute } from './walking-route.mjs';

const lot = '서울시 동대문구 용두동 39-515';
const mapQuery = encodeURIComponent(street);
const naverMapUrl = `https://map.naver.com/p/search/${mapQuery}`;
const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
const parkingLocations = [
  { key: 'districtOffice', address: '서울 동대문구 천호대로 145', placeId: '36003346' },
  { key: 'majangMarket', address: '서울 성동구 살곶이길 18', placeId: '1700591572' },
];
const fullRoomPhoto = 'assets/home/pause-room-1600.webp';
const lockerDetailsUrl = 'https://xn--hq1bk10a0wb12g.kr/locker-facility/locker-psvd6o/';
const lockerRates = [
  { dimensions: '50×60×30', fees: [2200, 3100, 500] },
  { dimensions: '50×60×45', fees: [3300, 4600, 800] },
  { dimensions: '50×60×90', fees: [4400, 6100, 1000] },
];
const shortcutIcons = {
  checkin: 'M13 4h6v16h-6 M3 12h12m-4-4 4 4-4 4',
  checkout: 'M10 4H5v16h5 M9 12h12m-4-4 4 4-4 4',
  directions: 'M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Z M14.25 10a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z',
  luggage: 'M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2 M6 7h12a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z M9 10v7 M15 10v7',
  wifi: 'M3 8.5a14 14 0 0 1 18 0 M6 12a9.5 9.5 0 0 1 12 0 M9 15.5a4.8 4.8 0 0 1 6 0 M12 19h.01',
  transport: 'M4 11l2-5h12l2 5M4 11h16v6H4zM5 17v2m14-2v2M7 14h1m8 0h1',
  taxi: 'M5 17v2m14-2v2M4 11l2-5h12l2 5M4 11h16v6H4zM7 14h1m8 0h1M10 6V4h4v2',
  delivery: 'M5 8h14l1 12H4L5 8ZM9 10V6a3 3 0 0 1 6 0v4',
  faq: 'M20 11.5a8 8 0 0 1-8 8c-1.1 0-2.1-.2-3-.6L4 21l1.4-5A8 8 0 1 1 20 11.5Z M9.6 9a2.4 2.4 0 1 1 3.6 2.1c-.8.5-1.2.9-1.2 1.9M12 16h.01',
};

function shortcutIcon(icon) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" focusable="false" aria-hidden="true"><path d="${shortcutIcons[icon]}"/></svg>`;
}

function arrivalSummary(icon, title, hint, escape) {
  return `<summary>
          <span class="arrival-topic-icon">${shortcutIcon(icon)}</span>
          <span class="arrival-topic-label"><strong>${escape(title)}</strong><span>${escape(hint)}</span></span>
        </summary>`;
}

function renderCheckinSchedule(concierge, escape) {
  return `<dl class="checkin-schedule">
            <div>
              <dt>${escape(concierge.codeSendLabel)}</dt>
              <dd>
                <time datetime="15:00">${escape(concierge.codeSendTime)}</time>
                <span class="checkin-day">${escape(concierge.codeSendDay)}</span>
              </dd>
            </div>
            <div>
              <dt>${escape(concierge.checkinStart)}</dt>
              <dd><time datetime="16:00">${escape(concierge.checkinHint)}</time></dd>
            </div>
          </dl>`;
}

function renderLockerGuide(locker, locale, escape) {
  const currency = new Intl.NumberFormat(locale);
  return `<div class="locker-guide">
            <h5>${escape(locker.title)}</h5>
            <p>${escape(locker.location)}</p>
            <ul class="locker-hours" role="list">
              ${locker.hours.map((hours) => `<li>${escape(hours)}</li>`).join('')}
            </ul>
            <table class="locker-fees">
              <caption>${escape(locker.feeCaption)}</caption>
              <thead><tr>${locker.feeColumns.map((column) => `<th scope="col">${escape(column)}</th>`).join('')}</tr></thead>
              <tbody>
${lockerRates.map(({ dimensions, fees }, index) => `                <tr>
                  <th scope="row">${escape(locker.sizes[index])}<span>${dimensions} cm</span></th>
                  ${fees.map((fee) => `<td>${currency.format(fee)}</td>`).join('')}
                </tr>`).join('\n')}
              </tbody>
            </table>
            <p class="locker-note">${escape(locker.feeNote)}</p>
            <div class="map-links"><a class="map-link" href="${lockerDetailsUrl}">${escape(locker.details)}</a></div>
          </div>`;
}

function renderAirportRoute(route, concierge, key, escape) {
  const stops = [
    {
      color: 'arex',
      station: route.start,
      signage: route.signage,
      line: concierge.airportRail,
      direction: concierge.airportDirection,
      instruction: route.ride,
    },
    { color: 'line-1', signage: '서울역', ...concierge.seoulTransfer },
    { color: 'line-2', signage: '신설동역', ...concierge.sinseolTransfer },
  ];
  const stationSign = (name) => key === 'ko' ? '' : ` <span class="airport-station-sign" lang="ko">${escape(name)}</span>`;
  return `                  <article id="${route.id}">
                    <h4>${escape(route.title)} <span>${route.code}</span></h4>
                    <ol class="airport-route-diagram" role="list">
${stops.map(({ color, station, signage, line, direction, instruction }) => `                      <li class="airport-stop airport-stop--${color}">
                        <strong class="airport-station">${escape(station)}</strong>${stationSign(signage)}
                        <div class="airport-boarding">
                          <span class="airport-line-label">${escape(line)}</span>
                          <strong>${escape(direction)}</strong>
                        </div>
                        <p>${escape(instruction)}</p>
                      </li>`).join('\n')}
                      <li class="airport-stop airport-stop--line-2 airport-stop--destination">
                        <strong class="airport-station">${escape(concierge.directionsHint)}</strong>${stationSign('용두역 1번 출구')}
                        <p>${escape(concierge.exitNotice)}</p>
                        <a class="map-link" href="#walking-steps">${escape(concierge.walkLink)}</a>
                      </li>
                    </ol>
                  </article>`;
}

function renderStayStages(copy, concierge, escape) {
  const stages = [
    ['before-stay', 'checkin', concierge.before, concierge.beforeHint],
    ['stay', 'checkout', copy.during, concierge.afterHint],
  ];
  return `      <ul class="stay-stages" role="list">
${stages.map(([id, icon, title, hint]) => `        <li>
          <a class="stay-stage" href="#${id}">
            <span class="stay-stage-icon">${shortcutIcon(icon)}</span>
            <span class="stay-stage-copy"><strong>${escape(title)}</strong><span>${escape(hint)}</span></span>
            <span class="stay-stage-arrow" aria-hidden="true">→</span>
          </a>
        </li>`).join('\n')}
      </ul>`;
}

function renderGuideShortcuts(links, escape) {
  return `      <ul class="guide-shortcuts" role="list">
${links.map(({ icon, href, title }) => `        <li><a href="${href}">${shortcutIcon(icon)}<span>${escape(title)}</span></a></li>`).join('\n')}
      </ul>`;
}

function renderGuideSearch(copy, links, escape) {
  return `      <form class="guide-search" role="search" aria-label="${escape(copy.search)}" hidden>
        <input type="search" aria-label="${escape(copy.placeholder)}" placeholder="${escape(copy.placeholder)}" autocomplete="off" aria-controls="guide-search-results">
        <button type="submit">${escape(copy.search)}</button>
      </form>
      <div class="guide-search-results" id="guide-search-results" data-count="${escape(copy.results)}" data-empty="${escape(copy.empty)}" hidden>
        <p role="status"></p>
        <ul>
${links.map(({ href, title, hint = '', keywords = '' }) => `          <li data-keywords="${escape(`${hint} ${keywords}`.trim())}" hidden><a href="${escape(href)}">${escape(title)}<span aria-hidden="true">→</span></a></li>`).join('\n')}
        </ul>
      </div>`;
}

export function homePath(key) {
  return `${key}.html`;
}

export function nearbyPath(key) {
  return `nearby-${key}.html`;
}

function homeBrand(logo) {
  const brand = logo
    ? `<img class="brand-image" src="assets/brand/${logo.url}"${logo.dimensions} alt="PAUSE">`
    : '<span>PAUSE</span>';
  return `<a class="brand" href="./">${brand}</a>`;
}

function roomPhoto(photoAlt, sizes, loading = 'fetchpriority="high"') {
  return `<img class="hero-photo" src="assets/home/pause-room-800.webp"
        srcset="assets/home/pause-room-800.webp 800w, ${fullRoomPhoto} 1600w"
        sizes="${sizes}" width="1600" height="1200" alt="${photoAlt}" ${loading}>`;
}

function pageHeader(title, lang, homeStyle, languageStyle, scripts = []) {
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#f8f5ee">
  <title>${title}</title>
  <link rel="stylesheet" href="assets/css/home.css?v=${homeStyle}">
  <link rel="stylesheet" href="assets/css/language-menu.css?v=${languageStyle}">${scripts.map(([file, version]) => `\n  <script type="module" src="assets/js/${file}.js?v=${version}"></script>`).join('')}
</head>`;
}

function siteHeader(language, { languages, logo }, nearby = false) {
  return `  <header class="site-header wrap">
    ${homeBrand(logo)}
    ${renderLanguageMenu(languages, language, nearby ? nearbyPath : homePath)}
  </header>`;
}

function siteTabs(language, nearby = false) {
  const copy = homeCopy[language.key];
  const prefix = nearby ? homePath(language.key) : '';
  const currentPage = nearby ? ' aria-current="page"' : '';
  return `  <nav class="tab-bar" aria-label="${copy.tabs}">
    <div class="site-tabs wrap">
      <a class="stay-tab" href="${prefix || '#top'}">${copy.homeTab}</a>
      <a href="${nearbyPath(language.key)}"${currentPage}>${copy.nearbyTab}</a>
      <a class="guide-tab" href="${prefix}#facilities">${copy.facilitiesTab}</a>
      <a class="faq-tab" href="${prefix}#help">${copy.helpTab}</a>
    </div>
  </nav>`;
}

function siteFooter(copy) {
  return `  <footer class="site-footer wrap">
    <span lang="en">PAUSE · INSPIRED KOREAN STAY</span>
    <a href="#top">${copy.top} <span aria-hidden="true">↑</span></a>
  </footer>`;
}

export function renderLanguagePicker({ languages, logo, homeStyle, languageStyle, homeVersions }) {
  const links = languages.map(({ key, tag, name, flag }) => {
    const href = `${homePath(key)}?v=${homeVersions[key]}`;
    return `        <li><a href="${href}" lang="${tag}" hreflang="${tag}"><span class="language-flag" aria-hidden="true">${flag}</span> <span>${name}</span><span aria-hidden="true">›</span></a></li>`;
  }).join('\n');
  return `${pageHeader('PAUSE · 숙소 가이드 / Guest guide', 'ko', homeStyle, languageStyle)}
<body class="start">
  <header class="site-header wrap">${homeBrand(logo)}</header>
  <main class="wrap">
    <section class="hero" aria-labelledby="page-title">
      ${roomPhoto(homeCopy.ko.photoAlt, '(max-width: 880px) calc(100vw - 2.5rem), 840px')}
      <div class="start-welcome">
        <h1 id="page-title">파우제에 오신 것을 환영합니다.</h1>
        <p>파우제(PAUSE)는 ‘잠시 멈춤’을 뜻해요.</p>
        <p>동대문 한복판에서 골목 안으로 들어서면, 햇살이 식탁까지 드는 집이 있어요. 여행 중 한숨 돌리고 싶을 때, 이곳에서 느긋하게 머물다 가세요.</p>
        <p lang="en">Welcome to PAUSE. Our name is an invitation to slow down and settle into a sunlit home tucked away in Dongdaemun, Seoul.</p>
      </div>
    </section>
    <nav class="language-picker" aria-labelledby="language-title">
      <h2 id="language-title">언어 선택 <span lang="en">Choose a language</span></h2>
      <ul>
${links}
      </ul>
    </nav>
  </main>
</body>
</html>
`;
}

export function renderHome(language, { languages, appliances, logo, escape, homeStyle, languageStyle, weatherScript, addressScript, searchScript, arrivalScript }) {
  const key = language.key;
  const copy = homeCopy[key];
  const concierge = conciergeCopy[key];
  const summaryAddress = key === 'ko' ? `${street.replace('서울특별시', '서울')}, 1층` : shortEnglishAddress;
  const winter = winterCopy[key];
  const manualLinks = (items) => items.map(({ route, titles, shortTitles }) => `          <li><a href="${route}/${key}/">${escape(shortTitles?.[key] ?? titles[key])}<span aria-hidden="true">↗</span></a></li>`).join('\n');
  const guestManuals = appliances.filter(({ floor }) => floor === undefined || floor === 1);
  const facilities = guestManuals.filter(({ type }) => type !== 'waste');
  const wasteGuides = guestManuals.filter(({ type }) => type === 'waste');
  const shortcuts = [
    { icon: 'wifi', href: '#wifi', title: concierge.wifi, hint: concierge.wifiHint, keywords: '와이파이 비밀번호 무선 인터넷 wifi internet network password 无线网络 密码 パスワード' },
    { icon: 'transport', href: '#transport', title: concierge.transport, keywords: '교통편 주차장 자동차 대중교통 parking transit car 停车 交通 駐車場' },
    { icon: 'taxi', href: '#taxi-apps', title: copy.taxi, hint: copy.taxiService, keywords: '택시 우버 카카오 택시호출 taxi cab 打车 出租车 タクシー 配車' },
    { icon: 'delivery', href: '#delivery-apps', title: copy.delivery, hint: copy.deliveryService, keywords: '음식배달 배민 셔틀 takeout delivery 外卖 送餐 出前 デリバリー' },
    { icon: 'checkout', href: '#checkout', title: concierge.checkoutGuide, hint: concierge.checkoutHint, keywords: '퇴실 시간 체크아웃 몇 시 check-out departure 退房 退室' },
    { icon: 'faq', href: '#help', title: copy.faq, keywords: 'FAQ 질문 답변 questions answers 问答 よくある質問' },
  ];
  const searchLinks = [
    { href: '#arrival', title: concierge.directions, hint: concierge.directionsHint, keywords: '주소 길찾기 지도 네이버맵 구글맵 오시는길 약도 용두역 용두역1번출구 1번 출구 도보 Yongdu Exit 1 address Naver Google map directions 住宿地址 地图 路线 龙头站 1号出口 住所 地図 龍頭駅 1番出口' },
    { href: '#luggage', title: concierge.luggage, hint: concierge.luggageHint, keywords: '짐맡기기 수하물 캐리어 여행가방 luggage storage baggage 行李寄存 行李箱 荷物 預かり' },
    { href: '#checkout-luggage', title: concierge.luggageAfterCheckout, hint: concierge.locker.title, keywords: '체크아웃 퇴실 보관함 용두역 또타라커 luggage locker T-Locker 退房 龙头站 ロッカー' },
    { href: '#airport', title: concierge.airport, hint: concierge.airportHint, keywords: '인천공항 김포공항 공항철도 AREX airport transport ICN GMP 仁川国际机场 金浦机场 仁川空港 金浦空港' },
    ...shortcuts,
    { href: '#check-in', title: copy.checkIn, hint: `${concierge.codeSendDay} ${concierge.codeSendTime} · ${concierge.checkinHint}`, keywords: '입실 시간 체크인 몇 시 도어락 비밀번호 check-in arrival code 入住 入室 时间 パスコード' },
    { href: '#door-locks', title: copy.door, hint: copy.doorAnswer, keywords: '입구 자물쇠 keypad door lock 门锁 开门 ドアロック' },
    { href: '#incheon-airport', title: concierge.incheon, hint: 'ICN · AREX' },
    { href: '#gimpo-airport', title: concierge.gimpo, hint: 'GMP · AREX' },
    { href: '#waste', title: copy.waste, hint: '실내 실외 분리수거 recycling garbage 垃圾 ゴミ' },
    ...guestManuals.map(({ route, type, titles, shortTitles }) => ({
      href: `${route}/${key}/`,
      title: shortTitles?.[key] ?? titles[key],
      keywords: titles[key],
      hint: type === 'ac' ? '에어컨 냉방 리모컨 ac remote air conditioning 空调 遥控 エアコン' : '',
    })),
  ];
  const questions = [
    [copy.doorQuestion, copy.doorAnswer],
    [copy.wifiQuestion, copy.wifiSteps],
    [copy.heatingQuestion, copy.heatingAnswer],
  ];
  const airportRoutes = [
    { id: 'incheon-airport', title: concierge.incheon, code: 'ICN', start: concierge.incheonStart, signage: '인천공항 1·2터미널', ride: concierge.incheonRoute },
    { id: 'gimpo-airport', title: concierge.gimpo, code: 'GMP', start: concierge.gimpoStart, signage: '김포공항역', ride: concierge.gimpoRoute },
  ];
  const wifiFields = [
    { label: '5 GHz', value: 'SK_WiFiGIGA4D44_5G' },
    { label: '2.4 GHz', value: 'SK_WiFiGIGA4D44_2.4G' },
    { label: concierge.wifiPassword, value: 'IUJ18@4371' },
  ];

  return `${pageHeader(copy.title, language.tag, homeStyle, languageStyle, [['weather', weatherScript], ['address', addressScript], ['guide-search', searchScript], ['arrival', arrivalScript]])}
<body class="guest-page home-page" id="top">
  <div class="welcome-photo" aria-hidden="true">${roomPhoto('', '100vw')}</div>
${siteHeader(language, { languages, logo })}
  <main class="wrap">
    <section class="welcome" aria-labelledby="page-title">
      <div class="welcome-heading">
        <p class="location">${copy.heroLabel}</p>
        <h1 id="page-title">${copy.heading}</h1>
        <p class="welcome-intro">${copy.intro}</p>
        <dl class="stay-times">
          <div><dt>${copy.checkIn}</dt><dd><time datetime="16:00">${copy.inTime}</time></dd></div>
          <div><dt>${copy.checkOut}</dt><dd><time datetime="11:00">${copy.outTime}</time></dd></div>
        </dl>
      </div>
      <section class="seoul-weather" aria-label="${copy.weatherTitle}" data-language="${key}">
        <time class="seoul-date" hidden></time>
        <div class="weather-strip">
          <span class="weather-icon" aria-hidden="true">☼</span>
          <a class="weather-fallback" href="https://wttr.in/Seoul">${copy.weatherLink} <span aria-hidden="true">↗</span></a>
          <div class="weather-values" hidden>
            <span class="weather-condition"></span>
            <strong class="weather-temperature"></strong>
            <span class="weather-range" hidden>
              <span>${copy.high} <span class="weather-high"></span></span>
              <span>${copy.low} <span class="weather-low"></span></span>
            </span>
          </div>
          <a class="weather-source" href="https://wttr.in/Seoul" aria-label="${copy.weatherLink} (wttr.in)" hidden>↗</a>
        </div>
      </section>
    </section>
    <section class="winter-card" aria-labelledby="winter-card-title">
      <p class="winter-season">${winter.season}</p>
      <h2 id="winter-card-title">${winter.title}</h2>
      <p class="winter-intro">${winter.intro}</p>
      <a class="winter-link" href="${nearbyPath(key)}#winter">${winter.link} <span aria-hidden="true">→</span></a>
    </section>
    <nav class="quick-links" id="quick-links" aria-labelledby="quick-links-title">
      <h2 id="quick-links-title">${escape(concierge.title)}</h2>
      <p class="quick-links-intro">${escape(concierge.intro)}</p>
${renderGuideSearch(concierge, searchLinks, escape)}
${renderStayStages(copy, concierge, escape)}
${renderGuideShortcuts(shortcuts, escape)}
    </nav>
${renderAppPanels(key)}
    <section class="section room-tour" id="tour" aria-labelledby="tour-title">
      <h2 id="tour-title">${copy.tour}</h2>
      <a class="room-tour-link" href="${fullRoomPhoto}">
        ${roomPhoto(copy.photoAlt, '(max-width: 880px) calc(100vw - 2.5rem), 840px', 'loading="lazy"')}
        <span class="room-tour-caption"><strong>${copy.tourCaption}</strong><span>${copy.viewPhoto} <span aria-hidden="true">↗</span></span></span>
      </a>
    </section>
    <section class="section arrival-guide stay-view" id="before-stay" aria-labelledby="before-stay-title">
      <a class="arrival-back" href="#quick-links"><span aria-hidden="true">←</span> ${escape(concierge.backToGuide)}</a>
      <h1 id="before-stay-title">${escape(concierge.before)}</h1>
      <div class="arrival-overview">
        ${renderCheckinSchedule(concierge, escape)}
        <div class="arrival-overview-address">
          <p>${copy.address}</p>
          <p lang="${key === 'ko' ? 'ko' : 'en'}">${escape(summaryAddress)}</p>
        </div>
        <div class="map-links">
          <a class="map-link" href="#stay-address">${escape(concierge.addressMapLink)}</a>
          <a class="map-link" href="#door-locks">${escape(concierge.doorLink)}</a>
        </div>
      </div>
      <details class="fold arrival-topic" name="arrival-topics">
        ${arrivalSummary('directions', concierge.directions, concierge.directionsHint, escape)}
        <div class="arrival-topic-body" id="arrival">
          <p class="arrival-exit-notice">${escape(concierge.exitNotice)}</p>
          <p class="arrival-intro">${escape(concierge.standardWalk)} ${escape(concierge.taxiAddressNote)}</p>
          <div class="address-panel" id="stay-address">
            <div class="arrival-address">
              <h4>${copy.address}</h4>
              ${renderCopyAddresses(key)}
              <p class="lot" lang="ko">${lot}</p>
              <p class="floor">${copy.floor}</p>
            </div>
            <div class="map-links" role="group" aria-label="${escape(copy.map)}">
              <a class="map-link" href="${escape(naverMapUrl)}">${escape(concierge.naverMap)} <span aria-hidden="true">↗</span></a>
              <a class="map-link" href="${escape(googleMapsUrl)}">${escape(concierge.googleMaps)} <span aria-hidden="true">↗</span></a>
            </div>
          </div>
${renderWalkingRoute(key, escape)}
        </div>
      </details>
      <details class="fold arrival-topic" name="arrival-topics">
        ${arrivalSummary('checkin', concierge.selfCheckin, copy.door, escape)}
        <div class="arrival-topic-body" id="check-in">
          ${renderCheckinSchedule(concierge, escape)}
          <ol class="door-grid" id="door-locks" role="list">
            <li class="door-card">
              <div class="door-copy"><h4>${copy.gate}</h4><p>${copy.gateSteps}</p></div>
              <div class="door-figure"><img src="assets/home/main-gate.webp" width="680" height="682" alt="" loading="lazy"></div>
            </li>
            <li class="door-card">
              <div class="door-copy"><h4>${copy.room}</h4><p>${copy.roomSteps}</p></div>
              <div class="door-figure"><img src="assets/home/first-floor-door.webp" width="568" height="568" alt="" loading="lazy"></div>
            </li>
          </ol>
        </div>
      </details>
      <details class="fold arrival-topic" name="arrival-topics">
        ${arrivalSummary('transport', concierge.transport, concierge.transportHint, escape)}
        <div class="arrival-topic-body" id="transport">
          <div class="transport-tabs" aria-label="${escape(concierge.transport)}">
            <a id="travel-tab" href="#travel">${escape(concierge.travelHeading)}</a>
            <a id="parking-tab" href="#parking">${escape(concierge.parkingHeading)}</a>
          </div>
          <div class="transport-panels">
            <section class="travel-panel" id="travel" aria-labelledby="travel-tab">
              <section class="travel-card" aria-labelledby="station-title">
                <h3 id="station-title">${escape(concierge.directionsHint)}</h3>
                <p class="arrival-exit-notice">${escape(concierge.exitNotice)}</p>
                <p>${escape(concierge.standardWalk)}</p>
                <div class="map-links">
                  <a class="map-link" href="#walking-steps">${escape(concierge.walkLink)}</a>
                  <a class="map-link" href="#stay-address">${escape(concierge.addressMapLink)}</a>
                </div>
              </section>
              <section class="travel-card" id="airport" aria-labelledby="airport-title">
                <h3 id="airport-title">${escape(concierge.airport)}</h3>
                <div class="airport-routes">
${airportRoutes.map((route) => renderAirportRoute(route, concierge, key, escape)).join('\n')}
                </div>
              </section>
            </section>
            <section class="transport-panel" id="parking" aria-labelledby="parking-tab">
              <div class="parking-notice">
                <p><strong>${escape(concierge.parkingRestriction)}</strong> ${escape(concierge.parkingNote)}</p>
                <p>${escape(concierge.reservedParking)}</p>
              </div>
${parkingLocations.map(({ key, address, placeId }) => {
    const { name, hours, fee } = concierge.parkingLots[key];
    return `              <article class="parking-card">
                <div>
                  <h3>${escape(name)}</h3>
                  <p lang="ko">${escape(address)}</p>
                </div>
                <dl class="parking-facts">
                  <div><dt>${escape(concierge.parkingHours)}</dt><dd>${escape(hours)}</dd></div>
                  <div><dt>${escape(concierge.parkingFee)}</dt><dd>${escape(fee)}</dd></div>
                </dl>
                <a class="map-link" href="https://map.naver.com/p/entry/place/${placeId}" aria-label="${escape(`${name} · ${concierge.naverMap}`)}">${escape(concierge.naverMap)} <span aria-hidden="true">↗</span></a>
              </article>`;
  }).join('\n')}
            </section>
          </div>
        </div>
      </details>
      <details class="fold arrival-topic" name="arrival-topics">
        ${arrivalSummary('luggage', concierge.luggage, concierge.luggageHint, escape)}
        <div class="arrival-topic-body" id="luggage">
          <p>${escape(concierge.luggageLocation)}</p>
          <div class="luggage-shared">
            <strong>${escape(concierge.luggageSharedTitle)}</strong>
            <p>${escape(concierge.luggageShared)}</p>
          </div>
          <img class="luggage-photo" src="assets/home/shared-luggage-under-stairs.jpg" width="1024" height="768" alt="${escape(concierge.luggagePhotoAlt)}" loading="lazy" decoding="async">
        </div>
      </details>
    </section>
    <section class="section stay stay-view" id="stay" aria-labelledby="stay-title">
      <a class="arrival-back" href="#quick-links"><span aria-hidden="true">←</span> ${escape(concierge.backToGuide)}</a>
      <h1 id="stay-title">${copy.during}</h1>
      <section class="stay-part wifi-panel" id="wifi" aria-labelledby="wifi-title">
        <h3 id="wifi-title">${copy.wifi}</h3>
        <p>${escape(concierge.wifiConnect)}</p>
        ${renderCopyFields(key, wifiFields, { copied: concierge.wifiCopied, manual: concierge.wifiCopyManual })}
        <details class="fold wifi-qr">
          <summary>${escape(concierge.wifiQr)}</summary>
          <img src="assets/home/wifi-1f.jpg" width="1080" height="1527" alt="${escape(concierge.wifiQr)}" loading="lazy" decoding="async">
          <p>${copy.wifiSteps}</p>
        </details>
      </section>
      <div class="stay-part"><a class="map-link" href="#facilities">${copy.facilities}</a></div>
      <section class="stay-part" id="waste" aria-labelledby="waste-title">
        <h3 id="waste-title">${copy.waste}</h3>
        <ul class="manual-links">
${manualLinks(wasteGuides)}
        </ul>
      </section>
      <section class="stay-part checkout-panel" id="checkout" aria-labelledby="checkout-title">
        <h3 id="checkout-title">${copy.checkOut}</h3>
        <p>${copy.checkoutNote}</p>
        <section class="checkout-luggage" id="checkout-luggage" aria-labelledby="checkout-luggage-title">
          <h4 id="checkout-luggage-title">${escape(concierge.luggageAfterCheckout)}</h4>
          <p>${escape(concierge.checkoutLuggageNote)}</p>
          ${renderLockerGuide(concierge.locker, language.tag, escape)}
        </section>
      </section>
    </section>
    <section class="section stay-view" id="facilities" aria-labelledby="facilities-title">
      <a class="arrival-back" href="#quick-links"><span aria-hidden="true">←</span> ${escape(concierge.backToGuide)}</a>
      <h1 id="facilities-title">${copy.facilitiesTab}</h1>
      <ul class="manual-links" role="list">
${manualLinks(facilities)}
      </ul>
    </section>
    <section class="section" id="help" aria-labelledby="help-title">
      <h2 id="help-title">${copy.faq}</h2>
      <div class="faq">
${questions.map(([question, answer]) => `        <details class="fold"><summary>${question}</summary><p>${answer}</p></details>`).join('\n')}
      </div>
      <div class="contact-panel">
        <h3>${copy.contact}</h3>
        <p>${copy.contactNote}</p>
      </div>
    </section>
  </main>
${siteFooter(copy)}
${siteTabs(language)}
</body>
</html>
`;
}

export function renderNearby(language, { languages, logo, escape, homeStyle, languageStyle }) {
  const key = language.key;
  const copy = nearbyCopy[key];
  const home = homeCopy[key];
  const winter = winterCopy[key];
  const sections = ['food', 'experience'].map((section) => {
    const entries = places.filter((place) => place.section === section).map((place) => {
      const [name, description] = place.copy[key];
      const korean = key === 'ko' ? '' : `\n          <p class="place-name" lang="ko">${place.koreanName}</p>`;
      return `      <article class="place">
        <h3>${escape(name)}</h3>${korean}
        <p>${escape(description)}</p>
        <a class="place-link" href="${escape(place.url)}">${copy.details} <span aria-hidden="true">↗</span></a>
      </article>`;
    }).join('\n');
    return `    <section class="nearby-section" aria-labelledby="${section}-title">
      <h2 id="${section}-title">${copy[section]}</h2>
${entries}
    </section>`;
  }).join('\n');
  const formatDate = new Intl.DateTimeFormat(language.tag, {
    year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC',
  });
  const winterEntries = winterPlaces.map(({ mapName, start, end, official, copy: translations }) => {
    const [name, description] = translations[key];
    const date = (day) => `<time datetime="${day}">${formatDate.format(new Date(day))}</time>`;
    const schedule = start
      ? `${date(start)} — ${date(end)}`
      : end && winter.through.replace('{date}', date(end));
    return `      <article class="place">
        <h3>${escape(name)}</h3>${schedule ? `\n        <p class="winter-date">${schedule}</p>` : ''}
        <p>${escape(description)}</p>
        <p class="place-name" lang="ko">${mapName}</p>
        <div class="place-links">
          <a class="place-link" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(mapName + ' 서울')}">${home.map} <span aria-hidden="true">↗</span></a>
          <a class="place-link" href="${escape(official[key] ?? official.ko)}">${copy.details} <span aria-hidden="true">↗</span></a>
        </div>
      </article>`;
  }).join('\n');
  return `${pageHeader(escape(copy.title) + ' | PAUSE', language.tag, homeStyle, languageStyle)}
<body class="guest-page nearby-page" id="top">
${siteHeader(language, { languages, logo }, true)}
  <main class="wrap">
    <div class="nearby-heading">
      <p class="location">${home.location}</p>
      <h1>${copy.title}</h1>
    </div>
${sections}
    <section class="nearby-section winter-places" id="winter" aria-labelledby="winter-title">
      <p class="location">${winter.season}</p>
      <h2 id="winter-title">${winter.title}</h2>
${winterEntries}
    </section>
  </main>
${siteFooter(home)}
${siteTabs(language, true)}
</body>
</html>
`;
}
