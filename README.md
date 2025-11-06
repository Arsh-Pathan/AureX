# Roamr - International Travel Helper

A modern Android travel companion app built with Jetpack Compose and Material Design 3.

## Features

### 🌍 Country Selection

- Select your travel destination from 190+ countries
- Country-specific features and translations

### 🗣️ Offline Translator

- **Powered by Google ML Kit Translation API**
- Supports 10 languages: English, Spanish, French, German, Italian, Japanese, Chinese, Korean,
  Hindi, Arabic
- **100% offline translation** after initial model download
- Automatic language model downloads on first use
- Swap languages with a single tap
- Beautiful, professional UI with identical input/output cards

### 💱 Currency Converter

- Real-time currency conversion (Coming Soon)

### 🗺️ Offline Maps

- Download maps for offline use (Coming Soon)

### 🤖 AI Travel Assistant

- Ask questions about customs, visas, and culture (Coming Soon)

### 🆘 Lost Mode

- Emergency assistance features (Coming Soon)

## How the Translator Works

### First Use

1. Select source and target languages
2. Enter text in the top text box
3. Tap the **Translate** button
4. The app will automatically download the required language models (requires WiFi)
5. Translation appears in the bottom text box

### Subsequent Uses

- Translations happen instantly using the downloaded offline models
- No internet connection required after models are downloaded
- Models are cached permanently until app data is cleared

### Language Model Management

- Models are downloaded automatically on-demand
- Each language pair requires ~30-50MB of storage
- Models persist across app restarts
- Downloaded models can be reused for different language combinations

## Technical Implementation

### Translation API

- **Google ML Kit Translation**: On-device, privacy-focused translation
- **Kotlin Coroutines**: Async/await pattern for smooth UI
- **State Management**: Proper loading, error, and success states

### UI/UX Design

- **Material Design 3** with custom color scheme
- **Consistent spacing**: 16-28dp margins between elements
- **SafeArea handling**: Proper status bar and navigation bar padding
- **Press animations**: Subtle scale effects on interactive elements
- **Sky blue accent**: #0EA5E9 for interactive elements

### Architecture

- **Jetpack Compose** for declarative UI
- **Navigation Component** for screen navigation
- **ViewModel** for shared state management
- **Flow** for reactive state updates

## Dependencies

```kotlin
// Google ML Kit Translation
implementation("com.google.mlkit:translate:17.0.3")

// Coroutines support for Google Play Services
implementation("org.jetbrains.kotlinx:kotlinx-coroutines-play-services:1.7.3")
```

## Building the App

1. Clone the repository
2. Open in Android Studio (Iguana or later)
3. Sync Gradle dependencies
4. Run on a device or emulator (API 24+)

## Minimum Requirements

- **Android 7.0 (API 24)** or higher
- **WiFi connection** for initial model downloads
- **~50-100MB storage** per language model

## Design Specifications

### Colors

- Background: `#F5F7FB` (Light blue-gray)
- Primary Accent: `#0EA5E9` (Sky blue)
- Text Primary: `#1E293B` (Dark slate)
- Text Secondary: `#64748B` (Slate gray)
- Surface: White with 2-3dp elevation

### Typography

- Title: 20sp, Medium weight
- Body: 15sp, Regular weight
- Labels: 13-14sp, Medium weight
- Navigation: 10sp

### Spacing

- Card padding: 16-18dp
- Section spacing: 20-28dp
- Element spacing: 8-16dp
- Corner radius: 16-18dp

## Future Enhancements

- [ ] Add more languages (60+ supported by ML Kit)
- [ ] Voice input for translation
- [ ] Translation history
- [ ] Favorite translations
- [ ] Phrasebook with common travel phrases
- [ ] Text-to-speech for translated content

## License

This project is for educational purposes.

## Credits

- **Google ML Kit** for translation capabilities
- **Material Design 3** for design system
- **Jetpack Compose** for modern Android UI
