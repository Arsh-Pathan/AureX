# Roamr 🌍

**Your AI-Powered Travel Companion**

Roamr is an intelligent Android travel companion app that helps you explore the world with confidence. Featuring offline
maps, real-time translation, currency conversion, AI-powered travel assistance, and smart trip planning—all in one
beautiful, modern interface.

> **🏆 Built for Vibestate 25 Hackathon**
>
> This app was created for the **Vibestate 25 Hackathon** to showcase the capabilities of
> the [RunAnywhereAI SDK](https://runanywhere.ai/), a revolutionary new dependency for on-device AI model inference. Our
> team, **Binary Battalions**, built Roamr to demonstrate how on-device AI can transform the travel experience while
> maintaining privacy and offline functionality.

---

## ✨ Features

### 🤖 AI Travel Assistant

- **On-Device AI**: Powered by Llama 3.2 1B model for fast, private responses
- **Contextual Help**: Get instant answers to travel questions without internet
- **Smart Recommendations**: Personalized suggestions based on your destination

### 🗺️ Offline Maps

- **OSMDroid Integration**: Access detailed maps without internet connectivity
- **Location Tracking**: Real-time positioning and navigation
- **Destination Markers**: Pin and save important locations

### 🌐 Real-Time Translator

- **Multi-Language Support**: Translate between multiple languages instantly
- **Bidirectional Translation**: Easy language switching with a single tap
- **Travel-Focused**: Optimized for common travel phrases and scenarios

### 💱 Currency Converter

- **Live Exchange Rates**: Real-time currency conversion
- **Multi-Currency Support**: Support for major world currencies
- **Offline Mode**: Access cached rates when offline

### 📅 Trip Planner

- **Smart Itineraries**: AI-powered trip planning and suggestions
- **Day-by-Day Planning**: Organize your activities by date
- **Cultural Insights**: Get local tips and cultural information

### 🎨 Beautiful UI/UX

- **Material Design 3**: Modern, intuitive interface
- **Dark/Light Theme**: Automatic theme switching based on system preferences
- **Gradient Backgrounds**: Stunning visual design with smooth animations
- **Lottie Animations**: Engaging micro-interactions throughout the app

---

## 🛠️ Tech Stack

### Core Technologies

- **Language**: Kotlin
- **UI Framework**: Jetpack Compose
- **Architecture**: MVVM (Model-View-ViewModel)
- **Navigation**: Jetpack Navigation Compose
- **Async**: Kotlin Coroutines & Flow

### AI & ML

- **RunAnywhere SDK**: On-device AI inference
- **Llama 3.2 1B**: Lightweight language model for travel assistance
- **LlamaCpp**: Efficient C++ runtime for model execution

### Libraries & Dependencies

- **Maps**: OSMDroid (offline mapping)
- **Networking**: Ktor, Retrofit, OkHttp
- **Serialization**: Kotlin Serialization, Gson
- **Animations**: Lottie
- **Dependency Injection**: ViewModels with Compose integration
- **Storage**: AndroidX Room, Security Crypto
- **Background Tasks**: WorkManager

### Android Components

- **Min SDK**: 24 (Android 7.0)
- **Target SDK**: 36
- **Compile SDK**: 36

---

## 📱 Screenshots

> Add your app screenshots here to showcase the UI

---

## 🚀 Getting Started

### Prerequisites

- Android Studio Hedgehog or later
- JDK 11 or higher
- Android SDK API 24 or higher
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/Roamr.git
   cd Roamr
   ```

2. **Open in Android Studio**
    - Launch Android Studio
    - Select "Open an existing project"
    - Navigate to the cloned directory and open it

3. **Sync Gradle**
    - Android Studio will automatically prompt you to sync
    - Wait for dependencies to download

4. **Add Required AAR Files**

   The app requires two AAR libraries in the `app/libs/` directory:
    - `RunAnywhereKotlinSDK-release.aar`
    - `runanywhere-llm-llamacpp-release.aar`

   Make sure these files are present before building.

5. **Build and Run**
    - Connect your Android device or start an emulator
    - Click the "Run" button or press `Shift + F10`

---

## 📂 Project Structure

```
Roamr/
├── app/
│   ├── libs/                          # AAR dependencies
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/io/arsh/roamr/
│   │   │   │   ├── models/           # Data models
│   │   │   │   ├── navigation/       # Navigation setup
│   │   │   │   ├── ui/
│   │   │   │   │   ├── components/   # Reusable UI components
│   │   │   │   │   ├── screens/      # App screens
│   │   │   │   │   └── theme/        # Theme & styling
│   │   │   │   ├── utils/            # Utility functions
│   │   │   │   ├── viewmodels/       # ViewModels
│   │   │   │   ├── AIApplication.kt  # Application class
│   │   │   │   └── MainActivity.kt   # Main activity
│   │   │   ├── res/                  # Resources
│   │   │   └── AndroidManifest.xml
│   │   ├── androidTest/              # Instrumented tests
│   │   └── test/                     # Unit tests
│   └── build.gradle.kts
├── gradle/
├── build.gradle.kts
├── settings.gradle.kts
└── README.md
```

---

## 🎯 Key Features Breakdown

### Home Screen

- Interactive 3D globe animation
- Current destination card
- Cultural tips and local insights
- Quick access to AI assistant
- Trip planning shortcuts

### AI Helper

- Conversational interface
- Context-aware responses
- Travel-specific knowledge
- Offline capability

### Translator

- Language pair selection
- Instant translation
- Swap languages feature
- Clean, distraction-free UI

### Currency Converter

- Amount input with calculator
- Currency selection dropdowns
- Live conversion rates
- Historical rate tracking

### Offline Maps

- Full map functionality without internet
- Zoom and pan controls
- Location markers
- Destination search

### Trip Planner

- Multi-destination itineraries
- Daily activity planning
- AI-generated suggestions
- Save and share trips

---

## 🔧 Configuration

### API Keys & Environment

The app uses the RunAnywhere SDK with a development API key. For production:

1. Get your API key from RunAnywhere
2. Update `AIApplication.kt`:
   ```kotlin
   RunAnywhere.initialize(
       context = this@AIApplication,
       apiKey = "YOUR_API_KEY",
       environment = SDKEnvironment.PRODUCTION
   )
   ```

### Adding Models

Customize the AI model in `AIApplication.kt`:

```kotlin
addModelFromURL(
    url = "YOUR_MODEL_URL",
    name = "Model Name",
    type = "LLM"
)
```

---

## 🧪 Testing

### Run Unit Tests

```bash
./gradlew test
```

### Run Instrumentation Tests

```bash
./gradlew connectedAndroidTest
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👥 Contributors

This project was built by **Team Binary Battalions** for the Vibestate 25 Hackathon:

1. **Arsh** - Lead Developer & AI Integration
2. **Shreeshant** - UI/UX Design & Frontend Development
3. **Krushna** - Quality Control and Video Documentation
4. **Aaryan** - Team Lead and Backend Development

---

## 🙏 Acknowledgments

- **[Vibestate 25 Hackathon](https://vibestate.com/)** for organizing this amazing event and inspiring innovation
- **[RunAnywhereAI SDK](https://runanywhere.ai/)** for providing the powerful on-device AI infrastructure that makes
  this app possible
- [OSMDroid](https://github.com/osmdroid/osmdroid) for offline mapping
- [Lottie](https://airbnb.design/lottie/) for beautiful animations
- [Material Design](https://m3.material.io/) for design guidelines
- [Llama Models](https://huggingface.co/meta-llama) for AI language models

---

## 📧 Support

For questions or support, please open an issue on GitHub or contact the maintainer.

---

## 🗺️ Roadmap

- [ ] Add more language support
- [ ] Implement voice translation
- [ ] Add weather forecasts
- [ ] Social features (share trips)
- [ ] Integration with booking services
- [ ] Augmented reality features
- [ ] More AI models support
- [ ] iOS version

---

**Made with ❤️ for travelers around the world**
