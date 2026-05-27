# AI Interview Analyzer Mobile App

This React Native mobile application is designed to connect with the Railway-deployed FastAPI backend.

## Features
- User signup/login
- Interview video upload
- Resume upload support
- AI feedback and report display
- Dark futuristic UI with analytics-focused layout

## Setup
```bash
cd mobile_app
npm install
npm start
```

## Build Android APK
```bash
npm run build:android
```

## API integration
Update the `API_BASE` constant in `mobile_app/src/services/api.js` with your Railway backend URL.
