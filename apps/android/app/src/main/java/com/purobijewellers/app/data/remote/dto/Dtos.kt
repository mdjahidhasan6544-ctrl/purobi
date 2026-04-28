package com.purobijewellers.app.data.remote.dto

import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable

@Serializable
data class ProductDto(
    val id: String,
    val slug: String,
    val name: String,
    val category: String,
    val material: String,
    val price: Long,
    @SerialName("discountPrice") val discountPrice: Long? = null,
    val currency: String = "৳",
    val images: List<String> = emptyList(),
    val rating: Double = 0.0,
    val reviewCount: Int = 0,
    val isNew: Boolean = false,
    val isSale: Boolean = false,
    val isFeatured: Boolean = false,
    val inStock: Boolean = true,
    val weight: String? = null,
    val description: String? = null,
    val tags: List<String> = emptyList(),
    val scheduledAt: String? = null,
    val status: String = "LIVE",
)

@Serializable
data class ProductListResponse(
    val data: List<ProductDto>,
    val meta: MetaDto,
)

@Serializable
data class MetaDto(
    val total: Int,
    val page: Int,
    val limit: Int,
    val pages: Int,
)

@Serializable
data class UpcomingProductDto(
    val id: String,
    val name: String,
    val teaseImageUrl: String? = null,
    val scheduledAt: String,
    val category: String = "",
)

@Serializable
data class StoreDto(
    val id: String,
    val name: String,
    val address: String,
    val city: String,
    val country: String,
    val phones: List<String>,
    val whatsapp: String? = null,
    val hours: String,
    val closedOn: String? = null,
    val lat: Double,
    val lng: Double,
    val googleMapsUrl: String,
)

@Serializable
data class AuthRequest(@SerialName("idToken") val idToken: String)

@Serializable
data class AuthResponse(
    val accessToken: String,
    val refreshToken: String,
    val user: UserDto,
)

@Serializable
data class UserDto(
    val id: String,
    val name: String,
    val email: String,
    val avatar: String? = null,
    val phone: String? = null,
    val role: String = "CUSTOMER",
)

@Serializable
data class AppointmentRequest(
    val service: String,
    val date: String,
    val time: String,
    val store: String,
    val notes: String? = null,
)

@Serializable
data class AppointmentResponse(
    val success: Boolean,
    val message: String,
    val appointmentId: String? = null,
)

@Serializable
data class AppointmentDto(
    val id: String,
    val service: String,
    val date: String,
    @SerialName("timeSlot") val timeSlot: String,
    val status: String,
    val store: String,
    val notes: String? = null,
)

@Serializable
data class NotificationDto(
    val id: String,
    val title: String,
    val body: String,
    val imageUrl: String? = null,
    val ctaUrl: String? = null,
    val isRead: Boolean = false,
    val createdAt: String,
)

@Serializable
data class GenericResponse(val success: Boolean = true, val message: String = "")
