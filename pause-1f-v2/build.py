"""Generate the four static language pages for the separate PAUSE 1F concept."""

from html import escape
from pathlib import Path


ROOT = Path(__file__).parent

COPY = {
    "ko": {
        "file": "index.html", "lang": "ko", "name": "한국어", "short": "KO", "guide": "ko.html",
        "title": "파우제 1F | PAUSE — 서울 동대문 프라이빗 스테이",
        "nav_space": "공간", "nav_rooms": "객실", "nav_guide": "투숙 안내",
        "eyebrow": "PRIVATE STAY · DONGDAEMUN", "brand_korean": "파우제",
        "hero_1": "서울 동대문,", "hero_2": "햇빛이 드는 집.",
        "lead_1": "나무 격자 사이로 빛이 스며드는 1층.",
        "lead_2": "여행의 속도를 잠시 늦추는 공간.",
        "explore": "공간 둘러보기", "open_guide": "투숙 안내 보기", "checkin": "체크인", "checkout": "체크아웃",
        "space_kicker": "THE SPACE", "space_title_1": "머무는 시간에", "space_title_2": "여백을 더하다.",
        "space_intro": "햇살과 나무의 질감이 머무는 파우제 1층. 공간의 모습을 먼저 둘러보세요.",
        "overview": "전경", "overview_caption": "빛이 드는 1층", "dining": "다이닝", "dining_caption": "함께 머무는 자리",
        "rooms_kicker": "THE ROOMS", "rooms_title": "각자의 속도로 쉬는 공간.",
        "rooms_intro": "세 방의 모습과 구성을 사진으로 확인해 보세요.",
        "room1": "방 1", "room1_desc": "퀸 침대 2개", "room2": "방 2", "room2_desc": "침대 1개",
        "room3": "방 3", "room3_desc": "다다미 공간",
        "guide_kicker": "GUEST GUIDE", "guide_title": "머무는 동안 필요한 것들.",
        "guide_intro": "도착부터 체크아웃까지, 필요한 안내를 바로 찾아보세요.",
        "guide_all": "전체 투숙 안내 보기", "essential1": "체크인 전", "essential2": "와이파이",
        "essential3": "시설 가이드", "essential4": "체크아웃",
        "old_site": "기존 사이트 보기", "version": "별도 디자인 시안 · V2",
        "alt_overview": "햇빛이 드는 파우제 1층 전경", "alt_dining": "파우제 다이닝 공간",
        "alt_room1": "퀸 침대 두 개가 있는 방 1", "alt_room2": "침대 한 개가 있는 방 2",
        "alt_room3": "다다미 공간인 방 3", "language_label": "언어 선택",
    },
    "en": {
        "file": "en.html", "lang": "en", "name": "English", "short": "EN", "guide": "en.html",
        "title": "PAUSE 1F | A private stay in Dongdaemun, Seoul",
        "nav_space": "The space", "nav_rooms": "Rooms", "nav_guide": "Guest guide",
        "eyebrow": "PRIVATE STAY · DONGDAEMUN", "brand_korean": "파우제",
        "hero_1": "A quiet home", "hero_2": "in Seoul.",
        "lead_1": "Sunlight moves across the wood and linen of our first floor.",
        "lead_2": "A place to slow down for a while.",
        "explore": "Explore the space", "open_guide": "Open guest guide", "checkin": "Check-in", "checkout": "Check-out",
        "space_kicker": "THE SPACE", "space_title_1": "Room to pause,", "space_title_2": "room to stay.",
        "space_intro": "Discover the sunlit spaces and warm wood of PAUSE 1F.",
        "overview": "Overview", "overview_caption": "The sunlit first floor", "dining": "Dining", "dining_caption": "A place to gather",
        "rooms_kicker": "THE ROOMS", "rooms_title": "Rest at your own pace.",
        "rooms_intro": "See the layout of the three rooms before you arrive.",
        "room1": "Room 1", "room1_desc": "Two queen beds", "room2": "Room 2", "room2_desc": "One bed",
        "room3": "Room 3", "room3_desc": "Tatami room",
        "guide_kicker": "GUEST GUIDE", "guide_title": "Everything for your stay.",
        "guide_intro": "Find what you need, from arrival to check-out.",
        "guide_all": "View the full guest guide", "essential1": "Before check-in", "essential2": "Wi-Fi",
        "essential3": "Facilities", "essential4": "Check-out",
        "old_site": "View the current site", "version": "Separate design concept · V2",
        "alt_overview": "Sunlit overview of the PAUSE first floor", "alt_dining": "PAUSE dining space",
        "alt_room1": "Room 1 with two queen beds", "alt_room2": "Room 2 with one bed",
        "alt_room3": "Room 3 with a tatami area", "language_label": "Choose language",
    },
    "ja": {
        "file": "ja.html", "lang": "ja", "name": "日本語", "short": "JA", "guide": "ja.html",
        "title": "PAUSE 1F | ソウル・東大門のプライベートステイ",
        "nav_space": "空間", "nav_rooms": "お部屋", "nav_guide": "宿泊ガイド",
        "eyebrow": "PRIVATE STAY · DONGDAEMUN", "brand_korean": "パウゼ",
        "hero_1": "ソウル・東大門、", "hero_2": "光が差し込む家。",
        "lead_1": "木の格子の間を、やわらかな光が通り抜ける1階。",
        "lead_2": "旅の歩みを少しゆるめる場所です。",
        "explore": "空間を見る", "open_guide": "宿泊ガイドを見る", "checkin": "チェックイン", "checkout": "チェックアウト",
        "space_kicker": "THE SPACE", "space_title_1": "滞在の時間に、", "space_title_2": "余白を。",
        "space_intro": "陽光と木のぬくもりがあるPAUSEの1階をご覧ください。",
        "overview": "全景", "overview_caption": "光が差し込む1階", "dining": "ダイニング", "dining_caption": "集いの場所",
        "rooms_kicker": "THE ROOMS", "rooms_title": "自分のペースで休む場所。",
        "rooms_intro": "3つのお部屋の様子と構成を写真でご確認ください。",
        "room1": "部屋 1", "room1_desc": "クイーンベッド2台", "room2": "部屋 2", "room2_desc": "ベッド1台",
        "room3": "部屋 3", "room3_desc": "畳の空間",
        "guide_kicker": "GUEST GUIDE", "guide_title": "滞在に必要なご案内。",
        "guide_intro": "到着からチェックアウトまで、必要な情報をすぐに探せます。",
        "guide_all": "宿泊ガイドをすべて見る", "essential1": "チェックイン前", "essential2": "Wi-Fi",
        "essential3": "設備ガイド", "essential4": "チェックアウト",
        "old_site": "現在のサイトを見る", "version": "別デザイン案 · V2",
        "alt_overview": "陽光が差し込むPAUSEの1階全景", "alt_dining": "PAUSEのダイニング",
        "alt_room1": "クイーンベッド2台の部屋1", "alt_room2": "ベッド1台の部屋2",
        "alt_room3": "畳のある部屋3", "language_label": "言語を選択",
    },
    "zh-cn": {
        "file": "zh-cn.html", "lang": "zh-Hans", "name": "简体中文", "short": "ZH", "guide": "zh-cn.html",
        "title": "PAUSE 1F | 首尔东大门私人住宿",
        "nav_space": "空间", "nav_rooms": "房间", "nav_guide": "入住指南",
        "eyebrow": "PRIVATE STAY · DONGDAEMUN", "brand_korean": "PAUSE · 파우제",
        "hero_1": "首尔东大门，", "hero_2": "阳光洒进的家。",
        "lead_1": "阳光穿过木格栅，洒进一楼空间。",
        "lead_2": "在这里放慢旅行的脚步。",
        "explore": "探索空间", "open_guide": "查看入住指南", "checkin": "入住", "checkout": "退房",
        "space_kicker": "THE SPACE", "space_title_1": "为停留的时光", "space_title_2": "留一点余白。",
        "space_intro": "看看有阳光与木质纹理相伴的PAUSE一楼。",
        "overview": "全景", "overview_caption": "阳光洒进的一楼", "dining": "餐厅", "dining_caption": "相聚的地方",
        "rooms_kicker": "THE ROOMS", "rooms_title": "按自己的节奏休息。",
        "rooms_intro": "通过照片了解三个房间的布局。",
        "room1": "房间 1", "room1_desc": "两张大床", "room2": "房间 2", "room2_desc": "一张床",
        "room3": "房间 3", "room3_desc": "榻榻米空间",
        "guide_kicker": "GUEST GUIDE", "guide_title": "住宿所需，一目了然。",
        "guide_intro": "从抵达到退房，快速找到所需信息。",
        "guide_all": "查看完整入住指南", "essential1": "入住前", "essential2": "Wi-Fi",
        "essential3": "设施指南", "essential4": "退房",
        "old_site": "查看当前网站", "version": "独立设计方案 · V2",
        "alt_overview": "阳光洒进PAUSE一楼的全景", "alt_dining": "PAUSE餐厅",
        "alt_room1": "有两张大床的房间1", "alt_room2": "有一张床的房间2",
        "alt_room3": "榻榻米房间3", "language_label": "选择语言",
    },
}


