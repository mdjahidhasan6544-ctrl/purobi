package com.purobijewellers.app.data.remote

import com.purobijewellers.app.data.remote.dto.*
import retrofit2.http.*

interface PurobiApiService {

    // — Products —
    @GET("products")
    suspend fun getProducts(
        @Query("category") category: String? = null,
        @Query("material") material: String? = null,
        @Query("minPrice") minPrice: Long? = null,
        @Query("maxPrice") maxPrice: Long? = null,
        @Query("sortBy") sortBy: String? = null,
        @Query("order") order: String? = null,
        @Query("page") page: Int = 1,
        @Query("limit") limit: Int = 20,
    ): ProductListResponse

    @GET("products/featured")
    suspend fun getFeaturedProducts(): List<ProductDto>

    @GET("products/upcoming")
    suspend fun getUpcomingProducts(): List<UpcomingProductDto>

    @GET("products/{slug}")
    suspend fun getProductBySlug(@Path("slug") slug: String): ProductDto

    @POST("products/{id}/notify-me")
    suspend fun notifyMe(@Path("id") productId: String): GenericResponse

    // — Stores —
    @GET("stores")
    suspend fun getAllStores(): List<StoreDto>

    @GET("stores/nearest")
    suspend fun getNearestStore(
        @Query("lat") lat: Double,
        @Query("lng") lng: Double,
    ): StoreDto?

    // — Auth —
    @POST("auth/google")
    suspend fun signInWithGoogle(@Body body: AuthRequest): AuthResponse

    @GET("auth/me")
    suspend fun getMe(): UserDto

    @POST("auth/logout")
    suspend fun logout(): GenericResponse

    // — Appointments —
    @POST("appointments")
    suspend fun bookAppointment(@Body body: AppointmentRequest): AppointmentResponse

    @GET("appointments/mine")
    suspend fun getMyAppointments(): List<AppointmentDto>

    // — Contact —
    @POST("contact")
    suspend fun sendContactMessage(@Body body: Map<String, String>): GenericResponse

    // — Notifications —
    @GET("notifications/me")
    suspend fun getMyNotifications(): List<NotificationDto>
}
