# Roamr - Quick Start Guide

## 🚀 Get Up and Running in 5 Minutes

### Step 1: Prerequisites

Make sure you have:

- Android Studio (latest stable version)
- JDK 11 or higher
- An Android device or emulator (API 24+, ARM64)

### Step 2: Clone & Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/Roamr.git
cd Roamr

# Open in Android Studio
# File → Open → Select the Roamr folder
```

### Step 3: Download AAR Files

The app needs two AAR files for AI functionality:

1. Download these files:
    - [RunAnywhereKotlinSDK-release.aar](https://github.com/RunanywhereAI/runanywhere-sdks/releases/download/android/v0.1.2-alpha/RunAnywhereKotlinSDK-release-clean.aar)
    - [runanywhere-llm-llamacpp-release.aar](https://github.com/RunanywhereAI/runanywhere-sdks/releases/download/android/v0.1.2-alpha/runanywhere-llm-llamacpp-release.aar)

2. Place them in `app/libs/` folder:

```
Roamr/
├── app/
│   ├── libs/
│   │   ├── RunAnywhereKotlinSDK-release.aar
│   │   └── runanywhere-llm-llamacpp-release.aar
```

### Step 4: Sync & Build

1. In Android Studio, click **Sync Project with Gradle Files**
2. Wait for sync to complete (30-60 seconds)
3. Build the project: **Build → Make Project**

### Step 5: Run!

1. Connect your Android device or start an emulator
2. Click **Run** (green play button)
3. App will install and launch

### Step 6: First Launch Setup

On first launch:

1. App opens to home screen ✅
2. Tap **"AI Helper"** in bottom navigation
3. Wait for AI model auto-download (119 MB, ~30 seconds on WiFi)
4. Progress bar shows: "Downloading AI model... 45%"
5. When complete: "✓ AI Ready (Offline)"
6. **Done!** Everything now works offline

## 🎯 Try These Features

### 1. Chat with AI (Offline!)

```
Bottom Nav → AI Helper → Type "Tell me about Tokyo" → Send
```

Watch the response stream in real-time!

### 2. Translate Text

```
Bottom Nav → Translator → Select languages → Type "Hello" → Translate with AI
```

### 3. Plan a Trip

```
Home Screen → "Trip Planner" button → Enter:
  - Destination: Tokyo
  - Days: 5
  - Budget: Moderate 💰💰
  - Interests: sightseeing, food
→ Generate AI Trip Plan
```

### 4. Explore Maps

```
Bottom Nav → Map → Toggle "Map View" → Tap "Tokyo, Japan 🇯🇵"
```

Zoom, pan, and explore!

## 📁 Project Structure

```
app/src/main/
├── java/io/arsh/roamr/
│   ├── AIApplication.kt           # SDK initialization
│   ├── MainActivity.kt             # Entry point
│   ├── ui/home/
│   │   └── RoamrHomeScreen.kt     # All UI screens
│   └── viewmodels/
│       ├── AIViewModel.kt          # Chat & auto-download
│       ├── TranslatorViewModel.kt  # Translation logic
│       └── TripPlannerViewModel.kt # Trip planning
└── AndroidManifest.xml
```

## 🔧 Common Issues

### "Cannot resolve symbol RunAnywhere"

- **Fix**: AAR files not in `app/libs/` folder
- **Action**: Download AARs and place in correct location

### "Module not found" during Gradle sync

- **Fix**: Dependencies not synced
- **Action**: File → Invalidate Caches → Restart

### App crashes on AI use

- **Fix**: Need `largeHeap` in manifest
- **Action**: Already configured! Just rebuild.

### Map not showing

- **Fix**: First launch needs internet for tiles
- **Action**: Connect to WiFi, tiles will cache automatically

## ⚙️ Configuration (Optional)

### Change Default Model

Edit `app/src/main/java/io/arsh/roamr/AIApplication.kt`:

```kotlin
private suspend fun registerModels() {
    // Use a different model
    addModelFromURL(
        url = "https://huggingface.co/your-model.gguf",
        name = "Your Model Name",
        type = "LLM"
    )
}
```

### Add Your Country

Edit `RoamrHomeScreen.kt`, find `allCountries`:

```kotlin
val allCountries = listOf(
    Country("My Country", "🇲🇨"),
    // ... existing countries
)
```

## 📱 Testing

### On Physical Device

1. Enable Developer Options: Settings → About Phone → Tap "Build Number" 7 times
2. Enable USB Debugging: Settings → Developer Options → USB Debugging
3. Connect via USB
4. Run from Android Studio

### On Emulator

1. Tools → Device Manager
2. Create Device → Pixel 7 Pro (or any ARM64 device)
3. System Image → API 34 (Android 14) with Google APIs
4. Run

## 🎨 Customization

### Change App Colors

Edit `app/src/main/java/io/arsh/roamr/ui/theme/Color.kt`:

```kotlin
val Primary = Color(0xFF0EA5E9) // Change to your color
```

### Modify Cultural Tips

Edit `RoamrHomeScreen.kt`, find `culturalTip`:

```kotlin
val culturalTip = remember(selectedCountry.name) {
    when (selectedCountry.name) {
        "Your Country" -> "Your cultural tip here"
        // ... existing tips
    }
}
```

## 📊 Build Variants

```bash
# Debug build (default)
./gradlew assembleDebug

