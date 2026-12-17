const seoul = document.querySelector('.seoul-weather');
const locale = document.documentElement.lang;
const zone = 'Asia/Seoul';
const now = new Date();
const day = new Intl.DateTimeFormat('sv-SE', {
  timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit',
}).format(now);
const date = seoul.querySelector('.seoul-date');
date.dateTime = day;
date.textContent = new Intl.DateTimeFormat(locale, {
  timeZone: zone, month: 'long', day: 'numeric', weekday: 'short',
}).format(now);
date.hidden = false;

const conditions = [
  { codes: [113], icon: '☼', labels: ['맑음', 'Clear', '晴', '晴れ'] },
  { codes: [116], icon: '☁︎', labels: ['구름 조금', 'Partly cloudy', '局部多云', '一部曇り'] },
  { codes: [119, 122], icon: '☁︎', labels: ['흐림', 'Cloudy', '阴', '曇り'] },
  { codes: [143, 248, 260], icon: '≋', labels: ['안개', 'Fog', '雾', '霧'] },
  { codes: [179, 182, 185, 227, 230, 281, 284, 311, 314, 317, 320, 323, 326, 329, 332, 335, 338, 350, 362, 365, 368, 371, 374, 377], icon: '❄︎', labels: ['눈·진눈깨비', 'Snow / sleet', '雪或雨夹雪', '雪・みぞれ'] },
  { codes: [176, 263, 266, 293, 296, 299, 302, 305, 308, 353, 356, 359], icon: '☂︎', labels: ['비', 'Rain', '雨', '雨'] },
  { codes: [200, 386, 389, 392, 395], icon: 'ϟ', labels: ['뇌우', 'Thunder', '雷雨', '雷雨'] },
];
const language = ['ko', 'en', 'zh-cn', 'ja'].indexOf(seoul.dataset.language);
const fallbackCondition = { icon: '☼', labels: ['서울', 'Seoul', '首尔', 'ソウル'] };
const temperature = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 });
const degrees = (value) => value != null && /^-?\d+(\.\d+)?$/.test(value) ? Number(value) : NaN;

try {
  const response = await fetch('https://wttr.in/Seoul?format=j1', {
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    signal: AbortSignal.timeout(6000),
  });
  if (!response.ok) throw new Error('Weather unavailable');
  const result = await response.json();
  const forecast = result.data ?? result;
  const current = forecast.current_condition?.[0];
  const currentC = degrees(current?.temp_C);
  if (!Number.isFinite(currentC)) throw new Error('Current temperature unavailable');

  const condition = conditions.find(({ codes }) => codes.includes(Number(current.weatherCode))) ?? fallbackCondition;
  seoul.querySelector('.weather-icon').textContent = condition.icon;
  seoul.querySelector('.weather-condition').textContent = condition.labels[language];
  seoul.querySelector('.weather-temperature').textContent = `${temperature.format(currentC)}°C`;
  const today = forecast.weather?.find(({ date }) => date === day);
  const high = degrees(today?.maxtempC);
  const low = degrees(today?.mintempC);
  if (Number.isFinite(high) && Number.isFinite(low)) {
    seoul.querySelector('.weather-high').textContent = `${temperature.format(high)}°`;
    seoul.querySelector('.weather-low').textContent = `${temperature.format(low)}°`;
    seoul.querySelector('.weather-range').hidden = false;
  }
  seoul.querySelector('.weather-values').hidden = false;
  seoul.querySelector('.weather-source').hidden = false;
  seoul.querySelector('.weather-fallback').hidden = true;
} catch {
  // The direct Seoul forecast link remains available when the feed is offline.
}
