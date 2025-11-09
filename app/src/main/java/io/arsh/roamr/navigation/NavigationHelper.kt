package io.arsh.roamr.navigation

import androidx.navigation.NavController

fun navigateToScreen(navController: NavController, route: String) {
    navController.navigate(route) {
        popUpTo(navController.graph.startDestinationId) { saveState = true }
        launchSingleTop = true
        restoreState = true
    }
}
