package com.purobijewellers.app.ui.screens.store.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.purobijewellers.app.domain.model.Store
import com.purobijewellers.app.domain.repository.StoreRepository
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.*
import kotlinx.coroutines.launch
import javax.inject.Inject

data class StoreUiState(
    val isLoading: Boolean   = true,
    val stores: List<Store>  = emptyList(),
    val countryFilter: String = "All",   // "All" | "Bangladesh" | "Canada"
    val error: String?       = null,
)

@HiltViewModel
class StoreViewModel @Inject constructor(
    private val storeRepo: StoreRepository,
) : ViewModel() {

    private val _state = MutableStateFlow(StoreUiState())
    val state: StateFlow<StoreUiState> = _state.asStateFlow()

    val filteredStores: List<Store> get() {
        val filter = _state.value.countryFilter
        return if (filter == "All") _state.value.stores
               else _state.value.stores.filter { it.country == filter }
    }

    init { loadStores() }

    private fun loadStores() {
        viewModelScope.launch {
            storeRepo.getAllStores()
                .onSuccess { stores -> _state.update { it.copy(stores = stores, isLoading = false) } }
                .onFailure { e -> _state.update { it.copy(error = e.localizedMessage, isLoading = false) } }
        }
    }

    fun setCountryFilter(country: String) = _state.update { it.copy(countryFilter = country) }
}
