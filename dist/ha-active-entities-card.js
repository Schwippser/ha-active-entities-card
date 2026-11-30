/* HA Active Entities – neutrale Einzelkarte (ohne eigene Styles), erzeugt aus dem HA Ultimate Card Package (build_neutral_card.py). Nicht von Hand ändern. */
/* HA Ultimate Card Package – i18n core (English = source language, translation files in ./translations/<lang>.json) */
(() => {
  if (globalThis.__UCP_AE_I18N) return;
  const stackUrl = () => { try { return (new Error().stack || "").match(/https?:\/\/[^\s)]+?ha-active-entities-card[^\s):]*\.js[^\s):]*/)?.[0] ?? ""; } catch { return ""; } };
  const scriptUrl = (() => { try { return document.currentScript?.src || stackUrl(); } catch { return ""; } })();
  const base = scriptUrl ? scriptUrl.replace(/[?#].*$/, "").replace(/[^/]*$/, "") : "/local/ha-active-entities-card/";
  const query = (scriptUrl.match(/\?[^#]*/) || [""])[0];
  const state = { dict: null, requested: undefined, cache: {}, listeners: new Set(), seen: new WeakSet() };
  const normalize = (value) => String(value || "en").toLowerCase().replace("_", "-");
  const EMBED = {de: {"Action failed.": "Aktion fehlgeschlagen.", "Active": "Aktiv", "Active Entities": "Aktive Entitäten", "Active clients": "Clients aktiv", "Air humidity": "Luftfeuchte", "Alignment": "Ausrichtung", "Always show details": "Immer Details anzeigen", "Area": "Bereich", "Bar": "Bar · Balken", "Brightness": "Helligkeit", "Capacity": "Kapazität", "Card type": "Kartentyp", "Center": "Mitte", "Centered": "Zentriert", "Charging": "Lädt", "Charging power": "Ladeleistung", "Chip text": "Chip-Text", "Climate": "Climate · Klima", "Clock": "Clock · Uhr", "Close": "Schließen", "Color": "Farbe", "Color ": "Farbe ", "Color temperature": "Farbtemperatur", "Compact": "Kompakt", "Covers and blinds": "Rollläden und Jalousien", "Covers open": "Rollläden offen", "Cycles": "Zyklen", "Detailed": "Ausführlich", "Domains on blocklist": "Domains auf Blockliste", "Doors": "Türen", "Doors open": "Türen offen", "Double": "Doppelt", "E": "O", "ESE": "OSO", "Edit": "Bearbeiten", "Effect": "Effekt", "Elapsed": "Verstrichen", "Energy": "Energie", "Energy Power Flow": "Energy Power Flow (Energiefluss)", "Energy Values": "Energy Values · Energiewerte", "Entities (one bar per entity)": "Entitäten (ein Balken pro Entität)", "Entity": "Entität", "Exclude entities": "Entitäten ausschließen", "Fan": "Lüfter", "Fans": "Ventilatoren", "Fans on": "Ventilatoren an", "Forwarded": "Weitergeleitet", "From cache": "Aus Cache", "Graph": "Graph · Verlauf", "Grid": "Raster", "Groups to show": "Anzuzeigende Gruppen", "Hide icon": "Icon ausblenden", "Hide name": "Name ausblenden", "Home": "Haus", "Humidity": "Feuchte", "Icon (optional, e.g. mdi:lightbulb)": "Symbol (optional, z. B. mdi:lightbulb)", "Icon color": "Farbe Icon", "Icon size (px)": "Icongröße (px)", "Lamps": "Lampen", "Lamps on": "Lampen an", "Last cycle": "Letzter Zyklus", "Last cycle cost": "Kosten letzter Zyklus", "Last cycle energy": "Energie letzter Zyklus", "Layout": "Darstellung", "Left": "Links", "Light": "Light · Licht", "List": "Liste", "Locks": "Schlösser", "Maintenance": "Wartung", "Marquee": "Laufschrift", "Media players": "Mediaplayer", "Mediaplayer": "Mediaplayer · Medienplayer", "Minimal": "Minimal", "Mode": "Modus", "Music": "Musik", "NE": "NO", "Name": "Name", "Name color": "Farbe Name", "Name font size (px)": "Schriftgröße Namen (px)", "No action": "Keine Aktion", "No area": "Kein Bereich", "Nothing active": "Nichts aktiv", "On tap": "Beim Antippen", "Phase sensor": "Phasen-Sensor", "Play": "Abspielen", "Players active": "Wiedergabe aktiv", "Please select an entity.": "Bitte eine Entität auswählen.", "Popup": "Popup", "Power": "Leistung", "Power sensor": "Leistungs-Sensor", "Pressure": "Druck", "Profile": "Profil", "Program selection (select)": "Programmauswahl (select)", "Program sensor": "Programm-Sensor", "Progress sensor": "Fortschritt-Sensor", "Projected energy": "Projizierte Energie", "Ready": "Bereit", "Recommendations": "Empfehlungen", "Remaining": "Restzeit", "Remaining ": "Restzeit ", "Remaining runtime": "Restlaufzeit", "Remaining time": "Restzeit", "Remaining time sensor": "Restzeit-Sensor", "Right": "Rechts", "SE": "SO", "Show": "Anzeigen", "Show area": "Bereich anzeigen", "Show group names": "Gruppennamen anzeigen", "Show room names under the icons": "Raumnamen unter den Icons anzeigen", "Size": "Größe", "Source": "Quelle", "State": "State · Zustand", "Switch": "Switch · Schalter", "Switch lamps, details for others": "Lampen schalten, bei anderen Details", "Switches": "Schalter", "Switches on": "Schalter an", "Text when nothing is active": "Text, wenn nichts aktiv ist", "Name (optional)": "Name (optional)", "Title": "Titel", "Title (optional)": "Titel (optional)", "Total clients": "Clients gesamt", "Total duration": "Gesamtdauer", "Total energy": "Energie gesamt", "Track": "Titel", "Turn all off": "Alle ausschalten", "UV index": "UV-Index", "Unique domains": "Eindeutige Domains", "Unlocked": "Entriegelt", "Volume": "Lautstärke", "Weather Warning": "Wetter-Warnung", "Windows": "Fenster", "Windows open": "Fenster offen", "from": "ab", "more": "weitere", "pp": "%-Pkt.", "BirdNET": "BirdNET", "Last": "Zuletzt", "Dial": "Rad", "The following {n} lamps are on:": "Es sind folgende {n} Lampen eingeschaltet:", "The following lamp is on:": "Es ist folgende Lampe eingeschaltet:", "The following {n} switches are on:": "Es sind folgende {n} Schalter eingeschaltet:", "The following switch is on:": "Es ist folgender Schalter eingeschaltet:", "The following {n} fans are on:": "Es sind folgende {n} Ventilatoren eingeschaltet:", "The following fan is on:": "Es ist folgender Ventilator eingeschaltet:", "The following {n} windows are open:": "Es sind folgende {n} Fenster geöffnet:", "The following window is open:": "Es ist folgendes Fenster geöffnet:", "The following {n} doors are open:": "Es sind folgende {n} Türen geöffnet:", "The following door is open:": "Es ist folgende Tür geöffnet:", "The following {n} covers are open:": "Es sind folgende {n} Rollläden und Jalousien geöffnet:", "The following cover is open:": "Es ist folgender Rollladen geöffnet:", "The following {n} locks are unlocked:": "Es sind folgende {n} Schlösser entsperrt:", "The following lock is unlocked:": "Es ist folgendes Schloss entsperrt:", "The following {n} media players are active:": "Es laufen folgende {n} Mediaplayer:", "The following media player is active:": "Es läuft folgender Mediaplayer:", "The following {n} entities are active:": "Es sind folgende {n} Entitäten aktiv:", "The following entity is active:": "Es ist folgende Entität aktiv:", "Marquee text ({n} = number, {label} = group name; empty = automatic sentence per group)": "Text der Laufschrift ({n} = Anzahl, {label} = Gruppenname; leer = automatischer Satz je Gruppe)", "Marquee speed (px per second, default 60)": "Geschwindigkeit der Laufschrift (px pro Sekunde, Standard 60)", "Marquee always on (off: only when the text does not fit)": "Laufschrift immer an (aus: nur wenn der Text nicht in die Karte passt)", "Updates": "Updates", "Installing…": "Wird installiert …", "{n} not available": "{n} nicht verfügbar", "Show updates from": "Updates anzeigen von", "Marketplace": "Marketplace", "Supervisor": "Supervisor", "Home Assistant Supervisor (apps)": "Home Assistant Supervisor (Apps)", "Exclude update entities": "Update-Entitäten ausschließen", "Show versions": "Versionen anzeigen", "Also show up-to-date entries": "Auch aktuelle Einträge anzeigen", "Supervisor color (optional)": "Farbe Supervisor (optional)", "Marketplace color (optional)": "Farbe Marketplace (optional)", "Installed": "Installiert", "Latest": "Neu", "Show list": "Liste anzeigen", "Hide list": "Liste ausblenden", "Sum": "Summe", "Minimum": "Minimum", "Maximum": "Maximum", "Value": "Wert", "Font size of the extra information (px)": "Schriftgröße der Zusatzinformationen (px)", "Title position": "Titelposition", "Chip color (optional, e.g. #00e5ff)": "Farbe der Chips (optional, z. B. #00e5ff)"}};
  const loadFile = (code) => state.cache[code] ??= EMBED[code] ? Promise.resolve(EMBED[code]) : fetch(`${base}translations/${code}.json${query}`, { cache: "no-cache" })
    .then((response) => response.ok ? response.json() : null).catch(() => null);
  async function load(lang) {
    for (const code of [...new Set([lang, lang.split("-")[0]])]) {
      if (code === "en") return null;
      const dict = await loadFile(code);
      if (dict && typeof dict === "object") return dict;
    }
    return null;
  }
  const t = (text) => {
    const dict = state.dict;
    return dict && typeof text === "string" && Object.hasOwn(dict, text) ? dict[text] : text;
  };
  const ATTRS = ["aria-label", "title", "placeholder", "aria-valuetext", "alt"];
  function translateDom(root) {
    const dict = state.dict;
    if (!dict || !root) return;
    const walker = document.createTreeWalker(root, 1 | 4);
    for (let node = walker.currentNode; node; node = walker.nextNode()) {
      if (node.nodeType === 3) {
        if (state.seen.has(node)) continue;
        const raw = node.nodeValue, text = raw.trim();
        if (text && Object.hasOwn(dict, text)) { state.seen.add(node); node.nodeValue = raw.replace(text, dict[text]); }
      } else if (node.nodeType === 1 && node.localName !== "style" && node.localName !== "script") {
        for (const name of ATTRS) {
          const value = node.getAttribute(name);
          if (value && Object.hasOwn(dict, value)) node.setAttribute(name, dict[value]);
        }
      }
    }
  }
  function walkSchema(value) {
    if (Array.isArray(value)) return value.map(walkSchema);
    if (!value || typeof value !== "object") return value;
    const out = {};
    for (const [key, item] of Object.entries(value)) {
      out[key] = (key === "title" || key === "label" || key === "description" || key === "helper") && typeof item === "string" ? t(item)
        : item && typeof item === "object" ? walkSchema(item) : item;
    }
    return out;
  }
  const refreshAll = () => {
    for (const ref of [...state.listeners]) {
      const el = ref.deref();
      if (!el) { state.listeners.delete(ref); continue; }
      try {
        if (!el.isConnected) continue;
        if ("_markup" in el) el._markup = null;
        (el._i18nRefresh ?? el._render)?.call(el);
        translateDom(el.shadowRoot ?? el);
      } catch { /* ignore */ }
    }
  };
  function setLang(raw) {
    const lang = normalize(raw);
    if (lang === state.requested) return;
    state.requested = lang;
    load(lang).then((dict) => {
      if (state.requested !== lang) return;
      const changed = (dict ?? null) !== state.dict;
      state.dict = dict;
      if (changed) refreshAll();
    });
  }
  const attached = new WeakSet();
  function attach(el) {
    if (attached.has(el)) return;
    attached.add(el);
    state.listeners.add(new WeakRef(el));
    const root = el.shadowRoot ?? el;
    new MutationObserver((records) => {
      if (!state.dict) return;
      for (const record of records) {
        if (record.type === "characterData") { const node = record.target; if (!state.seen.has(node)) { const text = node.nodeValue.trim(); if (text && Object.hasOwn(state.dict, text)) { state.seen.add(node); node.nodeValue = node.nodeValue.replace(text, state.dict[text]); } } }
        else for (const node of record.addedNodes) { if (node.nodeType === 1) translateDom(node); else if (node.nodeType === 3 && node.parentNode) translateDom(node.parentNode); }
      }
    }).observe(root, { childList: true, characterData: true, subtree: true });
    translateDom(root);
  }
  globalThis.__UCP_AE_I18N = { t, setLang, attach, schema: (schema) => state.dict ? walkSchema(schema) : schema, translateDom, base,
    label: (fn) => (...args) => t(fn(...args)) };
})();

/* Energy Values Card v1.0.0 bundled for HA Ultimate Card Package */

(() => {
const ucpT = (text) => globalThis.__UCP_AE_I18N.t(text);
const ucpTrSchema = (schema) => globalThis.__UCP_AE_I18N.schema(schema);
const ucpAttach = (el) => globalThis.__UCP_AE_I18N.attach(el);
const ucpSetLang = (hass) => globalThis.__UCP_AE_I18N.setLang(hass?.locale?.language || hass?.language);
/*
 * Neon Bar Card for Home Assistant
 *
 * Eine Lovelace-Card mit glühenden Balken:
 *   type: custom:neon-bar-card
 *   layout: horizontal | vertical      (Auswahlfeld im Editor)
 *   marquee: true                      (Laufschrift für zu lange Namen)
 *   show_knob: false                   (runden Knopf ausblenden)
 *   zero_center: true                  (Nullpunkt-Modus: negative und positive Werte, min < 0 < max;
 *                                       Schwellen gelten dann als Betrag, Farbe nach Abstand zur Null)
 *   follow_theme: true                 (Standard: Design aus dem HA-Theme)
 *
 * Mit follow_theme (Standard) übernimmt die Card Hintergrund, Rahmen, Radius,
 * Schatten, Schriftart, Schriftgrößen und Farben aus dem in Home Assistant
 * gewählten Theme (auch beim Wechsel zwischen hell und dunkel).
 * Mit follow_theme: false bleibt das dunkle Neon-Design erhalten.
 *
 * Aus Kompatibilitätsgründen bleiben custom:neon-hbar-card (horizontal) und
 * custom:neon-vbar-card (vertikal) als Kurzformen erhalten.
 * Keine Abhängigkeiten, kein Build-Schritt: reines JavaScript mit Shadow DOM.
 */

/* Farben des Neon-Designs (follow_theme: false) */

/* Rückfallwerte, falls das Theme eine Farbe nicht definiert (HA-Standardtheme) */

const nbClamp = (v, a, b) => Math.max(a, Math.min(b, v));

/** Farbstufen aus normal / warning / critical (Werte + Hex-Farben). */

/* Kurzformen für bestehende Konfigurationen */

/* ---------- Visueller Editor ---------- */

const NB_LABELS = {
  title: "Title (optional)",
  
  entities: "Entities (one bar per entity)",

};

window.customCards = window.customCards || [];

/* ---------- HA Ultimate Card Package ---------- */

const UCP_TAG = "ha-active-entities-card";
const UCP_TYPE = "custom:" + UCP_TAG;
const UCP_EDITOR = UCP_TAG + "-editor";

const ucpText = (name) => ({ name, selector: { text: {} } });
const ucpBool = (name) => ({ name, selector: { boolean: {} } });
const ucpNumber = (name, limits = {}) => ({
  name, selector: { number: { mode: "box", step: "any", ...limits } },
});
const ucpSelect = (name, options) => ({
  name, selector: { select: { mode: "dropdown",
    options: Object.entries(options).map(([value, label]) => ({ value, label })),
  } },
});
// ids: vom Editor aus den HA-Zuständen berechnete Liste der für den Kartentyp sinnvollen Entitäten (hat Vorrang vor der Domain-Liste)

const ucpDomain = (id) => id.split(".")[0];

// Welche Entitäten eine Karte als Hauptentität sinnvoll bedienen kann (ergänzt die Domain-Auswahl um Zustand und Attribute)

// Abspielmodi für play_media (enqueue); Music Assistant unterstützt alle vier

// Feature-Flags von MediaPlayerEntityFeature

// Cover bevorzugt über die HA-eigene Adresse (entity_picture_local): gleiche Herkunft, kein CORS, auch wenn die Original-Adresse
// (z. B. der Music-Assistant-Imageproxy auf Port 8095) im Browser nicht erreichbar ist
const ucpCover = (attrs) => typeof attrs?.entity_picture_local === "string" && attrs.entity_picture_local ? attrs.entity_picture_local : attrs?.entity_picture;

// Energy Power Flow: Editor-Felder (Entitäten und Listen)

// Aktive Entitäten: Gruppen (Zugehörigkeit, "aktiv"-Bedingung, Farbe, Schalten per Tipp)
const UCP_AL_GROUPS = {
  light: { label: "Lamps on", pick: "Lamps", ticker: "The following {n} lamps are on:", tickerOne: "The following lamp is on:", icon: "mdi:lightbulb", color: "#f5b942", toggle: true,
    member: (id) => ucpDomain(id) === "light", active: (s) => s.state === "on" },
  switch: { label: "Switches on", pick: "Switches", ticker: "The following {n} switches are on:", tickerOne: "The following switch is on:", icon: "mdi:toggle-switch", color: "#f5b942", toggle: true,
    member: (id) => ["switch", "input_boolean"].includes(ucpDomain(id)), active: (s) => s.state === "on" },
  fan: { label: "Fans on", pick: "Fans", ticker: "The following {n} fans are on:", tickerOne: "The following fan is on:", icon: "mdi:fan", color: "#3ba7d9", toggle: true,
    member: (id) => ucpDomain(id) === "fan", active: (s) => s.state === "on" },
  window: { label: "Windows open", pick: "Windows", ticker: "The following {n} windows are open:", tickerOne: "The following window is open:", icon: "mdi:window-open-variant", color: "#3b82d9",
    member: (id, s) => ucpDomain(id) === "binary_sensor" && ["window", "opening"].includes(s.attributes.device_class), active: (s) => s.state === "on" },
  door: { label: "Doors open", pick: "Doors", ticker: "The following {n} doors are open:", tickerOne: "The following door is open:", icon: "mdi:door-open", color: "#d9823b",
    member: (id, s) => ucpDomain(id) === "binary_sensor" && ["door", "garage_door"].includes(s.attributes.device_class), active: (s) => s.state === "on" },
  cover: { label: "Covers open", pick: "Covers and blinds", ticker: "The following {n} covers are open:", tickerOne: "The following cover is open:", icon: "mdi:window-shutter-open", color: "#8b7fd9",
    member: (id) => ucpDomain(id) === "cover", active: (s) => ["open", "opening"].includes(s.state) },
  lock: { label: "Unlocked", pick: "Locks", ticker: "The following {n} locks are unlocked:", tickerOne: "The following lock is unlocked:", icon: "mdi:lock-open-variant", color: "#d94f4f",
    member: (id) => ucpDomain(id) === "lock", active: (s) => s.state === "unlocked" },
  media: { label: "Players active", pick: "Media players", ticker: "The following {n} media players are active:", tickerOne: "The following media player is active:", icon: "mdi:play-circle", color: "#3fb68b",
    member: (id) => ucpDomain(id) === "media_player", active: (s) => s.state === "playing" },
};
// Quellen der Update-Karte: Schlüssel = Integration (Plattform der Entität in der Entitätsregistrierung)
const UCP_UPDATE_SOURCES = { marketplace: "Marketplace", hassio: "Home Assistant Supervisor (apps)" };
const UCP_CARDS = {

  "active-list": {
    label: "Active Entities",
    defaults: { al_layout: "detailed", al_groups: ["light", "window"], al_show_area: true, al_tap: "auto", al_chip_label: "name", al_ticker_always: true },
    schema: (c) => [
      ucpSelect("al_layout", { detailed: "Detailed", compact: "Compact", minimal: "Minimal", ticker: "Marquee" }),
      { name: "al_groups", selector: { select: { multiple: true, mode: "list",
        options: Object.entries(UCP_AL_GROUPS).map(([value, g]) => ({ value, label: g.pick })) } } },
      { name: "entities", selector: { entity: { multiple: true } } },
      { name: "al_exclude", selector: { entity: { multiple: true } } },
      ...(c.al_layout === "ticker" ? [ucpSelect("al_chip_label", { name: "Name", area: "Area" }), ucpText("al_ticker_text"), ucpNumber("al_ticker_speed", { min: 10, max: 400, step: 5 }), ucpBool("al_ticker_always")] : c.al_layout === "compact" ? [ucpSelect("al_chip_label", { name: "Name", area: "Area" })] : c.al_layout === "minimal" ? [ucpGrid(ucpBool("al_tile_names"), ucpBool("al_group_names"))] : [ucpBool("al_show_area")]),
      ucpText("al_color"),
      ucpSelect("al_tap", { auto: "Switch lamps, details for others", info: "Always show details", none: "No action" }),
      ucpText("al_empty_text")],
  },
  updates: {
    label: "Updates",
    defaults: { up_show_versions: true, up_sources: ["marketplace"] },
    schema: () => [{ name: "up_sources", selector: { select: { multiple: true, mode: "dropdown", options: Object.entries(UCP_UPDATE_SOURCES).map(([value, label]) => ({ value, label })) } } },
      { name: "entities", selector: { entity: { multiple: true, domain: "update" } } },
      { name: "up_exclude", selector: { entity: { multiple: true, domain: "update" } } },
      ucpGrid(ucpBool("up_show_versions"), ucpBool("up_show_all")), ucpGrid(ucpText("up_color_supervisor"), ucpText("up_color_marketplace"))],
  },

};

const UCP_ALIGN = { left: "Left", center: "Centered", right: "Right" };
// Style-Presets der Karten; weitere Styles hier eintragen (Schlüssel = Wert von card_style, am Host als data-card-style gesetzt)
// Ohne Preset ("default") reagieren die Karten ausschließlich auf das aktive Home-Assistant-Theme; Preset-CSS steht in UCP_PRESETS.
// Öffentliche Namen (YAML) = Bezeichnung im Karteneditor in Kleinschreibung, mit Bindestrichen und ohne Klammern; intern bleiben die alten Schlüssel, die alten Namen werden weiter gelesen
const UCP_STYLE_PUBLIC = { neon_flow: "neon-flow", glassmorphism: "morph-glass", neumorphism: "morph-neo-light", neumorphism_dark: "morph-neo-dark", flat: "flat-dark-blue-orange", skeuomorph: "morph-metal" };
const UCP_TYPE_PUBLIC = {   "active-list": "active-entities",    };
const ucpReverse = (map) => Object.fromEntries(Object.entries(map).map(([key, value]) => [value, key]));
const UCP_STYLE_INTERNAL = ucpReverse(UCP_STYLE_PUBLIC), UCP_TYPE_INTERNAL = ucpReverse(UCP_TYPE_PUBLIC);
const ucpStyleId = (style) => UCP_STYLE_INTERNAL[style] ?? style;

const ucpTypeId = (type) => UCP_TYPE_INTERNAL[type] ?? type;

// Kartentypen, die das horizontale Layout (Name links, Inhalt rechts) unterstützen
// Tap-Actions: Karte, Icon, Name, State (Standard: toggle bei Light und Switch, sonst keine)
// Nach oben scrollen: alle scrollbaren Elemente oberhalb der Karte (auch über Shadow-DOM-Grenzen) sowie das Fenster
// Popup-Fuß: nur zeigen, was gebraucht wird. Datumsauswahl nur, wenn eine Karte im Popup der Energie-Datumsauswahl folgt; "Nach oben" nur, wenn das Popup scrollt.

// Fuß-Konfiguration auf das Nötige kürzen (Stacks/Layouts mit "cards" werden durchsucht); null = nichts übrig

// Bereich "Actions": Tap-, Double-Tap- und Hold-Actions (je Karte, Icon, Name, State)

// Gemeinsame Optionen im Bereich "Styling" (für alle Kartentypen)
// px-Felder im Styling-Bereich: reine Zahleneingabe (Textfeld) statt Zahlenfeld mit Mini-Pfeilen

// Karten ohne Zustandswert (Status): Schriftgröße/Farbe/„Status ausblenden“ wären wirkungslos

const ucpAlign = (value, fallback = "left") => Object.hasOwn(UCP_ALIGN, value) ? value : fallback;
const ucpGrid = (...schema) => ({ name: "", type: "grid", schema });
const ucpIconField = (name) => ({ name, selector: { icon: {} } });
const ucpGroup = (title, schema) => ({ name: "", type: "expandable", title, schema });

// Kopfzeilen des Editors (für alle Kartentypen gleich): Name | Icon, Name ausblenden | Icon ausblenden, Status ausblenden | Laufschrift

// Optionen, die im aufklappbaren Bereich "Styling" (Farben, Größen, Schriftgrößen) landen

const UCP_DETAIL_LABELS = {
  battery: ["Charging power", "Remaining runtime", "Capacity"], climate: ["Mode", "Air humidity", "Fan", "Profile"],
  light: ["Brightness", "Color temperature", "Effect"], mediaplayer: ["Source", "Volume", "Status"],
  slider: ["Status"],
  pihole: ["Domains on blocklist", "Unique domains", "Active clients", "Total clients", "From cache", "Forwarded", "Updates"],
  washdata: ["Power", "Remaining time", "Total duration", "Elapsed", "Phase", "Cycles", "Total energy", "Projected energy", "Last cycle", "Last cycle energy", "Last cycle cost", "Maintenance", "Recommendations"],
  "weather-forecast": ["Humidity", "Wind", "UV index", "Pressure"],
};
const ucpDetailName = (index) => "detail_builtin_" + index;
// Sortiert [token, eintrag]-Paare nach der gespeicherten Reihenfolge (detail_order); nicht gelistete Einträge folgen in Standardreihenfolge

// Winkel (0–360°) → Himmelsrichtung; Texte (z. B. "NW") bleiben unverändert

// Einheit eines Attributs (alle Entitätsklassen): 1) "<attribut>_unit"  2) Einheit laut Attributname/Muster
// (Systemeinheiten aus hass.config.unit_system)  3) Min/Max/Step-Attribute erben die Einheit der Entität

// Temporarily expose only the verified statistics functions.

// Farbwert für alle Farbfelder: gültige CSS-Farbe, var(--…) oder Theme-Variable auch ohne var() ("primary-color", "--primary-color"); sonst ""
function ucpColorValue(value) {
  const text = String(value ?? "").trim();
  if (!text) return "";
  if (/^var\(\s*--[\w-]+\s*(,[^;{}]*)?\)$/.test(text)) return text;
  if (globalThis.CSS?.supports?.("color", text)) return text;
  const name = text.match(/^(?:--)?([a-z][\w-]*)$/i);
  return name ? "var(--" + name[1] + ")" : "";
}
// Löst eine (ggf. Theme-)Farbe in [r, g, b] auf, z. B. für Home-Assistant-Dienste

// Gewählte Statistikfunktionen (graph_functions); alte Konfigurationen mit einzelner graph_function bleiben gültig

// Standard-Details, die ohne eigene Einstellung ausgeblendet sind (Wert steht schon an anderer Stelle der Karte)
// Farbauswahl der Light-Karte: fünf Farben (Konfiguration light_colors, Hex kommagetrennt); Lampen ohne Farbe nutzen fünf Farbtemperaturen

const UCP_DEFAULT_HIDDEN = { slider: [0], mediaplayer: [1], light: [0], washdata: [2, 3, 7, 9, 10, 12], pihole: [0, 1, 3] };

const UCP_LABELS = {

  al_color: "Chip color (optional, e.g. #00e5ff)", al_layout: "Layout", al_groups: "Groups to show", al_exclude: "Exclude entities", up_sources: "Show updates from", up_exclude: "Exclude update entities", up_show_versions: "Show versions", up_show_all: "Also show up-to-date entries", up_color_supervisor: "Supervisor color (optional)", up_color_marketplace: "Marketplace color (optional)", al_show_area: "Show area", al_tap: "On tap", al_chip_label: "Chip text", al_ticker_text: "Marquee text ({n} = number, {label} = group name; empty = automatic sentence per group)", al_ticker_speed: "Marquee speed (px per second, default 60)", al_ticker_always: "Marquee always on (off: only when the text does not fit)", al_tile_names: "Show room names under the icons", al_group_names: "Show group names", al_empty_text: "Text when nothing is active",

  name: "Name (optional)", 

      title_font_size: "Name font size (px)", title_color: "Name color", title_icon_color: "Icon color",         

       title_icon_size: "Icon size (px)",   title_icon: "Icon", 
      
  hide_title_icon: "Hide icon", hide_title: "Hide name",  

  wd_program: "Program sensor", wd_remaining: "Remaining time sensor", wd_progress: "Progress sensor",
  wd_power: "Power sensor", wd_phase: "Phase sensor", wd_select: "Program selection (select)",

  ...NB_LABELS,  card_type: "Card type",  icon: "Icon (optional, e.g. mdi:lightbulb)",

   detail_font_size: "Font size of the extra information (px)", title_align: "Title position",  

};

const ucpIsClock = (type) => (false);
const ucpType = () => "active-list";
const ucpId = (entity) => typeof entity === "string" ? entity : entity?.entity;

function ucpConfig(config) {
  const { title, ...settings } = config;
  const card_type = ucpType(ucpTypeId(config.card_type));
  if (settings.card_style != null) settings.card_style = ucpStyleId(settings.card_style);
  const name = config.name ?? title;
  const name_marquee = config.name_marquee ?? ((!!config.marquee));
  const horizontal = config.card_layout === "horizontal" && false;
  const toggleTap = ({});
  return { detail_align: horizontal ? "left" : "center", led_segments: 24, ...toggleTap,
    ...(({})),
    ...UCP_CARDS[card_type].defaults, ...settings, title_align: settings.title_align ?? (horizontal ? "left" : "center"), // Das große Icon in der Mitte gibt es nicht mehr (Schalten über den Status-Text)
    hide_main_icon: true, name, name_marquee, type: UCP_TYPE, card_type };
}

function ucpLeanConfig(c) {
  const base = ucpConfig({ card_type: c.card_type }), out = {};
  for (const [k, v] of Object.entries(c)) {
    if (k === "card_type" || v === undefined || v === null) continue;
    if (k === "detail_builtin_settings" && false) continue;
    if (k !== "type" && JSON.stringify(v) === JSON.stringify(base[k])) continue;
    out[k] = v;
  }
  return out;
}

class UltimateCardEditor extends HTMLElement {
  set hass(hass) {
    ucpSetLang(hass); ucpAttach(this);
    const first = !this._hass;
    this._hass = hass;
    if (this._form) this._form.hass = hass;
    if (first && this._config) this._render();
  }

  setConfig(config) {
    ucpAttach(this);
    this._config = ucpConfig(config);
    this._render();
  }

  _rows() { return ucpType() === "mediaplayer" ? [] : UCP_DETAIL_LABELS[ucpType()] ?? []; }

  _render() {
    if (!this._form) {
      this._form = document.createElement("ha-form");
      this._form.computeLabel = (field) => {
        const m = /^bd\d+_(.*)$/.exec(field.name);
        return m ? ucpT({ name: "Name", align: "Alignment", hide: "Hide", source: "Entity" }[m[1]]) : ucpT(UCP_LABELS[field.name] ?? field.name);
      };
      this._form.addEventListener("value-changed", (event) => {
        event.stopPropagation();
        this._change(event.detail.value);
      });
      this.append(this._form);
    }
    const c = this._config;
    const rows = this._rows().map((label, i) => ucpGroup(label, [
      ucpGrid(ucpText("bd" + i + "_name"), ucpSelect("bd" + i + "_align", UCP_ALIGN)),
      ucpGrid(ucpBool("bd" + i + "_hide"), { name: "bd" + i + "_source", selector: { entity: {} } })]));
    this._form.schema = ucpTrSchema([ucpGrid(ucpText("name"), ucpIconField("title_icon")), ucpGrid(ucpBool("hide_title"), ucpBool("hide_title_icon")), ucpSelect("title_align", UCP_ALIGN), ...UCP_CARDS[ucpType()].schema(c, undefined, this._hass),
      ...(rows.length ? [ucpGroup("Details", [ucpText("detail_font_size"), ...rows])] : [])]);
    this._form.hass = this._hass;
    const data = { ...c };
    this._rows().forEach((label, i) => {
      const d = ucpBuiltinDetail(c, i);
      for (const k of ["name", "align", "hide", "source"]) if (d[k] != null) data["bd" + i + "_" + k] = d[k];
    });
    this._form.data = data;
  }

  _change(value) {
    if (!value) return;
    const next = { ...this._config };
    const fields = (schema) => schema.flatMap((field) => field.schema && !field.name ? fields(field.schema) : [field.name]);
    const builtins = { ...next.detail_builtin_settings };
    for (const name of fields(this._form.schema)) {
      const fieldValue = value[name];
      const m = /^bd(\d+)_(.*)$/.exec(name);
      if (m) {
        const old = ucpBuiltinDetail(this._config, Number(m[1]))[m[2]];
        if ((fieldValue ?? null) === (old ?? null) || (fieldValue === "" && old == null)) continue;
        const row = { ...builtins[m[1]] };
        if (fieldValue === undefined || fieldValue === null || fieldValue === "") row[m[2]] = null; else row[m[2]] = fieldValue;
        builtins[m[1]] = row;
        continue;
      }
      if (fieldValue === undefined || fieldValue === null || fieldValue === "") delete next[name];
      else next[name] = fieldValue;
    }
    if (Object.keys(builtins).length) next.detail_builtin_settings = builtins;
    this._config = ucpConfig(next);
    this._render();
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: ucpLeanConfig(this._config) }, bubbles: true, composed: true }));
  }
}

// Eigene Styling-Werte (Hintergrund, Rahmen, Schatten) überschreiben Theme und Style-Preset; nur aktiv, wenn ein Wert gesetzt ist
const UCP_CUSTOM_CSS = `
  :host([data-c-bg]) ha-card { background-color: var(--c-bgc) !important; background-image: var(--c-bgi, none) !important; }
  :host([data-c-border]) ha-card { border: var(--c-bw, 1px) var(--c-bs, solid) var(--c-bc, var(--divider-color, currentColor)) !important; }
  :host([data-c-shadow]) ha-card { box-shadow: var(--c-shadow) !important; }
`;

// Hintergrund: Farbe oder Farbverlauf (linear-/radial-/conic-gradient, auch repeating)

// Statusfarben (an/aus) für Karte, Icon, Name und State

// Eigene Styling-Presets (pro HA-Benutzer gespeichert). Zurückgesetzt wird beim Style-Wechsel: Farben, Hintergrund, Rahmen, Schatten, Status-Farben

// Einfacher Dialog (an document.body): liefert { button, value } oder null bei Abbruch

// Statusfarben der Hülle (wrapper): Status-Entität (Standard: Entität der eingebetteten Karte), Hintergrund, Rahmen und Schatten je an/aus

// Status-Stil einer Zusatzinformation: Hintergrund/Schatten je nach an/aus der zugehörigen Entität

// "an" = Entität eingeschaltet/aktiv; Climate: heizt/kühlt, Mediaplayer: spielt, sonst alles außer aus/zu/inaktiv/nicht verfügbar

// Schatten: Größe = Unschärfe in px (Versatz halb so groß), Winkel in Grad (0° = oben, 90° = rechts, 180° = unten), Deckkraft in %

// Setzt die CSS-Variablen am Host und liefert, welche Schalter-Attribute gesetzt werden sollen

// Vorhandenes DOM an neues Markup angleichen, statt es zu ersetzen: Elemente (und ihre CSS-Animationen) bleiben erhalten

const UCP_STYLE = /* css */ `
  ${UCP_CUSTOM_CSS}
  :host { display: block; height: 100%; --u-bg: var(--ha-card-background, var(--card-background-color)); --u-text: var(--primary-text-color); --u-muted: var(--secondary-text-color, var(--u-text)); --u-accent: var(--primary-color, var(--u-text)); --u-second: var(--accent-color, var(--u-accent)); --u-good: var(--success-color, var(--u-accent)); --u-warn: var(--warning-color, var(--u-second)); --u-error: var(--error-color, var(--u-warn)); --u-surface: color-mix(in srgb, var(--u-text) 6%, transparent); --u-edge: var(--divider-color, color-mix(in srgb, var(--u-text) 18%, transparent)); }
  .body { height: 100%; }
  h3 .title-label { display: inline-flex; flex-direction: column; align-items: center; gap: 4px; }
  h3 .title-icon { margin-inline-end: 0; }
  :host([data-layout="horizontal"]) ha-card { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; align-content: center; column-gap: 12px; }
  :host([data-layout="horizontal"]) ha-card > * { grid-column: 1 / -1; }
  :host([data-layout="horizontal"]) ha-card > h3 { grid-column: 1 / 3; margin: 0; text-align: start; }
  :host([data-layout="horizontal"]) ha-card > h3 + .center { grid-column: 3; }
  :host([data-layout="horizontal"]) h3 .title-label { flex-direction: row; gap: 8px; }
  :host([data-layout="horizontal"]) h3 .title-icon { margin-inline-end: 0; }
  :host([data-layout="horizontal"]) ha-card > h3 { display: flex; align-items: center; align-self: center; line-height: 1; min-height: var(--title-icon-size, 25px); }
  :host([data-layout="horizontal"]) h3 .title-label { align-items: center; line-height: 1; }
  :host([data-layout="horizontal"]) h3 .title-icon { display: inline-flex; align-items: center; line-height: 0; }
  :host([data-layout="horizontal"]) ha-card > h3 + .center { align-self: center; align-content: center; margin: 0; }
  ha-card { box-sizing: border-box; height: 100%; display: flex; flex-direction: column; justify-content: flex-start; padding: 15px; overflow: hidden; color: var(--u-text); background: var(--u-bg); border-radius: var(--ha-card-border-radius, 16px); box-shadow: var(--ha-card-box-shadow, none); font-family: var(--primary-font-family, inherit); }
  ha-card > .center { flex: 1 1 auto; align-content: center; }
  h3 { margin: 0 0 14px; font-weight: 500; overflow-wrap: anywhere; }
  .center { display: grid; justify-items: center; gap: 8px; text-align: center; min-width: 0; }
  .muted, .stat dt { color: var(--u-muted); }
  .value { font-weight: 650; font-variant-numeric: tabular-nums; line-height: 1.1; }
  .unit { color: var(--u-muted); }
  .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 82px), 1fr)); gap: 8px; padding: 10px 0 0; margin: 12px 0 0; border-top: 1px solid var(--u-edge); }
  ha-card.clock-with-cover { position: relative; isolation: isolate; }
  .clock-cover { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: -1; opacity: .28; filter: blur(2px); pointer-events: none; mask-image: linear-gradient(to right, transparent, black 12%, black 88%, transparent), linear-gradient(to bottom, transparent, black 14%, black 86%, transparent); mask-composite: intersect; }
  .stat { min-width: 0; overflow-wrap: anywhere; }
  .stat dt, .stat dd { margin: 0; }
  .stat dd { font-weight: 600; color: var(--stat-fg, inherit); }
  .stat[style*="--stat-fg"] dt, .stat[style*="--stat-fg"] dt ha-icon { color: var(--stat-fg); }
  .stat dt ha-icon { color: var(--title-icon-color, var(--u-accent)); --mdc-icon-size: 14px; margin-inline-end: 3px; }
  button, select { font: inherit; color: inherit; }
  button { cursor: pointer; background: var(--u-surface); border: 1px solid var(--u-edge); border-radius: 999px; }
  button:disabled, input:disabled { opacity: .45; cursor: default; }
  button:focus-visible, input:focus-visible, select:focus-visible { outline: 2px solid var(--u-accent); outline-offset: 3px; }
  button:hover:not(:disabled) { border-color: var(--u-accent); }
  .round { display: inline-grid; place-items: center; }
  .round { width: 36px; height: 36px; color: var(--title-icon-color, var(--u-accent)); }
  .controls { display: flex; justify-content: center; align-items: center; gap: 7px; flex-wrap: wrap; }
  .dial { width: min(100%, 220px); display: grid; grid-template: "dial" 1fr / minmax(0,1fr); }
  .dial > * { grid-area: dial; min-width: 0; }
  .dial svg { width: 100%; overflow: visible; }
  .al { --al-c: var(--al-color, var(--title-icon-color, var(--u-accent, #3ba7d9))); display: grid; gap: 14px; width: 100%; text-align: start; }
  .al-group { display: grid; gap: 2px; }
  .al-head { display: flex; align-items: center; gap: 8px; font-weight: 600; font-size: var(--u-font-m, 14px); color: var(--u-text); padding-bottom: 2px; }
  .al-head ha-icon { --mdc-icon-size: 20px; color: var(--al-c); flex: none; }
  .al-count { margin-inline-start: auto; min-width: 20px; text-align: center; padding: 1px 8px; border-radius: 10px; font-size: var(--u-font-s, 12px); font-weight: 600; background: color-mix(in srgb, var(--al-c) 24%, transparent); color: var(--u-text); }
  .al-row, .al-chip { appearance: none; font: inherit; color: var(--u-text); cursor: pointer; text-align: start; }
  .al-row { display: flex; align-items: center; gap: 10px; width: 100%; padding: 8px 2px; background: none; border: 0; border-top: 1px solid var(--u-edge, rgba(127,127,127,.25)); border-radius: 0; }
  .al-row ha-state-icon { --mdc-icon-size: 20px; color: var(--al-c); flex: none; }
  .al-name { font-size: var(--u-font-m, 14px); min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .al-area { margin-inline-start: auto; font-size: var(--u-font-s, 12px); color: var(--u-text); opacity: .65; white-space: nowrap; padding-inline-start: 8px; }
  .al-chips { display: flex; flex-wrap: wrap; gap: 6px; }
  .al-ticker { display: flex; flex: 1 1 auto; align-items: center; }
  .al-tk-view { flex: 1 1 0; min-width: 0; width: 0; margin: 0 2%; overflow: hidden; -webkit-mask-image: linear-gradient(to right, transparent, #000 10%, #000 90%, transparent); mask-image: linear-gradient(to right, transparent, #000 10%, #000 90%, transparent); }
  .al-tk-track { display: flex; align-items: center; gap: 10px; width: max-content; padding-inline-start: 100%; white-space: nowrap; animation: al-tk var(--al-dur, 20s) linear infinite; }
  .al-tk-view:hover .al-tk-track { animation-play-state: paused; }
  .al-tk-text { font-size: var(--u-font-m, 14px); color: var(--u-text); }
  .al-tk-chips { display: inline-flex; gap: 6px; }
  .al-tk-gap { width: 28px; flex: none; }
  .al-tk-static .al-tk-view { display: flex; justify-content: center; }
  .al-tk-static .al-tk-view { -webkit-mask-image: none; mask-image: none; }
  .al-tk-static .al-tk-track { animation: none; padding-inline-start: 0; }
  .al-tk-n { cursor: default; flex: none; }
  .al-tk-n:hover { filter: none; }
  @keyframes al-tk { from { transform: translateX(0); } to { transform: translateX(-100%); } }
  @media (prefers-reduced-motion: reduce) {
  .al-tk-track { animation: none; width: auto; padding-inline-start: 0; flex-wrap: wrap; white-space: normal; }
  .al-tk-chips { flex-wrap: wrap; }
  }
  .al-chip { padding: 5px 12px; border-radius: 16px; border: 1px solid color-mix(in srgb, var(--al-c) 45%, transparent); background: color-mix(in srgb, var(--al-c) 20%, transparent); font-size: var(--u-font-m, 14px); }
  .al-chip-n { display: inline-block; min-width: 18px; margin-inline-start: 8px; padding: 0 6px; border-radius: 10px; text-align: center; font-size: var(--u-font-s, 12px); font-weight: 600; background: color-mix(in srgb, var(--al-c) 40%, transparent); }
  .al-row:hover, .al-chip:hover { filter: brightness(1.15); }
  .al-row:focus-visible, .al-chip:focus-visible { outline: 2px solid var(--al-c); outline-offset: 1px; }
  .al-minimal { gap: 6px; }
  ha-card.al-min-card { height: 100%; display: flex; align-items: center; justify-content: center; box-sizing: border-box; }
  ha-card.al-min-card .al-minimal { width: 100%; }
  .al-minimal .al-group { position: relative; display: flex; align-items: center; justify-content: center; padding-inline: 34px; min-height: 30px; }
  .al-minimal .al-head { position: absolute; inset-inline-start: 0; top: 50%; transform: translateY(-50%); gap: 6px; font-weight: 500; font-size: var(--u-font-s, 12px); opacity: .9; padding: 0; }
  .al-minimal .al-head ha-icon { --mdc-icon-size: 22px; }
  .al-tiles { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: center; gap: 2px 8px; min-width: 0; }
  .al-tile { appearance: none; background: none; border: 0; padding: 2px 4px; font: inherit; color: var(--u-text); cursor: pointer; display: grid; justify-items: center; gap: 0; min-width: 34px; line-height: 1.15; }
  .al-tile ha-icon { --mdc-icon-size: 24px; color: var(--al-c); }
  .al-tile b { font-size: var(--u-font-m, 14px); font-weight: 600; }
  .al-tile-name { font-size: var(--u-font-s, 12px); opacity: .7; max-width: 80px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .al-tile:hover { filter: brightness(1.2); }
  .al-tile:focus-visible { outline: 2px solid var(--al-c); outline-offset: 1px; border-radius: 6px; }
  .al-all { appearance: none; margin-top: 10px; width: 100%; padding: 8px 12px; border-radius: 10px; font: inherit; cursor: pointer; color: var(--u-text); background: color-mix(in srgb, var(--al-c) 18%, transparent); border: 1px solid color-mix(in srgb, var(--al-c) 40%, transparent); }
  .al-pop { --al-c: var(--al-color, var(--title-icon-color, var(--u-accent, #3ba7d9))); }
  .up { --up-c: var(--u-accent, var(--primary-color, #3b82d9)); display: grid; gap: 2px; }
  .up .up-stats { display: flex; justify-content: center; gap: 12px; margin: 0 0 10px; padding: 0; border-top: 0 !important; box-shadow: none !important; }
  .up .up-stats .stat { flex: 0 1 130px; min-width: 96px; }
  .up .up-toggle { display: flex; align-items: center; justify-content: center; width: 40px; height: 26px; margin: 0 auto 4px; padding: 0; background: none; border: 0; border-radius: 999px; color: var(--u-text); opacity: .75; }
  .up .up-toggle ha-icon { --mdc-icon-size: 24px; }
  .up .up-toggle:hover:not(:disabled) { opacity: 1; background: color-mix(in srgb, var(--u-text) 10%, transparent); }
  .up-row { font: inherit; color: var(--u-text); cursor: pointer; text-align: start; display: flex; align-items: center; gap: 10px; width: 100%; padding: 8px 2px; background: none; border: 0; border-top: 1px solid var(--u-edge, rgba(127,127,127,.25)); border-radius: 0; }
  .up-row ha-state-icon { --mdc-icon-size: 20px; color: var(--up-c); flex: none; }
  .up-row:hover { filter: brightness(1.15); }
  .up-row:focus-visible { outline: 2px solid var(--up-c); outline-offset: 1px; }
  .up-ok { opacity: .6; }
  .up-name { font-size: var(--u-font-m, 14px); min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .up .up-vers { display: flex; flex: none; gap: 8px; margin: 0 0 0 auto; padding: 0; border-top: 0 !important; box-shadow: none !important; }
  .up .up-vers .stat { min-width: 72px; }
  .up-note { font-size: var(--u-font-s, 12px); opacity: .65; padding-top: 6px; }
  .al-empty { width: 100%; font-size: var(--u-font-m, 14px); color: var(--u-text); opacity: .75; padding: 4px 0; }
  .light { width: 100%; }
  .progress { width: min(100%, 280px); height: 3px; border-radius: 4px; overflow: hidden; background: var(--u-edge); }
  .progress span { display: block; height: 100%; width: var(--level); background: var(--u-accent); }
  .round.sm { width: 30px; height: 30px; flex: none; }
  .round.on { color: var(--u-second); border-color: var(--u-second); }
  .mp-panel { box-sizing: border-box; width: min(92vw, 480px); max-height: 82vh; margin: auto; padding: 14px; gap: 8px; border: 1px solid var(--u-edge); border-radius: 16px; background: var(--card-background-color, #1c1c1c); color: var(--primary-text-color, var(--u-text)); overflow: hidden; }
  .mp-panel[open] { display: grid; grid-template-columns: minmax(0, 1fr); }
  :host([data-wrapper]), :host([data-cc]) { height: auto; }
  :host([data-cc]) ha-card { padding: 8px 10px; }
  .ucp-popup { max-width: 90vw; max-height: 85vh; }
  .ucp-popup[open] { grid-template-rows: auto minmax(0, 1fr); }
  .mp-panel-head .round { padding: 0; }
  .mp-panel-head .round ha-icon { display: grid; place-items: center; line-height: 0; }
  .mp-panel::backdrop { background: rgba(0, 0, 0, .55); }
  .mp-panel-head { display: flex; align-items: center; gap: 6px; }
  .mp-panel-title { flex: 1; min-width: 0; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .forecast { display: flex; justify-content: center; flex-wrap: wrap; gap: 2px; margin: 12px -8px 0; }
  .forecast > div { flex: 1 1 46px; min-width: 46px; padding: 5px 3px; border: 1px solid var(--u-edge); border-radius: 9px; display: grid; justify-items: center; gap: 3px; }
  .forecast > div > span { white-space: nowrap; }
  .forecast.fit { flex-wrap: nowrap; }
  .forecast.fit > div { flex: 1 1 0; min-width: 0; padding-inline: 1px; }
  .forecast ha-icon { --mdc-icon-size: var(--fc-icon, 19px); color: var(--fc-icon-color, var(--title-icon-color, var(--u-accent))); }
  .chart { display: block; width: 100%; height: 100%; grid-column: 2; }
  .chart .grid { stroke: var(--u-edge); }
  .status .value { overflow-wrap: anywhere; }
  .status .value { font-size: var(--state-font-size, inherit); }
  select { border-radius: 8px; border: 1px solid var(--u-edge); background: var(--u-bg); padding: 4px; max-width: 100%; }
  :host { --u-font-m: var(--ha-font-size-m, var(--paper-font-body1_-_font-size, inherit)); --u-font-s: var(--ha-font-size-s, var(--u-font-m)); --u-font-l: var(--ha-font-size-l, var(--u-font-m)); --u-font-xl: var(--ha-font-size-xl, var(--u-font-l)); --u-font-xxl: var(--ha-font-size-2xl, var(--u-font-xl)); }
  ha-card { font-size: var(--u-font-m); }
  h3 { font-size: var(--title-font-size, var(--u-font-m)); text-align: var(--title-align, left); color: var(--title-color, inherit); }
  .value { font-size: var(--u-font-xl); }
  .unit, .muted { font-size: var(--u-font-s); }
  .stat dt { font-size: var(--clock-detail-font-size, var(--ha-ultimate-card-detail-title-font-size, var(--u-font-s))); }
  .stat dd { font-size: var(--clock-detail-font-size, var(--ha-ultimate-card-detail-info-font-size, var(--u-font-s))); }
  .stat { text-align: var(--detail-align, left); }
  .forecast > div { font-size: var(--fc-font, var(--u-font-s)); }
  .dragging .dial-progress { transition: none; }
  .dial-progress.animated { transition: stroke-dasharray 160ms ease; }
  .title-label { display: inline-block; max-width: 100%; }
  .title-icon { display: inline-flex; vertical-align: middle; margin-inline-end: 5px; }
  .title-icon ha-icon, .title-icon ha-state-icon { --mdc-icon-size: var(--title-icon-size, 25px); color: var(--title-icon-color, var(--u-accent)); }
  .marquee-title { overflow: hidden; white-space: nowrap; min-width: 0; }
  .marquee-title .title-label { max-width: none; }
  .marquee-title.scrolling { text-align: start; }
  .marquee-title.scrolling .title-label { max-width: none; animation: ucp-marquee 5s ease-in-out infinite alternate; }
  @keyframes ucp-marquee { 0%, 15% { transform: translateX(0); } 85%, 100% { transform: translateX(var(--title-shift)); } }
  @media (prefers-reduced-motion: reduce) {
  .marquee-title.scrolling .title-label { animation: none; }
  .dial-progress.animated { transition: none; }
  }
  .feedback { margin: 8px 0 0; color: var(--u-error); font-size: var(--u-font-s); }
`;

const ucpEscape = (value) => String(value ?? "").replace(/[&<>"']/g, (char) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const ucpNum = (value) => value == null || String(value).trim() === "" || !Number.isFinite(Number(value))
  ? null : Number(value);

const ucpIcon = (name) => !name ? "" : '<ha-icon icon="' + ucpEscape(name) + '"></ha-icon>';
const ucpTitleIcon = (name) => {
  const icon = typeof name === "string" ? name.trim() : "";
  return icon ? '<ha-icon data-title-icon="' + ucpEscape(icon.includes(":") ? icon.replace(/\s*:\s*/, ":") : "mdi:" + icon) + '" aria-hidden="true"></ha-icon>' : "";
};
function ucpBindTitleIcons(container) {
  container.querySelectorAll?.("[data-title-icon]").forEach((element) => {
    const icon = element.dataset.titleIcon;
    element.setAttribute("icon", icon);
    if (customElements.get("ha-icon")) element.icon = icon;
    else customElements.whenDefined?.("ha-icon").then(() => { if (element.isConnected) element.icon = icon; });
  });
}

const ucpBuiltinDetail = (config, index) => ({
  name: config[ucpDetailName(index)],
  ...(UCP_DEFAULT_HIDDEN[config.card_type]?.includes(index) ? { hide: true } : {}),
  ...(({})),
  ...(({})),
  ...config.detail_builtin_settings?.[index],
});

// BirdNET: Artbilder und Artikel von Wikipedia (https), einmal geladen und im Browser gemerkt: Schlüssel -> { img, page }
const UCP_BN_IMG = new Map();
try { for (const [k, v] of Object.entries(JSON.parse(localStorage.getItem("ucp-bn-img-v3") || "{}"))) if (v?.img) UCP_BN_IMG.set(k, v); } catch { /* ohne Speicher weiter */ }

class UltimateCardPackage extends HTMLElement {

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.innerHTML = `<style>${UCP_STYLE}</style><div class="body"></div>`;
    this._body = this.shadowRoot.querySelector(".body");
    this._body.addEventListener("click", (ev) => {
      const alRow = ev.target.closest?.("[data-al]");
      if (alRow) { this._alTap(alRow.dataset.al); return; }
      const alRoom = ev.target.closest?.("[data-al-room]");
      if (alRoom) { this._alRoomPopup(alRoom.dataset.alRoom); return; }
      const button = ev.target.closest?.("button[data-action]");
      if (button) this._act(button.dataset.action, button.dataset.value);
    });
    this._body.addEventListener("change", ({ target }) => {
      if (target.dataset?.action) this._act(target.dataset.action, target.value);
    });
  }

  static getConfigElement() { return document.createElement(UCP_EDITOR); }
  static getStubConfig() { return ucpLeanConfig(ucpConfig({})); }
  getCardSize() { return this._energyCard?.getCardSize?.() ?? this._wrapEl?.getCardSize?.() ?? this._bar?.getCardSize() ?? this._gridSize().rows; }
  // Standardgröße im Sections-View: [Spalten, Zeilen]; Zeilen sind bewusst knapp (Zeile = 56 px + 8 px Abstand) und per Drag änderbar
  _gridSize() {
    const c = this._config ?? {};
    const sizes = {       
            "active-list": [12, 3], updates: [12, 3],     };
    let [columns, rows] = sizes[c.card_type] ?? [6, 2];
    {}
    {}
    return { columns, rows };
  }
  getGridOptions() { return { columns: 12, rows: 4, min_columns: 3, min_rows: 1 }; }
  // Hintergrund/Rahmen/Schatten: Variablen am Host (erben in innere Karten), Schalter-Attribute auch an Balken-/Energie-Karte
  // Wirksame Farben: Statusfarbe (an/aus) hat Vorrang vor der normalen Farbe; Änderungen nur bei Statuswechsel neu anwenden

  setConfig(config) {
    this._stopData();
    this._config = ucpConfig(config);
    this._nameResize?.disconnect();
    this._markup = this._forecast = null;
    this._render();
    this._startData();
  }

  set hass(hass) {
    ucpSetLang(hass); ucpAttach(this);
    if (this._hass?.connection !== hass?.connection) this._stopData();
    this._hass = hass;
    this._startData();
    this._render();
    this._bindStateIcons();
  }

  // Icon neben dem Namen: eigenes Icon, sonst das Icon der Entität (dynamisch, z. B. Batteriestand oder Wetterzustand)
  _titleIcon() {
    const c = this._config;
    if (c.hide_title_icon) return "";
    const type = c.card_type;
    const own = c.title_icon || (!c.hide_icons && false ? c.icon : "");
    if (own) return ucpTitleIcon(own);
    return "";
    if (type === "updates") return ucpTitleIcon("mdi:package-up");
    const id = c.entity || ucpId(Array.isArray(c.entities) ? c.entities[0] : null);
    return id && this._hass?.states?.[id] ? '<ha-state-icon data-state-icon="' + ucpEscape(id) + '" aria-hidden="true"></ha-state-icon>' : "";
  }

  // Elemente mit eigener Funktion lösen keine Tap-Action aus

  // Aktion einer Zone (Icon, Name, State); ist dafür nichts gesetzt, gilt die Aktion der Karte (ausdrücklich "none" bleibt "none")

  // Einfach- und Doppeltippen (Doppeltippen nur wartend, wenn dafür eine Aktion gesetzt ist)

  // Aktion ausführen (zone: card | icon | name | state; kind: tap | double | hold)

  // Popup-Auslöser: öffnet das Popup beim Wechsel der Auslöser-Entität auf den Auslöser-Status (nicht beim Laden der Seite)

  // Popup: Abschnitt (Überschrift = Name) eines Popup-Dashboards als Dialog anzeigen.
  // Aufruf über die Aktion "Navigate" mit navigation_path "popup:<Abschnitt>" oder "popup:<Dashboard>::<Abschnitt>".
  // Einzelne Karte des Abschnitts: Zusatz "#<Nummer>" (1 = erste Karte nach der Überschrift) oder "#<Kartenname>" (name, title, heading oder entity der Karte).
  // Karte, die das aktuell geöffnete Popup besitzt, in dem diese Karte selbst liegt (verschachtelte Popups), sonst null

  _closePopup() {
    const popup = this._popup;
    this._popup = null;
    if (!popup) return;
    clearTimeout(popup.timer);
    popup.ro?.disconnect();
    (popup.timers ?? []).forEach(clearTimeout);
    try { popup.dialog.close(); } catch { /* ignorieren */ }
    popup.dialog.remove();
  }

  _bindStateIcons(root = this._body) {
    root.querySelectorAll("[data-state-icon]").forEach((element) => {
      const state = this._hass?.states?.[element.dataset.stateIcon];
      if (!state) return;
      if (customElements.get("ha-state-icon")) {
        element.hass = this._hass;
        element.stateObj = state;
      } else if (state.attributes?.icon) {
        const icon = document.createElement("ha-icon");
        icon.setAttribute("icon", state.attributes.icon);
        icon.setAttribute("aria-hidden", "true");
        element.replaceWith(icon);
      }
    });
  }

  connectedCallback() { this._startData(); this._render(); }
  disconnectedCallback() { this._stopData(); }

  // Wert eines Attributs (mit Einheit, Datumsformat, Windrichtung als Himmelsrichtung)

  // Zusatzwerte mit Zeitraum (value_mode): Statistik im Zeitraum der Energie-Datumsauswahl (Änderung, Mittelwert, Minimum, Maximum)

  _render() {
    const c = this._config;
    if (!c) return;
    const type = c.card_type;
    {}
    this.toggleAttribute("data-wrapper", false);
    this.toggleAttribute("data-cc", false);
    { for (const [k, v] of [["al_color", "--al-color"], ["title_icon_color", "--title-icon-color"], ["title_color", "--title-color"]]) { const col = ucpColorValue(c[k]); if (col) this.style.setProperty(v, col); else this.style.removeProperty(v); } for (const [k, v] of [["title_font_size", "--title-font-size"], ["title_icon_size", "--title-icon-size"]]) { const sz = parseFloat(c[k]); if (sz > 0) this.style.setProperty(v, sz + "px"); else this.style.removeProperty(v); } }
    {}
    const isList = (false);
    const missing = (!ucpIsClock(type) && true && false && type !== "updates" && !c.entity);
    {}
    {}
    const render = {

           "active-list": this._activeList, updates: this._updates,   
    };
    const musicClock = false;
    const alMin = (c.al_layout === "minimal");
    const title = ((c.name || (("")))) || ucpT(UCP_CARDS[type].label.split(" · ").at(-1));
    const content = missing ? `<div class="muted">${("Please select an entity.")}</div>`
      : ((render[type])).call(this);
    const ccView = false;
    const titleIcon = (this._titleIcon());
    const cover = ucpIsClock(type) ? this._clockCover() : "";
    const paletteImage = ("");
    const classes = [c.hide_state && "hide-state", alMin && "al-min-card", false, false, cover && "clock-with-cover", false, false, false].filter(Boolean).join(" ");
    const titleText = c.hide_title || alMin || false ? "" : (title);
    const markup = `<ha-card${classes ? ` class="${classes}"` : ""} style="--title-align:${ucpAlign((c.title_align))}${Number(c.state_font_size) > 0 ? `;--state-font-size:${Number(c.state_font_size)}px` : ""}">${cover}${paletteImage}${titleText || titleIcon ? `<h3 class="${c.name_marquee ? "marquee-title" : ""}"><span class="title-label">${titleIcon ? `<span class="title-icon">${titleIcon}</span>` : ""}${ucpEscape(titleText)}</span></h3>` : ""}${content}${this._feedback ? `<p class="feedback" role="status">${ucpEscape(this._feedback)}</p>` : ""}</ha-card>`;
    const active = this.shadowRoot.activeElement;
    if (markup === this._markup || this._drag || active?.matches("input:active")) return;
    {}
    {}
    const bnCaret = active?.hasAttribute?.("data-bn-q") ? active.selectionStart : null;
    const restoreDialFocus = active?.dataset.dial && active.matches(":focus-visible");
    const previousProgress = this._body.querySelector?.(".dial-progress")?.getAttribute("stroke-dasharray");
    this._body.innerHTML = markup;
    {}
    ucpBindTitleIcons(this._body);
    this._bindStateIcons();
    this._markup = markup;
    {}
    const progress = this._body.querySelector?.(".dial-progress.animated");
    const targetProgress = progress?.getAttribute("stroke-dasharray");
    if (previousProgress && targetProgress && previousProgress !== targetProgress && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      progress.style.strokeDasharray = previousProgress;
      progress.getBoundingClientRect();
      requestAnimationFrame(() => { progress.style.strokeDasharray = targetProgress; });
    }
    this._watchName(this._body.querySelector(".marquee-title"));
    {}
    {}
    {}
    this._alTickerFit();

    if (bnCaret != null) { const q = this._body.querySelector("[data-bn-q]"); q?.focus({ preventScroll: true }); q?.setSelectionRange?.(bnCaret, bnCaret); }
    if (restoreDialFocus) this._body.querySelector("[data-dial]")?.focus({ preventScroll: true });
    if (active?.dataset.action) [...this._body.querySelectorAll("[data-action]")]
      .find((field) => field.dataset.action === active.dataset.action && field.dataset.value === active.dataset.value)
      ?.focus({ preventScroll: true });
  }

  // DWD: Laufschrift für zu breite Zeilen (vertikales Layout) und Popover für aufgeklappte Beschreibungen

  _watchName(heading) {
    this._nameResize?.disconnect();
    if (!heading?.firstElementChild) return;
    const label = heading.firstElementChild;
    this._nameResize ??= new ResizeObserver((entries) => {
      const current = entries[0].target;
      const text = current.classList.contains("title-label") ? current : current.firstElementChild;
      const box = text.parentElement;
      const overflow = Math.ceil(text.getBoundingClientRect().width - box.clientWidth);
      box.classList.toggle("scrolling", overflow > 1);
      if (overflow > 1) box.style.setProperty("--title-shift", -overflow + "px");
    });
    this._nameResize.observe(heading);
    this._nameResize.observe(label);
  }

  // Style-Hülle: bettet eine beliebige Karte (Home Assistant oder Custom) in unseren Rahmen ein; die innere Karte wird transparent, Farben kommen aus dem gewählten Style

  // Innenabstand der eingebetteten Home-Assistant-Karte (.card-content) verringern; die Karte zeichnet ihren Inhalt neu, daher als Stylesheet in ihrer Shadow-DOM

  _clockMusic() {
    const id = this._config.clock_media_player;
    if (typeof id !== "string" || !id.startsWith("media_player.")) return null;
    const player = this._hass?.states?.[id];
    if (player?.state !== "playing") return null;
    const a = player.attributes ?? {};
    const type = String(a.media_content_type ?? "").toLowerCase();
    const music = ["music", "audio", "song", "track", "album", "playlist", "artist", "radio"].includes(type)
      || (!type && Boolean(a.media_artist || a.media_album_name));
    return music || (false) ? a : null;
  }

  _clockCover(paletteOnly = false) {
    if (!paletteOnly && !this._config.clock_show_media_cover) return "";
    const image = ucpCover(this._clockMusic());
    if (typeof image !== "string" || !/^(?:\/(?![\\/])|https?:\/\/)/i.test(image)) return "";
    const cop = this._config.clock_cover_opacity, copStyle = cop !== undefined && cop !== null && cop !== "" && Number.isFinite(Number(cop)) ? ` style="opacity:${Math.min(100, Math.max(0, Number(cop))) / 100}"` : "";
    return `<img class="clock-cover" data-music-palette${paletteOnly ? " hidden" : ""} src="${ucpEscape(image)}"${copStyle} alt="" aria-hidden="true">`;
  }

  // WashData: zugehörige Entitäten werden über den Gerätenamen (friendly_name-Präfix) und die Rollenbezeichnung gefunden
  _wd() {
    const c = this._config;
    const states = this._hass?.states ?? {};
    const key = [c.entity, Object.keys(states).length, ["wd_program", "wd_remaining", "wd_progress", "wd_power", "wd_phase", "wd_select"].map((k) => c[k] || "").join("|")].join("#");
    if (this._wdCache?.key === key) return this._wdCache.map;
    const main = states[c.entity];
    const roles = {
      state: ["sensor", /^(zustand|state)$/], program: ["sensor", /^(programm|program)$/],
      remaining: ["sensor", /^(verbleibende zeit|time remaining)$/], total: ["sensor", /^(gesamtdauer|total duration)$/],
      elapsed: ["sensor", /^(verstrichene zeit|elapsed time)$/], progress: ["sensor", /^(fortschritt|progress)$/],
      phase: ["sensor", /^(aktuelle phase|current phase)$/], power: ["sensor", /^(aktuelle leistung|current power)$/],
      cycles: ["sensor", /^(zyklusanzahl|cycle count)$/], energyTotal: ["sensor", /^(energie gesamt|energy total)$/],
      lastDuration: ["sensor", /^(dauer des letzten zyklus|last cycle duration)$/], lastEnergy: ["sensor", /^(energie des letzten zyklus|last cycle energy)$/],
      lastCost: ["sensor", /^(kosten des letzten zyklus|last cycle cost)$/], suggestions: ["sensor", /^(empfohlene einstellungen|suggested settings)/],
      running: ["binary_sensor", /^(läuft|running)$/], maintenance: ["binary_sensor", /^(wartung fällig|maintenance due)$/],
      select: ["select", /^(zyklusprogramm|cycle program)$/],
      pause: ["button", /(pausieren|pause cycle)$/], resume: ["button", /(fortsetzen|resume cycle)$/],
      end: ["button", /(zyklusende erzwingen|force end cycle)$/], unload: ["button", /(entladen|unloaded|geleert)/],
    };
    const map = { profiles: [] };
    const name = String(main?.attributes?.friendly_name ?? "").replace(/\s+/g, " ").trim().toLowerCase();
    const prefix = name.replace(/\s+(zustand|state)$/, "");
    if (main) map.state = c.entity;
    const best = {};
    if (prefix) for (const [id, state] of Object.entries(states)) {
      const friendly = String(state.attributes?.friendly_name ?? "").replace(/\s+/g, " ").trim().toLowerCase();
      if (!friendly.startsWith(prefix + " ")) continue;
      const tail = friendly.slice(prefix.length + 1);
      const domain = ucpDomain(id);
      const profile = domain === "sensor" && tail.match(/^(?:profil|profile)\s+(.+?)\s+(?:anzahl|count)$/);
      if (profile) { map.profiles.push({ id, label: state.attributes.friendly_name.replace(/\s+/g, " ").slice(prefix.length + 1).replace(/^(profil|profile)\s+/i, "").replace(/\s+(anzahl|count)$/i, "") }); continue; }
      for (const [role, [roleDomain, pattern]] of Object.entries(roles)) {
        if (role === "state" || domain !== roleDomain || !pattern.test(tail)) continue;
        const score = (state.attributes.unit_of_measurement ? 1 : 0) + (role === "energyTotal" && state.attributes.state_class === "total_increasing" ? 2 : 0);
        if (!(role in best) || score > best[role]) { best[role] = score; map[role] = id; }
      }
    }
    for (const [role, option] of [["program", "wd_program"], ["remaining", "wd_remaining"], ["progress", "wd_progress"], ["power", "wd_power"], ["phase", "wd_phase"], ["select", "wd_select"]]) {
      if (c[option] && states[c[option]]) map[role] = c[option];
    }
    map.profiles.sort((a, b) => (ucpNum(states[b.id]?.state) ?? 0) - (ucpNum(states[a.id]?.state) ?? 0));
    this._wdCache = { key, map };
    return map;
  }

  async _wdAct(action, raw) {
    const map = this._wd();
    const hass = this._hass;
    try {
      if (action === "wd-program" && map.select && raw) await hass.callService("select", "select_option", { entity_id: map.select, option: raw });
      else if (action === "wd-press" && map[raw]?.startsWith("button.")) await hass.callService("button", "press", { entity_id: map[raw] });
    } catch (error) {
      this._feedback = error?.message || "Action failed.";
      this._render();
    }
  }

  // Pi-hole: Entitäten werden über das friendly_name-Präfix und die Rollenbezeichnung (deutsch/englisch) gefunden

  // DWD-Wetterwarnungen: Sensoren der Integration „Deutscher Wetterdienst (DWD) Weather Warnings"

  // Heller Karten-Hintergrund (dunkle Schrift): helle Tageslicht-Farben

  // Tagesaktivität (BirdNET): Zeilen (Name) x 24 Stunden aus einem Attribut {Name: [24 Werte]}, Zellfarbe nach Anzahl

  // Zeitraum der Karte: ohne Energie-Datumsauswahl die Gesamtstatistik, sonst Summe der Tageswerte aus der Historie

  // BirdNET: drei Tabs (Übersicht, Analysen – Zusammenfassung, Arten – Analysen) auf Basis des Packages birdnet_auswertung

  // Aktive Entitäten: nach Gruppen (Lampen, Fenster …) sortierte Liste dessen, was gerade an/offen ist
  _alGroups() {
    const c = this._config, hass = this._hass;
    const states = hass?.states ?? {};
    const exclude = new Set((c.al_exclude ?? []).map(ucpId));
    const wanted = new Set(Array.isArray(c.al_groups) ? c.al_groups : []);
    const ids = new Set([...(Array.isArray(c.entities) ? c.entities.map(ucpId).filter(Boolean) : [])]);
    const explicit = new Set(ids);
    if (wanted.size) for (const id of Object.keys(states)) {
      for (const key of wanted) if (UCP_AL_GROUPS[key]?.member(id, states[id])) { ids.add(id); break; }
    }
    const groups = new Map();
    for (const id of ids) {
      const state = states[id];
      if (!state || exclude.has(id)) continue;
      let key = Object.keys(UCP_AL_GROUPS).find((k) => (explicit.has(id) || wanted.has(k)) && UCP_AL_GROUPS[k].member(id, state));
      if (!key) { if (!["on", "open", "opening", "playing", "unlocked", "home"].includes(state.state)) continue; key = "other"; }
      else if (!UCP_AL_GROUPS[key].active(state)) continue;
      if (!groups.has(key)) groups.set(key, []);
      { const a = this._alArea(id); groups.get(key).push({ id, name: state.attributes.friendly_name ?? id, area: a.name, areaId: a.id, areaIcon: a.icon }); }
    }
    const order = [...Object.keys(UCP_AL_GROUPS), "other"];
    return order.filter((k) => groups.has(k)).map((k) => ({ key: k,
      def: UCP_AL_GROUPS[k] ?? { label: "Active", icon: "mdi:circle-medium", color: "#8a8f98" },
      items: groups.get(k).sort((a, b) => a.name.localeCompare(b.name, this._hass?.locale?.language)) }));
  }

  _alArea(id) {
    const h = this._hass;
    const entity = h?.entities?.[id];
    const areaId = entity?.area_id ?? h?.devices?.[entity?.device_id]?.area_id;
    const area = areaId && h?.areas?.[areaId];
    return { id: area ? areaId : "", name: area?.name || "", icon: area?.icon || "mdi:home-outline" };
  }

  // Chips einer Gruppe: bei „Bereich“ als Beschriftung je Bereich nur ein Chip mit Anzahl; Klick öffnet die Liste der aktiven Entitäten des Bereichs
  _alChips(key, items) {
    const c = this._config;
    const one = (it) => `<button type="button" class="al-chip" data-al="${ucpEscape(it.id)}" title="${ucpEscape(it.name)}">${ucpEscape(c.al_chip_label === "area" && it.area ? it.area : it.name)}</button>`;
    if (c.al_chip_label !== "area") return items.map(one).join("");
    const byArea = new Map();
    for (const it of items) {
      const k = it.area ? it.areaId : it.id;
      if (!byArea.has(k)) byArea.set(k, []);
      byArea.get(k).push(it);
    }
    return [...byArea.values()].map((list) => !list[0].area ? one(list[0])
      : `<button type="button" class="al-chip" data-al-room="${ucpEscape(key + "|" + list[0].areaId)}" title="${ucpEscape(list.map((it) => it.name).join(", "))}">${ucpEscape(list[0].area)}<span class="al-chip-n">${list.length}</span></button>`).join("");
  }

  _activeList() {
    const c = this._config;
    const groups = this._alGroups();
    if (!groups.length) return `<div class="al-empty">${ucpEscape(c.al_empty_text || ucpT("Nothing active"))}</div>`;
    const compact = c.al_layout === "compact";
    const minimal = c.al_layout === "minimal";
    if (c.al_layout === "ticker") {
      // Laufschrift: je Gruppe ein Satz mit Anzahl, danach die aktiven Entitäten als Chips (wie in der Kompakt-Ansicht), von rechts nach links
      const custom = String(c.al_ticker_text ?? "").trim();
      const part = ({ key, def, items }) => {
        const n = items.length;
        const text = (custom || ucpT(n === 1 ? def.tickerOne ?? "The following entity is active:" : def.ticker ?? "The following {n} entities are active:")).replace("{label}", ucpT(def.label));
        // Die Anzahl wird wie die Geräte als Chip dargestellt (nicht anklickbar)
        const [pre, ...rest] = text.split("{n}");
        const count = rest.length ? `<span class="al-chip al-tk-n">${n}</span><span class="al-tk-text">${ucpEscape(rest.join(String(n)))}</span>` : "";
        const chips = this._alChips(key, items);
        return `<span class="al-tk-text">${ucpEscape(pre)}</span>${count}<span class="al-tk-chips">${chips}</span>`;
      };
      return `<div class="al al-ticker${c.al_ticker_always === false ? " al-tk-static" : ""}"><div class="al-tk-view"><div class="al-tk-track">${groups.map(part).join('<span class="al-tk-gap"></span>')}</div></div></div>`;
    }
    const rooms = (items) => {
      const map = new Map();
      for (const it of items) { if (!map.has(it.areaId)) map.set(it.areaId, { areaId: it.areaId, name: it.area || ucpT("No area"), icon: it.areaIcon, n: 0 }); map.get(it.areaId).n++; }
      return [...map.values()].sort((a, b) => (a.areaId === "") - (b.areaId === "") || a.name.localeCompare(b.name, this._hass?.locale?.language));
    };
    if (minimal) return `<div class="al al-minimal">${groups.map(({ key, def, items }) => `<section class="al-group">
      <div class="al-head" title="${ucpEscape(ucpT(def.label))}"><ha-icon icon="${ucpEscape(def.icon)}"></ha-icon>${c.al_group_names ? `<span>${ucpEscape(ucpT(def.label))}</span>` : ""}</div>
      <div class="al-tiles">${rooms(items).map((r) => `<button type="button" class="al-tile" data-al-room="${ucpEscape(key + "|" + r.areaId)}" title="${ucpEscape(r.name)}"><ha-icon icon="${ucpEscape(r.icon)}"></ha-icon><b>${r.n}</b>${c.al_tile_names ? `<span class="al-tile-name">${ucpEscape(r.name)}</span>` : ""}</button>`).join("")}</div>
    </section>`).join("")}</div>`;
    return `<div class="al${compact ? " al-compact" : ""}">${groups.map(({ key, def, items }) => `<section class="al-group">
      <div class="al-head"><ha-icon icon="${ucpEscape(def.icon)}"></ha-icon><span>${ucpEscape(ucpT(def.label))}</span><b class="al-count">${items.length}</b></div>
      ${compact ? `<div class="al-chips">${this._alChips(key, items)}</div>`
      : items.map((it) => `<button type="button" class="al-row" data-al="${ucpEscape(it.id)}"><ha-state-icon data-state-icon="${ucpEscape(it.id)}" aria-hidden="true"></ha-state-icon><span class="al-name">${ucpEscape(it.name)}</span>${c.al_show_area !== false && it.area ? `<span class="al-area">${ucpEscape(it.area)}</span>` : ""}</button>`).join("")}
    </section>`).join("")}</div>`;
  }

  // Updates: Liste der update.*-Entitäten mit verfügbarem Update (nur lesen; Tippen öffnet die Details der Entität)
  _updates() {
    const c = this._config, hass = this._hass, states = hass?.states ?? {};
    // Quellen: Auswahl im Dropdown; ohne Eintrag (leere Liste) alle update.*-Entitäten; ältere Konfiguration mit up_platform wird weiter gelesen
    const sources = (Array.isArray(c.up_sources) ? c.up_sources : c.up_platform ? [c.up_platform] : ["marketplace"]).map((x) => String(x).trim().toLowerCase()).filter(Boolean);
    const exclude = new Set((c.up_exclude ?? []).map(ucpId));
    const manual = Array.isArray(c.entities) ? c.entities.map(ucpId).filter(Boolean) : [];
    // Spalten der Kopfzeile: links Supervisor (Integration hassio), rechts Marketplace; Farben je Quelle einstellbar
    const safe = (value, fallback) => { const v = ucpColorValue(value); return v && /^[^;"<>{}]+$/.test(v) ? v : fallback; };
    const defs = { hassio: { label: "Supervisor", color: safe(c.up_color_supervisor, "#41bdf5") }, marketplace: { label: "Marketplace", color: safe(c.up_color_marketplace, "#f0a030") } };
    const cols = Object.keys(defs).filter((k) => !sources.length || sources.includes(k));
    const ids = manual.length ? manual : Object.keys(states).filter((id) => ucpDomain(id) === "update");
    const rows = [];
    let unavailable = 0;
    for (const id of ids) {
      const state = states[id];
      if (!state || exclude.has(id) || ucpDomain(id) !== "update") continue;
      const platform = String(hass?.entities?.[id]?.platform ?? "").toLowerCase();
      if (!manual.length && sources.length && !sources.includes(platform)) continue;
      if (state.state === "unavailable" || state.state === "unknown") { unavailable++; continue; }
      const pending = state.state === "on";
      if (!pending && !c.up_show_all) continue;
      const a = state.attributes ?? {};
      rows.push({ id, pending, platform, busy: !!a.in_progress, from: a.installed_version, to: a.latest_version,
        name: String(a.friendly_name ?? a.title ?? id).replace(/\s+(Update|Aktualisierung)$/i, "") });
    }
    rows.sort((x, y) => (y.pending - x.pending) || x.name.localeCompare(y.name, hass?.locale?.language));
    const showVersions = c.up_show_versions !== false;
    // Chips und Versionen nutzen dieselben Elemente wie die Zusatzinformationen der State-Karte (dl.stats / div.stat mit dt und dd), damit jeder Style sein eigenes Aussehen liefert
    const stat = (label, value, extra = "") => `<div class="stat" style="--detail-align:center${extra}">${label ? `<dt>${ucpEscape(ucpT(label))}</dt>` : ""}<dd>${ucpEscape(value)}</dd></div>`;
    const version = (r) => {
      if (r.busy) return `<dl class="stats up-vers">${stat("", ucpT("Installing…"))}</dl>`;
      if (!showVersions || !(r.from || r.to)) return "";
      return `<dl class="stats up-vers">${r.pending && r.from && r.to ? stat("Installed", r.from) + stat("Latest", r.to) : stat(r.from || !r.pending ? "Installed" : "Latest", r.from ?? r.to)}</dl>`;
    };
    const col = (label, n, color) => stat(label, String(n), `${color ? `;--stat-fg:${color}` : ""}${n ? "" : ";opacity:.6"}`);
    const head = cols.length ? cols.map((k) => col(defs[k].label, rows.filter((r) => r.pending && r.platform === k).length, defs[k].color)).join("")
      : col("", rows.filter((r) => r.pending).length, "");
    const open = !!this._upOpen && rows.length > 0;
    const toggle = rows.length ? `<button type="button" class="up-toggle" data-up-toggle aria-expanded="${open}" aria-label="${ucpEscape(ucpT(open ? "Hide list" : "Show list"))}" title="${ucpEscape(ucpT(open ? "Hide list" : "Show list"))}"><ha-icon icon="${open ? "mdi:chevron-up" : "mdi:chevron-down"}"></ha-icon></button>` : "";
    return `<div class="up"><dl class="stats up-stats">${head}</dl>${toggle}${(open ? rows : []).map((r) =>
      `<div class="up-row${r.pending ? "" : " up-ok"}" role="button" tabindex="0" data-up="${ucpEscape(r.id)}"${defs[r.platform] ? ` style="--up-c:${defs[r.platform].color}"` : ""}><ha-state-icon data-state-icon="${ucpEscape(r.id)}" aria-hidden="true"></ha-state-icon><span class="up-name">${ucpEscape(r.name)}</span>${version(r)}</div>`).join("")}${unavailable ? `<div class="up-note">${ucpEscape(ucpT("{n} not available").replace("{n}", unavailable))}</div>` : ""}</div>`;
  }

  // Laufschrift: Dauer des Durchlaufs aus der Breite berechnen, damit die Geschwindigkeit (px pro Sekunde) immer gleich bleibt
  _alTickerFit() {
    if (this._config?.al_layout !== "ticker") return;
    if (!this._alRO && typeof ResizeObserver !== "undefined") { this._alRO = new ResizeObserver(() => this._alTickerFit()); this._alRO.observe(this._body); }
    const root = this._body?.querySelector(".al-ticker");
    const view = root?.querySelector(".al-tk-view"), track = root?.querySelector(".al-tk-track");
    if (!view || !track) return;
    // Auch auf Größenänderungen des Inhalts reagieren (Schriften laden nach, Entitäten ändern sich)
    if (this._alRO && this._alROTrack !== track) { this._alRO.disconnect(); this._alRO.observe(this._body); this._alRO.observe(track); this._alROTrack = track; }
    if (!this._alFonts && document.fonts?.ready) { this._alFonts = true; document.fonts.ready.then(() => this._alTickerFit()); }
    // Breite des Inhalts ohne den Anlauf-Abstand (Summe der Teile plus Lücken); die Ansicht ist die Kartenbreite abzüglich 2 x 2 %
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const parts = [...track.children];
    const content = parts.reduce((sum, el) => sum + el.offsetWidth, 0) + gap * Math.max(0, parts.length - 1);
    const room = view.clientWidth;
    if (!(room > 0) || !(content > 0)) return;
    // Immer an (Standard) oder Text zu breit: laufen; sonst stehen lassen
    root.classList.toggle("al-tk-static", this._config.al_ticker_always === false && content <= room);
    track.style.setProperty("--al-dur", ((room + content) / nbClamp(ucpNum(this._config.al_ticker_speed) ?? 60, 10, 400)).toFixed(1) + "s");
  }

  // Raum-Dialog der Minimal-Ansicht: Geräte dieses Raums in der Gruppe, bei Lampen/Schaltern mit "Alle ausschalten"
  _alRoomPopup(ref) {
    this._closePopup();
    const [groupKey, areaId = ""] = String(ref).split("|");
    const dialog = document.createElement("dialog");
    dialog.className = "mp-panel ucp-popup";
    dialog.style.width = "min(420px,92vw)";
    const head = document.createElement("div");
    head.className = "mp-panel-head";
    const title = document.createElement("span");
    title.className = "mp-panel-title";
    const close = document.createElement("button");
    close.type = "button"; close.className = "round sm"; close.innerHTML = ucpIcon("mdi:close");
    close.setAttribute("aria-label", ucpT("Close")); close.title = ucpT("Close");
    head.append(title, close);
    const body = document.createElement("div");
    body.className = "al al-pop";
    body.style.cssText = "overflow:auto;min-height:0";
    dialog.append(head, body);
    const popup = this._popup = { dialog, cards: [] };
    const draw = () => {
      const group = this._alGroups().find((g) => g.key === groupKey);
      const items = (group?.items ?? []).filter((it) => it.areaId === areaId);
      if (!items.length) { dialog.close(); return; }
      title.textContent = `${items[0].area || ucpT("No area")} · ${ucpT(group.def.label)}`;
      const all = group.def.toggle ? `<button type="button" class="al-all" data-al-all="${ucpEscape(items.map((i) => i.id).join(","))}">${ucpEscape(ucpT(group.def.toggle ? "Turn all off" : ""))}</button>` : "";
      const markup = `<div class="al-group">${items.map((it) => `<button type="button" class="al-row" data-al="${ucpEscape(it.id)}"><ha-state-icon data-state-icon="${ucpEscape(it.id)}" aria-hidden="true"></ha-state-icon><span class="al-name">${ucpEscape(it.name)}</span></button>`).join("")}</div>${all}`;
      if (markup === popup.markup) return;
      popup.markup = markup;
      body.innerHTML = markup;
      this._bindStateIcons(body);
    };
    popup.refresh = draw;
    body.addEventListener("click", (event) => {
      const all = event.target.closest?.("[data-al-all]");
      if (all) { this._hass.callService("homeassistant", "turn_off", { entity_id: all.dataset.alAll.split(",") }); return; }
      const row = event.target.closest?.("[data-al]");
      if (row) this._alTap(row.dataset.al);
    });
    close.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener("close", () => { if (this._popup === popup) this._popup = null; dialog.remove(); });
    this.shadowRoot.append(dialog);
    if (dialog.showModal) dialog.showModal(); else dialog.setAttribute("open", "");
    draw();
  }

  _alTap(id) {
    const mode = this._config.al_tap ?? "auto";
    if (mode === "none" || !this._hass) return;
    const toggle = mode === "auto" && ["light", "switch", "input_boolean", "fan"].includes(ucpDomain(id));
    if (toggle) this._hass.callService("homeassistant", "toggle", { entity_id: id });
    else this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: id }, bubbles: true, composed: true }));
  }

  // Energy Power Flow: Energie-/Leistungsfluss des Hauses als SVG (Netz, PV, Speicher, Verbraucher, E-Auto um den Wechselrichter)
  // Animationen nach jedem Neuaufbau auf dieselbe Zeitbasis legen, damit Schein und Punkte gleichmäßig und im selben Takt laufen
  // Die Karte wird 1:1 in Pixeln gezeichnet (Schrift, Rahmen, Linien skalieren nicht); nur die Abstände zwischen den Spalten passen sich der Kartenbreite an

  // ===== Mediaplayer (inkl. Music-Assistant-Bibliothek) =====

  // Beim Schließen zurück zur Bibliotheksübersicht (beim nächsten Öffnen wird sie neu geladen)

  // Optional: Einträge der Home-Assistant-Medienquelle (media-source://, z. B. Ordner „Medien“) ausblenden

  // Aktuelle Wiedergabeposition (Sekunden), bei laufender Wiedergabe seit der letzten Aktualisierung fortgeschrieben

  // Visualizer wie beim Kartentyp Clock-Music: Balken am unteren Kartenrand, Farben aus dem Cover

  // Suche: bevorzugt media_player/search_media, sonst der Music-Assistant-Dienst music_assistant.search

  // Zeitleiste (Graph, Diagrammtyp "timeline"): je Entität eine Zeile mit Bändern für die Zeiten, in denen sie „an“ ist
  // (Verlauf aus der Datenbank, folgt der Energie-Datumsauswahl); Bandbreite = tatsächliche Laufzeit

  _stopData() {
    this._dataToken = null;
    clearInterval(this._interval);
    clearInterval(this._energyWatch);
    clearTimeout(this._wxRetry);
    this._wxConn?.removeEventListener?.("ready", this._wxReady);
    this._wxConn = null;
    if (this._unsubscribe) {
      Promise.resolve(this._unsubscribe()).catch(() => {});
      this._unsubscribe = null;
    }
  }

  _startData() {
    const c = this._config;
    if (!c || !this.isConnected || this._dataToken) return;
    const token = {};
    if (ucpIsClock(c.card_type)) {
      this._dataToken = token;
      this._interval = setInterval(() => this._render(), 1000);
    } else {}
  }

  /* --- Power Flow: Energiemodus (Zeitraum der Energie-Datumsauswahl) --- */

  // Alle konfigurierten Energie- und Leistungssensoren der Karte (Leistung wird bei Bedarf per Riemann-Summe integriert)

  // BirdNET: vergangene Tage der Energie-Datumsauswahl aus der Verlaufs-Datenbank (letzter Zustand je Tag, Attribut {Name: [24 Werte]})

  async _act(action, raw) {
    if (action === "dwd-toggle") {
      const open = new Set(this._dwdOpen ?? []);
      if (open.has(raw)) open.delete(raw); else open.add(raw);
      this._dwdOpen = open;
      this._render();
      return;
    }
    if (action.startsWith("wd-")) return this._wdAct(action, raw);
  }
}

if (!customElements.get(UCP_EDITOR)) customElements.define(UCP_EDITOR, UltimateCardEditor);
if (!customElements.get(UCP_TAG)) customElements.define(UCP_TAG, UltimateCardPackage);
if (!window.customCards.some((card) => card.type === UCP_TAG)) {
  window.customCards.push({
    type: UCP_TAG,
    name: "HA Active Entities",
    description: "Shows active lamps, windows and other entities as a list or marquee.",
    preview: true,
  });
}
})();
