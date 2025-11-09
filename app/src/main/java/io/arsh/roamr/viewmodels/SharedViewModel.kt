package io.arsh.roamr.viewmodels

import androidx.lifecycle.ViewModel
import io.arsh.roamr.models.Country
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.asStateFlow

class SharedViewModel : ViewModel() {
    private val _selectedCountry = MutableStateFlow(Country("Japan", "🇯🇵"))
    val selectedCountry = _selectedCountry.asStateFlow()

    fun selectCountry(country: Country) {
        _selectedCountry.value = country
    }
}
