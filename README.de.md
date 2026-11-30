# HA Active Entities

[![Home Assistant Marketplace](https://img.shields.io/badge/Home%20Assistant-Marketplace-blue.svg)](https://www.home-assistant.io/integrations/marketplace/) ![version](https://img.shields.io/github/v/release/Schwippser/ha-active-entities-card?include_prereleases&label=version&color=blue) ![status](https://img.shields.io/badge/status-beta-yellow)

<a href="https://www.buymeacoffee.com/tomreim0s" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-blue.png" alt="Buy Me a Coffee" style="height: 60px !important;width: 217px !important;" ></a>

Zeigt auf einen Blick, **was im Haus gerade an oder offen ist**: Lampen, Schalter, Ventilatoren, Fenster, Türen, Rollläden und aufgeschlossene Schlösser (`custom:ha-active-entities-card`, mit visuellem Editor). Wähle zwischen detaillierter Liste, kompakten Chips, minimaler Ansicht oder einer **Laufschrift**, die durch die aktiven Entitäten scrollt. Die Karte bringt kein eigenes Styling mit: Sie folgt deinem Home-Assistant-Theme, und die [HA Style Card](https://github.com/Schwippser/ha-style-card) gibt ihr jedes gewünschte Aussehen.

*[English version](README.md)*

## Installation

### MARKETPLACE (benutzerdefiniertes Repository)

[![Öffne deine Home-Assistant-Instanz und dieses Repository im Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=Schwippser&repository=ha-active-entities-card&category=plugin)

1. MARKETPLACE → ⋮ → **Benutzerdefinierte Repositories**
2. Repository: `https://github.com/Schwippser/ha-active-entities-card`, Kategorie **Dashboard**
3. **HA Active Entities** installieren. Vorabversionen werden nur angeboten, wenn im Marketplace für das Repository „Beta-Versionen anzeigen“ aktiviert ist.
4. Browser neu laden (bei Bedarf Cache leeren).

### Manuell

1. `dist/ha-active-entities-card.js` nach `/config/www/` kopieren
2. Einstellungen → Dashboards → ⋮ → **Ressourcen** → `/local/ha-active-entities-card.js` als **JavaScript-Modul** hinzufügen

## Karte hinzufügen

Dashboard im Bearbeitungsmodus → **Karte hinzufügen** → **HA Active Entities**. Die Voreinstellung funktioniert ohne eigene Entitäten: Die Karte findet alle Lampen und offenen Fenster selbst.

| Feld | Bedeutung |
|---|---|
| **Layout** | Detailliert, kompakt, minimal oder Laufschrift. |
| **Gruppen** | Was überwacht wird: Lampen, Schalter, Ventilatoren, Fenster, Türen, Rollläden und Jalousien, Schlösser. |
| **Entitäten** | Zusätzliche Entitäten, die einbezogen werden. |
| **Entitäten ausschließen** | Entitäten, die nie erscheinen, z. B. Gruppenlichter, die sonst alles doppelt auflisten. |
| **Raum anzeigen** | Raum (Bereich) jeder Entität anzeigen (Layout detailliert). |
| **Chip-Beschriftung** | Kompakt und Laufschrift: Chips nach Name oder nach Raum beschriften. |
| **Farbe der Chips** | Farbe der Chips (`al_color`). |
| **Laufschrift-Text / Geschwindigkeit / immer scrollen** | Nur Laufschrift: eigener Einleitungstext, Geschwindigkeit, und ob sie auch scrollt, wenn alles Platz hat. |
| **Tipp-Aktion** | Lampen schalten und bei den übrigen Details zeigen, immer Details zeigen oder nichts tun. |
| **Text, wenn nichts aktiv ist** | Eigener Text für den leeren Zustand. |

## YAML-Beispiel

```yaml
type: custom:ha-active-entities-card
al_layout: ticker
al_groups:
  - light
  - window
  - door
al_chip_label: area
al_tap: info
al_exclude:
  - light.lampen
```

## Styling

Die Karte ist bewusst schlicht. Setze sie in die [HA Style Card](https://github.com/Schwippser/ha-style-card), um Style, Hintergrund, Rahmen und Schatten zu bekommen.

## Sprachen

Englisch und Deutsch (folgt der Home-Assistant-Sprache; die deutschen Texte sind eingebaut).

## Lizenz

MIT
