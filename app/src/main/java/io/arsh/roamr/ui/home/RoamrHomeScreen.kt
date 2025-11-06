@file:OptIn(ExperimentalMaterial3Api::class)

package io.arsh.roamr.ui.home

import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowForward
import androidx.compose.material.icons.automirrored.filled.Chat
import androidx.compose.material.icons.automirrored.filled.Send
import androidx.compose.material.icons.filled.*
import androidx.compose.material.icons.outlined.WifiOff
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.scale
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.zIndex
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.viewinterop.AndroidView
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.navigation.NavController
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import com.airbnb.lottie.compose.*
import io.arsh.roamr.ui.theme.RoamrTheme
import io.arsh.roamr.viewmodels.AIState
import io.arsh.roamr.viewmodels.AIViewModel
import io.arsh.roamr.viewmodels.Message
import io.arsh.roamr.viewmodels.TranslationState
import io.arsh.roamr.viewmodels.TranslatorViewModel
import io.arsh.roamr.viewmodels.TripPlannerViewModel
import io.arsh.roamr.viewmodels.TripPlanState
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Date
import java.util.Locale
import org.osmdroid.util.GeoPoint
import org.osmdroid.views.MapView
import org.osmdroid.config.Configuration
import org.osmdroid.views.overlay.Marker

// --- MODELS ---
data class Country(val name: String, val flag: String)

// --- STATE MANAGEMENT ---
class SharedViewModel : ViewModel() {
    private val _selectedCountry = MutableStateFlow(Country("Japan", "🇯🇵"))
    val selectedCountry = _selectedCountry.asStateFlow()

    fun selectCountry(country: Country) {
        _selectedCountry.value = country
    }
}

// --- NAVIGATION ---
sealed class Screen(val route: String, val label: String, val icon: ImageVector) {
    object Translator : Screen("translator", "Translator", Icons.Filled.Translate)
    object Currency : Screen("currency", "Currency", Icons.Filled.CurrencyExchange)
    object Home : Screen("home", "Home", Icons.Filled.Home)
    object OfflineMap : Screen("map", "Map", Icons.Filled.Map)
    object AiHelper : Screen("ai", "AI Helper", Icons.Filled.Lightbulb)
    object LostMode : Screen("lost", "Lost Mode", Icons.Filled.Sos)
    object CountrySelection : Screen("country_selection", "Select Country", Icons.Filled.Public)
    object TripPlanner : Screen("trip_planner", "Trip Planner", Icons.Filled.FlightTakeoff)
}

@Composable
fun RoamrApp() {
    val navController = rememberNavController()
    val sharedViewModel: SharedViewModel = viewModel()
    val aiViewModel: AIViewModel = viewModel()
    val translatorViewModel: TranslatorViewModel = viewModel()
    val tripPlannerViewModel: TripPlannerViewModel = viewModel()
    val focusRequester = remember { FocusRequester() }

    Scaffold(
        topBar = {
            Surface(
                modifier = Modifier.fillMaxWidth(),
                shadowElevation = 3.dp,
                color = MaterialTheme.colorScheme.surface
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .statusBarsPadding()
                        .padding(top = 8.dp, bottom = 8.dp)
                ) {
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(40.dp),
                        contentAlignment = Alignment.Center
                    ) {
                        Text(
                            text = "Roamr",
                            style = MaterialTheme.typography.titleLarge,
                            fontWeight = FontWeight.Bold,
                            fontSize = 20.sp,
                            color = MaterialTheme.colorScheme.primary
                        )
                    }
                }
            }
        },
        bottomBar = { BottomNavigationBar(navController) },
        containerColor = MaterialTheme.colorScheme.background,
        contentWindowInsets = WindowInsets(0, 0, 0, 0)
    ) { paddingValues ->
        NavHost(
            navController = navController,
            startDestination = Screen.Home.route,
            modifier = Modifier.padding(paddingValues)
        ) {
            composable(Screen.Home.route) { HomeScreen(navController, sharedViewModel, focusRequester) }
            composable(Screen.Translator.route) { TranslatorScreen(sharedViewModel, translatorViewModel) }
            composable(Screen.Currency.route) { CurrencyScreen() }
            composable(Screen.OfflineMap.route) { OfflineMapScreen() }
            composable(Screen.AiHelper.route) { AiHelperScreen(focusRequester, aiViewModel) }
            composable(Screen.LostMode.route) { LostModeScreen() }
            composable(Screen.CountrySelection.route) { CountrySelectionScreen(navController, sharedViewModel) }
            composable(Screen.TripPlanner.route) { TripPlannerScreen(sharedViewModel, tripPlannerViewModel, navController) }
        }
    }
}

@Composable
fun BottomNavigationBar(navController: NavController) {
    val items = listOf(Screen.Translator, Screen.Currency, Screen.Home, Screen.OfflineMap, Screen.AiHelper)

    Surface(
        modifier = Modifier.fillMaxWidth(),
        shadowElevation = 8.dp,
        tonalElevation = 3.dp
    ) {
        NavigationBar(
            containerColor = MaterialTheme.colorScheme.surface,
            tonalElevation = 3.dp
        ) {
            val navBackStackEntry by navController.currentBackStackEntryAsState()
            val currentRoute = navBackStackEntry?.destination?.route

            items.forEach { screen ->
                NavigationBarItem(
                    icon = {
                        Icon(
                            imageVector = screen.icon,
                            contentDescription = screen.label,
                            modifier = Modifier.size(20.dp)
                        )
                    },
                    label = {
                        Text(
                            screen.label,
                            fontSize = 10.sp,
                            maxLines = 1
                        )
                    },
                    selected = currentRoute == screen.route,
                    onClick = { navigateToScreen(navController, screen.route) },
                    colors = NavigationBarItemDefaults.colors(
                        selectedIconColor = MaterialTheme.colorScheme.primary,
                        selectedTextColor = MaterialTheme.colorScheme.primary,
                        unselectedIconColor = MaterialTheme.colorScheme.onSurfaceVariant,
                        unselectedTextColor = MaterialTheme.colorScheme.onSurfaceVariant,
                        indicatorColor = MaterialTheme.colorScheme.primary.copy(alpha = 0.12f)
                    )
                )
            }
        }
    }
}

fun navigateToScreen(navController: NavController, route: String) {
    navController.navigate(route) {
        popUpTo(navController.graph.startDestinationId) { saveState = true }
        launchSingleTop = true
        restoreState = true
    }
}

// --- SCREENS ---

