package com.purobijewellers.app.data.repository

import com.purobijewellers.app.data.remote.PurobiApiService
import com.purobijewellers.app.domain.model.Notification
import com.purobijewellers.app.domain.repository.NotificationRepository
import javax.inject.Inject

class NotificationRepositoryImpl @Inject constructor(
    private val api: PurobiApiService,
) : NotificationRepository {
    override suspend fun getMyNotifications(): Result<List<Notification>> = runCatching {
        api.getMyNotifications().map { dto ->
            Notification(
                id = dto.id,
                title = dto.title,
                body = dto.body,
                imageUrl = dto.imageUrl,
                ctaUrl = dto.ctaUrl,
                isRead = dto.isRead,
                createdAt = dto.createdAt,
            )
        }
    }
}