# Personal Blog Promo — autonomous free creation

## Product brief

- Product: `D:\AI\Personal_Blog`, an Astro bilingual personal archive / portfolio.
- Local source: `start.bat` → `http://127.0.0.1:4321/zh/`.
- Core surfaces: home portal, project archive, journal, profile/about.
- Audience: people evaluating the creator's point of view, craft, and range.
- Film purpose: make the site feel like an inhabitable digital space, then prove its breadth through real project and journal pages.
- Output: 1920×1080, 30fps, ~37 seconds, Chinese-first captions with the site's existing English metadata language.

## Execution decision

Autonomous free creation. The project already has a strong visual identity: dark split-screen home, editorial cream project archive, blue journal chapter, and red identity/profile chapter. Forcing Ink Press would flatten those differences, so the film keeps the site's own visual system and borrows only selected motion grammar from the shot library.

## Visual direction

`A digital space you can enter.`

Energy rises from quiet archive → immersive home → choice statement → project breadth → journal thought → profile identity → archive assembly → launch-style sign-off. Motion language is slow 2.5D pushes for pages, stepped vertical project evidence, one high-energy page wall, and a four-corner group-photo outro.

## Feature-to-shot mapping

| Feature | Real source | Shot language | Time |
|---|---|---|---|
| Brand / archive identity | `home-hero.png` | `text-as-mask` opening | beats 0–8 |
| Immersive home portal | `home-hero.png` | `spotlight-hero-card` / 2.5D push | beats 8–16 |
| Personal point of view | `home-choice.png` | slow push + choice card hold | beats 16–24 |
| Four project cases | `project-*.png` | `page-waterfall-wall` / filmstrip wall | beats 24–36 |
| Journal / writing | `journal-hero.png` | editorial page push | beats 36–44 |
| Profile / method | `about-identity.png` | identity card orbit / red chapter | beats 44–52 |
| Archive as one system | project and journal captures | `outro-group-photo-launch` | beats 52–76 |

## Audio decision

- BGM: `house-vibez.mp3`, internal Mixkit stock asset, measured reference BPM ~123.
- BGM volume: 0.32, leaving headroom for filmic SFX.
- SFX vocabulary: riser, whoosh, deep impact, typewriter, sparkle. UI-click/game-like sounds are excluded.
- SFX frame source: `beatF(n)` from the 123 BPM grid; major impacts are reserved for project reveal, profile reveal, archive rise, and final wordmark.

## Deliberate constraints

- Existing pages are represented by real localhost captures; no hand-built replacement UI is used for page content.
- Small page metadata remains texture rather than narration; intentional captions use 54–74px text at 1080p.
- No camera shake; 2.5D perspective is used only when it improves depth or a page transition.
- Generated particles use deterministic index-derived positions for reproducible rendering.
