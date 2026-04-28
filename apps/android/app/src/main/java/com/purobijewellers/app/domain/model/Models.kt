package com.purobijewellers.app.domain.model

data class Product(
    val id: String,
    val slug: String,
    val name: String,
    val category: String,
    val material: String,
    val price: Long,
    val discountPrice: Long? = null,
    val currency: String = "৳",
    val images: List<String>,
    val rating: Double,
    val reviewCount: Int,
    val isNew: Boolean = false,
    val isSale: Boolean = false,
    val isFeatured: Boolean = false,
    val inStock: Boolean = true,
    val weight: String? = null,
    val description: String? = null,
    val tags: List<String> = emptyList(),
    val scheduledAt: String? = null,
    val status: ProductStatus = ProductStatus.LIVE,
) {
    val displayPrice: String get() = if (discountPrice != null) {
        "$currency ${String.format("%,d", discountPrice)}"
    } else {
        "$currency ${String.format("%,d", price)}"
    }
    val originalPrice: String get() = "$currency ${String.format("%,d", price)}"
    val discountPercent: Int? get() = discountPrice?.let {
        ((price - it) * 100 / price).toInt()
    }
}

enum class ProductStatus { DRAFT, SCHEDULED, LIVE, EXPIRED }

data class UpcomingProduct(
    val id: String,
    val name: String,
    val teaseImageUrl: String?,
    val scheduledAt: String,
    val category: String,
)

data class Store(
    val id: String,
    val name: String,
    val address: String,
    val city: String,
    val country: String,
    val phones: List<String>,
    val whatsapp: String?,
    val hours: String,
    val closedOn: String?,
    val lat: Double,
    val lng: Double,
    val googleMapsUrl: String,
)

data class User(
    val id: String,
    val name: String,
    val email: String,
    val avatar: String?,
    val phone: String?,
    val role: String = "CUSTOMER",
)

data class Appointment(
    val id: String,
    val service: String,
    val date: String,
    val timeSlot: String,
    val status: String,
    val store: String,
    val notes: String?,
)

data class Notification(
    val id: String,
    val title: String,
    val body: String,
    val imageUrl: String?,
    val ctaUrl: String?,
    val isRead: Boolean,
    val createdAt: String,
)