@Composable
fun OSMMapView(
    modifier: Modifier = Modifier,
    initialLocation: GeoPoint,
    initialZoom: Double = 12.0,
    selectedLocation: GeoPoint? = null
) {
    val context = LocalContext.current

    AndroidView(
        modifier = modifier,
        factory = { ctx ->
            // Ensure context is initialized for osmdroid
            Configuration.getInstance().load(ctx, ctx.getSharedPreferences("osmdroid", 0))
            val mapView = MapView(ctx)
            mapView.setMultiTouchControls(true)
            mapView.controller.setZoom(initialZoom)
            mapView.controller.setCenter(initialLocation)
            mapView.minZoomLevel = 3.0
            mapView.maxZoomLevel = 20.0

            // Add marker for selected location
            val marker = Marker(mapView).apply {
                position = selectedLocation ?: initialLocation
                setAnchor(Marker.ANCHOR_CENTER, Marker.ANCHOR_BOTTOM)
            }
            mapView.overlays.add(marker)

            mapView
        },
        update = { mapView ->
            mapView.controller.setCenter(selectedLocation ?: initialLocation)
            // If you want to update zoom externally, uncomment below:
            // mapView.controller.setZoom(initialZoom)
            // Move marker if needed
            mapView.overlays.filterIsInstance<Marker>().forEach {
                it.position = selectedLocation ?: initialLocation
            }
            mapView.invalidate()
        }
    )
}
@Composable
fun HomeScreen(navController: NavController, vm: SharedViewModel, focusRequester: FocusRequester) {
    val selectedCountry by vm.selectedCountry.collectAsState()
    val scrollState = rememberScrollState()

    // Greeting based on time
    val greeting = remember {
        val hour = Calendar.getInstance().get(Calendar.HOUR_OF_DAY)
        when (hour) {
            in 0..11 -> "Good morning, traveler ☀️"
            in 12..17 -> "Good afternoon, traveler 🌤️"
            else -> "Good evening, traveler 🌙"
        }
    }

    // Cultural tips based on country
    val culturalTip = remember(selectedCountry.name) {
        when (selectedCountry.name) {
            "Japan" -> "Cultural Tip: Tipping is not customary in Japan 🇯🇵"
            "India" -> "Cultural Tip: Remove shoes before entering homes and temples 🇮🇳"
            "France" -> "Cultural Tip: Always greet with 'Bonjour' before asking questions 🇫🇷"
            "Germany" -> "Cultural Tip: Punctuality is highly valued 🇩🇪"
            "Italy" -> "Cultural Tip: Cappuccino is only for breakfast time 🇮🇹"
            "China" -> "Cultural Tip: Always receive gifts with both hands 🇨🇳"
            "Spain" -> "Cultural Tip: Dinner is typically served after 9 PM 🇪🇸"
            "United Kingdom" -> "Cultural Tip: Queue patiently and respect personal space 🇬🇧"
            "United States" -> "Cultural Tip: Tipping 15-20% is expected at restaurants 🇺🇸"
            "Thailand" -> "Cultural Tip: Never touch someone's head, it's considered sacred 🇹🇭"
            "United Arab Emirates" -> "Cultural Tip: Dress modestly and respect local customs 🇦🇪"
            "South Korea" -> "Cultural Tip: Always use both hands when receiving items 🇰🇷"
            "Turkey" -> "Cultural Tip: Remove shoes when entering homes 🇹🇷"
            "Australia" -> "Cultural Tip: Friendly and informal greetings are common 🇦🇺"
            "Brazil" -> "Cultural Tip: Greet with a kiss on the cheek 🇧🇷"
            "Mexico" -> "Cultural Tip: Punctuality is more relaxed, be patient 🇲🇽"
            else -> "Cultural Tip: Research local customs before your trip 🌍"
        }
    }

    // Layered background + scrollable content
    Box(
        modifier = Modifier.fillMaxSize()
    ) {
        // Background Layer: Persistent Globe Animation
        InteractiveGlobe(
            modifier = Modifier
                .fillMaxWidth()
                .height(320.dp)
                .offset(y = 10.dp)
                .align(Alignment.TopCenter)
                .zIndex(0f),
            isScrolling = scrollState.isScrollInProgress
        )

        // Foreground Layer: Scrollable Content with Semi-Transparent Background
        Column(
            modifier = Modifier
                .fillMaxSize()
                .verticalScroll(scrollState)
                .zIndex(1f)
        ) {
            // Top spacer to push content below the globe
            Spacer(modifier = Modifier.height(312.dp))

            // Semi-transparent content area
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .background(
                        MaterialTheme.colorScheme.background.copy(alpha = 0.80f)
                    )
                    .padding(top = 20.dp)
                    .padding(horizontal = 16.dp)
            ) {
                // Greeting
                Text(
                    text = greeting,
                    style = MaterialTheme.typography.titleLarge,
                    fontWeight = FontWeight.SemiBold,
                    fontSize = 22.sp,
                    color = MaterialTheme.colorScheme.onBackground
                )

                Spacer(modifier = Modifier.height(16.dp))

                // Destination Card
                DestinationCard(
                    selectedCountry,
                    onClick = { navigateToScreen(navController, Screen.CountrySelection.route) }
                )

                Spacer(modifier = Modifier.height(16.dp))

                // Cultural Tip Card
                CulturalTipCard(culturalTip)

                Spacer(modifier = Modifier.height(20.dp))

                // Ask AI Anything Bar
                AskAiAnythingBar {
                    navigateToScreen(navController, Screen.AiHelper.route)
                    kotlinx.coroutines.MainScope().launch {
                        delay(300)
                        focusRequester.requestFocus()
                    }
                }

                Spacer(modifier = Modifier.height(20.dp))

                // Plan New Trip Button
                PlanNewTripButton(
                    onClick = { navigateToScreen(navController, Screen.CountrySelection.route) }
                )

                Spacer(modifier = Modifier.height(12.dp))

                // AI Trip Planner Button
                TripPlannerButton(
                    onClick = { navigateToScreen(navController, Screen.TripPlanner.route) }
                )

                Spacer(modifier = Modifier.height(32.dp))
            }
        }
    }
}

@Composable
fun InteractiveGlobe(
    modifier: Modifier = Modifier,
    isScrolling: Boolean = false
) {
    // Lottie setup
    val composition by rememberLottieComposition(LottieCompositionSpec.Asset("earth_animation.json"))
    val progress by animateLottieCompositionAsState(
        composition = composition,
        isPlaying = !isScrolling,
        restartOnPlay = false,
        iterations = LottieConstants.IterateForever
    )

    // Full globe with subtle vertical crop for panoramic effect
    Box(
        modifier = modifier,
        contentAlignment = Alignment.Center
    ) {
        LottieAnimation(
            composition = composition,
            progress = { progress },
            modifier = Modifier
                .fillMaxSize()
                .scale(1.4f)
                .padding(vertical = 0.dp) // Subtle crop at top & bottom for panoramic balance
        )
    }
}

@Composable
fun CulturalTipCard(tip: String) {
    Card(
        modifier = Modifier.fillMaxWidth(),
        shape = RoundedCornerShape(16.dp),
        colors = CardDefaults.cardColors(
            containerColor = MaterialTheme.colorScheme.surface
        ),
        elevation = CardDefaults.cardElevation(defaultElevation = 2.dp)
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(16.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Icon(
                imageVector = Icons.Filled.Lightbulb,
                contentDescription = "Tip",
                tint = MaterialTheme.colorScheme.primary,
                modifier = Modifier.size(28.dp)
            )
            Spacer(modifier = Modifier.width(12.dp))
            Text(
                text = tip,
                style = MaterialTheme.typography.bodyLarge,
                fontSize = 14.sp,
                fontWeight = FontWeight.Medium,
                color = MaterialTheme.colorScheme.onSurface,
                lineHeight = 20.sp
            )
        }
    }
}

@Composable
fun PlanNewTripButton(onClick: () -> Unit) {
    val interactionSource = remember { MutableInteractionSource() }
    val isPressed by interactionSource.collectIsPressedAsState()
    val scale by animateFloatAsState(
        targetValue = if (isPressed) 0.97f else 1f,
        animationSpec = tween(durationMillis = 100),
        label = "buttonScale"
    )

    Button(
        onClick = onClick,
        modifier = Modifier
            .fillMaxWidth()
            .height(52.dp)
            .scale(scale),
        shape = RoundedCornerShape(16.dp),
        colors = ButtonDefaults.buttonColors(
            containerColor = MaterialTheme.colorScheme.primary
        ),
        interactionSource = interactionSource
    ) {
        Icon(
            imageVector = Icons.Filled.AddCircle,
            contentDescription = "Plan Trip",
            modifier = Modifier.size(22.dp)
        )
        Spacer(modifier = Modifier.width(10.dp))
        Text(
            "Plan New Trip",
            fontSize = 16.sp,
            fontWeight = FontWeight.SemiBold
        )
    }
}

@Composable
fun TranslatorScreen(vm: SharedViewModel, translatorViewModel: TranslatorViewModel) {
    var fromText by remember { mutableStateOf("") }
    val translatedText by translatorViewModel.translatedText.collectAsState()
    val translationState by translatorViewModel.translationState.collectAsState()

    val selectedCountry by vm.selectedCountry.collectAsState()

    // Language options
    val languageOptions = listOf(
        "English",
        "Spanish",
        "French",
        "German",
        "Italian",
        "Japanese",
        "Chinese",
        "Korean",
        "Hindi",
        "Arabic"
    )
    var fromLang by remember { mutableStateOf("English") }
    var toLang by remember {
        mutableStateOf(
            when (selectedCountry.name) {
                "Japan" -> "Japanese"
                "Spain" -> "Spanish"
                "France" -> "French"
                "Germany" -> "German"
                "Italy" -> "Italian"
                "China" -> "Chinese"
                "South Korea" -> "Korean"
                "India" -> "Hindi"
                "United States", "United Kingdom", "Australia" -> "English"
                else -> "Spanish"
            }
        )
    }

    LaunchedEffect(selectedCountry) {
        toLang = when (selectedCountry.name) {
            "Japan" -> "Japanese"
            "Spain" -> "Spanish"
            "France" -> "French"
            "Germany" -> "German"
            "Italy" -> "Italian"
            "China" -> "Chinese"
            "South Korea" -> "Korean"
            "India" -> "Hindi"
            "United States", "United Kingdom", "Australia" -> "English"
            else -> "Spanish"
        }
    }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background)
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        // Language selector row
        Row(
            modifier = Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            LanguageDropdown(
                options = languageOptions,
                selected = fromLang,
                onSelect = { fromLang = it }
            )

            IconButton(
                onClick = {
                    val temp = fromLang
                    fromLang = toLang
                    toLang = temp
                    // Also swap the text
                    val tempText = fromText
                    fromText = translatedText
                    translatorViewModel.clearTranslation()
                }
            ) {
                Icon(
                    imageVector = Icons.Filled.SwapHoriz,
                    contentDescription = "Switch Languages",
                    tint = MaterialTheme.colorScheme.primary,
                    modifier = Modifier.size(28.dp)
                )
            }

            LanguageDropdown(
                options = languageOptions,
                selected = toLang,
                onSelect = { toLang = it }
            )
        }

        // Input text card
        Card(
            modifier = Modifier
                .fillMaxWidth()
                .weight(1f),
            shape = RoundedCornerShape(18.dp),
            colors = CardDefaults.cardColors(
                containerColor = MaterialTheme.colorScheme.surface
            ),
            elevation = CardDefaults.cardElevation(defaultElevation = 2.dp)
        ) {
            TextField(
                value = fromText,
                onValueChange = { fromText = it },
                modifier = Modifier
                    .fillMaxSize()
                    .padding(4.dp),
                placeholder = {
                    Text(
                        "Enter text to translate...",
                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                        fontSize = 14.sp
                    )
                },
                colors = TextFieldDefaults.colors(
                    focusedContainerColor = MaterialTheme.colorScheme.surface,
                    unfocusedContainerColor = MaterialTheme.colorScheme.surface,
                    disabledContainerColor = MaterialTheme.colorScheme.surface,
                    focusedIndicatorColor = Color.Transparent,
                    unfocusedIndicatorColor = Color.Transparent,
                    disabledIndicatorColor = Color.Transparent,
                ),
                textStyle = MaterialTheme.typography.bodyLarge.copy(
                    fontSize = 15.sp,
                    color = MaterialTheme.colorScheme.onSurface
                )
            )
        }

        // Translate button
        Button(
            onClick = {
                translatorViewModel.translate(fromText, fromLang, toLang)
            },
            modifier = Modifier
                .fillMaxWidth()
                .height(50.dp),
            shape = RoundedCornerShape(16.dp),
            colors = ButtonDefaults.buttonColors(
                containerColor = MaterialTheme.colorScheme.primary
            ),
            enabled = fromText.isNotBlank() && translationState !is TranslationState.Translating
        ) {
            if (translationState is TranslationState.Translating) {
                CircularProgressIndicator(
                    modifier = Modifier.size(20.dp),
                    strokeWidth = 2.dp,
                    color = Color.White
                )
                Spacer(Modifier.width(8.dp))
                Text("Translating...", fontSize = 15.sp, fontWeight = FontWeight.Medium)
            } else {
                Icon(
                    imageVector = Icons.Filled.Translate,
                    contentDescription = "Translate",
                    modifier = Modifier.size(20.dp)
                )
                Spacer(Modifier.width(8.dp))
                Text("Translate with AI", fontSize = 15.sp, fontWeight = FontWeight.Medium)
            }
        }

        // Output text card
        Card(
            modifier = Modifier
                .fillMaxWidth()
                .weight(1f),
            shape = RoundedCornerShape(18.dp),
            colors = CardDefaults.cardColors(
                containerColor = MaterialTheme.colorScheme.surface
            ),
            elevation = CardDefaults.cardElevation(defaultElevation = 2.dp)
        ) {
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(16.dp)
            ) {
                when {
                    translatedText.isEmpty() && translationState !is TranslationState.Error -> {
                        Text(
                            "Translation will appear here...",
                            color = MaterialTheme.colorScheme.onSurfaceVariant,
                            fontSize = 14.sp
                        )
                    }
                    translationState is TranslationState.Error -> {
                        Text(
                            (translationState as TranslationState.Error).message,
                            style = MaterialTheme.typography.bodyLarge.copy(
                                fontSize = 15.sp,
                                color = MaterialTheme.colorScheme.error
                            )
                        )
                    }
                    else -> {
                        Text(
                            translatedText,
                            style = MaterialTheme.typography.bodyLarge.copy(
                                fontSize = 15.sp,
                                color = MaterialTheme.colorScheme.onSurface
                            )
                        )
                    }
                }
            }
        }
    }
}

