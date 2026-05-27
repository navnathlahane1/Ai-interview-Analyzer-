# Mobile App Setup and APK Generation

## React Native / Expo mobile app

### Install dependencies
```bash
cd mobile_app
npm install
```

### Start the app
```bash
npm run start
```

### Build Android APK
```bash
npm run build:android
```

The Expo build process uses `eas build -p android --profile preview`.

## Android API Integration

Set `API_BASE` in `mobile_app/src/services/api.js` to the Railway backend endpoint.

Required endpoints:
- `/signup`
- `/login`
- `/upload-video`
- `/speech-analysis`
- `/emotion-analysis`
- `/generate-feedback`
- `/interview-score`
- `/download-report/{report_id}`
- `/history`

## Android permissions

Configured in `mobile_app/app.json`:
- CAMERA
- RECORD_AUDIO
- READ_EXTERNAL_STORAGE
- WRITE_EXTERNAL_STORAGE
- INTERNET

## Publish APK

1. Configure `eas.json` if using EAS.
2. Run `expo prebuild` to generate native Android files if needed.
3. Use `eas build -p android --profile preview` to produce a signed APK.
4. Download the APK from the Expo build dashboard.
