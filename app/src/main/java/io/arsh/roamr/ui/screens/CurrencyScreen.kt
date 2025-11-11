package io.arsh.roamr.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Info
import androidx.compose.material.icons.filled.SwapVert
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import io.arsh.roamr.ui.components.CurrencyDropdown
import io.arsh.roamr.utils.currencyOptions

@Composable
fun CurrencyScreen() {
    var fromAmountInput by remember { mutableStateOf("") }
    var toAmountOutput by remember { mutableStateOf("") }

    var fromCurrency by remember { mutableStateOf("USD 🇺🇸") }
    var toCurrency by remember { mutableStateOf("EUR 🇪🇺") }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background)
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        Text(
            text = "Currency Converter",
            style = MaterialTheme.typography.headlineSmall,
            fontWeight = FontWeight.SemiBold,
            color = MaterialTheme.colorScheme.onBackground,
            modifier = Modifier.padding(vertical = 8.dp)
        )

        // From input card
        Card(
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(18.dp),
            colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
            elevation = CardDefaults.cardElevation(defaultElevation = 2.dp)
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(20.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                Text(
                    "From",
                    style = MaterialTheme.typography.labelMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    fontSize = 12.sp
                )

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    CurrencyDropdown(
                        options = currencyOptions,
                        selected = fromCurrency,
                        onSelect = { newFrom ->
                            fromCurrency = newFrom
                            // Recalculate when currency changes and we have input
                            val amt = fromAmountInput.toDoubleOrNull()
                            if (amt != null) {
                                toAmountOutput = convertCurrency(
                                    amount = amt,
                                    from = fromCurrency,
                                    to = toCurrency,
                                    rates = defaultRates
                                ).let { "%.2f".format(it) }
                            }
                        }
                    )

                    Spacer(Modifier.width(12.dp))

                    OutlinedTextField(
                        value = fromAmountInput,
                        onValueChange = { input ->
                            if (input.isEmpty() || input.matches(Regex("^\\d*\\.?\\d*\$"))) {
                                fromAmountInput = input
                                val amt = input.toDoubleOrNull()
                                if (amt != null) {
                                    val result = convertCurrency(
                                        amount = amt,
                                        from = fromCurrency,
                                        to = toCurrency,
                                        rates = defaultRates
                                    )
                                    toAmountOutput = "%.2f".format(result)
                                } else {
                                    toAmountOutput = ""
                                }
                            }
                        },
                        modifier = Modifier.weight(1f),
                        placeholder = { Text("0.00", fontSize = 16.sp) },
                        textStyle = MaterialTheme.typography.titleLarge.copy(
                            fontSize = 20.sp,
                            fontWeight = FontWeight.SemiBold
                        ),
                        singleLine = true,
                        colors = OutlinedTextFieldDefaults.colors(
                            focusedBorderColor = MaterialTheme.colorScheme.primary,
                            unfocusedBorderColor = MaterialTheme.colorScheme.outline
                        ),
                        shape = RoundedCornerShape(12.dp)
                    )
                }
            }
        }

        // Swap button
        Box(
            modifier = Modifier.fillMaxWidth(),
            contentAlignment = Alignment.Center
        ) {
            IconButton(
                onClick = {
                    // Swap currencies
                    val oldFromCurrency = fromCurrency
                    fromCurrency = toCurrency
                    toCurrency = oldFromCurrency

                    // Swap amounts: swap input and output but adjusting because logic changed
                    val oldFromAmt = fromAmountInput
                    // The current toAmountOutput corresponds to old conversion: treat as new input
                    fromAmountInput = toAmountOutput.ifBlank { "" }
                    // Recompute to output
                    val amt = fromAmountInput.toDoubleOrNull()
                    toAmountOutput = if (amt != null) {
                        "%.2f".format(
                            convertCurrency(
                                amount = amt,
                                from = fromCurrency,
                                to = toCurrency,
                                rates = defaultRates
                            )
                        )
                    } else {
                        ""
                    }
                },
                modifier = Modifier
                    .size(48.dp)
                    .background(MaterialTheme.colorScheme.primaryContainer, CircleShape)
            ) {
                Icon(
                    imageVector = Icons.Filled.SwapVert,
                    contentDescription = "Swap",
                    tint = MaterialTheme.colorScheme.primary,
                    modifier = Modifier.size(24.dp)
                )
            }
        }

        // To output card
        Card(
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(18.dp),
            colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
            elevation = CardDefaults.cardElevation(defaultElevation = 2.dp)
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(20.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                Text(
                    "To",
                    style = MaterialTheme.typography.labelMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    fontSize = 12.sp
                )

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    CurrencyDropdown(
                        options = currencyOptions,
                        selected = toCurrency,
                        onSelect = { newTo ->
                            toCurrency = newTo
                            // Recalculate when currency changes and we have input
                            val amt = fromAmountInput.toDoubleOrNull()
                            if (amt != null) {
                                toAmountOutput = convertCurrency(
                                    amount = amt,
                                    from = fromCurrency,
                                    to = toCurrency,
                                    rates = defaultRates
                                ).let { "%.2f".format(it) }
                            }
                        }
                    )

                    Spacer(Modifier.width(12.dp))

                    Box(
                        modifier = Modifier
                            .weight(1f)
                            .height(56.dp)
                            .background(
                                MaterialTheme.colorScheme.primaryContainer.copy(alpha = 0.3f),
                                RoundedCornerShape(12.dp)
                            )
                            .padding(horizontal = 16.dp),
                        contentAlignment = Alignment.CenterStart
                    ) {
                        Text(
                            text = toAmountOutput.ifEmpty { "0.00" },
                            style = MaterialTheme.typography.titleLarge.copy(
                                fontSize = 20.sp,
                                fontWeight = FontWeight.SemiBold,
                                color = MaterialTheme.colorScheme.primary
                            )
                        )
                    }
                }
            }
        }
        Card(
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(16.dp),
            colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.5f))
        ) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(16.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Icon(
                    imageVector = Icons.Filled.Info,
                    contentDescription = "Info",
                    tint = MaterialTheme.colorScheme.primary,
                    modifier = Modifier.size(20.dp)
                )
                Spacer(Modifier.width(12.dp))
                Text(
                    "Exchange rates are approximate based on default static data",
                    style = MaterialTheme.typography.bodyMedium,
                    fontSize = 13.sp,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
        }

        Spacer(Modifier.weight(1f))
    }
}

fun convertCurrency(amount: Double, from: String, to: String, rates: Map<String, Double>): Double {
    val fromRate = rates[from] ?: error("Rate not found for $from")
    val toRate = rates[to] ?: error("Rate not found for $to")
    val amountInBase = amount / fromRate
    return amountInBase * toRate
}
private val defaultRates = mapOf(
    "USD 🇺🇸" to 1.0,
    "EUR 🇪🇺" to 0.85,
    "INR 🇮🇳" to 88.3,
    "GBP 🇬🇧" to 0.78,
    "JPY 🇯🇵" to 154.2,
    "CAD 🇨🇦" to 1.40,
    "AUD 🇦🇺" to 1.52,
    "CHF 🇨🇭" to 0.87,
    "CNY 🇨🇳" to 7.28,
    "KRW 🇰🇷" to 1360.0,
    "AED 🇦🇪" to 3.67,
    "SGD 🇸🇬" to 1.35,
    "ZAR 🇿🇦" to 18.8,
    "BRL 🇧🇷" to 5.45
)