@Composable
fun CurrencyScreen() {
    var fromAmount by remember { mutableStateOf("") }
    var toAmount by remember { mutableStateOf("") }

    val currencyOptions = listOf(
        "USD 🇺🇸", "EUR 🇪🇺", "GBP 🇬🇧", "JPY 🇯🇵", "INR 🇮🇳",
        "CNY 🇨🇳", "AUD 🇦🇺", "CAD 🇨🇦", "CHF 🇨🇭", "KRW 🇰🇷"
    )

    var fromCurrency by remember { mutableStateOf("USD 🇺🇸") }
    var toCurrency by remember { mutableStateOf("EUR 🇪🇺") }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background)
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        // Title
        Text(
            text = "Currency Converter",
            style = MaterialTheme.typography.headlineSmall,
            fontWeight = FontWeight.SemiBold,
            color = MaterialTheme.colorScheme.onBackground,
            modifier = Modifier.padding(vertical = 8.dp)
        )

        // From Currency Card
        Card(
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(18.dp),
            colors = CardDefaults.cardColors(
                containerColor = MaterialTheme.colorScheme.surface
            ),
            elevation = CardDefaults.cardElevation(defaultElevation = 2.dp)
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(20.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                Text(
                    "From",
                    style = MaterialTheme.typography.labelMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    fontSize = 12.sp
                )

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    CurrencyDropdown(
                        options = currencyOptions,
                        selected = fromCurrency,
                        onSelect = { fromCurrency = it }
                    )

                    Spacer(Modifier.width(12.dp))

                    OutlinedTextField(
                        value = fromAmount,
                        onValueChange = {
                            if (it.isEmpty() || it.matches(Regex("^\\d*\\.?\\d*$"))) {
                                fromAmount = it
                                // Simulate conversion
                                if (it.isNotEmpty()) {
                                    toAmount = (it.toDoubleOrNull()?.times(0.85) ?: 0.0).toString()
                                } else {
                                    toAmount = ""
                                }
                            }
                        },
                        modifier = Modifier.weight(1f),
                        placeholder = { Text("0.00", fontSize = 16.sp) },
                        textStyle = MaterialTheme.typography.titleLarge.copy(
                            fontSize = 20.sp,
                            fontWeight = FontWeight.SemiBold
                        ),
                        singleLine = true,
                        colors = OutlinedTextFieldDefaults.colors(
                            focusedBorderColor = MaterialTheme.colorScheme.primary,
                            unfocusedBorderColor = MaterialTheme.colorScheme.outline
                        ),
                        shape = RoundedCornerShape(12.dp)
                    )
                }
            }
        }

        // Swap Button
        Box(
            modifier = Modifier.fillMaxWidth(),
            contentAlignment = Alignment.Center
        ) {
            IconButton(
                onClick = {
                    val temp = fromCurrency
                    fromCurrency = toCurrency
                    toCurrency = temp
                    val tempAmount = fromAmount
                    fromAmount = toAmount
                    toAmount = tempAmount
                },
                modifier = Modifier
                    .size(48.dp)
                    .background(
                        MaterialTheme.colorScheme.primaryContainer,
                        CircleShape
                    )
            ) {
                Icon(
                    imageVector = Icons.Filled.SwapVert,
                    contentDescription = "Swap",
                    tint = MaterialTheme.colorScheme.primary,
                    modifier = Modifier.size(24.dp)
                )
            }
        }

        // To Currency Card
        Card(
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(18.dp),
            colors = CardDefaults.cardColors(
                containerColor = MaterialTheme.colorScheme.surface
            ),
            elevation = CardDefaults.cardElevation(defaultElevation = 2.dp)
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(20.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                Text(
                    "To",
                    style = MaterialTheme.typography.labelMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    fontSize = 12.sp
                )

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    CurrencyDropdown(
                        options = currencyOptions,
                        selected = toCurrency,
                        onSelect = { toCurrency = it }
                    )

                    Spacer(Modifier.width(12.dp))

                    Box(
                        modifier = Modifier
                            .weight(1f)
                            .height(56.dp)
                            .background(
                                MaterialTheme.colorScheme.primaryContainer.copy(alpha = 0.3f),
                                RoundedCornerShape(12.dp)
                            )
                            .padding(horizontal = 16.dp),
                        contentAlignment = Alignment.CenterStart
                    ) {
                        Text(
                            text = if (toAmount.isNotEmpty()) "%.2f".format(
                                toAmount.toDoubleOrNull() ?: 0.0
                            ) else "0.00",
                            style = MaterialTheme.typography.titleLarge.copy(
                                fontSize = 20.sp,
                                fontWeight = FontWeight.SemiBold,
                                color = MaterialTheme.colorScheme.primary
                            )
                        )
                    }
                }
            }
        }

        // Info Card
        Card(
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(16.dp),
            colors = CardDefaults.cardColors(
                containerColor = MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.5f)
            )
        ) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(16.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Icon(
                    imageVector = Icons.Filled.Info,
                    contentDescription = "Info",
                    tint = MaterialTheme.colorScheme.primary,
                    modifier = Modifier.size(20.dp)
                )
                Spacer(Modifier.width(12.dp))
                Text(
                    "Exchange rates update in real-time",
                    style = MaterialTheme.typography.bodyMedium,
                    fontSize = 13.sp,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
        }

        Spacer(Modifier.weight(1f))
    }
}

@Composable
fun CurrencyDropdown(
    options: List<String>,
    selected: String,
    onSelect: (String) -> Unit
) {
    var expanded by remember { mutableStateOf(false) }

    Box {
        OutlinedButton(
            onClick = { expanded = true },
            shape = RoundedCornerShape(12.dp),
            colors = ButtonDefaults.outlinedButtonColors(
                containerColor = MaterialTheme.colorScheme.surface,
                contentColor = MaterialTheme.colorScheme.onSurface
            ),
            border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
            contentPadding = PaddingValues(horizontal = 14.dp, vertical = 10.dp)
        ) {
            Text(
                text = selected,
                fontSize = 15.sp,
                fontWeight = FontWeight.SemiBold
            )
            Spacer(Modifier.width(4.dp))
            Icon(
                imageVector = if (expanded) Icons.Filled.ArrowDropUp else Icons.Filled.ArrowDropDown,
                contentDescription = "Dropdown",
                modifier = Modifier.size(20.dp)
            )
        }

        DropdownMenu(
            expanded = expanded,
            onDismissRequest = { expanded = false },
            modifier = Modifier
                .background(MaterialTheme.colorScheme.surface)
                .widthIn(min = 120.dp)
        ) {
            options.forEach { option ->
                DropdownMenuItem(
                    text = {
                        Text(
                            text = option,
                            fontSize = 14.sp,
                            color = if (option == selected) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.onSurface
                        )
                    },
                    onClick = {
                        onSelect(option)
                        expanded = false
                    }
                )
            }
        }
    }
}

