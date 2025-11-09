package io.arsh.roamr.utils

import java.util.Calendar

fun getGreeting(): String {
    val hour = Calendar.getInstance().get(Calendar.HOUR_OF_DAY)
    return when (hour) {
        in 0..11 -> "Good morning, traveler ☀️"
        in 12..17 -> "Good afternoon, traveler 🌤️"
        else -> "Good evening, traveler 🌙"
    }
}
