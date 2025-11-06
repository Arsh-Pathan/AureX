# Roamr - Your Offline Travel Companion

**An intelligent, offline-first travel app powered by on-device AI**

Roamr is a comprehensive travel companion app that works entirely offline, featuring on-device AI for translation, trip
planning, and assistance. Never worry about internet connectivity while traveling abroad!

## Key Features

### Offline AI Assistant

- **On-Device LLM**: Powered by RunAnywhere SDK with llama.cpp
- **Auto-Download**: Automatically downloads and loads AI models on first use
- **Real-time Streaming**: See AI responses token-by-token
- **Zero Internet Required**: All AI processing happens on your device
- **Privacy-First**: Your conversations never leave your phone

### AI-Powered Translation

- **Offline Translation**: Translate between 10+ languages without internet
- **AI-Enhanced**: Uses on-device AI for natural, context-aware translations
- **Multi-Language Support**: English, Spanish, French, German, Italian, Japanese, Chinese, Korean, Hindi, Arabic
- **Country-Aware**: Automatically suggests destination language
- **Bidirectional**: Easy language swap with one tap

### Offline Maps

- **OpenStreetMap Integration**: Full offline map functionality using OSMDroid
- **Interactive Navigation**: Pinch to zoom, pan, and explore
- **Location Markers**: Save and mark important locations
- **Popular Destinations**: Pre-configured major cities worldwide
- **Map/List Toggle**: Switch between map view and destination list
- **No Data Usage**: Browse maps without consuming mobile data

### AI Trip Planner

- **Intelligent Itineraries**: Generate day-by-day trip plans with AI
- **Customizable**: Specify days, interests, and budget level
- **Detailed Plans**: Morning, afternoon, and evening activities
- **Local Recommendations**: Attractions, food, transportation tips
- **Cultural Insights**: Etiquette and customs for your destination
- **Save Plans**: Bookmark and reuse your favorite itineraries

### Currency Converter

- **Real-Time Conversion**: Convert between 10+ major currencies
- **Visual Design**: Beautiful, intuitive interface
- **Quick Swap**: Flip currencies with one tap
- **Major Currencies**: USD, EUR, GBP, JPY, INR, CNY, AUD, CAD, CHF, KRW

### Emergency Assistance

- **SOS Mode**: Quick access to emergency services
- **Local Numbers**: Police, ambulance, fire department contacts
- **Location Sharing**: Share your live location with emergency contacts
- **Embassy Contacts**: Direct access to your country's embassy

### Smart Features

- **Cultural Tips**: Location-specific etiquette and customs
- **Country Selection**: 40+ countries with flags and time zones
- **Live Clock**: Real-time clock for your destination
- **Modern UI**: Material Design 3 with beautiful gradients
- **Dark Mode**: Automatic theme switching

## Screenshots

[Add screenshots here showing various features]

## Getting Started

### Prerequisites

- Android 7.0 (API 24) or higher
- 2GB+ RAM (4GB recommended for AI features)
- 500MB+ free storage for app and AI models
- ARM64 device (arm64-v8a)

### Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/Roamr.git
cd Roamr
```

2. Download the required AAR files and place them in `app/libs/`:
    - [RunAnywhereKotlinSDK-release.aar](https://github.com/RunanywhereAI/runanywhere-sdks/releases/download/android/v0.1.2-alpha/RunAnywhereKotlinSDK-release-clean.aar)
    - [runanywhere-llm-llamacpp-release.aar](https://github.com/RunanywhereAI/runanywhere-sdks/releases/download/android/v0.1.2-alpha/runanywhere-llm-llamacpp-release.aar)

3. Open the project in Android Studio

4. Sync Gradle and build the project

5. Run on your device or emulator

### First Launch

On first launch, the app will:

1. Initialize the AI SDK
2. Automatically download the smallest AI model (~119 MB)
3. Load the model into memory
4. You'll see download progress in the AI Helper screen

**Note**: First-time model download requires internet. After that, everything works offline!

## Architecture

### Tech Stack

- **Language**: Kotlin
- **UI Framework**: Jetpack Compose (Material Design 3)
- **AI Engine**: RunAnywhere SDK (llama.cpp)
- **Maps**: OSMDroid (OpenStreetMap)
- **Architecture**: MVVM with ViewModels
- **Coroutines**: For async operations
- **State Management**: StateFlow

### Project Structure

```
app/
├── src/main/
│   ├── java/io/arsh/roamr/
│   │   ├── AIApplication.kt              # App initialization, SDK setup
│   │   ├── MainActivity.kt               # Entry point
│   │   ├── ui/
│   │   │   ├── home/
│   │   │   │   └── RoamrHomeScreen.kt   # All screens and composables
│   │   │   └── theme/                    # App theming
│   │   └── viewmodels/
│   │       ├── AIViewModel.kt            # AI chat logic
│   │       ├── TranslatorViewModel.kt    # Translation logic
│   │       └── TripPlannerViewModel.kt   # Trip planning logic
│   └── AndroidManifest.xml
├── libs/
│   ├── RunAnywhereKotlinSDK-release.aar
│   └── runanywhere-llm-llamacpp-release.aar
└── build.gradle.kts
```

## AI Models

The app uses quantized LLM models optimized for mobile devices:

### Default Model

- **SmolLM2 360M Q8_0** (119 MB)
- Ultra-light, fast responses
- Perfect for quick translations and queries
- Auto-downloaded on first launch

### Optional Models

- **Qwen 2.5 0.5B** (374 MB) - Better quality, balanced performance
- Configure in `AIApplication.kt`

### Model Features

- Automatic CPU optimization (7 ARM64 variants)
- Runtime feature detection
- Efficient quantization (Q8, Q6_K)
- Low memory footprint
- No GPU required

## Usage Guide

### AI Chat Assistant

1. Tap "AI Helper" in bottom navigation
2. Wait for model to load (first time only)
3. Type your question in the chat bar
4. See AI response stream in real-time
5. Ask follow-up questions naturally

### Translation

1. Go to "Translator" screen
2. Select source and target languages
3. Type or paste text to translate
4. Tap "Translate with AI"
5. View translation in bottom card
6. Swap languages with middle button

### Trip Planning

1. Tap "Trip Planner" button on home screen
2. Enter destination (or use selected country)
3. Specify number of days
4. Choose budget level (, , or )
5. Add interests (optional)
6. Tap "Generate AI Trip Plan"
7. Review your detailed itinerary
8. Save for later reference

### Offline Maps

1. Open "Map" from bottom navigation
2. Toggle between Map View and List View
3. Search for destinations
4. Tap destinations to view on map
5. Use + and - buttons to zoom
6. Pan by dragging the map
7. Download offline map tiles (optional)

## Configuration

### Changing AI Models

Edit `app/src/main/java/io/arsh/roamr/AIApplication.kt`:

```kotlin
private suspend fun registerModels() {
    // Add your preferred model
    addModelFromURL(
        url = "https://huggingface.co/...",
        name = "Model Name",
        type = "LLM"
    )
}
```

### Customizing Countries

Edit the `allCountries` list in `RoamrHomeScreen.kt` to add or remove countries.

### Adjusting Map Tiles

Modify `OSMMapView` in `RoamrHomeScreen.kt` to change tile sources or zoom levels.

## Development

### Building from Source

```bash
# Clone the repo
git clone https://github.com/yourusername/Roamr.git