@Composable
fun OfflineMapScreen() {
    var searchQuery by remember { mutableStateOf("") }
    var showMap by remember { mutableStateOf(true) }

    val popularDestinations = listOf(
        "Tokyo, Japan 🇯🇵" to GeoPoint(35.6762, 139.6503),
        "Paris, France 🇫🇷" to GeoPoint(48.8566, 2.3522),
        "New York, USA 🇺🇸" to GeoPoint(40.7128, -74.0060),
        "London, UK 🇬🇧" to GeoPoint(51.5074, -0.1278),
        "Dubai, UAE 🇦🇪" to GeoPoint(25.2048, 55.2708),
        "Rome, Italy 🇮🇹" to GeoPoint(41.9028, 12.4964),
        "Sydney, Australia 🇦🇺" to GeoPoint(-33.8688, 151.2093),
        "Seoul, South Korea 🇰🇷" to GeoPoint(37.5665, 126.9780),
        "Bangkok, Thailand 🇹🇭" to GeoPoint(13.7563, 100.5018),
        "Singapore 🇸🇬" to GeoPoint(1.3521, 103.8198)
    )
    
    var selectedLocation by remember { mutableStateOf(popularDestinations[0].second) }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background)
    ) {
        // Top bar with title and search
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .background(MaterialTheme.colorScheme.surface)
                .padding(16.dp)
        ) {
            Text(
                text = "Offline Maps",
                style = MaterialTheme.typography.headlineSmall,
                fontWeight = FontWeight.SemiBold,
                color = MaterialTheme.colorScheme.onBackground
            )

            Spacer(Modifier.height(12.dp))

            // Search bar
            OutlinedTextField(
                value = searchQuery,
                onValueChange = { searchQuery = it },
                modifier = Modifier.fillMaxWidth(),
                placeholder = { Text("Search for a city or region...", fontSize = 14.sp) },
                leadingIcon = {
                    Icon(
                        imageVector = Icons.Filled.Search,
                        contentDescription = "Search",
                        tint = MaterialTheme.colorScheme.primary
                    )
                },
                shape = RoundedCornerShape(16.dp),
                colors = OutlinedTextFieldDefaults.colors(
                    focusedBorderColor = MaterialTheme.colorScheme.primary,
                    unfocusedBorderColor = MaterialTheme.colorScheme.outline
                ),
                singleLine = true
            )
        }

        // Toggle between map and list view
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 16.dp, vertical = 8.dp),
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            FilterChip(
                selected = showMap,
                onClick = { showMap = true },
                label = { Text("Map View") },
                leadingIcon = {
                    Icon(
                        imageVector = Icons.Filled.Map,
                        contentDescription = "Map",
                        modifier = Modifier.size(18.dp)
                    )
                }
            )
            FilterChip(
                selected = !showMap,
                onClick = { showMap = false },
                label = { Text("List View") },
                leadingIcon = {
                    Icon(
                        imageVector = Icons.Filled.List,
                        contentDescription = "List",
                        modifier = Modifier.size(18.dp)
                    )
                }
            )
        }

        if (showMap) {
            // Map view
            var mapZoom by remember { mutableStateOf(12.0) }
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .weight(1f)
            ) {
                OSMMapView(
                    modifier = Modifier.fillMaxSize(),
                    initialLocation = selectedLocation,
                    initialZoom = mapZoom,
                    selectedLocation = selectedLocation
                )
                
                // Map controls overlay
                Column(
                    modifier = Modifier
                        .align(Alignment.BottomEnd)
                        .padding(16.dp)
                ) {
                    FloatingActionButton(
                        onClick = { mapZoom += 1 },
                        containerColor = MaterialTheme.colorScheme.surface,
                        modifier = Modifier.size(48.dp)
                    ) {
                        Icon(Icons.Filled.Add, "Zoom In")
                    }
                    Spacer(Modifier.height(8.dp))
                    FloatingActionButton(
                        onClick = { mapZoom = (mapZoom - 1).coerceAtLeast(3.0) },
                        containerColor = MaterialTheme.colorScheme.surface,
                        modifier = Modifier.size(48.dp)
                    ) {
                        Icon(Icons.Filled.Remove, "Zoom Out")
                    }
                }
            }
        } else {
            // List view with destinations
            LazyColumn(
                modifier = Modifier.weight(1f),
                contentPadding = PaddingValues(16.dp),
                verticalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                item {
                    // Info Card
                    Card(
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(16.dp),
                        colors = CardDefaults.cardColors(
                            containerColor = MaterialTheme.colorScheme.primaryContainer.copy(alpha = 0.3f)
                        )
                    ) {
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(16.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Icon(
                                imageVector = Icons.Filled.Info,
                                contentDescription = "Info",
                                tint = MaterialTheme.colorScheme.primary,
                                modifier = Modifier.size(24.dp)
                            )
                            Spacer(Modifier.width(12.dp))
                            Column {
                                Text(
                                    "Offline Maps Available",
                                    style = MaterialTheme.typography.bodyLarge,
                                    fontWeight = FontWeight.Medium,
                                    fontSize = 14.sp
                                )
                                Spacer(Modifier.height(2.dp))
                                Text(
                                    "No internet? No problem! Maps work offline.",
                                    style = MaterialTheme.typography.bodySmall,
                                    fontSize = 12.sp,
                                    color = MaterialTheme.colorScheme.onSurfaceVariant
                                )
                            }
                        }
                    }
                }
                
                items(popularDestinations) { (destination, location) ->
                    MapDestinationCard(destination) {
                        selectedLocation = location
                        showMap = true
                    }
                }
            }
        }
    }
}

