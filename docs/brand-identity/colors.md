# Maro City Color System

## Core colors

| Token | HEX | Purpose |
| --- | --- | --- |
| `brand-lime` | `#B7FF32` | Logo tile, primary actions, focus and selected accents |
| `brand-black` | `#101010` | Main dark background and high-emphasis text |
| `brand-charcoal` | `#1B1B1B` | Layered dark sections and cards |
| `brand-white` | `#FFFFFF` | Reversed lockup and light text |

## Supporting colors

| Token | HEX | Purpose |
| --- | --- | --- |
| `surface-paper` | `#F5F5ED` | Light page and card background |
| `surface-paper-shade` | `#E9EBE1` | Secondary surface |
| `text-muted` | `#73796E` | Supporting text |
| `border-soft` | `#DCE0D4` | Quiet separators |
| `lime-tint` | `#E8F6CE` | Light selected state |

## Usage

- Use black text on lime. Avoid white copy on lime for small labels and buttons.
- Use white or paper text on black/charcoal.
- Use supporting neutrals to create depth; do not introduce a competing primary color.
- Status must include text or an icon, not color alone.
- Optional activity accents are editorial only: Padel `#A58AD6`, PC gaming `#74DDF0`, PlayStation `#FFB86B`, Gym `#A7B39A`. Keep the Maro City logo and primary action in lime.

The website's CSS custom properties are the implementation source for core colors. Update them and this guide together if the approved palette changes.
