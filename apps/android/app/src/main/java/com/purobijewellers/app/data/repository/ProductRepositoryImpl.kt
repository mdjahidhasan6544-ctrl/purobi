package com.purobijewellers.app.data.repository

import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.stringPreferencesKey
import androidx.datastore.preferences.core.stringSetPreferencesKey
import com.purobijewellers.app.data.remote.PurobiApiService
import com.purobijewellers.app.data.remote.dto.ProductDto
import com.purobijewellers.app.domain.model.*
import com.purobijewellers.app.domain.repository.ProductRepository
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map
import javax.inject.Inject

class ProductRepositoryImpl @Inject constructor(
    private val api: PurobiApiService,
    private val dataStore: DataStore<Preferences>,
) : ProductRepository {

    companion object {
        val WISHLIST_KEY = stringSetPreferencesKey("wishlist_ids")
    }

    override suspend fun getProducts(
        category: String?, material: String?, minPrice: Long?, maxPrice: Long?,
        sortBy: String?, page: Int, limit: Int,
    ): Result<List<Product>> = runCatching {
        api.getProducts(category, material, minPrice, maxPrice, sortBy, page = page, limit = limit)
            .data.map { it.toDomain() }
    }

    override suspend fun getFeaturedProducts(): Result<List<Product>> = runCatching {
        api.getFeaturedProducts().map { it.toDomain() }
    }

    override suspend fun getUpcomingProducts(): Result<List<UpcomingProduct>> = runCatching {
        api.getUpcomingProducts().map { dto ->
            UpcomingProduct(dto.id, dto.name, dto.teaseImageUrl, dto.scheduledAt, dto.category)
        }
    }

    override suspend fun getProductBySlug(slug: String): Result<Product> = runCatching {
        api.getProductBySlug(slug).toDomain()
    }

    override suspend fun notifyMeForProduct(productId: String): Result<Unit> = runCatching {
        api.notifyMe(productId)
        Unit
    }

    override fun getWishlistIds(): Flow<Set<String>> =
        dataStore.data.map { it[WISHLIST_KEY] ?: emptySet() }

    override suspend fun toggleWishlist(productId: String) {
        dataStore.edit { prefs ->
            val current = prefs[WISHLIST_KEY] ?: emptySet()
            prefs[WISHLIST_KEY] = if (productId in current) current - productId else current + productId
        }
    }

    private fun ProductDto.toDomain() = Product(
        id = id, slug = slug, name = name, category = category, material = material,
        price = price, discountPrice = discountPrice, currency = currency, images = images,
        rating = rating, reviewCount = reviewCount, isNew = isNew, isSale = isSale,
        isFeatured = isFeatured, inStock = inStock, weight = weight, description = description,
        tags = tags, scheduledAt = scheduledAt,
        status = when (status) { "SCHEDULED" -> ProductStatus.SCHEDULED; "EXPIRED" -> ProductStatus.EXPIRED; "DRAFT" -> ProductStatus.DRAFT; else -> ProductStatus.LIVE },
    )
}