@Composable
fun MapDestinationCard(destination: String, onViewMap: () -> Unit = {}) {
    var isDownloaded by remember { mutableStateOf(false) }
    var isDownloading by remember { mutableStateOf(false) }

    Card(
        modifier = Modifier.fillMaxWidth(),
        shape = RoundedCornerShape(16.dp),
        colors = CardDefaults.cardColors(
            containerColor = MaterialTheme.colorScheme.surface
        ),
        elevation = CardDefaults.cardElevation(defaultElevation = 2.dp)
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(16.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                modifier = Modifier.weight(1f)
            ) {
                IconButton(
                    onClick = onViewMap
                ) {
                    Icon(
                        imageVector = Icons.Filled.Map,
                        contentDescription = "View on Map",
                        tint = MaterialTheme.colorScheme.primary,
                        modifier = Modifier.size(28.dp)
                    )
                }
                Spacer(Modifier.width(8.dp))
                Column {
                    Text(
                        destination,
                        style = MaterialTheme.typography.bodyLarge,
                        fontWeight = FontWeight.Medium,
                        fontSize = 15.sp
                    )
                    Spacer(Modifier.height(2.dp))
                    Text(
                        if (isDownloaded) "Downloaded • 45 MB" else "Available offline",
                        style = MaterialTheme.typography.bodySmall,
                        fontSize = 12.sp,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
            }

            if (isDownloading) {
                CircularProgressIndicator(
                    modifier = Modifier.size(24.dp),
                    strokeWidth = 2.dp,
                    color = MaterialTheme.colorScheme.primary
                )
            } else {
                IconButton(
                    onClick = {
                        if (!isDownloaded) {
                            isDownloading = true
                            kotlinx.coroutines.MainScope().launch {
                                delay(2000)
                                isDownloading = false
                                isDownloaded = true
                            }
                        } else {
                            isDownloaded = false
                        }
                    }
                ) {
                    Icon(
                        imageVector = if (isDownloaded) Icons.Filled.CheckCircle else Icons.Filled.CloudDownload,
                        contentDescription = if (isDownloaded) "Downloaded" else "Download",
                        tint = if (isDownloaded) Color(0xFF10B981) else MaterialTheme.colorScheme.primary,
                        modifier = Modifier.size(24.dp)
                    )
                }
            }
        }
    }
}

@Composable
fun LostModeScreen() {
    var isEmergencyActive by remember { mutableStateOf(false) }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background)
            .padding(16.dp)
    ) {
        // Title
        Text(
            text = "Emergency Assistance",
            style = MaterialTheme.typography.headlineSmall,
            fontWeight = FontWeight.SemiBold,
            color = MaterialTheme.colorScheme.onBackground,
            modifier = Modifier.padding(vertical = 8.dp)
        )

        Spacer(Modifier.height(16.dp))

        // Emergency SOS Button
        Card(
            modifier = Modifier
                .fillMaxWidth()
                .height(180.dp),
            shape = RoundedCornerShape(20.dp),
            colors = CardDefaults.cardColors(
                containerColor = if (isEmergencyActive) Color(0xFFEF4444) else MaterialTheme.colorScheme.errorContainer
            )
        ) {
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .clickable {
                        isEmergencyActive = !isEmergencyActive
                    },
                contentAlignment = Alignment.Center
            ) {
                Column(
                    horizontalAlignment = Alignment.CenterHorizontally
                ) {
                    Icon(
                        imageVector = Icons.Filled.Sos,
                        contentDescription = "SOS",
                        modifier = Modifier.size(64.dp),
                        tint = if (isEmergencyActive) Color.White else MaterialTheme.colorScheme.error
                    )
                    Spacer(Modifier.height(12.dp))
                    Text(
                        if (isEmergencyActive) "EMERGENCY ACTIVE" else "TAP FOR SOS",
                        style = MaterialTheme.typography.headlineSmall,
                        fontWeight = FontWeight.Bold,
                        color = if (isEmergencyActive) Color.White else MaterialTheme.colorScheme.error
                    )
                    Spacer(Modifier.height(6.dp))
                    Text(
                        if (isEmergencyActive) "Help is on the way" else "Call local emergency services",
                        style = MaterialTheme.typography.bodyMedium,
                        fontSize = 13.sp,
                        color = if (isEmergencyActive) Color.White.copy(alpha = 0.9f) else MaterialTheme.colorScheme.onErrorContainer
                    )
                }
            }
        }

        Spacer(Modifier.height(20.dp))

        // Emergency Contacts
        Text(
            "Emergency Contacts",
            style = MaterialTheme.typography.titleMedium,
            fontWeight = FontWeight.SemiBold,
            fontSize = 16.sp
        )

        Spacer(Modifier.height(12.dp))

        EmergencyContactCard(
            title = "Police",
            number = "100",
            icon = Icons.Filled.Security
        )

        Spacer(Modifier.height(10.dp))

        EmergencyContactCard(
            title = "Ambulance",
            number = "102",
            icon = Icons.Filled.Healing
        )

        Spacer(Modifier.height(10.dp))

        EmergencyContactCard(
            title = "Fire Department",
            number = "101",
            icon = Icons.Filled.Warning
        )

        Spacer(Modifier.height(20.dp))

        // Location Sharing Card
        Card(
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(16.dp),
            colors = CardDefaults.cardColors(
                containerColor = MaterialTheme.colorScheme.surface
            ),
            elevation = CardDefaults.cardElevation(defaultElevation = 2.dp)
        ) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { /* Share location */ }
                    .padding(16.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Icon(
                    imageVector = Icons.Filled.Share,
                    contentDescription = "Share",
                    tint = MaterialTheme.colorScheme.primary,
                    modifier = Modifier.size(28.dp)
                )
                Spacer(Modifier.width(16.dp))
                Column(modifier = Modifier.weight(1f)) {
                    Text(
                        "Share Live Location",
                        style = MaterialTheme.typography.bodyLarge,
                        fontWeight = FontWeight.Medium,
                        fontSize = 15.sp
                    )
                    Spacer(Modifier.height(2.dp))
                    Text(
                        "Send your location to emergency contacts",
                        style = MaterialTheme.typography.bodySmall,
                        fontSize = 12.sp,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
                Icon(
                    imageVector = Icons.AutoMirrored.Filled.ArrowForward,
                    contentDescription = "Go",
                    tint = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
        }

        Spacer(Modifier.height(10.dp))

        // Embassy Contact Card
        Card(
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(16.dp),
            colors = CardDefaults.cardColors(
                containerColor = MaterialTheme.colorScheme.surface
            ),
            elevation = CardDefaults.cardElevation(defaultElevation = 2.dp)
        ) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { /* Contact embassy */ }
                    .padding(16.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Icon(
                    imageVector = Icons.Filled.Public,
                    contentDescription = "Embassy",
                    tint = MaterialTheme.colorScheme.primary,
                    modifier = Modifier.size(28.dp)
                )
                Spacer(Modifier.width(16.dp))
                Column(modifier = Modifier.weight(1f)) {
                    Text(
                        "Contact Embassy",
                        style = MaterialTheme.typography.bodyLarge,
                        fontWeight = FontWeight.Medium,
                        fontSize = 15.sp
                    )
                    Spacer(Modifier.height(2.dp))
                    Text(
                        "Get help from your country's embassy",
                        style = MaterialTheme.typography.bodySmall,
                        fontSize = 12.sp,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
                Icon(
                    imageVector = Icons.AutoMirrored.Filled.ArrowForward,
                    contentDescription = "Go",
                    tint = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
        }
    }
}

@Composable
fun EmergencyContactCard(title: String, number: String, icon: ImageVector) {
    Card(
        modifier = Modifier.fillMaxWidth(),
        shape = RoundedCornerShape(16.dp),
        colors = CardDefaults.cardColors(
            containerColor = MaterialTheme.colorScheme.surface
        ),
        elevation = CardDefaults.cardElevation(defaultElevation = 2.dp)
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .clickable { /* Call number */ }
                .padding(16.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Icon(
                    imageVector = icon,
                    contentDescription = title,
                    tint = MaterialTheme.colorScheme.primary,
                    modifier = Modifier.size(28.dp)
                )
                Spacer(Modifier.width(16.dp))
                Text(
                    title,
                    style = MaterialTheme.typography.bodyLarge,
                    fontWeight = FontWeight.Medium,
                    fontSize = 15.sp
                )
            }

            Row(verticalAlignment = Alignment.CenterVertically) {
                Text(
                    number,
                    style = MaterialTheme.typography.bodyLarge,
                    fontWeight = FontWeight.SemiBold,
                    fontSize = 16.sp,
                    color = MaterialTheme.colorScheme.primary
                )
                Spacer(Modifier.width(8.dp))
                Icon(
                    imageVector = Icons.Filled.Phone,
                    contentDescription = "Call",
                    tint = MaterialTheme.colorScheme.primary,
                    modifier = Modifier.size(22.dp)
                )
            }
        }
    }
}

@Composable
fun AiHelperScreen(focusRequester: FocusRequester, aiViewModel: AIViewModel) {
    var queryText by remember { mutableStateOf("") }
    val messages by aiViewModel.messages.collectAsState()
    val aiState by aiViewModel.aiState.collectAsState()
    val statusMessage by aiViewModel.statusMessage.collectAsState()
    val coroutineScope = rememberCoroutineScope()

    LaunchedEffect(Unit) {
        delay(100)
        focusRequester.requestFocus()
    }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background)
    ) {
        // Enhanced status bar for AI state
        when (aiState) {
            is AIState.InitializingModel -> {
                Card(
                    modifier = Modifier.fillMaxWidth(),
                    colors = CardDefaults.cardColors(
                        containerColor = MaterialTheme.colorScheme.primaryContainer
                    ),
                    shape = RoundedCornerShape(0.dp)
                ) {
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(16.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        CircularProgressIndicator(
                            modifier = Modifier.size(24.dp),
                            strokeWidth = 2.dp,
                            color = MaterialTheme.colorScheme.primary
                        )
                        Spacer(Modifier.width(12.dp))
                        Column(modifier = Modifier.weight(1f)) {
                            Text(
                                "Setting Up AI",
                                style = MaterialTheme.typography.titleSmall,
                                fontWeight = FontWeight.SemiBold,
                                color = MaterialTheme.colorScheme.onPrimaryContainer
                            )
                            Text(
                                statusMessage,
                                style = MaterialTheme.typography.bodySmall,
                                color = MaterialTheme.colorScheme.onPrimaryContainer.copy(alpha = 0.8f)
                            )
                        }
                    }
                }
            }
            is AIState.Downloading -> {
                val downloadState = aiState as AIState.Downloading
                val progress = downloadState.progress
                val percentage = (progress * 100).toInt()
                
                Card(
                    modifier = Modifier.fillMaxWidth(),
                    colors = CardDefaults.cardColors(
                        containerColor = MaterialTheme.colorScheme.tertiaryContainer
                    ),
                    shape = RoundedCornerShape(0.dp)
                ) {
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(16.dp)
                    ) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.SpaceBetween
                        ) {
                            Column(modifier = Modifier.weight(1f)) {
                                Text(
                                    "📥 Downloading AI Model",
                                    style = MaterialTheme.typography.titleSmall,
                                    fontWeight = FontWeight.Bold,
                                    color = MaterialTheme.colorScheme.onTertiaryContainer
                                )
                                Spacer(Modifier.height(4.dp))
                                Text(
                                    downloadState.modelName,
                                    style = MaterialTheme.typography.bodyMedium,
                                    color = MaterialTheme.colorScheme.onTertiaryContainer.copy(alpha = 0.9f)
                                )
                            }
                            Text(
                                "$percentage%",
                                style = MaterialTheme.typography.headlineSmall,
                                fontWeight = FontWeight.Bold,
                                color = MaterialTheme.colorScheme.primary
                            )
                        }
                        
                        Spacer(Modifier.height(12.dp))
                        
                        LinearProgressIndicator(
                            progress = progress,
                            modifier = Modifier
                                .fillMaxWidth()
                                .height(8.dp)
                                .clip(RoundedCornerShape(4.dp)),
                            color = MaterialTheme.colorScheme.primary,
                            trackColor = MaterialTheme.colorScheme.surfaceVariant
                        )
                        
                        Spacer(Modifier.height(8.dp))
                        
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween
                        ) {
                            Text(
                                "First time setup...",
                                style = MaterialTheme.typography.bodySmall,
                                color = MaterialTheme.colorScheme.onTertiaryContainer.copy(alpha = 0.7f)
                            )
                            Text(
                                "~119 MB",
                                style = MaterialTheme.typography.bodySmall,
                                fontWeight = FontWeight.Medium,
                                color = MaterialTheme.colorScheme.onTertiaryContainer.copy(alpha = 0.7f)
                            )
                        }
                    }
                }
            }
            is AIState.LoadingModel -> {
                Card(
                    modifier = Modifier.fillMaxWidth(),
                    colors = CardDefaults.cardColors(
                        containerColor = MaterialTheme.colorScheme.secondaryContainer
                    ),
                    shape = RoundedCornerShape(0.dp)
                ) {
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(16.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        CircularProgressIndicator(
                            modifier = Modifier.size(24.dp),
                            strokeWidth = 2.dp,
                            color = MaterialTheme.colorScheme.secondary
                        )
                        Spacer(Modifier.width(12.dp))
                        Column(modifier = Modifier.weight(1f)) {
                            Text(
                                "🧠 Loading AI Into Memory",
                                style = MaterialTheme.typography.titleSmall,
                                fontWeight = FontWeight.SemiBold,
                                color = MaterialTheme.colorScheme.onSecondaryContainer
                            )
                            Text(
                                "Preparing neural network...",
                                style = MaterialTheme.typography.bodySmall,
                                color = MaterialTheme.colorScheme.onSecondaryContainer.copy(alpha = 0.8f)
                            )
                        }
                    }
                }
            }
            is AIState.Ready -> {
                Card(
                    modifier = Modifier.fillMaxWidth(),
                    colors = CardDefaults.cardColors(
                        containerColor = Color(0xFF10B981).copy(alpha = 0.15f)
                    ),
                    shape = RoundedCornerShape(0.dp)
                ) {
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(12.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Icon(
                            imageVector = Icons.Filled.CheckCircle,
                            contentDescription = "Ready",
                            tint = Color(0xFF10B981),
                            modifier = Modifier.size(20.dp)
                        )
                        Spacer(Modifier.width(8.dp))
                        Text(
                            "✓ AI Ready - Works Completely Offline!",
                            style = MaterialTheme.typography.bodyMedium,
                            fontWeight = FontWeight.SemiBold,
                            color = Color(0xFF10B981)
                        )
                    }
                }
            }
            is AIState.Generating -> {
                Card(
                    modifier = Modifier.fillMaxWidth(),
                    colors = CardDefaults.cardColors(
                        containerColor = MaterialTheme.colorScheme.primaryContainer.copy(alpha = 0.5f)
                    ),
                    shape = RoundedCornerShape(0.dp)
                ) {
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(12.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        CircularProgressIndicator(
                            modifier = Modifier.size(18.dp),
                            strokeWidth = 2.dp,
                            color = MaterialTheme.colorScheme.primary
                        )
                        Spacer(Modifier.width(8.dp))
                        Text(
                            "🤔 Thinking...",
                            style = MaterialTheme.typography.bodyMedium,
                            fontWeight = FontWeight.Medium,
                            color = MaterialTheme.colorScheme.onPrimaryContainer
                        )
                    }
                }
            }
            is AIState.Error -> {
                Card(
                    modifier = Modifier.fillMaxWidth(),
                    colors = CardDefaults.cardColors(
                        containerColor = MaterialTheme.colorScheme.errorContainer
                    ),
                    shape = RoundedCornerShape(0.dp)
                ) {
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(12.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Icon(
                            imageVector = Icons.Filled.Error,
                            contentDescription = "Error",
                            tint = MaterialTheme.colorScheme.error,
                            modifier = Modifier.size(20.dp)
                        )
                        Spacer(Modifier.width(8.dp))
                        Column(modifier = Modifier.weight(1f)) {
                            Text(
                                "Error Occurred",
                                style = MaterialTheme.typography.titleSmall,
                                fontWeight = FontWeight.SemiBold,
                                color = MaterialTheme.colorScheme.onErrorContainer
                            )
                            Text(
                                (aiState as AIState.Error).message,
                                style = MaterialTheme.typography.bodySmall,
                                color = MaterialTheme.colorScheme.onErrorContainer.copy(alpha = 0.8f)
                            )
                        }
                        TextButton(onClick = { aiViewModel.retryInitialization() }) {
                            Text("Retry", fontWeight = FontWeight.SemiBold)
                        }
                    }
                }
            }
            else -> {}
        }

        // Chat messages area
        LazyColumn(
            modifier = Modifier
                .weight(1f)
                .fillMaxWidth()
                .padding(horizontal = 16.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp),
            contentPadding = PaddingValues(vertical = 16.dp)
        ) {
            if (messages.isEmpty()) {
                item {
                    Box(
                        modifier = Modifier.fillMaxWidth(),
                        contentAlignment = Alignment.Center
                    ) {
                        Column(
                            horizontalAlignment = Alignment.CenterHorizontally,
                            verticalArrangement = Arrangement.Center,
                            modifier = Modifier.padding(top = 40.dp)
                        ) {
                            // Animated AI icon
                            Box(
                                modifier = Modifier
                                    .size(80.dp)
                                    .background(
                                        MaterialTheme.colorScheme.primaryContainer,
                                        CircleShape
                                    ),
                                contentAlignment = Alignment.Center
                            ) {
                                Icon(
                                    imageVector = Icons.Filled.Lightbulb,
                                    contentDescription = "AI Helper",
                                    modifier = Modifier.size(40.dp),
                                    tint = MaterialTheme.colorScheme.primary
                                )
                            }
                            Spacer(Modifier.height(24.dp))
                            Text(
                                "Ask me anything!",
                                style = MaterialTheme.typography.headlineSmall,
                                color = MaterialTheme.colorScheme.onBackground,
                                fontWeight = FontWeight.Bold
                            )
                            Spacer(Modifier.height(8.dp))
                            Text(
                                "Your personal AI travel assistant",
                                style = MaterialTheme.typography.bodyLarge,
                                color = MaterialTheme.colorScheme.onSurfaceVariant,
                                textAlign = androidx.compose.ui.text.style.TextAlign.Center
                            )
                            
                            if (aiState is AIState.Ready) {
                                Spacer(Modifier.height(16.dp))
                                Card(
                                    colors = CardDefaults.cardColors(
                                        containerColor = Color(0xFF10B981).copy(alpha = 0.1f)
                                    ),
                                    shape = RoundedCornerShape(20.dp)
                                ) {
                                    Row(
                                        modifier = Modifier.padding(horizontal = 16.dp, vertical = 8.dp),
                                        verticalAlignment = Alignment.CenterVertically
                                    ) {
                                        Icon(
                                            imageVector = Icons.Outlined.WifiOff,
                                            contentDescription = "Offline",
                                            tint = Color(0xFF10B981),
                                            modifier = Modifier.size(16.dp)
                                        )
                                        Spacer(Modifier.width(8.dp))
                                        Text(
                                            "100% Offline Mode",
                                            style = MaterialTheme.typography.labelLarge,
                                            color = Color(0xFF10B981),
                                            fontWeight = FontWeight.Bold
                                        )
                                    }
                                }
                            }
                        }
                    }
                }
            } else {
                items(messages) { message ->
                    MessageBubble(message)
                }
            }
        }

        // Fixed bottom input bar
        Surface(
            modifier = Modifier.fillMaxWidth(),
            shadowElevation = 8.dp,
            color = MaterialTheme.colorScheme.surface
        ) {
            Card(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 16.dp, vertical = 12.dp)
                    .height(60.dp),
                shape = RoundedCornerShape(30.dp),
                colors = CardDefaults.cardColors(
                    containerColor = MaterialTheme.colorScheme.surfaceVariant
                ),
                elevation = CardDefaults.cardElevation(defaultElevation = 2.dp)
            ) {
                Row(
                    modifier = Modifier
                        .fillMaxSize()
                        .padding(horizontal = 20.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Icon(
                        imageVector = Icons.AutoMirrored.Filled.Chat,
                        contentDescription = "AI",
                        tint = MaterialTheme.colorScheme.primary,
                        modifier = Modifier.size(22.dp)
                    )
                    Spacer(Modifier.width(12.dp))
                    TextField(
                        value = queryText,
                        onValueChange = { queryText = it },
                        modifier = Modifier
                            .weight(1f)
                            .focusRequester(focusRequester),
                        placeholder = {
                            Text(
                                "Ask me anything about travel...",
                                fontSize = 14.sp,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                        },
                        colors = TextFieldDefaults.colors(
                            focusedContainerColor = Color.Transparent,
                            unfocusedContainerColor = Color.Transparent,
                            disabledContainerColor = Color.Transparent,
                            focusedIndicatorColor = Color.Transparent,
                            unfocusedIndicatorColor = Color.Transparent,
                            disabledIndicatorColor = Color.Transparent,
                        ),
                        textStyle = MaterialTheme.typography.bodyLarge.copy(
                            fontSize = 14.sp,
                            color = MaterialTheme.colorScheme.onSurface,
                            lineHeight = 22.sp
                        ),
                        singleLine = true,
                        enabled = aiState is AIState.Ready || aiState is AIState.Generating
                    )

                    Spacer(Modifier.width(8.dp))

                    IconButton(
                        onClick = {
                            if (queryText.isNotBlank()) {
                                aiViewModel.sendMessage(queryText)
                                queryText = ""
                                
                                coroutineScope.launch {
                                    delay(100)
                                    focusRequester.requestFocus()
                                }
                            }
                        },
                        modifier = Modifier
                            .size(42.dp)
                            .background(
                                if (queryText.isNotBlank() && (aiState is AIState.Ready || aiState is AIState.Generating))
                                    MaterialTheme.colorScheme.primary
                                else
                                    MaterialTheme.colorScheme.surfaceVariant,
                                CircleShape
                            ),
                        enabled = queryText.isNotBlank() && (aiState is AIState.Ready || aiState is AIState.Generating)
                    ) {
                        if (aiState is AIState.Generating) {
                            CircularProgressIndicator(
                                modifier = Modifier.size(20.dp),
                                strokeWidth = 2.dp,
                                color = Color.White
                            )
                        } else {
                            Icon(
                                imageVector = Icons.AutoMirrored.Filled.Send,
                                contentDescription = "Send",
                                tint = if (queryText.isNotBlank()) Color.White else MaterialTheme.colorScheme.onSurfaceVariant,
                                modifier = Modifier.size(20.dp)
                            )
                        }
                    }
                }
            }
        }
    }
}

