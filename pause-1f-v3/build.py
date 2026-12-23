"""Build the standalone, four-language PAUSE 1F V3 guest site."""

import hashlib
import json
import re
from html import escape
from pathlib import Path
from urllib.parse import quote


ROOT = Path(__file__).parent
COPY = json.loads((ROOT / "content.json").read_text(encoding="utf-8"))
STYLE_VERSION = hashlib.sha256((ROOT / "style.css").read_bytes()).hexdigest()[:10]
KOREAN_ADDRESS = "서울특별시 동대문구 천호대로29가길 38-2, 1층"
ENGLISH_ADDRESS = "1F, 38-2, Cheonho-daero 29ga-gil, Dongdaemun-gu, Seoul, Republic of Korea"
NAVER_MAP = "https://map.naver.com/p/search/" + quote(KOREAN_ADDRESS.split(",")[0])
GOOGLE_MAP = "https://www.google.com/maps/search/?api=1&query=" + quote(KOREAN_ADDRESS.split(",")[0])
DEVICE_CROPS = {
    "ac": [(55, 535, 410, 440)],
    "heating": [(120, 590, 335, 365)],
    "ceiling-fan": [(565, 510, 255, 350)],
    "tv": [(125, 345, 250, 460), (120, 810, 275, 355)],
    "washer": [(175, 390, 400, 275), (620, 380, 400, 290)],
    "dryer": [(175, 390, 400, 275), (620, 380, 400, 290)],
}
LANGUAGE_ROUTER = """<script>
  (() => {
    // The shared directory URL chooses a language; explicit page URLs do not.
    if (!location.pathname.endsWith('/')) return;
    const pages = { ko: 'index.html', en: 'en.html', ja: 'ja.html', zh: 'zh-cn.html' };
    let language;
    try { language = localStorage.getItem('pause-1f-language'); } catch (_) {}
    if (!Object.prototype.hasOwnProperty.call(pages, language)) {
      const primary = (navigator.language || 'en').toLowerCase().split('-')[0];
      language = Object.prototype.hasOwnProperty.call(pages, primary) ? primary : 'en';
    }
    if (language !== 'ko') location.replace(pages[language] + location.search + location.hash);
  })();
  </script>"""


def existing_guide_html(guide_file):
    source = ROOT.parent / "source" / guide_file
    if not source.exists():
        source = ROOT.parent / guide_file
    return source.read_text(encoding="utf-8")


def existing_wifi_fields(guide_file):
    html = existing_guide_html(guide_file)
    wifi_start = html.index('<section class="stay-part wifi-panel" id="wifi"')
    fields_start = html.index('<div class="copy-fields"', wifi_start)
    qr_start = html.index('<details class="fold wifi-qr">', fields_start)
    fields = html[fields_start:qr_start].strip()
    if len(re.findall(r'class="copy-field"', fields)) != 3:
        raise ValueError(f"Unexpected Wi-Fi field count in {guide_file}")
    return fields


def existing_airport_routes(guide_file):
    html = existing_guide_html(guide_file)
    start = html.index('<section class="travel-card" id="airport"')
    section = html[start:html.index('</section>', start)]
    heading = re.search(r'<h3 id="airport-title">(.*?)</h3>', section, re.DOTALL)
    intro = re.search(r'<p>(.*?)</p>', section, re.DOTALL)
    routes = re.findall(r'<details class="fold airport-route"[^>]*>.*?</details>', section, re.DOTALL)
    if not heading or not intro or len(routes) != 2:
        raise ValueError(f"Incomplete airport guide in {guide_file}")
    routes = [route.replace('class="fold airport-route"', 'class="v3-airport-route"', 1) for route in routes]
    return heading.group(1).strip(), intro.group(1).strip(), "\n".join(routes)


