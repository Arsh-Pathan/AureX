package io.arsh.roamr.navigation

import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.ui.graphics.vector.ImageVector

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
