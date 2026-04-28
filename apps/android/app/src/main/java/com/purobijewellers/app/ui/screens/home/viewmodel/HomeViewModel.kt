package com.purobijewellers.app.ui.screens.home.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.purobijewellers.app.domain.model.Product
import com.purobijewellers.app.domain.model.UpcomingProduct
import com.purobijewellers.app.domain.repository.ProductRepository
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.*
import kotlinx.coroutines.launch
import javax.inject.Inject

data class HomeUiState(
    val isLoading: Boolean      = true,
    val featured: List<Product>          = emptyList(),
    val upcoming: List<UpcomingProduct>  = emptyList(),
    val products: List<Product>          = emptyList(),
    val wishlistIds: Set<String>         = emptySet(),
    val selectedCategory: String         = "All",
    val selectedMaterial: String         = "All",
    val error: String?                   = null,
)

@HiltViewModel
class HomeViewModel @Inject constructor(
    private val productRepo: ProductRepository,
) : ViewModel() {

    private val _state = MutableStateFlow(HomeUiState())
    val state: StateFlow<HomeUiState> = _state.asStateFlow()

    val categories = listOf("All", "Necklace", "Bangles", "Earrings", "Rings", "Sets")
    val materials  = listOf("All", "Gold", "Silver", "Diamond", "Mixed")

    init {
        loadData()
        observeWishlist()
    }

    private fun loadData() {
        viewModelScope.launch {
            _state.update { it.copy(isLoading = true) }
            launch {
                productRepo.getFeaturedProducts().onSuccess { featured ->
                    _state.update { it.copy(featured = featured) }
                }
            }
            launch {
                productRepo.getUpcomingProducts().onSuccess { upcoming ->
                    _state.update { it.copy(upcoming = upcoming) }
                }
            }
            loadProducts()
            _state.update { it.copy(isLoading = false) }
        }
    }

    private fun loadProducts() {
        viewModelScope.launch {
            val cat = _state.value.selectedCategory.takeIf { it != "All" }
            val mat = _state.value.selectedMaterial.takeIf { it != "All" }
            productRepo.getProducts(category = cat, material = mat)
                .onSuccess { products -> _state.update { it.copy(products = products) } }
                .onFailure { e -> _state.update { it.copy(error = e.localizedMessage) } }
        }
    }

    private fun observeWishlist() {
        viewModelScope.launch {
            productRepo.getWishlistIds().collect { ids ->
                _state.update { it.copy(wishlistIds = ids) }
            }
        }
    }

    fun selectCategory(category: String) {
        _state.update { it.copy(selectedCategory = category) }
        loadProducts()
    }

    fun selectMaterial(material: String) {
        _state.update { it.copy(selectedMaterial = material) }
        loadProducts()
    }

    fun toggleWishlist(productId: String) {
        viewModelScope.launch { productRepo.toggleWishlist(productId) }
    }

    fun notifyMe(productId: String) {
        viewModelScope.launch { productRepo.notifyMeForProduct(productId) }
    }
}