def existing_delivery_apps(guide_file):
    html = existing_guide_html(guide_file)
    start = html.index('<section class="app-panel" id="delivery-apps"')
    section = html[start:html.index('</section>', start)]
    app_list = re.search(r'<ul class="app-downloads">.*?</ul>', section, re.DOTALL)
    notes = re.findall(r'<p class="app-note">(.*?)</p>', section, re.DOTALL)
    if not app_list or len(re.findall(r'<li\b', app_list.group())) != 2 or len(notes) != 2:
        raise ValueError(f"Incomplete delivery app guide in {guide_file}")
    app_list = app_list.group().replace('src="assets/', 'src="../assets/')
    app_list = app_list.replace('<a href="https://', '<a target="_blank" rel="noopener noreferrer" href="https://')
    return app_list, "\n".join(f'<p class="app-note">{note.strip()}</p>' for note in notes)


def existing_facility_guide(folder, code):
    source = ROOT.parent / "source-facilities" / folder / code / "index.html"
    if not source.exists():
        source = ROOT.parent / folder / code / "index.html"
    html = source.read_text(encoding="utf-8")

    def required(pattern):
        match = re.search(pattern, html, re.DOTALL)
        if not match:
            raise ValueError(f"Incomplete facility guide: {folder}/{code}")
        return match.group(1).strip()

    heading = required(r'<h2 id="instructions-title">(.*?)</h2>')
    steps = required(r'<ol>(.*?)</ol>')
    if len(re.findall(r"<li\b", steps)) < 2:
        raise ValueError(f"Missing facility steps: {folder}/{code}")
    note_match = re.search(r'<p class="manual-note">(.*?)</p>', html, re.DOTALL)
    note = note_match.group(1).strip() if note_match else ""
    diagram_title = required(r'<h2 class="diagram-title">(.*?)</h2>')
    return heading, steps, note, diagram_title


