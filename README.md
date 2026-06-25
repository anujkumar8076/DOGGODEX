# 🐶 DoggoDex

> Every good boy deserves a card.

Upload a dog photo → discover its breed → mint a collectible card → play a
frisbee mini-game → unlock the figurine into your kennel. A handcrafted,
indie-game-flavoured collectible web app. **No accounts, no backend database —
your kennel lives in `localStorage`.**

![DoggoDex](public/icon.svg)

---

## ✨ Features

- **Breed identification** via a pluggable vision adapter (deterministic mock now, real model later).
- **Mystery Mutt** mechanic — confidence < 80% mints a numbered `Mystery Mutt #042` instead of a known breed.
- **Collectible cards** — six rarities, glossy shine sweep, 3D pointer tilt, downloadable PNG + native share.
- **Shiny ✨ variants** — a rainbow-foil chase rarity (~8% mint rate).
- **Frisbee mini-game** on the Canvas API — time your tap, unlock the figurine.
- **Animated pack reveal** — rip-the-pack suspense before the card flips in.
- **Kennel** — collection grid, filters, stats, detail modal, delightful empty state.
- **Breed Dex** — Pokédex-style completion % with silhouettes for undiscovered breeds.
- **Daily Mystery Pull** — one free dog per day with a streak counter.
- **Achievements** + **local frisbee leaderboard**.
- **Card Battle** — pit two dogs head-to-head by power score.
- **Shareable card links + dynamic OG images** — every card encodes into a `/c/<code>` URL whose OpenGraph image (`next/og` + Satori) unfurls as the actual card on social.
- **"Adopt" gift links** — open someone's `/c/<code>` link and one-tap a copy into your own kennel. A built-in, backendless referral loop.
- **Retro 8-bit sound** — synthesized at runtime (off by default), and **confetti** on every catch.
- **Mobile-first**, app-like bottom tab bar, `prefers-reduced-motion` respected throughout.

## 🧱 Tech stack

| | |
|---|---|
| Framework | **Next.js 15** (App Router) + **React 19** |
| Language | **TypeScript** (strict) |
| Styling | **Tailwind CSS v3** + custom design tokens |
| Animation | **Framer Motion** + Canvas API |
| Data | **React Query** (TanStack) for the identify mutation |
| UI primitives | **shadcn/ui** conventions (Radix Dialog / Switch / Tooltip) |
| Persistence | `localStorage` (no auth) |

## 🚀 Getting started

```bash
# 1. install
npm install

# 2. dev server
npm run dev          # http://localhost:3000

# 3. production build
npm run build && npm run start

# quality gates
npm run lint
npm run typecheck
```

> Requires Node 18.18+ (Node 20/22/24 recommended).

## 📁 Project structure

```
src/
├─ app/
│  ├─ layout.tsx            # fonts, providers, nav, footer
│  ├─ template.tsx          # per-navigation enter animation (App Router pattern)
│  ├─ page.tsx              # landing (hero, how-it-works, showcase, CTA)
│  ├─ play/                 # upload → identify → reveal → game flow
│  ├─ kennel/               # collection, stats, daily pull, achievements, leaderboard
│  ├─ dex/                  # breed dex with silhouettes
│  ├─ battle/               # head-to-head power battle
│  ├─ c/[code]/             # shareable card page + dynamic opengraph-image
│  └─ api/identify/route.ts # POST endpoint → breed prediction → card data
├─ components/
│  ├─ ui/                   # shadcn-style primitives (button, dialog, switch, …)
│  ├─ brand/                # Wordmark, DoodleDog (procedural SVG), icons
│  ├─ landing/ upload/ card/ game/ kennel/ dex/ battle/ flow/ layout/
├─ hooks/                   # useKennel, useSound, useDailyPull, useLeaderboard, …
└─ lib/
   ├─ identify.ts           # VisionAdapter contract + mock + result builder
   ├─ breeds.ts             # the master Dex (24 breeds)
   ├─ rarity.ts storage.ts achievements.ts sound.ts confetti.ts cardImage.ts
```

## 🔌 Plugging in a real vision model

Everything depends on the `VisionAdapter` interface in
[`src/lib/identify.ts`](src/lib/identify.ts). To swap the mock for a real model:

1. Implement `VisionAdapter.identify()` (a Claude-vision skeleton is included as `AnthropicVisionAdapter`).
2. Return it from `getVisionAdapter()` based on `VISION_PROVIDER`.
3. Set env vars (see `.env.example`):

```env
VISION_PROVIDER=anthropic
ANTHROPIC_API_KEY=sk-ant-...
VISION_MODEL=claude-opus-4-8
```

No UI or flow changes are required — the route maps any prediction through
`buildIdentifyResult()`, which applies the Mystery Mutt + shiny + rarity logic.

## ☁️ Deploy to Vercel

This app is zero-config on Vercel:

1. Push the repo to GitHub/GitLab/Bitbucket.
2. Import it at [vercel.com/new](https://vercel.com/new) — Vercel detects Next.js automatically.
3. (Optional) add the `VISION_*` env vars for a real model. The mock needs none.
4. Deploy. Done.

Or from the CLI:

```bash
npm i -g vercel
vercel        # preview
vercel --prod # production
```

## ♿ Accessibility & performance

- Skip-to-content link, keyboard-operable game (Space/Enter), focus-visible rings, `aria-label`s on icon buttons.
- `prefers-reduced-motion` disables animations, confetti and sound.
- `next/font` self-hosts fonts; no layout-shift. Code-split per route; cards render with zero raster assets.

## 📝 License

MIT — built for good boys everywhere.
