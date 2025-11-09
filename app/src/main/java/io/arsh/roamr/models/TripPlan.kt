package io.arsh.roamr.models

data class TripPlan(
    val destination: String,
    val days: Int,
    val plan: String,
    val timestamp: Long = System.currentTimeMillis()
)
