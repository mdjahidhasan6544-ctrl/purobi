package com.purobijewellers.app.data.repository

import com.purobijewellers.app.data.remote.PurobiApiService
import com.purobijewellers.app.domain.model.Store
import com.purobijewellers.app.domain.repository.StoreRepository
import javax.inject.Inject

class StoreRepositoryImpl @Inject constructor(private val api: PurobiApiService) : StoreRepository {

    override suspend fun getAllStores(): Result<List<Store>> = runCatching {
        api.getAllStores().map { dto ->
            Store(dto.id, dto.name, dto.address, dto.city, dto.country,
                  dto.phones, dto.whatsapp, dto.hours, dto.closedOn, dto.lat, dto.lng, dto.googleMapsUrl)
        }
    }

    override suspend fun getNearestStore(lat: Double, lng: Double): Result<Store?> = runCatching {
        api.getNearestStore(lat, lng)?.let { dto ->
            Store(dto.id, dto.name, dto.address, dto.city, dto.country,
                  dto.phones, dto.whatsapp, dto.hours, dto.closedOn, dto.lat, dto.lng, dto.googleMapsUrl)
        }
    }
}
