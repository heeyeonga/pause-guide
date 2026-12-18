# PAUSE 1F · V3

This is a separate guest-first version at `/pause-guide/pause-1f-v3/`.
The current guide and V2 remain at their existing URLs.

V3 puts address, maps, check-in, transport and parking, luggage before
check-in, facilities, delivery intercom instructions, waste, and check-out
before the space photography. A compact mobile navigation keeps address,
check-in, and Wi-Fi one tap away. The Wi-Fi shortcuts lead directly to the
established guide's connection section; credentials are not copied into V3.
Longer walking, airport, luggage, and appliance instructions still link to
the established guide from their relevant sections. Guest-facing version
comparison links and the generic full-guide link are intentionally omitted.

The entry uses the actual first-floor photograph, PAUSE wordmark, and a
room-specific description. The stay index groups links by arrival, time in
the house, and departure instead of presenting nine identical cards.

The four static language pages are generated from `content.json` with
`python pause-1f-v3/build.py`. `site.js` handles the copy buttons.
V3 carries `noindex` while the designs are being compared.

Typography: headlines use locally hosted Maru Buri Light/Regular, and
navigation and practical information use locally hosted SUIT Variable.
Font sources and credits are in `assets/fonts/NOTICE.md`.
