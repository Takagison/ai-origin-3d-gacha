# AI ORIGIN · 3D Cyber Gacha Simulator

> **Zero-framework single-file HTML** 3D collectible trading card simulator featuring 8 AI character factions (32 HD cards), Apple-style Liquid Glass UI, stick-slip damped foil pack tearing, procedural Web Audio API sound synthesis, 5 optical craft materials, 360° 3D card inspection, and a Stardust dismantling/crafting loop.

[中文简介](#中文简介) · [Screenshots](#screenshots) · [Features](#features) · [Quick Start](#quick-start) · [Drop Rates & Pity](#drop-rates--pity) · [Tests](#automated-tests)

---

## Screenshots

| Pack Opening (Liquid Glass + 5/10 Pull) | 3D Optical Atelier (360° & 5 Craft Materials) | Starlight Collector Binder (32 HD Cards) |
| :---: | :---: | :---: |
| ![Pack Opening](./docs/screenshots/pack-desktop.png) | ![3D Studio](./docs/screenshots/studio-3d.png) | ![Collector Binder](./docs/screenshots/binder-desktop.png) |

---

## Features

- **Stick-Slip Damped Foil Pack Tearing**: Drag horizontally along the top seal to peel the foil strip progressively with real-time curling flap, glowing jagged seam, and spring resistance. Supports **5-pull** (`5 张/包`) and **10-pull** (`10 张/包`) live artwork switching.
- **100% Procedural Web Audio API Sound Engine**: Zero external `.mp3`/`.wav` dependencies — synthesizes foil rustle, micro-crackle tearing bursts, card deal swishes, rarity-tiered glass bells with convolution reverb, and SSR/UR charge-up sweeps in real time.
- **5 Physical Craft Materials & 360° Optical Atelier**:
  - `冷烫` (Brushed Cold Foil) · `折光星闪` (Starlight Refraction) · `八色炫彩` (Localized Prismatic Rainbow) · `光刻浮雕` (Engraved Guilloché Relief) · `流沙反射` (Canvas Quicksand Glitter)
  - Full **360° drag-to-spin with inertia**, **360° continuous turntable**, real 3D metallic gold rim thickness, real-time optical sliders, and **Pure Showcase Mode** (`✦ 纯净展厅`).
- **32 Built-in AI Character Cards + Custom Image/GIF Upload**:
  - Covers 8 AI factions: **ChatGPT · Claude · Gemini · DeepSeek · Qwen · Grok · GLM · Kimi** across `N (Origin)` · `R (Sprout)` · `SR (Chibi)` · `SSR (Awakening)`.
  - Upload local PNG/JPG/WebP or animated **GIF** cards directly into the binder and gacha pool.
- **Stardust Backpack & Crafting Loop**: Dismantle duplicate copies into Stardust (`✦`) while automatically keeping at least 1 copy of every unlocked card, then craft uncollected cards (`120 ✦`) or guaranteed SSRs (`300 ✦`).

---

## Quick Start

No build step or bundler required:

```bash
# 1. Start a local static server
npm run serve
# (or: python3 -m http.server 8765 --bind 127.0.0.1)

# 2. Open in your browser
# http://127.0.0.1:8765/index.html
```

---

## Drop Rates & Pity

| Rarity | Tier | Pool Count | Weight / Card | Single-Draw Rate | Dismantle Yield |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **N** | 原初 Origin | 8 | 10 | **37.04%** | `+10 ✦` |
| **R** | 萌芽 Sprout | 8 | 8 | **29.63%** | `+25 ✦` |
| **SR** | 幼生 Chibi | 8 | 6 | **22.22%** | `+60 ✦` |
| **SSR** | 觉醒 Awakening | 8 | 3 | **11.11%** | `+180 ✦` |
| **UR** | 隐藏 Custom | — | 1 | Custom Upload | `+400 ✦` |

- **Duplicates Allowed**: Every pull inside a 5-card or 10-card pack is rolled independently.
- **3-Pack SSR+ Pity**: If 2 consecutive standard packs yield no `SSR`/`UR`, the 3rd pack guarantees at least 1 `SSR+` card (`10 抽` counts as 2 packs toward pity).

---

## Automated Tests

Requires Node.js >= 20 (zero npm dependencies):

```bash
npm test
```

Verifies:
1. Inline JavaScript syntax integrity.
2. Presence and integrity of all 31 card assets, both booster pack covers, and card back.
3. 100,000-roll Monte Carlo drop-rate accuracy against theoretical weights.
4. 10,000-pack simulation proving **zero violations** of the 3-pack SSR+ pity guarantee.
5. Stardust dismantling conservation (never deletes the last owned copy of a card).

---

## 中文简介

**AI ORIGIN** 是一个零框架、单文件 HTML 实现的 **3D 赛博抽卡模拟器**，内置 8 大 AI 阵营共 32 张高清典藏卡面，包含液态玻璃弹性滑动 UI、真实物理阻尼撕卡包、Web Audio 实时合成锡箔音效、5 种实体卡面工艺、360° 立体金边展厅、SSR 全屏扩散闪光演出，以及多余卡牌分解攒星尘合成 SSR 的完整闭环。

## License

Code is released under the [MIT License](./LICENSE). Built and refined for **MLH Global Hack Week: Open Source Week**.
