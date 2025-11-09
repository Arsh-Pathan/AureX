package io.arsh.roamr.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.SwapHoriz
import androidx.compose.material.icons.filled.Translate
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import io.arsh.roamr.ui.components.LanguageDropdown
import io.arsh.roamr.utils.getDefaultLanguageForCountry
import io.arsh.roamr.utils.languageOptions
import io.arsh.roamr.viewmodels.SharedViewModel
import io.arsh.roamr.viewmodels.TranslationState
import io.arsh.roamr.viewmodels.TranslatorViewModel

@Composable
fun TranslatorScreen(vm: SharedViewModel, translatorViewModel: TranslatorViewModel) {
    var fromText by remember { mutableStateOf("") }
    val translatedText by translatorViewModel.translatedText.collectAsState()
    val translationState by translatorViewModel.translationState.collectAsState()

    val selectedCountry by vm.selectedCountry.collectAsState()

    var fromLang by remember { mutableStateOf("English") }
    var toLang by remember {
        mutableStateOf(getDefaultLanguageForCountry(selectedCountry.name))
    }

    LaunchedEffect(selectedCountry) {
        toLang = getDefaultLanguageForCountry(selectedCountry.name)
    }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background)
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        // Language selector row
        Row(
            modifier = Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            LanguageDropdown(
                options = languageOptions,
                selected = fromLang,
                onSelect = { fromLang = it }
            )

            IconButton(
                onClick = {
                    val temp = fromLang
                    fromLang = toLang
                    toLang = temp
                    // Also swap the text
                    val tempText = fromText
                    fromText = translatedText
                    translatorViewModel.clearTranslation()
                }
            ) {
                Icon(
                    imageVector = Icons.Filled.SwapHoriz,
                    contentDescription = "Switch Languages",
                    tint = MaterialTheme.colorScheme.primary,
                    modifier = Modifier.size(28.dp)
                )
            }

            LanguageDropdown(
                options = languageOptions,
                selected = toLang,
                onSelect = { toLang = it }
            )
        }

        // Input text card
        Card(
            modifier = Modifier
                .fillMaxWidth()
                .weight(1f),
            shape = RoundedCornerShape(18.dp),
            colors = CardDefaults.cardColors(
                containerColor = MaterialTheme.colorScheme.surface
            ),
            elevation = CardDefaults.cardElevation(defaultElevation = 2.dp)
        ) {
            TextField(
                value = fromText,
                onValueChange = { fromText = it },
                modifier = Modifier
                    .fillMaxSize()
                    .padding(4.dp),
                placeholder = {
                    Text(
                        "Enter text to translate...",
                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                        fontSize = 14.sp
                    )
                },
                colors = TextFieldDefaults.colors(
                    focusedContainerColor = MaterialTheme.colorScheme.surface,
                    unfocusedContainerColor = MaterialTheme.colorScheme.surface,
                    disabledContainerColor = MaterialTheme.colorScheme.surface,
                    focusedIndicatorColor = Color.Transparent,
                    unfocusedIndicatorColor = Color.Transparent,
                    disabledIndicatorColor = Color.Transparent,
                ),
                textStyle = MaterialTheme.typography.bodyLarge.copy(
                    fontSize = 15.sp,
                    color = MaterialTheme.colorScheme.onSurface
                )
            )
        }

        // Translate button
        Button(
            onClick = {
                translatorViewModel.translate(fromText, fromLang, toLang)
            },
            modifier = Modifier
                .fillMaxWidth()
                .height(50.dp),
            shape = RoundedCornerShape(16.dp),
            colors = ButtonDefaults.buttonColors(
                containerColor = MaterialTheme.colorScheme.primary
            ),
            enabled = fromText.isNotBlank() && translationState !is TranslationState.Translating
        ) {
            if (translationState is TranslationState.Translating) {
                CircularProgressIndicator(
                    modifier = Modifier.size(20.dp),
                    strokeWidth = 2.dp,
                    color = Color.White
                )
                Spacer(Modifier.width(8.dp))
                Text("Translating...", fontSize = 15.sp, fontWeight = FontWeight.Medium)
            } else {
                Icon(
                    imageVector = Icons.Filled.Translate,
                    contentDescription = "Translate",
                    modifier = Modifier.size(20.dp)
                )
                Spacer(Modifier.width(8.dp))
                Text("Translate with AI", fontSize = 15.sp, fontWeight = FontWeight.Medium)
            }
        }

        // Output text card
        Card(
            modifier = Modifier
                .fillMaxWidth()
                .weight(1f),
            shape = RoundedCornerShape(18.dp),
            colors = CardDefaults.cardColors(
                containerColor = MaterialTheme.colorScheme.surface
            ),
            elevation = CardDefaults.cardElevation(defaultElevation = 2.dp)
        ) {
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(16.dp)
            ) {
                when {
                    translatedText.isEmpty() && translationState !is TranslationState.Error -> {
                        Text(
                            "Translation will appear here...",
                            color = MaterialTheme.colorScheme.onSurfaceVariant,
                            fontSize = 14.sp
                        )
                    }

                    translationState is TranslationState.Error -> {
                        Text(
                            (translationState as TranslationState.Error).message,
                            style = MaterialTheme.typography.bodyLarge.copy(
                                fontSize = 15.sp,
                                color = MaterialTheme.colorScheme.error
                            )
                        )
                    }

                    else -> {
                        Text(
                            translatedText,
                            style = MaterialTheme.typography.bodyLarge.copy(
                                fontSize = 15.sp,
                                color = MaterialTheme.colorScheme.onSurface
                            )
                        )
                    }
                }
            }
        }
    }
}