@Composable
fun TripPlannerScreen(sharedViewModel: SharedViewModel, tripPlannerViewModel: TripPlannerViewModel, navController: NavController) {
    var destination by remember { mutableStateOf("") }
    var days by remember { mutableStateOf("") }
    var interests by remember { mutableStateOf("") }
    var budget by remember { mutableStateOf("moderate") }
    
    val planState by tripPlannerViewModel.planState.collectAsState()
    val currentPlan by tripPlannerViewModel.currentPlan.collectAsState()
    val selectedCountry by sharedViewModel.selectedCountry.collectAsState()
    val scrollState = rememberScrollState()

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background)
            .verticalScroll(scrollState)
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        Text(
            "AI Trip Planner",
            style = MaterialTheme.typography.headlineMedium,
            fontWeight = FontWeight.Bold,
            color = MaterialTheme.colorScheme.primary,
            modifier = Modifier.padding(bottom = 6.dp)
        )

        Card(
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(18.dp),
            colors = CardDefaults.cardColors(
                containerColor = MaterialTheme.colorScheme.surface
            ),
            elevation = CardDefaults.cardElevation(defaultElevation = 3.dp)
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(16.dp)
            ) {
                OutlinedTextField(
                    value = destination,
                    onValueChange = { destination = it },
                    label = { Text("Destination") },
                    singleLine = true,
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(12.dp),
                    placeholder = { Text(selectedCountry.name) }
                )
                Spacer(Modifier.height(10.dp))
                OutlinedTextField(
                    value = days,
                    onValueChange = { 
                        if (it.isEmpty() || it.all { char -> char.isDigit() }) {
                            days = it
                        }
                    },
                    label = { Text("Number of Days") },
                    singleLine = true,
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(12.dp),
                    placeholder = { Text("e.g., 5") }
                )
                Spacer(Modifier.height(10.dp))
                
                // Budget selector
                Text(
                    "Budget Level",
                    style = MaterialTheme.typography.labelMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    fontSize = 12.sp
                )
                Spacer(Modifier.height(6.dp))
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    listOf("budget" to "💰", "moderate" to "💰💰", "luxury" to "💰💰💰").forEach { (level, emoji) ->
                        FilterChip(
                            selected = budget == level,
                            onClick = { budget = level },
                            label = { 
                                Text(
                                    emoji,
                                    fontSize = 16.sp
                                )
                            },
                            modifier = Modifier.weight(1f)
                        )
                    }
                }
                
                Spacer(Modifier.height(10.dp))
                OutlinedTextField(
                    value = interests,
                    onValueChange = { interests = it },
                    label = { Text("Interests (Optional)") },
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(80.dp),
                    shape = RoundedCornerShape(12.dp),
                    placeholder = { Text("e.g., sightseeing, food, adventure, culture") }
                )
            }
        }

        Button(
            onClick = {
                val destToUse = destination.ifBlank { selectedCountry.name }
                val daysToUse = days.toIntOrNull() ?: 3
                tripPlannerViewModel.generateTripPlan(
                    destination = destToUse,
                    days = daysToUse,
                    interests = interests,
                    budget = budget
                )
            },
            enabled = planState !is TripPlanState.Planning && (destination.isNotBlank() || selectedCountry.name.isNotBlank()) && days.isNotBlank(),
            modifier = Modifier
                .fillMaxWidth()
                .height(50.dp),
            shape = RoundedCornerShape(16.dp),
            colors = ButtonDefaults.buttonColors(
                containerColor = MaterialTheme.colorScheme.primary
            )
        ) {
            if (planState is TripPlanState.Planning) {
                CircularProgressIndicator(
                    modifier = Modifier.size(20.dp),
                    strokeWidth = 2.dp,
                    color = Color.White
                )
                Spacer(Modifier.width(8.dp))
                Text("Planning with AI...", fontSize = 16.sp, fontWeight = FontWeight.SemiBold)
            } else {
                Icon(
                    imageVector = Icons.Filled.FlightTakeoff,
                    contentDescription = "Generate Plan",
                    modifier = Modifier.size(20.dp)
                )
                Spacer(Modifier.width(8.dp))
                Text("Generate AI Trip Plan", fontSize = 16.sp, fontWeight = FontWeight.SemiBold)
            }
        }

        // Show error if any
        if (planState is TripPlanState.Error) {
            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(16.dp),
                colors = CardDefaults.cardColors(
                    containerColor = MaterialTheme.colorScheme.errorContainer
                )
            ) {
                Text(
                    (planState as TripPlanState.Error).message,
                    modifier = Modifier.padding(16.dp),
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.onErrorContainer
                )
            }
        }

        // Show plan if generated
        if (currentPlan != null) {
            Spacer(Modifier.height(6.dp))
            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(18.dp),
                colors = CardDefaults.cardColors(
                    containerColor = MaterialTheme.colorScheme.primaryContainer
                ),
                elevation = CardDefaults.cardElevation(defaultElevation = 3.dp)
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(18.dp)
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Column {
                            Text(
                                "Your ${currentPlan!!.days}-Day Trip",
                                style = MaterialTheme.typography.titleLarge,
                                fontWeight = FontWeight.SemiBold,
                                color = MaterialTheme.colorScheme.primary
                            )
                            Spacer(Modifier.height(4.dp))
                            Text(
                                currentPlan!!.destination,
                                style = MaterialTheme.typography.bodyLarge,
                                color = MaterialTheme.colorScheme.onPrimaryContainer,
                                fontSize = 16.sp,
                                fontWeight = FontWeight.Medium
                            )
                        }
                        Icon(
                            imageVector = Icons.Filled.CheckCircle,
                            contentDescription = "Complete",
                            tint = MaterialTheme.colorScheme.primary,
                            modifier = Modifier.size(32.dp)
                        )
                    }
                    
                    Spacer(Modifier.height(16.dp))
                    HorizontalDivider(color = MaterialTheme.colorScheme.primary.copy(alpha = 0.3f))
                    Spacer(Modifier.height(16.dp))
                    
                    Text(
                        currentPlan!!.plan,
                        style = MaterialTheme.typography.bodyMedium,
                        color = MaterialTheme.colorScheme.onPrimaryContainer,
                        fontSize = 14.sp,
                        lineHeight = 20.sp
                    )
                    
                    Spacer(Modifier.height(16.dp))
                    
                    Button(
                        onClick = { tripPlannerViewModel.savePlan(currentPlan!!) },
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(12.dp),
                        colors = ButtonDefaults.buttonColors(
                            containerColor = MaterialTheme.colorScheme.primary
                        )
                    ) {
                        Icon(
                            imageVector = Icons.Filled.BookmarkAdd,
                            contentDescription = "Save",
                            modifier = Modifier.size(18.dp)
                        )
                        Spacer(Modifier.width(8.dp))
                        Text("Save Trip Plan", fontSize = 14.sp)
                    }
                }
            }
        }
    }
}


