package com.purobijewellers.app.di

import com.purobijewellers.app.data.repository.AppointmentRepositoryImpl
import com.purobijewellers.app.data.repository.AuthRepositoryImpl
import com.purobijewellers.app.data.repository.NotificationRepositoryImpl
import com.purobijewellers.app.data.repository.ProductRepositoryImpl
import com.purobijewellers.app.data.repository.StoreRepositoryImpl
import com.purobijewellers.app.data.repository.SupportRepositoryImpl
import com.purobijewellers.app.domain.repository.AppointmentRepository
import com.purobijewellers.app.domain.repository.AuthRepository
import com.purobijewellers.app.domain.repository.NotificationRepository
import com.purobijewellers.app.domain.repository.ProductRepository
import com.purobijewellers.app.domain.repository.StoreRepository
import com.purobijewellers.app.domain.repository.SupportRepository
import dagger.Binds
import dagger.Module
import dagger.hilt.InstallIn
import dagger.hilt.components.SingletonComponent
import javax.inject.Singleton

@Module
@InstallIn(SingletonComponent::class)
abstract class RepositoryModule {

    @Binds @Singleton
    abstract fun bindProductRepository(impl: ProductRepositoryImpl): ProductRepository

    @Binds @Singleton
    abstract fun bindStoreRepository(impl: StoreRepositoryImpl): StoreRepository

    @Binds @Singleton
    abstract fun bindAuthRepository(impl: AuthRepositoryImpl): AuthRepository

    @Binds @Singleton
    abstract fun bindAppointmentRepository(impl: AppointmentRepositoryImpl): AppointmentRepository

    @Binds @Singleton
    abstract fun bindNotificationRepository(impl: NotificationRepositoryImpl): NotificationRepository

    @Binds @Singleton
    abstract fun bindSupportRepository(impl: SupportRepositoryImpl): SupportRepository
}
