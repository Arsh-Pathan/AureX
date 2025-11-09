package io.arsh.roamr.utils

fun getDefaultLanguageForCountry(countryName: String): String {
    return when (countryName) {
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
