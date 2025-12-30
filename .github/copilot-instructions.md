<!-- Copilot instructions for this Create React App project -->
# Copilot instructions

Purpose: Help AI coding agents be immediately productive working on this small Create React App single-page app.

- Quick context: this project is a CRA React SPA. Entry is [src/index.js](src/index.js). The UI is rendered by [src/App.js](src/App.js) which mounts the main component [src/SensorData.js](src/SensorData.js).

- Quick start (developer):
  - Install: `npm install`
  - Run dev server: `npm start` (open http://localhost:3000)
  - Run tests: `npm test`
  - Build production: `npm run build`

Architecture / data flow (what matters):
- Single-page React app (Create React App). There are no backend/API calls in the current codebase — sensor values are simulated inside `src/SensorData.js` using `setInterval` in a `useEffect` hook.
- Component boundaries:
  - [src/index.js](src/index.js): app bootstrap (ReactDOM.createRoot + StrictMode).
  - [src/App.js](src/App.js): top-level container that renders `SensorData`.
  - [src/SensorData.js](src/SensorData.js): the core UI and logic. It holds local state (`data`, `isFanOn`), simulates sensor updates, and handles user events (e.g., `toggleFan`).

Project-specific patterns & conventions (observable):
- Functional components with hooks only (no class components). Follow existing pattern when adding components.
- Default exports for components (e.g., `export default SensorData`).
- Inline styling is used in `src/SensorData.js` instead of CSS modules; global CSS lives in [src/index.css](src/index.css).
- Mocking approach: sensor data is faked via `Math.random()` inside a `setInterval` (replace this `useEffect` to integrate real APIs or WebSockets).

Integration points & where to change to add real data:
- Replace the `setInterval` inside [src/SensorData.js](src/SensorData.js) `useEffect` with `fetch`/`WebSocket`/`EventSource` logic. Keep local state shape `{ temp, hum }` to minimize downstream changes.

Testing & tooling notes:
- Tests and dev server use CRA scripts defined in `package.json` (`react-scripts`). Use `npm test` for the interactive runner.
- ESLint configuration uses CRA defaults; follow its rules when editing.

Example patterns to match when editing `SensorData`:
- Use `useState` + `useEffect` for local UI and simulated side-effects (see `setData` and `setIsFanOn`).
- Event handlers toggle state directly (example: `const toggleFan = () => setIsFanOn(!isFanOn);`). Keep handlers small and pure where possible.

When you modify UI/state:
- Update text and button labels in `src/SensorData.js` consistently (component holds both display and control logic).
- Prefer small, focused commits describing the change (e.g., "SensorData: replace mock with fetch to /api/sensors").

If you add external services:
- Document required env vars and endpoints in `README.md` and add runtime guards around missing configs. Because the repo currently has no backend, avoid assuming any specific API path.

If merging with an existing `.github/copilot-instructions.md`:
- Preserve any project-specific workflows or CI commands. Merge other guidance into the sections above and keep concrete file references.

Questions for maintainers (if unclear):
- Is there a target real sensor API or WebSocket URI you expect to integrate into `SensorData`?
- Any preferred CSS/component pattern (move away from inline styles)?

Please review and tell me which areas need more detail or examples to be actionable.
