# Contributing to AI ORIGIN

Thank you for your interest in contributing to **AI ORIGIN** during MLH Global Hack Week: Open Source Week and beyond!

## Ways to Contribute
- **New Card Artwork**: Submit original `2:3` (`1024×1536`) card illustrations (e.g., completing `Kimi · Awakening` or adding new UR variants).
- **Optical Craft Materials**: Propose new CSS/Canvas shader layers in `#detailScreen` (3D Optical Atelier).
- **Accessibility & Mobile UX**: Improve keyboard navigation, screen-reader labels, or touch gestures on narrow mobile viewports.
- **Automated Testing**: Expand `tests/gacha.test.mjs` to cover more state persistence, edge cases, and DOM invariants.

## Development Workflow
1. Fork the repository and create a feature branch from `main` (e.g., `git checkout -b feat/my-improvement`).
2. Start a local static server to preview your changes:
   ```bash
   npm run serve
   ```
   Then open `http://127.0.0.1:8765/index.html`.
3. Run the automated verification suite before opening a PR:
   ```bash
   npm test
   ```
4. Keep changes focused, preserve existing card assets and visual style, and open a Pull Request with a clear summary and screenshots.
