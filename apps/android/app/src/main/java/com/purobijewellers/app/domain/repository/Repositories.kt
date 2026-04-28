package com.purobijewellers.app.domain.repository

import com.purobijewellers.app.domain.model.Product
import com.purobijewellers.app.domain.model.Appointment
import com.purobijewellers.app.domain.model.Notification
import com.purobijewellers.app.domain.model.Store
import com.purobijewellers.app.domain.model.UpcomingProduct
import kotlinx.coroutines.flow.Flow

interface ProductRepository {
    suspend fun getProducts(
        category: String? = null,
        material: String? = null,
        minPrice: Long? = null,
        maxPrice: Long? = null,
        sortBy: String? = null,
        page: Int = 1,
        limit: Int = 20,
    ): Result<List<Product>>

    suspend fun getFeaturedProducts(): Result<List<Product>>
    suspend fun getUpcomingProducts(): Result<List<UpcomingProduct>>
    suspend fun getProductBySlug(slug: String): Result<Product>
    suspend fun notifyMeForProduct(productId: String): Result<Unit>
    fun getWishlistIds(): Flow<Set<String>>
    suspend fun toggleWishlist(productId: String)
}

interface StoreRepository {
    suspend fun getAllStores(): Result<List<Store>>
    suspend fun getNearestStore(lat: Double, lng: Double): Result<Store?>
}

interface AuthRepository {
    suspend fun signInWithGoogle(idToken: String): Result<com.purobijewellers.app.domain.model.User>
    suspend fun getMe(): Result<com.purobijewellers.app.domain.model.User>
    suspend fun getCachedUser(): com.purobijewellers.app.domain.model.User?
    suspend fun signOut()
    fun isLoggedIn(): Boolean
}

interface AppointmentRepository {
    suspend fun bookAppointment(
        service: String,
        date: String,
        time: String,
        store: String,
        notes: String? = null,
    ): Result<String>

    suspend fun getMyAppointments(): Result<List<Appointment>>
}

interface NotificationRepository {
    suspend fun getMyNotifications(): Result<List<Notification>>
}

interface SupportRepository {
    suspend fun sendContactMessage(name: String, email: String, message: String): Result<String>
}
