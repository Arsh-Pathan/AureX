package io.arsh.roamr.ui.home

// This file has been refactored. All functionality has been moved to:
// - io.arsh.roamr.ui.RoamrApp - Main app composable
// - io.arsh.roamr.ui.screens.* - Individual screen composables
// - io.arsh.roamr.ui.components.* - Reusable UI components
// - io.arsh.roamr.models.* - Data models
// - io.arsh.roamr.viewmodels.* - ViewModels and states
// - io.arsh.roamr.navigation.* - Navigation logic
// - io.arsh.roamr.utils.* - Utility functions

// For backwards compatibility, re-export the main composable
import io.arsh.roamr.ui.RoamrApp

// Preview function
import androidx.compose.runtime.Composable
import androidx.compose.ui.tooling.preview.Preview
import io.arsh.roamr.ui.theme.RoamrTheme

@Preview(showBackground = true)
@Composable
fun RoamrAppPreview() {
    RoamrTheme { RoamrApp() }
}