# Navigate to project
cd Roamr

# Build debug APK
./gradlew assembleDebug

# Build release APK
./gradlew assembleRelease

# Install on connected device
./gradlew installDebug
```

### Running Tests

```bash
# Unit tests
./gradlew test

# Instrumented tests
./gradlew connectedAndroidTest
```

## Dependencies

### Core

- Jetpack Compose BOM 2025.10.01
- Kotlin Coroutines 1.10.2
- AndroidX Navigation Compose 2.7.7
- Material Icons Extended

### AI & Networking

- RunAnywhere SDK 0.1.2-alpha
- Ktor Client 3.0.3
- OkHttp 4.12.0
- Retrofit 2.11.0

### Maps & UI

- OSMDroid 6.1.18
- Lottie Compose 6.1.0
- AndroidX Security Crypto

## Features Comparison

| Feature       | Roamr | Google Translate | Google Maps | ChatGPT  |
|---------------|-------|------------------|-------------|----------|
| Works Offline |       |                  | Limited     |          |
| On-Device AI  |       |                  |             |          |
| Privacy-First |       |                  |             |          |
| Trip Planning |       |                  | Limited     | (online) |
| Translation   |       |                  |             | (online) |
| Free Forever  |       |                  |             | Limited  |
| No Tracking   |       |                  |             |          |

## Privacy & Security

- **All processing on-device**: AI models run locally
- **No data collection**: We don't collect or transmit your data
- **No accounts required**: Use immediately without sign-up
- **Encrypted storage**: Secure local data storage
- **No tracking**: Zero analytics or tracking SDKs (in production mode)

## Roadmap

- [ ] Voice input for translations
- [ ] More AI models (1B, 1.5B variants)
- [ ] Offline voice synthesis
- [ ] Custom location bookmarks
- [ ] Weather information (offline)
- [ ] Packing list generator
- [ ] Budget tracker
- [ ] Photo translator (OCR)
- [ ] Offline phrase book
- [ ] Multi-trip comparison

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [RunAnywhere AI](https://github.com/RunanywhereAI) for the amazing on-device AI SDK
- [OSMDroid](https://github.com/osmdroid/osmdroid) for offline maps
- [OpenStreetMap](https://www.openstreetmap.org) for map data
- [Llama.cpp](https://github.com/ggerganov/llama.cpp) for efficient LLM inference
- [Material Design](https://m3.material.io/) for beautiful UI components

## Support

- [Report a Bug](https://github.com/yourusername/Roamr/issues)
- [Request a Feature](https://github.com/yourusername/Roamr/issues)
- Email: support@roamr.app
- Website: [roamr.app](https://roamr.app)

## Performance Tips

1. **First Launch**: Download models on WiFi (119 MB)
2. **Memory**: Close other apps when using AI features
3. **Battery**: AI processing uses more battery, but runs locally (no network drain)
4. **Storage**: Keep 1GB free for model caching and map tiles
5. **Device**: Best experience on devices with 4GB+ RAM

**Made with for travelers who value privacy and offline functionality**

*Travel anywhere, stay connected offline!* 