def page(c):
    def t(key):
        return escape(c[key])

    language_links = "\n".join(
        f'<a href="{entry["file"]}" lang="{entry["lang"]}" hreflang="{entry["lang"]}"'
        + (' aria-current="page"' if entry is c else '')
        + f'>{escape(entry["name"])}</a>'
        for entry in COPY.values()
    )
    guide = "../" + c["guide"]
    return f'''<!doctype html>
<html lang="{t("lang")}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#26231f">
  <meta name="robots" content="noindex, nofollow">
  <title>{t("title")}</title>
  <link rel="stylesheet" href="style.css">
</head>
<body id="top">
  <main>
    <section class="cover" aria-label="PAUSE 1F">
      <div class="cover-photo">
        <img src="assets/overview.webp" width="1600" height="1200" alt="{t("alt_overview")}" fetchpriority="high">
        <span class="photo-index">PAUSE 1F <span>SEOUL, KOREA</span></span>
      </div>
      <header class="masthead">
        <a class="masthead-logo" href="#top" aria-label="PAUSE 1F"><img src="assets/pause-logo.png" width="440" height="414" alt="PAUSE"></a>
        <nav class="main-nav" aria-label="{t("nav_guide")}">
          <a class="nav-space" href="#space">{t("nav_space")}</a>
          <a class="nav-rooms" href="#rooms">{t("nav_rooms")}</a>
          <a href="{guide}">{t("nav_guide")} <span aria-hidden="true">↗</span></a>
          <details class="language-switch">
            <summary aria-label="{t("language_label")}">{t("short")} <span aria-hidden="true">⌄</span></summary>
            <div class="language-options">{language_links}</div>
          </details>
        </nav>
      </header>
      <div class="cover-copy">
        <div class="cover-copy-inner">
          <p class="eyebrow"><span class="eyebrow-line"></span>{t("eyebrow")}</p>
          <h1 class="hero-name">PAUSE <span>{t("brand_korean")}</span></h1>
          <p class="hero-statement">{t("hero_1")}<br>{t("hero_2")}</p>
          <p class="lead">{t("lead_1")}<br class="lead-break">{t("lead_2")}</p>
          <div class="cover-actions">
            <a class="primary-action" href="#space">{t("explore")} <span aria-hidden="true">↗</span></a>
            <a class="secondary-action" href="{guide}">{t("open_guide")} <span aria-hidden="true">→</span></a>
          </div>
        </div>
        <div class="cover-meta">
          <div><span>{t("checkin")}</span><strong>16:00</strong></div>
          <div><span>{t("checkout")}</span><strong>11:00</strong></div>
          <p>SEOUL · KOREA</p>
        </div>
      </div>
    </section>

    <section class="space" id="space" aria-labelledby="space-title">
      <div class="space-heading">
        <p class="section-number">01 <span>{t("space_kicker")}</span></p>
        <div>
          <h2 id="space-title">{t("space_title_1")}<br>{t("space_title_2")}</h2>
          <p>{t("space_intro")}</p>
        </div>
      </div>
      <div class="photo-story">
        <figure class="photo-story-large">
          <img src="assets/space.webp" width="1600" height="1200" alt="{t("alt_overview")}" loading="lazy">
          <figcaption><span>{t("overview")}</span><strong>{t("overview_caption")}</strong></figcaption>
        </figure>
        <figure class="photo-story-small">
          <img src="assets/dining.webp" width="1600" height="1200" alt="{t("alt_dining")}" loading="lazy">
          <figcaption><span>{t("dining")}</span><strong>{t("dining_caption")}</strong></figcaption>
        </figure>
      </div>
    </section>

    <section class="rooms" id="rooms" aria-labelledby="rooms-title">
      <div class="rooms-heading">
        <p class="section-number">02 <span>{t("rooms_kicker")}</span></p>
        <div><h2 id="rooms-title">{t("rooms_title")}</h2><p>{t("rooms_intro")}</p></div>
      </div>
      <div class="rooms-grid">
        <figure><img src="assets/room1.webp" width="1600" height="1200" alt="{t("alt_room1")}" loading="lazy"><figcaption><span>01</span><strong>{t("room1")}</strong><small>{t("room1_desc")}</small></figcaption></figure>
        <figure><img src="assets/room2.webp" width="1600" height="1200" alt="{t("alt_room2")}" loading="lazy"><figcaption><span>02</span><strong>{t("room2")}</strong><small>{t("room2_desc")}</small></figcaption></figure>
        <figure><img src="assets/room3.webp" width="1600" height="1200" alt="{t("alt_room3")}" loading="lazy"><figcaption><span>03</span><strong>{t("room3")}</strong><small>{t("room3_desc")}</small></figcaption></figure>
      </div>
    </section>

    <section class="guide-entrance" id="guide" aria-labelledby="guide-title">
      <p class="section-number">03 <span>{t("guide_kicker")}</span></p>
      <div class="guide-heading"><h2 id="guide-title">{t("guide_title")}</h2><p>{t("guide_intro")}</p></div>
      <nav class="essentials" aria-label="{t("guide_title")}">
        <a href="{guide}#before-stay"><span>01</span>{t("essential1")}<b aria-hidden="true">↗</b></a>
        <a href="{guide}#wifi"><span>02</span>{t("essential2")}<b aria-hidden="true">↗</b></a>
        <a href="{guide}#facilities"><span>03</span>{t("essential3")}<b aria-hidden="true">↗</b></a>
        <a href="{guide}#checkout"><span>04</span>{t("essential4")}<b aria-hidden="true">↗</b></a>
      </nav>
      <a class="all-guide" href="{guide}">{t("guide_all")} <span aria-hidden="true">↗</span></a>
    </section>
  </main>
  <footer><a class="footer-brand" href="#top">PAUSE <small>1F · SEOUL</small></a><span>{t("version")}</span><a href="{guide}">{t("old_site")} ↗</a></footer>
</body>
</html>
'''


for content in COPY.values():
    (ROOT / content["file"]).write_text(page(content), encoding="utf-8")