@Composable
fun MessageBubble(message: Message) {
    Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = if (message.isUser) Arrangement.End else Arrangement.Start
    ) {
        Card(
            modifier = Modifier.widthIn(max = 280.dp),
            shape = RoundedCornerShape(
                topStart = 18.dp,
                topEnd = 18.dp,
                bottomStart = if (message.isUser) 18.dp else 4.dp,
                bottomEnd = if (message.isUser) 4.dp else 18.dp
            ),
            colors = CardDefaults.cardColors(
                containerColor = if (message.isUser) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.surface
            ),
            elevation = CardDefaults.cardElevation(defaultElevation = 2.dp)
        ) {
            Text(
                text = message.text,
                modifier = Modifier.padding(horizontal = 16.dp, vertical = 12.dp),
                style = MaterialTheme.typography.bodyLarge.copy(
                    fontSize = 14.sp,
                    color = if (message.isUser) Color.White else MaterialTheme.colorScheme.onSurface
                )
            )
        }
    }
}

@Composable
fun CountrySelectionScreen(navController: NavController, vm: SharedViewModel) {
    var searchQuery by remember { mutableStateOf("") }
    val filteredCountries = allCountries.filter { it.name.contains(searchQuery, ignoreCase = true) }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background)
            .padding(16.dp)
    ) {
        OutlinedTextField(
            value = searchQuery, 
            onValueChange = { searchQuery = it },
            label = { Text("Search for a country") },
            modifier = Modifier.fillMaxWidth(),
            leadingIcon = { Icon(Icons.Filled.Search, contentDescription = "Search") },
            shape = RoundedCornerShape(16.dp),
            colors = OutlinedTextFieldDefaults.colors(
                focusedBorderColor = MaterialTheme.colorScheme.primary,
                unfocusedBorderColor = MaterialTheme.colorScheme.outline
            )
        )
        Spacer(Modifier.height(16.dp))
        LazyColumn(verticalArrangement = Arrangement.spacedBy(8.dp)) {
            items(filteredCountries) { country ->
                Surface(
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(12.dp),
                    color = MaterialTheme.colorScheme.surface,
                    shadowElevation = 1.dp
                ) {
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clickable {
                                vm.selectCountry(country)
                                navController.popBackStack()
                            }
                            .padding(16.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(country.flag, style = MaterialTheme.typography.headlineSmall)
                        Spacer(Modifier.width(16.dp))
                        Text(country.name, style = MaterialTheme.typography.bodyLarge)
                    }
                }
            }
        }
    }
}

