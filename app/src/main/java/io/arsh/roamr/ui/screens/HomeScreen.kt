package io.arsh.roamr.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.zIndex
import androidx.navigation.NavController
import io.arsh.roamr.navigation.Screen
import io.arsh.roamr.navigation.navigateToScreen
import io.arsh.roamr.ui.components.*
import io.arsh.roamr.utils.getCulturalTip
import io.arsh.roamr.utils.getGreeting
import io.arsh.roamr.viewmodels.SharedViewModel
import kotlinx.coroutines.MainScope
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

@Composable
fun HomeScreen(navController: NavController, vm: SharedViewModel, focusRequester: FocusRequester) {
    val selectedCountry by vm.selectedCountry.collectAsState()
    val scrollState = rememberScrollState()

    val greeting = remember { getGreeting() }

    val culturalTip = remember(selectedCountry.name) {
        getCulturalTip(selectedCountry.name)
    }

    Box(
        modifier = Modifier.fillMaxSize()
    ) {
        InteractiveGlobe(
            modifier = Modifier
                .fillMaxWidth()
                .height(320.dp)
                .offset(y = 10.dp)
                .align(Alignment.TopCenter)
                .zIndex(0f),
            isScrolling = scrollState.isScrollInProgress
        )

        Column(
            modifier = Modifier
                .fillMaxSize()
                .verticalScroll(scrollState)
                .zIndex(1f)
        ) {
            Spacer(modifier = Modifier.height(312.dp))

            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .background(
                        MaterialTheme.colorScheme.background.copy(alpha = 0.80f)
                    )
                    .padding(top = 20.dp)
                    .padding(horizontal = 16.dp)
            ) {
                Text(
                    text = greeting,
                    style = MaterialTheme.typography.titleLarge,
                    fontWeight = FontWeight.SemiBold,
                    fontSize = 22.sp,
                    color = MaterialTheme.colorScheme.onBackground
                )

                Spacer(modifier = Modifier.height(16.dp))

                DestinationCard(
                    selectedCountry,
                    onClick = { navigateToScreen(navController, Screen.CountrySelection.route) }
                )

                Spacer(modifier = Modifier.height(16.dp))

                CulturalTipCard(culturalTip)

                Spacer(modifier = Modifier.height(20.dp))

                AskAiAnythingBar {
                    navigateToScreen(navController, Screen.AiHelper.route)
                    MainScope().launch {
                        delay(300)
                        focusRequester.requestFocus()
                    }
                }

                Spacer(modifier = Modifier.height(20.dp))

                PlanNewTripButton(
                    onClick = { navigateToScreen(navController, Screen.CountrySelection.route) }
                )

                Spacer(modifier = Modifier.height(12.dp))

                TripPlannerButton(
                    onClick = { navigateToScreen(navController, Screen.TripPlanner.route) }
                )

                Spacer(modifier = Modifier.height(32.dp))
            }
        }
    }
}
