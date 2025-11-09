package io.arsh.roamr.ui

import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.unit.dp
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import io.arsh.roamr.navigation.Screen
import io.arsh.roamr.ui.components.BottomNavigationBar
import io.arsh.roamr.ui.components.RoamrTopAppBar
import io.arsh.roamr.ui.screens.*
import io.arsh.roamr.viewmodels.AIViewModel
import io.arsh.roamr.viewmodels.SharedViewModel
import io.arsh.roamr.viewmodels.TranslatorViewModel
import io.arsh.roamr.viewmodels.TripPlannerViewModel

@Composable
fun RoamrApp() {
    val navController = rememberNavController()
    val sharedViewModel: SharedViewModel = viewModel()
    val aiViewModel: AIViewModel = viewModel()
    val translatorViewModel: TranslatorViewModel = viewModel()
    val tripPlannerViewModel: TripPlannerViewModel = viewModel()
    val focusRequester = remember { FocusRequester() }

    Scaffold(
        topBar = { RoamrTopAppBar() },
        bottomBar = { BottomNavigationBar(navController) },
        containerColor = MaterialTheme.colorScheme.background,
        contentWindowInsets = WindowInsets(0, 0, 0, 0)
    ) { paddingValues ->
        NavHost(
            navController = navController,
            startDestination = Screen.Home.route,
            modifier = Modifier.padding(paddingValues)
        ) {
            composable(Screen.Home.route) {
                HomeScreen(navController, sharedViewModel, focusRequester)
            }
            composable(Screen.Translator.route) {
                TranslatorScreen(sharedViewModel, translatorViewModel)
            }
            composable(Screen.Currency.route) {
                CurrencyScreen()
            }
            composable(Screen.OfflineMap.route) {
                OfflineMapScreen()
            }
            composable(Screen.AiHelper.route) {
                AiHelperScreen(focusRequester, aiViewModel)
            }
            composable(Screen.LostMode.route) {
                LostModeScreen()
            }
            composable(Screen.CountrySelection.route) {
                CountrySelectionScreen(navController, sharedViewModel)
            }
            composable(Screen.TripPlanner.route) {
                TripPlannerScreen(sharedViewModel, tripPlannerViewModel, navController)
            }
        }
    }
}
