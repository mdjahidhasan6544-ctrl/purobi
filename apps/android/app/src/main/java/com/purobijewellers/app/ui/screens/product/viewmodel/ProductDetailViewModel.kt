package com.purobijewellers.app.ui.screens.product.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.purobijewellers.app.domain.model.Product
import com.purobijewellers.app.domain.repository.ProductRepository
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.*
import kotlinx.coroutines.launch
import javax.inject.Inject

data class ProductDetailUiState(
    val isLoading: Boolean   = true,
    val product: Product?    = null,
    val isWishlisted: Boolean = false,
    val error: String?       = null,
)

@HiltViewModel
class ProductDetailViewModel @Inject constructor(
    private val productRepo: ProductRepository,
) : ViewModel() {

    private val _state = MutableStateFlow(ProductDetailUiState())
    val state: StateFlow<ProductDetailUiState> = _state.asStateFlow()

    fun loadProduct(slug: String) {
        viewModelScope.launch {
            _state.update { it.copy(isLoading = true) }
            productRepo.getProductBySlug(slug)
                .onSuccess { product ->
                    _state.update { it.copy(product = product, isLoading = false) }
                    productRepo.getWishlistIds().collect { ids ->
                        _state.update { it.copy(isWishlisted = product.id in ids) }
                    }
                }
                .onFailure { e ->
                    _state.update { it.copy(error = e.localizedMessage, isLoading = false) }
                }
        }
    }

    fun toggleWishlist() {
        val product = _state.value.product ?: return
        viewModelScope.launch { productRepo.toggleWishlist(product.id) }
    }
}
