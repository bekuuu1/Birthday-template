# A little surprise, for a special friend

A ready-to-run birthday website mixing the red-and-cream code-entry keypad from **RUSS-Sebastian/GirlFriendBirthdayWebsite** with the interactive birthday journey from **rkdranjit/a-little-surprise**.

## Live demo

[Open the birthday surprise](https://bekuuu1.github.io/Birthday-template/)

**Entry code: 2530**. Share the demo link above with your friend.

[![Deploy GitHub Pages](https://github.com/bekuuu1/Birthday-template/actions/workflows/pages.yml/badge.svg)](https://github.com/bekuuu1/Birthday-template/actions/workflows/pages.yml)

## Run

Use Node.js 22.12+ (tested with Node 24).

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Enter **2530** and press **Enter**.

The journey: code entry → birthday greeting → four balloons → candle wish → flowers → memory cards → personal letter → gift reveal → birthday celebration. Replay returns to the code entry.

## Personalize

Edit **src/data/birthdayData.js**:

- `name`: your friend's name or nickname.
- `code`: a four-digit string; keep quotation marks, including leading zeros.
- `signature`: your name or sign-off.
- `letter`: the paragraphs inside the envelope.
- `moments`: memory captions and optional photo paths. Add or remove cards freely.

Put your pictures in **public/photos/**. For example, add `public/photos/memory-1.jpg`, then change a memory's `photo: ''` to `photo: '/photos/memory-1.jpg'`. Each card accepts a `title`, `message`, `icon`, and `photo`. Empty or broken photo paths display illustrated keepsake placeholders, so the demo works before you add pictures. No original personal photos, couple illustrations, or personal video are included.

The text is written for a close friend, with a gently romantic tone and no girlfriend labels.

## Build and host

```sh
npm run build
npm run preview
```

Push to `main` to rebuild and deploy automatically with GitHub Actions. The Pages workflow builds for `/Birthday-template/`, including images and audio. In repository **Settings → Pages**, the source must be **GitHub Actions**.

For another static host, the default `npm run build` output in **dist/** works at the root of a domain. The site does not need a backend. The PIN is visible in downloaded JavaScript and is not secure authentication; photos placed here are public assets when hosted.

## Checks

```sh
npx playwright install chromium
npm test
```

Or use installed Chrome:

```sh
CHROME_PATH='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' npm test
```

The browser tests cover wrong/correct PINs, repeated balloon clicks, keyboard-accessible interactions, every section through replay, and mobile/desktop widths.

## Source credits

- https://github.com/RUSS-Sebastian/GirlFriendBirthdayWebsite — keypad, cat stickers, and self-hosted fonts.
- https://github.com/rkdranjit/a-little-surprise — birthday journey, illustrations, sounds, and motion.

The original repositories did not include a license file in these checkouts. Their authors retain ownership of their original work and assets.
