"""Build the standalone, four-language PAUSE 1F V3 guest site."""

import json
from html import escape
from pathlib import Path
from urllib.parse import quote


ROOT = Path(__file__).parent
COPY = json.loads((ROOT / "content.json").read_text(encoding="utf-8"))
KOREAN_ADDRESS = "서울특별시 동대문구 천호대로29가길 38-2, 1층"
ENGLISH_ADDRESS = "1F, 38-2, Cheonho-daero 29ga-gil, Dongdaemun-gu, Seoul, Republic of Korea"
NAVER_MAP = "https://map.naver.com/p/search/" + quote(KOREAN_ADDRESS.split(",")[0])
GOOGLE_MAP = "https://www.google.com/maps/search/?api=1&query=" + quote(KOREAN_ADDRESS.split(",")[0])


def build(code, c):
    def t(key):
        return escape(c[key], quote=True)

    filename = c["file"]
    guide = "../" + c["guide"]
    language_options = "\n".join(
        f'<a href="{value["file"]}" lang="{value["lang"]}" hreflang="{value["lang"]}"'
        + (' aria-current="page"' if key == code else "")
        + f'>{escape(value["name"])}</a>'
        for key, value in COPY.items()
    )
    facilities = "\n".join(
        f'<a href="../{folder}/{code}/"><span>{number:02}</span><strong>{t(key)}</strong><b aria-hidden="true">↗</b></a>'
        for number, (folder, key) in enumerate([
            ("ac", "facility_ac"), ("heating", "facility_heating"),
            ("ceiling-fan", "facility_fan"), ("tv", "facility_tv"),
            ("washer", "facility_washer"), ("dryer", "facility_dryer"),
        ], 1)
    )
    address_html = escape(KOREAN_ADDRESS).replace(
        "38-2, 1층", '<span class="nowrap">38-2, 1층</span>'
    )
    return f'''<!doctype html>
<html lang="{t("lang")}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#f3efe7">
  <meta name="robots" content="noindex, nofollow">
  <title>{t("title")} · V3</title>
  <link rel="stylesheet" href="style.css">
  <script src="site.js" defer></script>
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
      <div class="hero-photo"><img src="assets/hero.webp" width="1600" height="1200" alt="{t("alt_overview")}" fetchpriority="high"><span>PAUSE 1F · SEOUL</span></div>
      <div class="hero-panel">
        <p class="eyebrow">PRIVATE STAY <span>·</span> DONGDAEMUN</p>
        <h1 id="hero-title">PAUSE <small>{t("brand_korean")}</small></h1>
        <p class="hero-statement">{t("hero_1")}<br>{t("hero_2")}</p>
        <div class="hero-actions">
          <a class="hero-primary" href="#checkin">{t("arrival_cta")} <span aria-hidden="true">↗</span></a>
          <a class="hero-secondary" href="#address">{t("address_cta")} <span aria-hidden="true">→</span></a>
        </div>
        <dl class="hero-times"><div><dt>{t("checkin")}</dt><dd>16:00</dd></div><div><dt>{t("checkout")}</dt><dd>11:00</dd></div></dl>
      </div>
    </section>

    <section class="essentials section-pad" id="essentials" aria-labelledby="essentials-title">
      <div class="section-heading"><span class="section-index">01 / {t("quick_kicker")}</span><div><h2 id="essentials-title">{t("quick_title")}</h2><p>{t("quick_intro")}</p></div></div>
      <nav class="quick-index" aria-label="{t("nav_essentials")}">
        <a href="#address"><span>01</span><strong>{t("quick_address")}</strong><b aria-hidden="true">↗</b></a>
        <a href="#checkin"><span>02</span><strong>{t("quick_checkin")}</strong><b aria-hidden="true">↗</b></a>
        <a href="#wifi"><span>03</span><strong>{t("quick_wifi")}</strong><b aria-hidden="true">↗</b></a>
        <a href="#facilities"><span>04</span><strong>{t("quick_facilities")}</strong><b aria-hidden="true">↗</b></a>
        <a href="#transport"><span>05</span><strong>{t("quick_transport")}</strong><b aria-hidden="true">↗</b></a>
        <a href="#checkout"><span>06</span><strong>{t("quick_checkout")}</strong><b aria-hidden="true">↗</b></a>
      </nav>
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
          <span class="sub-index">02 / SUBWAY</span>
          <p>{t("subway")}</p>
          <a href="{guide}#walking-route">{t("route_photos")} ↗</a>
        </div>
      </div>
    </section>

    <section class="checkin section-pad" id="checkin" aria-labelledby="checkin-title">
      <div class="section-heading"><span class="section-index">03 / CHECK-IN</span><div><h2 id="checkin-title">{t("checkin_title")}</h2><p>{t("door_intro")}</p></div></div>
      <div class="checkin-body">
        <dl class="checkin-times"><div><dt>{t("code_time_label")}</dt><dd>{t("code_time")}</dd></div><div><dt>{t("entry_time_label")}</dt><dd>{t("entry_time")}</dd></div></dl>
        <div class="door-steps">
          <article><img src="assets/main-gate.webp" width="680" height="682" alt="{t("gate_title")}" loading="lazy"><div><span>01</span><h3>{t("gate_title")}</h3><p>{t("gate_text")}</p></div></article>
          <article><img src="assets/first-floor-door.webp" width="568" height="568" alt="{t("door_title")}" loading="lazy"><div><span>02</span><h3>{t("door_title")}</h3><p>{t("door_text")}</p></div></article>
        </div>
        <a class="text-link" href="{guide}#before-stay">{t("detailed_arrival")} <span aria-hidden="true">↗</span></a>
      </div>
    </section>

    <section class="stay-info section-pad" id="wifi" aria-labelledby="wifi-title">
      <div class="section-heading"><span class="section-index">04 / DURING YOUR STAY</span><div><h2 id="wifi-title">{t("wifi_title")}</h2><p>{t("wifi_intro")}</p></div></div>
      <div class="wifi-info"><a class="wifi-guide-link" href="{guide}#wifi">{t("wifi_link")} <span aria-hidden="true">↗</span></a></div>
    </section>

    <section class="facilities section-pad" id="facilities" aria-labelledby="facilities-title">
      <div class="section-heading"><span class="section-index">05 / FACILITIES</span><div><h2 id="facilities-title">{t("facilities_title")}</h2><p>{t("facilities_intro")}</p></div></div>
      <nav class="facility-links" aria-label="{t("facilities_title")}">{facilities}</nav>
      <div class="checkout-block" id="checkout"><span class="sub-index">CHECK-OUT / 11:00</span><h3>{t("checkout_title")}</h3><p>{t("checkout_text")}</p><a href="{guide}#checkout-luggage">{t("luggage_link")} ↗</a></div>
    </section>

    <section class="space section-pad" id="space" aria-labelledby="space-title">
      <div class="section-heading"><span class="section-index">06 / {t("space_kicker")}</span><div><h2 id="space-title">{t("space_title_1")}<br>{t("space_title_2")}</h2><p>{t("space_intro")}</p></div></div>
      <div class="photo-story"><figure class="photo-wide"><img src="assets/space.webp" width="1600" height="1200" alt="{t("alt_overview")}" loading="lazy"><figcaption>{t("overview")} <span>{t("overview_caption")}</span></figcaption></figure><figure class="photo-narrow"><img src="assets/dining.webp" width="1600" height="1200" alt="{t("alt_dining")}" loading="lazy"><figcaption>{t("dining")} <span>{t("dining_caption")}</span></figcaption></figure></div>
    </section>
    <section class="rooms section-pad" id="rooms" aria-labelledby="rooms-title">
      <div class="section-heading"><span class="section-index">07 / {t("rooms_kicker")}</span><div><h2 id="rooms-title">{t("rooms_title")}</h2><p>{t("rooms_intro")}</p></div></div>
      <div class="room-list">
        <figure><img src="assets/room1.webp" width="1600" height="1200" alt="{t("alt_room1")}" loading="lazy"><figcaption><span>01</span><strong>{t("room1")}</strong><small>{t("room1_desc")}</small></figcaption></figure>
        <figure><img src="assets/room2.webp" width="1600" height="1200" alt="{t("alt_room2")}" loading="lazy"><figcaption><span>02</span><strong>{t("room2")}</strong><small>{t("room2_desc")}</small></figcaption></figure>
        <figure><img src="assets/room3.webp" width="1600" height="1200" alt="{t("alt_room3")}" loading="lazy"><figcaption><span>03</span><strong>{t("room3")}</strong><small>{t("room3_desc")}</small></figcaption></figure>
      </div>
    </section>

    <section class="more-guide section-pad" aria-labelledby="more-title"><span class="section-index">08 / {t("guide_kicker")}</span><div><h2 id="more-title">{t("help_title")}</h2><p>{t("help_text")}</p><a class="full-guide-link" href="{guide}">{t("full_guide")} <span aria-hidden="true">↗</span></a><p class="host-note">{t("message_host")}</p></div></section>
  </main>
  <footer><a class="footer-brand" href="#top">PAUSE <small>1F · SEOUL</small></a><span>{t("version").replace("V2", "V3")}</span><div><a href="../pause-1f-v2/{filename}">{t("compare_v2")}</a><a href="{guide}">{t("old_site")}</a></div></footer>
</body>
</html>
'''


for code, content in COPY.items():
    (ROOT / content["file"]).write_text(build(code, content), encoding="utf-8")
