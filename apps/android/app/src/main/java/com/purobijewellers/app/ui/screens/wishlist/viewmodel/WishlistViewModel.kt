package com.purobijewellers.app.ui.screens.wishlist.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.purobijewellers.app.domain.model.Product
import com.purobijewellers.app.domain.repository.ProductRepository
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.collectLatest
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch
import javax.inject.Inject

data class WishlistUiState(
    val isLoading: Boolean = true,
    val products: List<Product> = emptyList(),
    val error: String? = null,
)

@HiltViewModel
class WishlistViewModel @Inject constructor(
    private val productRepository: ProductRepository,
) : ViewModel() {
    private val _state = MutableStateFlow(WishlistUiState())
    val state: StateFlow<WishlistUiState> = _state.asStateFlow()

    init {
        observeWishlist()
    }

    private fun observeWishlist() {
        viewModelScope.launch {
            productRepository.getWishlistIds().collectLatest { ids ->
                _state.update { it.copy(isLoading = true) }
                if (ids.isEmpty()) {
                    _state.update { it.copy(products = emptyList(), isLoading = false) }
                } else {
                    productRepository.getProducts(limit = 60)
                        .onSuccess { products ->
                            _state.update { it.copy(products = products.filter { product -> product.id in ids }, isLoading = false, error = null) }
                        }
                        .onFailure { error ->
                            _state.update { it.copy(error = error.localizedMessage ?: "Failed to load wishlist", isLoading = false) }
                        }
                }
            }
        }
    }

    fun remove(productId: String) {
        viewModelScope.launch {
            productRepository.toggleWishlist(productId)
        }
    }
}