# Design direction: alanisam.github.io

Recorded from the shipped site (December 2026) so the choices below have written reasons.
The Randau page (`randau/`) is a separate product page with its own palette and is covered at the end.

Dial: ENERGY 3 / RHYTHM 2 / MOTION 2

Design Read: personal portfolio for recruiters, game-jam peers and security folks, in a Y2K chrome "TV channel portal" style.

## Identity

The site reads as a 2000s cartoon-channel web portal: a bevelled metal shell, skewed channel tabs, a scrolling TV schedule and chunky offset shadows. It fits a game developer's portfolio and stands apart from the standard developer-portfolio template.

Owner decision (2026-12-28): keep. The style is an open homage to Cartoon Network's 2000s website (the `styles.css` header names it, and the black/white two-letter logo boxes echo CN's checkerboard mark). The owner reviewed this under antislop rule R-30 and chose to keep it as the site's identity.

## Palette

- **Chrome neutrals** (`#15191d` to `#5c6673`): the metal shell, panels and cards. The dark base comes from the TV-screen motif, not a "dark = tech" default.
- **Channel colors** (blue `#1565c0`, red `#d32f2f`, teal `#00838f`, orange `#c43e00`): one per nav tab, used like TV channel colors. A section takes its tab's color on its title rule (Software red, Games teal; the Games cards also carry teal borders). Every tab's top stop passes 4.5:1 with white text.
- **Action yellow** (`#ffcc00`, button gradient `#fff176` to `#f57f17`): the one accent. It marks things you can act on (action buttons, the focus ring) and "broadcast" highlights (H1 name, ticker text, game genre tags).
- **HTB green** (`#9fef00`): only inside the HackTheBox widget, because it is HackTheBox's own brand color.
- **Status badges**: In Dev `#0062d1`, Hackathon orange with black text, Live `#2e7d32`. Each passes AA at 9.5px.

## Typography

- **Changa 700/800, uppercase** for display (brand, tabs, headings, buttons): a heavy, slightly rounded face that matches the chunky cartoon-broadcast look. Tracking stays at 0.5px, not wide-spaced.
- **Inter 400/700** for body text: it stays legible at 12 to 14.5px under a loud display face. It is chosen for small-size legibility, not as a default.

## Surfaces and depth

- **Gradients** on bars, tabs, buttons and panel heads simulate a chrome bevel (light top, dark bottom). They exist for the metal motif, not as a color treatment.
- **Hard offset shadows** (`2px 2px 0` to `4px 4px 0`, pure black) on cards, panels and buttons echo cartoon print outlines. They are flat, never blurred, so the page doesn't look like it's floating. Pressed buttons drop onto their shadow (`:active` translates by the shadow offset).
- **Scanlines** (1px repeating lines on `body`) are the CRT screen texture behind the "TV portal". Keep them low-contrast.

## Layout and rhythm (RHYTHM 2)

- Two columns: content plus a sidebar (HTB widget, awards), stacking below 900px.
- Software: the flagship project (Randau, the only one with its own page) spans the full row with larger type; the others share a grid.
- Games: equal cards with thumbnails, because the games carry equal weight and the screenshots do the differentiating.

## Motion (MOTION 2)

- **Ticker**: the TV schedule scrolls to sell the broadcast motif. It pauses on hover and has a PAUSE/PLAY button, and it stops under `prefers-reduced-motion`.
- **Typed headline**: types through what Alan builds once, then settles on the intro. It shows static text under reduced motion or when the script fails to load.
- **Hover lifts and pressed states** on cards and buttons: feedback only.

## Randau page

A product page for the Randau chat app with its own identity, separate from the portal theme.

- System font stack, calm green accent `#15803d` (the app's brand green, white text passes AA), dark neutrals matching the app.
- ENERGY 1 / RHYTHM 1 / MOTION 1: the job is one download, so the page stays quiet.
- The four feature cards are deliberately equal: they are four equal-weight features with no hierarchy between them.
