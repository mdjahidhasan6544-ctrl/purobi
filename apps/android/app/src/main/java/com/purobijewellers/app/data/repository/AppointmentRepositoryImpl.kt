package com.purobijewellers.app.data.repository

import com.purobijewellers.app.data.remote.PurobiApiService
import com.purobijewellers.app.data.remote.dto.AppointmentRequest
import com.purobijewellers.app.domain.model.Appointment
import com.purobijewellers.app.domain.repository.AppointmentRepository
import javax.inject.Inject

class AppointmentRepositoryImpl @Inject constructor(
    private val api: PurobiApiService,
) : AppointmentRepository {

    override suspend fun bookAppointment(
        service: String,
        date: String,
        time: String,
        store: String,
        notes: String?,
    ): Result<String> = runCatching {
        val response = api.bookAppointment(
            AppointmentRequest(
                service = service,
                date = date,
                time = time,
                store = store,
                notes = notes,
            ),
        )
        response.message.ifBlank { "Appointment booked successfully" }
    }

    override suspend fun getMyAppointments(): Result<List<Appointment>> = runCatching {
        api.getMyAppointments().map { dto ->
            Appointment(
                id = dto.id,
                service = dto.service,
                date = dto.date,
                timeSlot = dto.timeSlot,
                status = dto.status,
                store = dto.store,
                notes = dto.notes,
            )
        }
    }
}