// --- COMPONENTS ---
@Composable
fun TripPlannerButton(onClick: () -> Unit) {
    val interactionSource = remember { MutableInteractionSource() }
    val isPressed by interactionSource.collectIsPressedAsState()
    val scale by animateFloatAsState(
        targetValue = if (isPressed) 0.97f else 1f,
        animationSpec = tween(durationMillis = 100),
        label = "tripPlannerButtonScale"
    )

    Button(
        onClick = onClick,
        modifier = Modifier
            .fillMaxWidth()
            .height(52.dp)
            .scale(scale),
        shape = RoundedCornerShape(16.dp),
        colors = ButtonDefaults.buttonColors(
            containerColor = MaterialTheme.colorScheme.primary
        ),
        interactionSource = interactionSource
    ) {
        Icon(
            imageVector = Icons.Filled.FlightTakeoff,
            contentDescription = "Trip Planner",
            modifier = Modifier.size(22.dp)
        )
        Spacer(modifier = Modifier.width(10.dp))
        Text(
            "Trip Planner",
            fontSize = 16.sp,
            fontWeight = FontWeight.SemiBold
        )
    }
}

@Composable
fun DestinationCard(country: Country, onClick: () -> Unit) {
    var currentTime by remember { mutableStateOf("") }
    val interactionSource = remember { MutableInteractionSource() }
    val isPressed by interactionSource.collectIsPressedAsState()
    val scale by animateFloatAsState(
        targetValue = if (isPressed) 0.98f else 1f,
        animationSpec = tween(durationMillis = 100),
        label = "destinationCardScale"
    )

    LaunchedEffect(Unit) {
        while (true) {
            currentTime = SimpleDateFormat("hh:mm a", Locale.getDefault()).format(Date())
            delay(1000)
        }
    }

    Card(
        modifier = Modifier
            .fillMaxWidth()
            .scale(scale)
            .clickable(
                interactionSource = interactionSource,
                indication = null,
                onClick = onClick
            ),
        shape = RoundedCornerShape(18.dp),
        colors = CardDefaults.cardColors(
            containerColor = MaterialTheme.colorScheme.surface
        ),
        elevation = CardDefaults.cardElevation(defaultElevation = 3.dp)
    ) {
        Row(
            modifier = Modifier
                .padding(18.dp)
                .height(56.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                country.flag,
                style = MaterialTheme.typography.displaySmall,
                fontSize = 36.sp
            )
            Spacer(Modifier.width(16.dp))
            Column(
                modifier = Modifier.weight(1f),
                verticalArrangement = Arrangement.Center
            ) {
                Text(
                    country.name,
                    style = MaterialTheme.typography.titleLarge,
                    fontWeight = FontWeight.SemiBold,
                    fontSize = 20.sp
                )
                Spacer(Modifier.height(2.dp))
                Text(
                    currentTime,
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    fontSize = 14.sp
                )
            }
            Icon(
                imageVector = Icons.Filled.Edit,
                contentDescription = "Change Destination",
                tint = MaterialTheme.colorScheme.primary,
                modifier = Modifier.size(20.dp)
            )
        }
    }
}

@Composable
fun AskAiAnythingBar(onClick: () -> Unit) {
    val interactionSource = remember { MutableInteractionSource() }
    val isPressed by interactionSource.collectIsPressedAsState()
    val scale by animateFloatAsState(
        targetValue = if (isPressed) 0.98f else 1f,
        animationSpec = tween(durationMillis = 100),
        label = "askAiBarScale"
    )

    Card(
        modifier = Modifier
            .fillMaxWidth()
            .height(56.dp)
            .scale(scale)
            .clickable(
                interactionSource = interactionSource,
                indication = null,
                onClick = onClick
            ),
        shape = RoundedCornerShape(16.dp),
        colors = CardDefaults.cardColors(
            containerColor = MaterialTheme.colorScheme.surfaceVariant
        ),
        elevation = CardDefaults.cardElevation(defaultElevation = 2.dp)
    ) {
        Row(
            modifier = Modifier
                .fillMaxSize()
                .padding(horizontal = 16.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Icon(
                imageVector = Icons.AutoMirrored.Filled.Chat,
                contentDescription = "AI",
                tint = MaterialTheme.colorScheme.primary,
                modifier = Modifier.size(20.dp)
            )
            Spacer(Modifier.width(12.dp))
            Text(
                "Ask AI anything...",
                style = MaterialTheme.typography.bodyLarge,
                fontSize = 13.sp,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )
        }
    }
}

@Composable
fun LanguageDropdown(
    options: List<String>,
    selected: String,
    onSelect: (String) -> Unit,
    modifier: Modifier = Modifier
) {
    var expanded by remember { mutableStateOf(false) }

    Box(modifier = modifier) {
        OutlinedButton(
            onClick = { expanded = true },
            shape = RoundedCornerShape(12.dp),
            colors = ButtonDefaults.outlinedButtonColors(
                containerColor = MaterialTheme.colorScheme.surface,
                contentColor = MaterialTheme.colorScheme.onSurface
            ),
            border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
            contentPadding = PaddingValues(horizontal = 16.dp, vertical = 12.dp)
        ) {
            Text(
                text = selected,
                fontSize = 14.sp,
                fontWeight = FontWeight.Medium
            )
            Spacer(Modifier.width(4.dp))
            Icon(
                imageVector = if (expanded) Icons.Filled.ArrowDropUp else Icons.Filled.ArrowDropDown,
                contentDescription = "Dropdown",
                modifier = Modifier.size(20.dp)
            )
        }

        DropdownMenu(
            expanded = expanded,
            onDismissRequest = { expanded = false },
            modifier = Modifier
                .background(MaterialTheme.colorScheme.surface)
                .widthIn(min = 140.dp)
        ) {
            options.forEach { option ->
                DropdownMenuItem(
                    text = {
                        Text(
                            text = option,
                            fontSize = 14.sp,
                            color = if (option == selected) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.onSurface
                        )
                    },
                    onClick = {
                        onSelect(option)
                        expanded = false
                    }
                )
            }
        }
    }
}


@Preview(showBackground = true)
@Composable
fun RoamrAppPreview() {
    RoamrTheme { RoamrApp() }
}

// Main travel destinations - countries with currency & translation support
val allCountries = listOf(
    // Major destinations with currency support (USD, EUR, GBP, JPY, INR, CNY, AUD, CAD, CHF, KRW)
    Country("United States", "🇺🇸"),
    Country("United Kingdom", "🇬🇧"),
    Country("Japan", "🇯🇵"),
    Country("India", "🇮🇳"),
    Country("China", "🇨🇳"),
    Country("Australia", "🇦🇺"),
    Country("Canada", "🇨🇦"),
    Country("Switzerland", "🇨🇭"),
    Country("South Korea", "🇰🇷"),

    // European countries (EUR zone + others)
    Country("France", "🇫🇷"),
    Country("Germany", "🇩🇪"),
    Country("Italy", "🇮🇹"),
    Country("Spain", "🇪🇸"),
    Country("Netherlands", "🇳🇱"),
    Country("Belgium", "🇧🇪"),
    Country("Austria", "🇦🇹"),
    Country("Greece", "🇬🇷"),
    Country("Portugal", "🇵🇹"),
    Country("Ireland", "🇮🇪"),

    // Popular Asian destinations
    Country("Thailand", "🇹🇭"),
    Country("Singapore", "🇸🇬"),
    Country("Malaysia", "🇲🇾"),
    Country("Indonesia", "🇮🇩"),
    Country("Vietnam", "🇻🇳"),
    Country("Philippines", "🇵🇭"),

    // Middle East
    Country("United Arab Emirates", "🇦🇪"),
    Country("Saudi Arabia", "🇸🇦"),
    Country("Turkey", "🇹🇷"),
    Country("Qatar", "🇶🇦"),

    // Americas
    Country("Mexico", "🇲🇽"),
    Country("Brazil", "🇧🇷"),
    Country("Argentina", "🇦🇷"),

    // Africa
    Country("South Africa", "🇿🇦"),
    Country("Egypt", "🇪🇬"),
    Country("Morocco", "🇲🇦"),

    // Oceania
    Country("New Zealand", "🇳🇿"),

    // Scandinavia
    Country("Sweden", "🇸🇪"),
    Country("Norway", "🇳🇴"),
    Country("Denmark", "🇩🇰"),
    Country("Finland", "🇫🇮"),

    // Other popular destinations
    Country("Russia", "🇷🇺"),
    Country("Poland", "🇵🇱"),
    Country("Czech Republic", "🇨🇿"),
    Country("Croatia", "🇭🇷"),
    Country("Iceland", "🇮🇸")
)
