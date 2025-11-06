package io.arsh.roamr.viewmodels

import android.util.Log
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.runanywhere.sdk.public.RunAnywhere
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

data class TripPlan(
    val destination: String,
    val days: Int,
    val plan: String,
    val timestamp: Long = System.currentTimeMillis()
)

sealed class TripPlanState {
    object Idle : TripPlanState()
    object Planning : TripPlanState()
    data class Success(val plan: TripPlan) : TripPlanState()
    data class Error(val message: String) : TripPlanState()
}

class TripPlannerViewModel : ViewModel() {

    private val _planState = MutableStateFlow<TripPlanState>(TripPlanState.Idle)
    val planState: StateFlow<TripPlanState> = _planState.asStateFlow()

    private val _currentPlan = MutableStateFlow<TripPlan?>(null)
    val currentPlan: StateFlow<TripPlan?> = _currentPlan.asStateFlow()

    private val _savedPlans = MutableStateFlow<List<TripPlan>>(emptyList())
    val savedPlans: StateFlow<List<TripPlan>> = _savedPlans.asStateFlow()

    fun generateTripPlan(
        destination: String,
        days: Int,
        interests: String = "",
        budget: String = "moderate"
    ) {
        viewModelScope.launch {
            try {
                _planState.value = TripPlanState.Planning

                val prompt = buildTripPlanPrompt(destination, days, interests, budget)

                var planText = ""
                RunAnywhere.generateStream(prompt).collect { token ->
                    planText += token
                }

                val tripPlan = TripPlan(
                    destination = destination,
                    days = days,
                    plan = planText.trim()
                )

                _currentPlan.value = tripPlan
                _planState.value = TripPlanState.Success(tripPlan)

            } catch (e: Exception) {
                Log.e("TripPlannerViewModel", "Planning error", e)
                _planState.value = TripPlanState.Error("Failed to generate plan: ${e.message}")
            }
        }
    }

    private fun buildTripPlanPrompt(
        destination: String,
        days: Int,
        interests: String,
        budget: String
    ): String {
        val interestsSection = if (interests.isNotBlank()) {
            "\nInterests: $interests"
        } else ""

        return """
You are a professional travel planner. Create a detailed ${days}-day itinerary for $destination.

Budget level: $budget$interestsSection

Please provide a day-by-day itinerary with:
- Morning, afternoon, and evening activities
- Recommended attractions and landmarks
- Local food suggestions
- Transportation tips
- Cultural tips and etiquette
- Estimated time for each activity

Format the response clearly with day numbers and sections.

Itinerary:
        """.trimIndent()
    }

    fun savePlan(plan: TripPlan) {
        _savedPlans.value = _savedPlans.value + plan
    }

    fun clearCurrentPlan() {
        _currentPlan.value = null
        _planState.value = TripPlanState.Idle
    }
}
