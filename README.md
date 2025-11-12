# Movie Database App - React Native Technical Test

## 📋 Requirements Compliance

### ✅ Implemented
- Bare React Native (not Expo)
- TypeScript throughout
- Redux Toolkit for state management
- RTK Query (createApi) for API calls
- i18n-js for localization (English & Hindi)
- react-native-config for environment variables
- babel-plugin-module-resolver for import paths
- User login with TMDB authentication
- Display popular movies with title, poster, rating
- Search functionality
- Movie details screen (overview, rating, release date, genres, cast, director, writer)
- Add/remove favorites (watchlist)
- Clean folder structure

### ⚠️ Native Base NOT Used
**Reason:** Native Base v3.x has critical compatibility issues with React Native 0.76+ (BackHandler.removeEventListener crash). Replaced with pure React Native components for better stability and performance.

## 🚀 Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Create `.env` file in root:
```env
TMDB_API_KEY=your_tmdb_bearer_token
TMDB_BASE_URL=https://api.themoviedb.org/3
TMDB_IMAGE_BASE_URL=https://image.tmdb.org/t/p
```

Get your Bearer Token: https://www.themoviedb.org/settings/api (API Read Access Token)

### 3. iOS Setup (macOS only)
```bash
cd ios && pod install && cd ..
```

### 4. Run the App
**Android:**
```bash
npx react-native run-android
```

**iOS:**
```bash
npx react-native run-ios
```

## 📁 Project Structure
```
src/
├── components/       # Reusable components (Toast, LanguageSelector)
├── screens/         # LoginScreen, HomeScreen, SearchScreen, MovieDetailsScreen
├── navigation/      # AppNavigator
├── store/          # Redux store, slices, API
├── utils/          # Helper functions
├── constants/      # App constants
├── types/          # TypeScript types
└── i18n/           # Localization files (en.json, hi.json)
```

## 🎯 Features

**Authentication**
- TMDB login with username/password
- Session management

**Home Screen**
- Popular movies grid (3 columns)
- Movie cards with poster, title, rating, year
- Language toggle (EN/HI)

**Search Screen**
- Search movies by name
- Debounced search input
- Results with poster, title, year, rating, overview

**Movie Details**
- Backdrop and poster images
- Title, tagline, genres, runtime, release date
- Overall rating and vote count
- Add to watchlist button
- Cast list (horizontal scroll)
- Director and writer information

**Additional Features**
- Local favorites stored in Redux
- Multi-language support (instant switching)
- Loading states and error handling
- Custom toast notifications

## 🔧 Technical Implementation

**State Management**
- Redux Toolkit with 3 slices: auth, favorites, language
- RTK Query for all API calls with automatic caching

**Navigation**
- React Navigation (Stack + Bottom Tabs)
- Protected routes (login required)
- Icons: react-native-vector-icons

**Localization**
- i18n-js with English and Hindi
- Dynamic language switching

**API Integration**
- TMDB API with Bearer token authentication
- Endpoints: token/new, validate_with_login, session/new, movie/popular, movie/{id}, movie/{id}/credits, search/movie

**Module Aliases**
- `@components`, `@screens`, `@navigation`, `@store`, `@utils`, `@constants`, `@types`, `@i18n`

## 🐛 Troubleshooting

**Clean build:**
```bash
cd android && ./gradlew clean && cd ..
npx react-native run-android
```

**Reset cache:**
```bash
npx react-native start --reset-cache
```

**Environment not loading:**
- Ensure `.env` exists in root
- Rebuild app after changing `.env`