# Release build (optimized)
./gradlew assembleRelease

# Install on device
./gradlew installDebug
```

## 🐛 Debug Mode

### View Logs

```bash
# Android Studio
View → Tool Windows → Logcat

# Command line
adb logcat | grep Roamr
```

### Important Log Tags

- `Roamr` - App events
- `AIViewModel` - AI operations
- `TranslatorViewModel` - Translation
- `TripPlannerViewModel` - Trip planning

## 📦 Dependencies

Already configured in `build.gradle.kts`:

- ✅ RunAnywhere SDK (AI engine)
- ✅ OSMDroid (Maps)
- ✅ Jetpack Compose (UI)
- ✅ Material Design 3 (Theme)
- ✅ Lottie (Animations)
- ✅ Coroutines (Async)

## 🎯 Key Files to Know

| File | Purpose |
|------|---------|
| `AIApplication.kt` | SDK setup, model registration |
| `RoamrHomeScreen.kt` | All UI screens and composables |
| `AIViewModel.kt` | Chat, auto-download, state management |
| `TranslatorViewModel.kt` | Translation logic |
| `TripPlannerViewModel.kt` | Trip generation |
| `AndroidManifest.xml` | Permissions, app config |
| `build.gradle.kts` | Dependencies |

## 🚨 Important Notes

1. **Internet Required Once**: First launch needs WiFi to download AI model (119 MB)
2. **After Setup**: Everything works offline (airplane mode OK)
3. **Large Heap**: Already enabled in manifest for AI models
4. **ARM64 Only**: App won't work on x86 devices (use ARM64 emulator)
5. **Storage**: Keep 1GB free for model caching

## ✅ Success Checklist

- [ ] Project opens in Android Studio
- [ ] Gradle sync completes
- [ ] AAR files in `app/libs/`
- [ ] App builds without errors
- [ ] App runs on device/emulator
- [ ] AI Helper downloads model
- [ ] "✓ AI Ready" appears
- [ ] Chat works offline
- [ ] Translation works
- [ ] Trip planner generates itinerary
- [ ] Map is interactive

## 🎓 Learn More

- [Complete README](README.md) - Full documentation
- [Features List](FEATURES.md) - All implemented features
- [Implementation Summary](IMPLEMENTATION_SUMMARY.md) - Technical details
- [RunAnywhere SDK Guide](RUNANYWHERE_SDK_COMPLETE_GUIDE.md) - SDK documentation

## 💡 Pro Tips

1. **Model Download**: Use WiFi on first launch (saves mobile data)
2. **Emulator**: Use ARM64 image for best performance
3. **Memory**: Close other apps when testing AI features
4. **Caching**: Model only downloads once, then cached forever
5. **Offline Testing**: Enable airplane mode after first setup

## 🆘 Need Help?

1. Check [Troubleshooting](IMPLEMENTATION_SUMMARY.md#troubleshooting) section
2. Review [Common Issues](#common-issues) above
3. Check logs in Android Studio Logcat
4. Open an issue on GitHub

---

**You're all set! 🎉**

Start building amazing offline AI-powered travel features!

---

**Quick Links:**

- [GitHub Repository](https://github.com/yourusername/Roamr)
- [RunAnywhere SDK](https://github.com/RunanywhereAI/runanywhere-sdks)
- [Report Issues](https://github.com/yourusername/Roamr/issues)
