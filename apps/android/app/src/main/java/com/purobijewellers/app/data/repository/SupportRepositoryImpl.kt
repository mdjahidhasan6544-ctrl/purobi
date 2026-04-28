package com.purobijewellers.app.data.repository

import com.purobijewellers.app.data.remote.PurobiApiService
import com.purobijewellers.app.domain.repository.SupportRepository
import javax.inject.Inject

class SupportRepositoryImpl @Inject constructor(
    private val api: PurobiApiService,
) : SupportRepository {
    override suspend fun sendContactMessage(name: String, email: String, message: String): Result<String> = runCatching {
        val response = api.sendContactMessage(
            mapOf(
                "name" to name,
                "email" to email,
                "message" to message,
            ),
        )
        response.message.ifBlank { "Message sent successfully" }
    }
}