# Visual direction

Use the sign-in page as the visual reference for new screens. Its direction is calm, travel inspired, and professional: deep navy surfaces, warm gold accents, a light canvas, generous spacing, and clear French copy.

## Shared colors

Colors live in the `@theme` block of `src/styles.css`. Use the `travel-*` Tailwind utilities instead of repeating hex values.

| Role | Token | Value |
| --- | --- | --- |
| Main surface and primary action | `travel-navy` | `#142d3c` |
| Primary action hover | `travel-navy-hover` | `#23495a` |
| Main page canvas | `travel-canvas` | `#f6f5f0` |
| Main text | `travel-ink` | `#18283a` |
| Dark page canvas | `travel-night` | `#101923` |
| Accent | `travel-gold` | `#d8ae72` |
| Accent on navy | `travel-gold-light` | `#e7bd82` |
| Accent text and focus | `travel-gold-text` | `#a5743f` |
| Body copy | `travel-copy` | `#687785` |

Supporting hover, dark copy, panel copy, muted copy, and border tokens are defined beside these in `src/styles.css`.

## Usage

- Use navy for large feature surfaces and primary buttons; use gold for small highlights and focus states.
- Keep content surfaces light and typography spacious. Use the existing Outfit font and shared form components.
- Follow the sign-in page's responsive approach: a useful single column on mobile, with decorative panels reserved for wider screens.
- Preserve accessible labels, contrast, keyboard focus, and dark mode when applying the palette.
- Existing pages can migrate when they are next edited; avoid a project-wide color replacement without checking each screen.