def build(code, c):
    def t(key):
        return escape(c[key], quote=True)

    def rules(key):
        return "".join(f"<li>{escape(item)}</li>" for item in c[key])

    def parking_card(number, place, address):
        title = t(f"parking_lot_{number}")
        hours = t(f"parking_lot_{number}_hours")
        rate = t(f"parking_lot_{number}_rate")
        map_label = t("naver")
        return f"""              <li class="parking-option">
                <h5>{title}</h5>
                <p class="parking-address" lang="ko">{escape(address)}</p>
                <dl class="parking-facts">
                  <div><dt>{t('parking_hours')}</dt><dd>{hours}</dd></div>
                  <div><dt>{t('parking_rate')}</dt><dd>{rate}</dd></div>
                </dl>
                <a class="parking-map" href="https://map.naver.com/p/entry/place/{place}" target="_blank" rel="noopener noreferrer" aria-label="{map_label} · {title}">{map_label} <span aria-hidden="true">↗</span></a>
              </li>"""

    filename = c["file"]
    wifi_fields = existing_wifi_fields(c["guide"])
    airport_title, airport_intro, airport_routes = existing_airport_routes(c["guide"])
    delivery_apps, delivery_notes = existing_delivery_apps(c["guide"])
    language_options = "\n".join(
        f'<a href="{value["file"]}" lang="{value["lang"]}" hreflang="{value["lang"]}" data-site-language="{key}"'
        + (' aria-current="page"' if key == code else "")
        + f'>{escape(value["name"])}</a>'
        for key, value in COPY.items()
    )
    facilities = []
    for number, (folder, key) in enumerate([
        ("ac", "facility_ac"), ("heating", "facility_heating"),
        ("ceiling-fan", "facility_fan"), ("tv", "facility_tv"),
        ("washer", "facility_washer"), ("dryer", "facility_dryer"),
    ], 1):
        heading, steps, note, diagram_title = existing_facility_guide(folder, code)
        diagram_path = f"../{folder}/images/{code}.png"
        device_crops = "".join(
            f'<svg viewBox="{x} {y} {width} {height}" aria-hidden="true" focusable="false">'
            f'<image href="{diagram_path}" width="1080" height="1560"/></svg>'
            for x, y, width, height in DEVICE_CROPS[folder]
        )
        facilities.append(
            f'<details class="facility-guide" id="facility-{folder}">'
            f'<summary><span>{number:02}</span><strong>{t(key)}</strong><b aria-hidden="true">⌄</b></summary>'
            f'<div class="facility-guide-body">'
            f'<div class="facility-guide-copy"><h3>{heading}</h3>'
            f'<figure class="facility-mobile-visual"><div class="device-crops device-crops--{len(DEVICE_CROPS[folder])}">{device_crops}</div>'
            f'<figcaption>{t("device_photo_caption")}</figcaption></figure><ol>{steps}</ol>'
            + (f'<p class="facility-guide-note">{note}</p>' if note else '')
            + f'</div><figure class="facility-diagram"><figcaption>{diagram_title}</figcaption>'
            f'<a href="../{folder}/images/{code}.png" target="_blank" rel="noopener noreferrer" aria-label="{t("open_full_image")} · {escape(diagram_title, quote=True)}">'
            f'<img src="{diagram_path}" width="1080" height="1560" alt="{escape(diagram_title, quote=True)}" loading="lazy" decoding="async">'
            f'<span>{t("open_full_image")} ↗</span></a></figure></div></details>'
        )
    facilities = "\n".join(facilities)
    address_html = escape(KOREAN_ADDRESS).replace(
        "38-2, 1층", '<span class="nowrap">38-2, 1층</span>'
    )
    footwear_steps = "\n".join(
        f'                  <div><dt>{escape(label)}</dt><dd>{escape(description)}</dd></div>'
        for label, description in c["footwear_steps"]
    )
    delivery_button = t("delivery_button_label")
    delivery_open_step = t("delivery_step2").replace(
        delivery_button, f'<span class="delivery-step-key">{delivery_button}</span>', 1
    )
    quick_groups = [
        ("quick_before", [
            ("address", "quick_address"), ("transport", "quick_transport"),
            ("luggage", "quick_luggage"), ("checkin", "quick_checkin"),
        ]),
        ("quick_during", [
            ("wifi", "quick_wifi"), ("facilities", "quick_facilities"),
            ("delivery", "quick_delivery"), ("waste", "quick_waste"),
            ("house-rules", "house_rules_title"),
        ]),
    ]
    quick_links = "\n".join(
        '<div class="quick-group">'
        + f'<h3><span>{group_number:02}</span>{t(group_key)}</h3>'
        + ''.join(
            f'<a href="#{target}"><span>{t(key)}</span><b aria-hidden="true">↗</b></a>'
            for target, key in items
        )
        + '</div>'
        for group_number, (group_key, items) in enumerate(quick_groups, 1)
    )
    walking_steps = "\n".join(
        f'<li><p>{escape(step)}</p><div class="walk-photo{" walk-photo--portrait" if index in (0, 9) else ""}" style="--photo-ratio:{296 if index in (0, 9) else 528}/394;--photo-width:{900 / (296 if index in (0, 9) else 528) * 100}%;--photo-left:{-(302 if index in (0, 9) else 186) / (296 if index in (0, 9) else 528) * 100}%;--photo-top:{-(1657 + 630 * index) / 394 * 100}%"><img src="../assets/home/yongdu-walk-photos.jpg" width="680" height="6006" alt="" loading="lazy"></div></li>'
        for index, step in enumerate(c["walk_steps"])
    )
    return f'''<!doctype html>
<html lang="{t("lang")}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#f3efe7">
  <meta name="robots" content="noindex, nofollow">
  <title>{t("title")}</title>
  {LANGUAGE_ROUTER if code == "ko" else ""}
  <link rel="preload" href="assets/fonts/SUIT-Variable.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="assets/fonts/MaruBuri-Light.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="style.css?v={STYLE_VERSION}">
  <link rel="stylesheet" href="../assets/guide/stay-visuals.css?v=waste-destination-icons-1">
  <script src="site.js?v=parking-cards-1" defer></script>
</head>
<body id="top" data-copied="{t("copied")}" data-copy-error="{t("copy_error")}">
  <header class="site-header">
    <a class="brand" href="#top" aria-label="PAUSE 1F"><img src="assets/pause-logo.png" width="440" height="414" alt="PAUSE"></a>
    <nav class="header-nav" aria-label="{t("nav_essentials")}">
      <a class="nav-space" href="#space">{t("nav_space")}</a>
      <a class="nav-guide" href="#essentials">{t("nav_essentials")} <span aria-hidden="true">↗</span></a>
      <details class="language-switch">
        <summary aria-label="{t("language_label")}">{t("short")} <span aria-hidden="true">⌄</span></summary>
        <div class="language-options">{language_options}</div>
      </details>
    </nav>
  </header>

  <main>
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-photo"><img src="assets/hero.webp" width="1600" height="1200" alt="{t("alt_overview")}" fetchpriority="high"><span>PAUSE 1F <i aria-hidden="true">/</i> SEOUL</span></div>
      <div class="hero-panel">
        <p class="eyebrow">SEOUL <span>/</span> DONGDAEMUN <span>/</span> 1F</p>
        <h1 id="hero-title">PAUSE <small>{t("brand_korean")}</small></h1>
        <div class="hero-mobile-address">
          <span>{t('address_label')}</span>
          <div><p lang="ko">{address_html}</p><button type="button" class="copy-button" data-copy="{escape(KOREAN_ADDRESS, quote=True)}" aria-label="{t('copy')} · {t('address_label')}">{t('copy')}</button></div>
          <a class="hero-mobile-map" href="{escape(NAVER_MAP if code == 'ko' else GOOGLE_MAP, quote=True)}" target="_blank" rel="noopener noreferrer">{t('mobile_map')} <span aria-hidden="true">↗</span></a>
          <p class="hero-copy-status" role="status" aria-live="polite"></p>
        </div>
        <nav class="hero-mobile-actions" aria-label="{t('mobile_nav')}">
          <a href="#checkin">{t('mobile_checkin')} <span aria-hidden="true">↗</span></a>
          <a href="#wifi">{t('mobile_wifi')} <span aria-hidden="true">↗</span></a>
          <a href="#delivery">{t('mobile_intercom')} <span aria-hidden="true">↗</span></a>
        </nav>
        <dl class="hero-mobile-facts">
          <div><dt>{t('checkin')}</dt><dd>16:00</dd></div>
          <div><dt>{t('hero_code_short')}</dt><dd>15:00 <small>{t('hero_code_day')}</small></dd></div>
          <div><dt>{t('hero_parking_short')}</dt><dd>{t('hero_no_parking')}</dd></div>
        </dl>
        <p class="hero-statement">{t("hero_1")}<br>{t("hero_2")}</p>
        <p class="hero-meaning">{t("hero_meaning")}</p>
        <div class="hero-actions">
          <a class="hero-primary" href="#checkin">{t("arrival_cta")} <span aria-hidden="true">↗</span></a>
          <a class="hero-secondary" href="#address">{t("address_cta")} <span aria-hidden="true">→</span></a>
        </div>
        <dl class="hero-times"><div><dt>{t("checkin")}</dt><dd>16:00</dd></div><div><dt>{t("checkout")}</dt><dd>11:00</dd></div></dl>
      </div>
    </section>

    <section class="essentials section-pad" id="essentials" aria-labelledby="essentials-title">
      <div class="section-heading"><span class="section-index">01 / {t("quick_kicker")}</span><div><h2 id="essentials-title">{t("quick_title")}</h2><p>{t("quick_intro")}</p></div></div>
      <nav class="quick-index" aria-label="{t("nav_essentials")}">{quick_links}</nav>
    </section>

    <section class="arrival section-pad" id="arrival" aria-labelledby="arrival-title">
      <div class="section-heading"><span class="section-index">02 / ARRIVAL</span><div><h2 id="arrival-title">{t("arrival_title")}</h2><p>{t("arrival_intro")}</p></div></div>
      <div class="arrival-body">
        <div class="address-block" id="address">
          <span class="sub-index">01 / ADDRESS</span>
          <h3>{t("address_label")}</h3>
          <div class="copy-row"><p lang="ko">{address_html}</p><button type="button" class="copy-button" data-copy="{escape(KOREAN_ADDRESS)}" aria-label="{t("copy")} · {t("address_label")}">{t("copy")}</button></div>
          <span class="address-caption">{t("address_en_label")}</span>
          <div class="copy-row english-address"><p lang="en">{escape(ENGLISH_ADDRESS)}</p><button type="button" class="copy-button" data-copy="{escape(ENGLISH_ADDRESS)}" aria-label="{t("copy")} · {t("address_en_label")}">{t("copy")}</button></div>
          <div class="map-links"><a href="{escape(NAVER_MAP, quote=True)}" target="_blank" rel="noopener noreferrer">{t("naver")} ↗</a><a href="{escape(GOOGLE_MAP, quote=True)}" target="_blank" rel="noopener noreferrer">{t("google")} ↗</a></div>
          <p class="copy-status" role="status" aria-live="polite"></p>
        </div>
        <div class="transport-block" id="transport">
          <span class="sub-index">02 / TRANSPORT & PARKING</span>
          <h3>{t('transport_title')}</h3>
          <p>{t("subway")}</p>
          <details class="walk-guide" id="walking-route"><summary>{t("route_photos")} <span aria-hidden="true">⌄</span></summary><div class="walk-guide-body"><p class="walk-notice">{t('walk_notice')}</p><ol class="walking-steps">{walking_steps}</ol></div></details>
          <div class="parking-summary" id="parking">
            <h4>{t('parking_title')}</h4>
            <p>{t('parking_no_onsite')}</p>
            <ul class="parking-options" role="list">
{parking_card(2, "1700591572", "서울 성동구 살곶이길 18")}
{parking_card(1, "36003346", "서울 동대문구 천호대로 145")}
            </ul>
            <p class="parking-caution">{t('parking_avoid')}</p>
            <p class="parking-note">{t('parking_verify')}</p>
          </div>
        </div>
      </div>
      <div class="airport-block" id="airport">
        <span class="sub-index">AIRPORT TRANSFER</span><h3>{airport_title}</h3><p>{airport_intro}</p>
        <div class="v3-airport-routes">{airport_routes}</div>
      </div>
      <div class="luggage-block" id="luggage">
        <div><span class="sub-index">03 / BEFORE CHECK-IN</span><h3>{t('luggage_title')}</h3>
          <dl class="luggage-facts">
            <div><dt>{t('luggage_when_label')}</dt><dd>{t('luggage_when')}</dd></div>
            <div><dt>{t('luggage_cost_label')}</dt><dd>{t('luggage_cost')}</dd></div>
          </dl>
          <ol class="luggage-steps">
            <li>{t('luggage_gate_step')}</li>
            <li>{t('luggage_place_before')}<strong lang="en">{t('luggage_place')}</strong>{t('luggage_place_after')}</li>
          </ol>
          <p class="luggage-shared">{t('luggage_shared')}</p>
          <p class="luggage-limit">{t('checkout_no_luggage')}</p>
        </div>
        <div class="luggage-location">
          <img src="../assets/guide/luggage-storage-sign.jpg" width="480" height="360" alt="{t('luggage_location_alt')}" loading="lazy" decoding="async">
        </div>
      </div>
    </section>

    <section class="checkin section-pad" id="checkin" aria-labelledby="checkin-title">
      <div class="section-heading"><span class="section-index">03 / CHECK-IN</span><div><h2 id="checkin-title">{t("checkin_title")}</h2><p>{t("door_intro")}</p></div></div>
      <div class="checkin-body">
        <dl class="checkin-times">
          <div><dt>{t("gate_code_label")}</dt><dd>12:00</dd></div>
          <div><dt>{t("door_code_label")}</dt><dd>15:00</dd></div>
          <div><dt>{t("entry_time_label")}</dt><dd>{t("entry_time")}</dd></div>
        </dl>
        <div class="door-steps">
          <article><div><span>01</span><h3>{t("gate_title")}</h3><p>{t("gate_text")}</p></div><img src="assets/main-gate.webp" width="680" height="682" alt="{t("gate_title")}" loading="lazy"></article>
          <article><div><span>02</span><h3>{t("door_title")}</h3><p>{t("door_text")}</p></div><img src="assets/first-floor-door.webp" width="568" height="568" alt="{t("door_title")}" loading="lazy"></article>
        </div>
      </div>
    </section>

    <section class="stay-info section-pad" id="wifi" aria-labelledby="wifi-title">
      <div class="section-heading"><span class="section-index">04 / WI-FI</span><div><h2 id="wifi-title">{t("wifi_title")}</h2><p>{t("wifi_intro")}</p></div></div>
      <div class="wifi-info">
        {wifi_fields}
        <details class="wifi-qr-view"><summary>{t('wifi_qr_label')} <span aria-hidden="true">⌄</span></summary><img src="../assets/home/wifi-1f.jpg" width="1080" height="1527" alt="{t('wifi_qr_alt')}" loading="lazy"><p>{t('wifi_qr_note')}</p></details>
      </div>
    </section>

    <section class="facilities section-pad" id="facilities" aria-labelledby="facilities-title">
      <div class="section-heading"><span class="section-index">05 / FACILITIES</span><div><h2 id="facilities-title">{t("facilities_title")}</h2><p>{t("facilities_intro")}</p></div></div>
      <div class="facility-guides">{facilities}</div>
    </section>

    <section class="daily section-pad" aria-labelledby="daily-title">
      <div class="section-heading"><span class="section-index">06 / DAILY LIFE</span><div><h2 id="daily-title">{t('daily_title')}</h2><p>{t('daily_intro')}</p></div></div>
      <div class="daily-grid">
        <section class="stay-rules" id="house-rules" aria-labelledby="house-rules-title">
          <h3 id="house-rules-title">{t('house_rules_title')}</h3>
          <dl class="stay-rules-list">
            <div>
              <dt><svg class="stay-rule-icon" aria-hidden="true" focusable="false"><use href="../assets/guide/house-rules-icons.svg#slippers"></use></svg><span>{t('footwear_title')}</span></dt>
              <dd>
                <dl class="stay-footwear">
{footwear_steps}
                </dl>
              </dd>
            </div>
            <div>
              <dt><svg class="stay-rule-icon" aria-hidden="true" focusable="false"><use href="../assets/guide/house-rules-icons.svg#no-smoking"></use></svg><span>{t('smoking_title')}</span></dt>
              <dd class="stay-smoking">
                <p>{t('smoking_scope_before')}<strong>{t('smoking_scope_emphasis')}</strong>{t('smoking_scope_after')}</p>
                <p class="stay-cctv">{t('smoking_cctv')}</p>
              </dd>
            </div>
          </dl>
        </section>
        <article class="delivery-block" id="delivery">
          <span class="sub-index">01 / DELIVERY</span><h3>{t('delivery_title')}</h3>
          <ol class="delivery-steps" role="list">
            <li><div><strong class="delivery-step-title">{t('delivery_step1_title')}</strong>{t('delivery_step1')}</div></li>
            <li><div><strong class="delivery-step-title">{t('delivery_step2_title')}</strong>{delivery_open_step}</div></li>
          </ol>
          <a class="intercom-photo" href="../assets/guide/intercom-with-sign.webp" target="_blank" rel="noopener noreferrer"><span class="intercom-image"><img src="../assets/guide/intercom-with-sign.webp" width="1448" height="1086" alt="{t('delivery_photo_alt')}" loading="lazy"><i class="intercom-screen-mark" aria-hidden="true"></i><i class="intercom-target" aria-hidden="true"></i><span class="intercom-step-marker intercom-step-marker--screen" aria-hidden="true">1</span><span class="intercom-step-marker intercom-step-marker--button" aria-hidden="true">2</span></span><span class="intercom-caption">{t('delivery_photo_caption')} ↗</span></a>
          <p>{t('delivery_intro')}</p>
          <details class="delivery-app-guide" id="delivery-apps">
            <summary>{t('delivery_app_link')} <span aria-hidden="true">⌄</span></summary>
            <div class="delivery-app-body">
              {delivery_apps}
              {delivery_notes}
              <div class="delivery-app-address"><span>{t('delivery_address_label')}</span><div class="copy-row"><p lang="ko">{address_html}</p><button type="button" class="copy-button" data-copy="{escape(KOREAN_ADDRESS, quote=True)}" aria-label="{t('copy')} · {t('delivery_address_label')}" hidden>{t('copy')}</button></div><p class="copy-status" role="status" aria-live="polite"></p></div>
            </div>
          </details>
        </article>
        <article class="waste-block" id="waste" aria-labelledby="waste-title">
          <span class="sub-index">02 / WASTE</span><h3 id="waste-title">{t('waste_title')}</h3>
          <table class="waste-placement" role="table" id="waste-inside" aria-labelledby="waste-title">
            <thead role="rowgroup">
              <tr role="row"><th scope="col" role="columnheader">{t('waste_column_type')}</th><th scope="col" role="columnheader">{t('waste_column_inside')}</th><th scope="col" role="columnheader">{t('waste_column_outside')}</th></tr>
            </thead>
            <tbody role="rowgroup">
              <tr role="row"><th scope="row" role="rowheader"><svg class="waste-kind-icon" aria-hidden="true" focusable="false"><use href="../assets/guide/waste-icons.svg?v=waste-destination-icons-1#food-waste"></use></svg>{t('waste_type_food')}</th><td role="cell"><span class="waste-mobile-label" aria-hidden="true">{t('waste_column_inside')}</span><svg class="waste-destination-icon" aria-hidden="true" focusable="false"><use href="../assets/guide/waste-icons.svg?v=waste-destination-icons-1#food-container"></use></svg>{t('waste_food_inside')}</td><td role="cell"><span class="waste-mobile-label" aria-hidden="true">{t('waste_column_outside')}</span><svg class="waste-destination-icon" aria-hidden="true" focusable="false"><use href="../assets/guide/waste-icons.svg?v=waste-destination-icons-1#outside-bin"></use></svg>{t('waste_food_outside')}</td></tr>
              <tr role="row"><th scope="row" role="rowheader"><svg class="waste-kind-icon" aria-hidden="true" focusable="false"><use href="../assets/guide/waste-icons.svg?v=waste-destination-icons-1#general-waste"></use></svg>{t('waste_type_general')}</th><td role="cell"><span class="waste-mobile-label" aria-hidden="true">{t('waste_column_inside')}</span><svg class="waste-destination-icon" aria-hidden="true" focusable="false"><use href="../assets/guide/waste-icons.svg?v=waste-destination-icons-1#general-waste"></use></svg>{t('waste_general_inside')}</td><td role="cell"><span class="waste-mobile-label" aria-hidden="true">{t('waste_column_outside')}</span><svg class="waste-destination-icon" aria-hidden="true" focusable="false"><use href="../assets/guide/waste-icons.svg?v=waste-destination-icons-1#brick-wall"></use></svg>{t('waste_wall')}</td></tr>
              <tr role="row"><th scope="row" role="rowheader"><svg class="waste-kind-icon" aria-hidden="true" focusable="false"><use href="../assets/guide/waste-icons.svg?v=waste-destination-icons-1#recycling"></use></svg>{t('waste_type_recycling')}</th><td role="cell"><span class="waste-mobile-label" aria-hidden="true">{t('waste_column_inside')}</span><svg class="waste-destination-icon" aria-hidden="true" focusable="false"><use href="../assets/guide/waste-icons.svg?v=waste-destination-icons-1#sorting-bins"></use></svg>{t('waste_recycling_inside')}</td><td role="cell"><span class="waste-mobile-label" aria-hidden="true">{t('waste_column_outside')}</span><svg class="waste-destination-icon" aria-hidden="true" focusable="false"><use href="../assets/guide/waste-icons.svg?v=waste-destination-icons-1#brick-wall"></use></svg>{t('waste_wall')}</td></tr>
            </tbody>
          </table>
          <p class="waste-outside-note" id="waste-outside">{t('waste_outside_note')}</p>
          <div class="waste-guides">
            <details class="waste-guide waste-photo-guide">
            <summary>{t('waste_photos_label')} <span aria-hidden="true">⌄</span></summary>
            <div class="waste-photos">
              <figure class="waste-location">
                <a href="../assets/guide/pause-waste-1f-food-reference.jpg" target="_blank" rel="noopener noreferrer">
                  <img src="../assets/guide/pause-waste-1f-food-reference.jpg" width="342" height="293" alt="{t('waste_inside_photo_caption')}" loading="lazy" decoding="async">
                </a>
                <figcaption>{t('waste_inside_photo_caption')}</figcaption>
              </figure>
              <figure class="waste-location waste-location--outdoor">
                <a href="../assets/guide/pause-waste-shared-disposal.jpg" target="_blank" rel="noopener noreferrer">
                  <img src="../assets/guide/pause-waste-shared-disposal.jpg" width="905" height="419" alt="{t('waste_outside_photo_caption')}" loading="lazy" decoding="async">
                </a>
                <figcaption>{t('waste_outside_photo_caption')}</figcaption>
              </figure>
            </div>
          </details>
            <details class="waste-guide waste-sorting-guide">
              <summary>{t('waste_more')} <span aria-hidden="true">⌄</span></summary>
              <div class="waste-groups">
                <ul>{rules('waste_handling')}</ul>
                <p>{t('waste_help')}</p>
              </div>
            </details>
          </div>
        </article>
      </div>
    </section>

    <section class="checkout-section section-pad" id="checkout" aria-labelledby="checkout-title">
      <div class="section-heading"><span class="section-index">07 / CHECK-OUT</span><div><h2 id="checkout-title">{t('checkout_title')}</h2><p>{t('checkout_text')}</p></div></div>
      <div class="checkout-body">
        <strong>11:00</strong>
        <ul class="checkout-steps">{rules('checkout_steps')}</ul>
        <p>{t('checkout_no_luggage')}</p>
        <p>{t('checkout_lost_found')}</p>
        <p>{t('checkout_station')}</p>
        <p>{t('checkout_locker_location')}</p>
      </div>
    </section>

    <section class="space section-pad" id="space" aria-labelledby="space-title">
      <div class="section-heading"><span class="section-index">08 / {t("space_kicker")}</span><div><h2 id="space-title">{t("space_title_1")}<br>{t("space_title_2")}</h2><p>{t("space_intro")}</p></div></div>
      <div class="photo-story"><figure class="photo-wide"><img src="assets/space.webp" width="1600" height="1200" alt="{t("alt_overview")}" loading="lazy"><figcaption>{t("overview")} <span>{t("overview_caption")}</span></figcaption></figure><figure class="photo-narrow"><img src="assets/dining.webp" width="1600" height="1200" alt="{t("alt_dining")}" loading="lazy"><figcaption>{t("dining")} <span>{t("dining_caption")}</span></figcaption></figure></div>
    </section>
    <section class="rooms section-pad" id="rooms" aria-labelledby="rooms-title">
      <div class="section-heading"><span class="section-index">09 / {t("rooms_kicker")}</span><div><h2 id="rooms-title">{t("rooms_title")}</h2><p>{t("rooms_intro")}</p></div></div>
      <div class="room-list">
        <figure><img src="assets/room1.webp" width="1600" height="1200" alt="{t("alt_room1")}" loading="lazy"><figcaption><span>01</span><strong>{t("room1")}</strong><small>{t("room1_desc")}</small></figcaption></figure>
        <figure><img src="assets/room2.webp" width="1600" height="1200" alt="{t("alt_room2")}" loading="lazy"><figcaption><span>02</span><strong>{t("room2")}</strong><small>{t("room2_desc")}</small></figcaption></figure>
        <figure><img src="assets/room3.webp" width="1600" height="1200" alt="{t("alt_room3")}" loading="lazy"><figcaption><span>03</span><strong>{t("room3")}</strong><small>{t("room3_desc")}</small></figcaption></figure>
      </div>
    </section>

    <section class="more-guide section-pad" aria-labelledby="more-title"><span class="section-index">10 / {t("guide_kicker")}</span><div><h2 id="more-title">{t("help_title")}</h2><p>{t("help_text")}</p><a class="full-guide-link" href="#essentials">{t("back_to_guide")} <span aria-hidden="true">↑</span></a></div></section>
  </main>
  <footer><a class="footer-brand" href="#top">PAUSE <small>1F · SEOUL</small></a><span>1F · DONGDAEMUN · SEOUL</span></footer>
</body>
</html>
'''


for code, content in COPY.items():
    (ROOT / content["file"]).write_text(build(code, content), encoding="utf-8")
