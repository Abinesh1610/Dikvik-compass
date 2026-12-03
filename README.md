# Northstar — Digital Compass

A responsive React + Vite compass interface with device-orientation support, a manual desktop simulator, heading readouts, calibration guidance, and share support.

## Requirements
- Node.js 18.0 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```
The production site is generated in `dist/`.

## Deploy to Vercel
1. Push this project to a GitHub repository.
2. Import the repository in Vercel.
3. Framework preset: **Vite**.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy. Use the HTTPS deployment URL on your phone.

## Deploy to Netlify
1. Push the project to GitHub and import it in Netlify (or drag the `dist/` folder after building).
2. Build command: `npm run build`.
3. Publish directory: `dist`.
4. Deploy and open the HTTPS URL on your phone.

## Device sensor notes
- Device orientation requires a compatible device and browser. A magnetometer is needed for a real compass heading.
- Use HTTPS (or localhost during development).
- On iOS Safari, tap **Enable live compass** and grant Motion & Orientation access when prompted. If permission was previously denied, change the website permission in iOS Settings/Safari and reload.
- Android browser support varies by device and browser. The browser must expose absolute orientation data; some browsers provide relative orientation only, which cannot reliably indicate north.
- Desktop computers generally do not have a compass sensor; use Manual control to test the UI.
- The app does not request GPS/location permission. A compass heading is not GPS navigation.
- The browser reports device sensor values; accuracy depends on hardware, calibration, and magnetic interference. This is not a surveying or safety-critical instrument.

## Notes
No API keys or backend are required. The Google Fonts import is optional; the app falls back to system sans-serif fonts if offline.
