# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **Taro v3.6.23 + React 18** WeChat mini-program (微信小程序) for a podcast app called "geek-boom" (branded as "炉边对话" / "Hearthside"). It is a non-TypeScript project using SCSS for styling.

## Build Commands

**Important:** Node.js v20 requires a legacy OpenSSL provider. All build/dev commands are pre-configured in `package.json` to handle this automatically via `cross-env`:

```bash
# Development (watch mode for WeChat)
npm run dev:weapp

# Production build for WeChat
npm run build:weapp

# Other platforms (if needed)
npm run dev:h5
npm run build:h5
```

The compiled output goes to `dist/` and is ready to be opened in WeChat Developer Tools.

## Architecture

### Framework Setup
- **Taro v3.6.23** with React 18 (no TypeScript)
- **Compiler**: `webpack5` (configured in `config/index.js`)
- **Babel**: Uses `@babel/plugin-transform-react-jsx` with `runtime: 'classic'` (not automatic runtime) — see `babel.config.js`
- **Styling**: SCSS with 750px design width (`designWidth: 750` in Taro config)
- **CSS Modules**: Disabled

### Page Structure

The app has 4 pages defined in `src/app.config.js`:

| Page | Path | Type |
|------|------|------|
| 首页 (Home) | `pages/home/index` | TabBar page |
| 节目列表 (Episodes) | `pages/episodes/index` | TabBar page |
| 关于 (About) | `pages/about/index` | TabBar page |
| 播放页 (Player) | `pages/player/index` | Sub-package page (not in TabBar) |

### Navigation

- **TabBar**: Custom TabBar using `CoverView`/`CoverImage` components at `src/custom-tab-bar/`. Only 3 pages are in the TabBar (home, episodes, about). The Player page is accessed via `Taro.navigateTo()`.
- **Player page** includes its own bottom navigation bar (not the custom TabBar) because it's not a TabBar page. It has buttons to switch to other main pages via `Taro.switchTab()`.
- **Navigation Flow**:
  - Home → Episodes: `Taro.switchTab()`
  - Home → Player: `Taro.navigateTo({ url: '/pages/player/index?id=1' })`
  - Episodes → Player: `Taro.navigateTo()`
  - Player → back: `Taro.navigateBack()`
  - Any tab page → other tab: `Taro.switchTab()`

### Data Flow

Currently uses static mock data arrays within each page component. No global state management (no Redux, MobX, or Context). Episodes data is duplicated across `pages/home/index.jsx` and `pages/player/index.jsx`.

### Styling System

The design follows a warm Material Design 3 color palette:

| Token | Value | Usage |
|-------|-------|-------|
| Primary | `#9b3f2b` | Buttons, active states, accents |
| On Primary | `#ffffff` | Text on primary buttons |
| Background | `#fdf8f5` | Page background |
| Surface Container Low | `#f8f3f0` | Cards, TabBar background |
| Secondary Container | `#fed3c7` | Active TabBar item, badges |
| On Surface | `#1c1b1a` | Primary text |
| On Surface Variant | `#56423e` | Secondary text |
| Outline Variant | `#dcc0ba` | Borders, dividers |

All pages use fixed pixel values in SCSS. Taro's `pxtransform` PostCSS plugin converts these to `rpx` at build time based on the 750px design width.

## File Organization

```
src/
├── app.js              # App root component
├── app.config.js       # Taro app config (pages, tabBar, window)
├── app.scss            # Global styles (font, bg color)
├── custom-tab-bar/     # Custom TabBar component (CoverView-based)
│   ├── index.jsx
│   └── index.scss
└── pages/
    ├── home/           # Home with hero, categories, recent episodes
    ├── episodes/       # Episode list with filters
    ├── about/          # Host bio, social links, awards
    └── player/         # Full-screen player with controls
```

Each page follows the Taro convention: `index.jsx` + `index.scss`.

## Key Technical Details

1. **react-dom resolution**: `config/index.js` has a `webpackChain` alias to resolve `react-dom` from `node_modules` due to Taro's externals behavior.
2. **No CSS Modules**: Styles are plain SCSS with BEM-like naming.
3. **Image sources**: Uses Unsplash URLs as placeholders. In a real WeChat mini-program, images should be hosted on a domain configured in the mini-program's `downloadFile`/`request` domain whitelist.
4. **Custom TabBar**: Uses `CoverView` (not `View`) because it renders above native components like `<video>` or `<map>`. The `tabBar.custom: true` in `app.config.js` enables this.

## Adding New Pages

1. Create the page folder under `src/pages/` with `index.jsx` and `index.scss`
2. Add the page path to `src/app.config.js` `pages` array
3. If it's a TabBar page, also add it to `tabBar.list` (but we currently use a custom TabBar, so only 3 TabBar pages are supported)
4. Rebuild

## Known Issues / Constraints

- The Player page is not in the TabBar but implements its own bottom nav to allow switching back to main tabs. This is intentional per the navigation spec.
- Static mock data is duplicated across pages. If adding more episodes, update both `pages/home/index.jsx` and `pages/player/index.jsx`.
- The `cross-env` dependency is required for Node 20 compatibility (OpenSSL legacy provider).
