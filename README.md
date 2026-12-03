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












# 🧭 Dikvik Compass

**Dikvik Compass** is a modern, responsive digital compass web application designed to help users identify directions with a simple and intuitive interface.

Built using React.js and modern web technologies, the application provides a smooth user experience with a clean design and interactive compass functionality.

## ✨ Features

- 🧭 Modern digital compass interface
- 📍 Real-time device orientation support (on supported devices)
- 🔄 Interactive compass rotation
- 📱 Fully responsive design
- 🎨 Clean and professional UI
- ⚡ Fast performance with Vite
- 🌐 Browser-based application
- 🔐 No account required

## 🛠️ Technologies Used

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite
- Device Orientation API

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- Visual Studio Code (recommended)

### Installation

1. Clone the repository:

```bash
git clone https://github.com/YOUR-USERNAME/Dikvik-Compass.git
```

2. Navigate to the project folder:

```bash
cd Dikvik-Compass
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in your terminal.

## 📦 Build for Production

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## 🌍 Live Demo

Coming Soon!

## 👨‍💻 Developer

**Abinesh Y.**

B.E. Computer Science and Engineering

GitHub: https://github.com/Abinesh1610

## 📄 License

This project is licensed under the MIT License.

---

⭐ If you like this project, consider giving it a star!