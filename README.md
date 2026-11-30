# HA Active Entities

[![Home Assistant Marketplace](https://img.shields.io/badge/Home%20Assistant-Marketplace-blue.svg)](https://www.home-assistant.io/integrations/marketplace/) ![version](https://img.shields.io/github/v/release/Schwippser/ha-active-entities-card?include_prereleases&label=version&color=blue) ![status](https://img.shields.io/badge/status-beta-yellow)

<a href="https://www.buymeacoffee.com/tomreim0s" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-blue.png" alt="Buy Me a Coffee" style="height: 60px !important;width: 217px !important;" ></a>

Shows at a glance **what is on or open in your home**: lamps, switches, fans, windows, doors, covers and unlocked locks (`custom:ha-active-entities-card`, with a visual editor). Choose between a detailed list, compact chips, a minimal view or a **marquee** that scrolls through the active entities. The card has no styling of its own: it follows your Home Assistant theme, and the [HA Style Card](https://github.com/Schwippser/ha-style-card) gives it any look you like.

*[Deutsche Version](README.de.md)*

## Installation

### MARKETPLACE (custom repository)

[![Open your Home Assistant instance and open this repository in the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=Schwippser&repository=ha-active-entities-card&category=plugin)

1. MARKETPLACE → ⋮ → **Custom repositories**
2. Repository: `https://github.com/Schwippser/ha-active-entities-card`, category **Dashboard**
3. Install **HA Active Entities**. Prereleases are only offered if "Show beta versions" is enabled for the repository in the Marketplace.
4. Reload the browser (clear cache if needed).

### Manual

1. Copy `dist/ha-active-entities-card.js` to `/config/www/`
2. Settings → Dashboards → ⋮ → **Resources** → add `/local/ha-active-entities-card.js` as **JavaScript module**

## Add the card

Dashboard in edit mode → **Add card** → **HA Active Entities**. The defaults already work without any entity: the card finds all lamps and open windows by itself.

| Field | Meaning |
|---|---|
| **Layout** | Detailed, compact, minimal or marquee. |
| **Groups** | What to watch: lamps, switches, fans, windows, doors, covers and blinds, locks. |
| **Entities** | Additional entities to include. |
| **Exclude entities** | Entities that never appear, e.g. group lights that would list everything twice. |
| **Show room** | Show the room (area) of each entity (detailed layout). |
| **Chip label** | Compact and marquee: label chips by name or by room. |
| **Chip color** | Color of the chips (`al_color`). |
| **Marquee text / speed / always scroll** | Marquee only: own intro text, scroll speed, and whether it scrolls even when everything fits. |
| **Tap action** | Switch lamps and show details for the rest, always show details, or do nothing. |
| **Text when nothing is active** | Own text for the empty state. |

## YAML example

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

The card is plain on purpose. Put it into the [HA Style Card](https://github.com/Schwippser/ha-style-card) to get a style, background, border and shadows.

## Languages

English and German (follows the Home Assistant language; the German texts are built in).

## License

MIT
