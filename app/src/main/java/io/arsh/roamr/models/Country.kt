package io.arsh.roamr.models

data class Country(val name: String, val flag: String)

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
