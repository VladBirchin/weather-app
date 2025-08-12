# Weather App Setup Instructions

## Environment Configuration

Before running the app, you need to set up your environment variables. Create a `config/env.ts` file with your API keys and Firebase configuration.

### 1. Create Environment File

Create `config/env.ts` file in the root directory:

```typescript
export const ENV = {
  OPENWEATHER_API_KEY: 'your_openweather_api_key_here',
  FIREBASE_API_KEY: 'your_firebase_api_key_here',
  FIREBASE_AUTH_DOMAIN: 'your_project.firebaseapp.com',
  FIREBASE_PROJECT_ID: 'your_project_id',
  FIREBASE_STORAGE_BUCKET: 'your_project.firebasestorage.app',
  FIREBASE_MESSAGING_SENDER_ID: 'your_messaging_sender_id',
  FIREBASE_APP_ID: 'your_app_id',
  FIREBASE_MEASUREMENT_ID: 'your_measurement_id',
  APP_NAME: 'Weather App',
  APP_VERSION: '1.0.0',
  OPENWEATHER_BASE_URL: 'https://api.openweathermap.org/data/2.5',
} as const;
```

### 2. Get API Keys

#### OpenWeather API
1. Go to [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Get your API key from the dashboard
4. Replace `your_openweather_api_key_here` with your actual key

#### Firebase Configuration
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or use existing one
3. Enable Authentication (Email/Password)
4. Go to Project Settings > General
5. Scroll down to "Your apps" section
6. Copy the configuration values
7. Replace the Firebase values in `config/env.ts`

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the App

```bash
npm start
```

## Security Notes

- **NEVER commit** `config/env.ts` to version control
- The file is already added to `.gitignore`
- Keep your API keys secure and private
- Consider using environment variables in production

## Running the App

- **Android**: `npm run android`
- **iOS**: `npm run ios`
- **Web**: `npm run web`

## Troubleshooting

If you encounter issues:

1. Make sure all API keys are correctly set
2. Check Firebase project configuration
3. Verify internet connection for API calls
4. Check console logs for error messages

## Additional Resources

- [OpenWeather API Documentation](https://openweathermap.org/api)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Expo Documentation](https://docs.expo.dev/) 