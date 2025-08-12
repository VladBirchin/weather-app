# Weather App

A modern, cross-platform weather application built with React Native and Expo, featuring real-time weather data, forecasts, and user authentication.

## Features

- **Real-time Weather Data**: Get current weather conditions for any city
- **5-Day Forecast**: Extended weather predictions with detailed information
- **24-Hour Forecast**: Hourly weather updates for the next day
- **User Authentication**: Secure sign-in and sign-up with Firebase
- **Search History**: Track your recent city searches
- **Offline Support**: Cached weather data for offline viewing
- **Beautiful UI**: Modern, responsive design with smooth animations
- **Cross-Platform**: Works on iOS, Android, and Web

## Tech Stack

- **Frontend**: React Native with Expo
- **Navigation**: Expo Router for file-based routing
- **State Management**: Zustand for lightweight state management
- **Authentication**: Firebase Authentication
- **Weather API**: OpenWeather API
- **Storage**: AsyncStorage for local data persistence
- **Animations**: React Native Reanimated
- **Icons**: Expo Vector Icons (Ionicons)
- **Styling**: React Native StyleSheet with custom design system

## Project Structure

```
weatherapp/
├── app/                    # Expo Router screens
├── components/             # Reusable UI components
├── config/                 # Configuration files
├── hooks/                  # Custom React hooks
├── services/               # API and Firebase services
├── store/                  # State management
├── utils/                  # Utility functions
├── assets/                 # Images and fonts
└── docs/                   # Documentation
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS development)
- Android Studio (for Android development)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd weatherapp
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
   - Copy `config/env.example.ts` to `config/env.ts`
   - Fill in your API keys (see [SETUP.md](SETUP.md) for details)

4. Start the development server:
```bash
npm start
```

## Environment Setup

Before running the app, you need to configure:

1. **OpenWeather API Key**: Get from [OpenWeatherMap](https://openweathermap.org/api)
2. **Firebase Configuration**: Set up Firebase project and enable Authentication

See [SETUP.md](SETUP.md) for detailed setup instructions.

## Available Scripts

- `npm start` - Start Expo development server
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS simulator
- `npm run web` - Run in web browser
- `npm run build` - Build production bundle

## Component Overview

### Core Components

- **CustomHeader**: Navigation header with back button and action buttons
- **WeatherCard**: Main weather display with animations
- **ForecastCard**: Daily and hourly forecast display
- **LoadingSpinner**: Loading indicator with custom animations
- **ErrorMessage**: Error display with different message types

### Custom Hooks

- **useAuth**: Authentication state management
- **useWeather**: Weather data fetching and caching
- **useHistory**: Search history management

## API Integration

The app integrates with OpenWeather API to provide:

- Current weather conditions
- 5-day weather forecast
- 24-hour hourly forecast
- Weather icons and descriptions

## Authentication

Firebase Authentication provides:

- Email/password sign-in
- User registration
- Secure session management
- Persistent login state

## Offline Support

- Weather data caching
- Offline mode indicator
- Graceful degradation when offline

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions:
- Check the [documentation](docs/)
- Review [SETUP.md](SETUP.md) for configuration issues
- Open an issue on GitHub

## Acknowledgments

- [OpenWeather](https://openweathermap.org/) for weather data
- [Firebase](https://firebase.google.com/) for authentication
- [Expo](https://expo.dev/) for the development platform
- [React Native](https://reactnative.dev/) for the framework
