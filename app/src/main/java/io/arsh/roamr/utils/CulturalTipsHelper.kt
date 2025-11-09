package io.arsh.roamr.utils

fun getCulturalTip(countryName: String): String {
    return when (countryName) {
        "Japan" -> "Cultural Tip: Tipping is not customary in Japan 🇯🇵"
        "India" -> "Cultural Tip: Remove shoes before entering homes and temples 🇮🇳"
        "France" -> "Cultural Tip: Always greet with 'Bonjour' before asking questions 🇫🇷"
        "Germany" -> "Cultural Tip: Punctuality is highly valued 🇩🇪"
        "Italy" -> "Cultural Tip: Cappuccino is only for breakfast time 🇮🇹"
        "China" -> "Cultural Tip: Always receive gifts with both hands 🇨🇳"
        "Spain" -> "Cultural Tip: Dinner is typically served after 9 PM 🇪🇸"
        "United Kingdom" -> "Cultural Tip: Queue patiently and respect personal space 🇬🇧"
        "United States" -> "Cultural Tip: Tipping 15-20% is expected at restaurants 🇺🇸"
        "Thailand" -> "Cultural Tip: Never touch someone's head, it's considered sacred 🇹🇭"
        "United Arab Emirates" -> "Cultural Tip: Dress modestly and respect local customs 🇦🇪"
        "South Korea" -> "Cultural Tip: Always use both hands when receiving items 🇰🇷"
        "Turkey" -> "Cultural Tip: Remove shoes when entering homes 🇹🇷"
        "Australia" -> "Cultural Tip: Friendly and informal greetings are common 🇦🇺"
        "Brazil" -> "Cultural Tip: Greet with a kiss on the cheek 🇧🇷"
        "Mexico" -> "Cultural Tip: Punctuality is more relaxed, be patient 🇲🇽"
        else -> "Cultural Tip: Research local customs before your trip 🌍"
    }
}
