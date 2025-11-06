package io.arsh.roamr.viewmodels

import android.util.Log
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.runanywhere.sdk.public.RunAnywhere
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

sealed class TranslationState {
    object Idle : TranslationState()
    object Translating : TranslationState()
    data class Success(val translatedText: String) : TranslationState()
    data class Error(val message: String) : TranslationState()
}

class TranslatorViewModel : ViewModel() {

    private val _translationState = MutableStateFlow<TranslationState>(TranslationState.Idle)
    val translationState: StateFlow<TranslationState> = _translationState.asStateFlow()

    private val _fromText = MutableStateFlow("")
    val fromText: StateFlow<String> = _fromText.asStateFlow()

    private val _translatedText = MutableStateFlow("")
    val translatedText: StateFlow<String> = _translatedText.asStateFlow()

    fun updateFromText(text: String) {
        _fromText.value = text
    }

    fun translate(text: String, fromLanguage: String, toLanguage: String) {
        if (text.isBlank()) {
            _translationState.value = TranslationState.Error("Please enter text to translate")
            return
        }

        viewModelScope.launch {
            try {
                _translationState.value = TranslationState.Translating
                _translatedText.value = ""

                val prompt = buildTranslationPrompt(text, fromLanguage, toLanguage)

                var response = ""
                RunAnywhere.generateStream(prompt).collect { token ->
                    response += token
                    _translatedText.value = response.trim()
                }

                _translationState.value = TranslationState.Success(response.trim())
            } catch (e: Exception) {
                Log.e("TranslatorViewModel", "Translation error", e)
                _translationState.value = TranslationState.Error("Translation failed: ${e.message}")
            }
        }
    }

    private fun buildTranslationPrompt(text: String, fromLang: String, toLang: String): String {
        return """
You are a professional translator. Translate the following text from $fromLang to $toLang.
Only provide the translation, without any explanations or additional text.

Text to translate: $text

Translation:
        """.trimIndent()
    }

    fun clearTranslation() {
        _fromText.value = ""
        _translatedText.value = ""
        _translationState.value = TranslationState.Idle
    }
}
