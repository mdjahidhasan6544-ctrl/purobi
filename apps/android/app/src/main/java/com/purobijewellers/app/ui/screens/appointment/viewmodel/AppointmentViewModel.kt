package com.purobijewellers.app.ui.screens.appointment.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.purobijewellers.app.domain.model.Appointment
import com.purobijewellers.app.domain.model.Store
import com.purobijewellers.app.domain.repository.AppointmentRepository
import com.purobijewellers.app.domain.repository.StoreRepository
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch
import javax.inject.Inject

data class AppointmentUiState(
    val isLoading: Boolean = true,
    val isSubmitting: Boolean = false,
    val stores: List<Store> = emptyList(),
    val appointments: List<Appointment> = emptyList(),
    val selectedService: String = "Personal Shopping",
    val selectedStore: String = "",
    val selectedDate: String = "",
    val selectedTime: String = "10:30 AM",
    val notes: String = "",
    val successMessage: String? = null,
    val error: String? = null,
)

@HiltViewModel
class AppointmentViewModel @Inject constructor(
    private val appointmentRepository: AppointmentRepository,
    private val storeRepository: StoreRepository,
) : ViewModel() {
    private val _state = MutableStateFlow(AppointmentUiState())
    val state: StateFlow<AppointmentUiState> = _state.asStateFlow()

    val services = listOf(
        "Personal Shopping",
        "Jewelry Consultation",
        "Custom Order",
        "Ring Sizing",
    )

    val timeSlots = listOf("10:30 AM", "11:30 AM", "12:30 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM")

    init {
        loadData()
    }

    private fun loadData() {
        viewModelScope.launch {
            val storesResult = storeRepository.getAllStores()
            val appointmentResult = appointmentRepository.getMyAppointments()
            val stores = storesResult.getOrDefault(emptyList())

            _state.update {
                it.copy(
                    isLoading = false,
                    stores = stores,
                    selectedStore = it.selectedStore.ifBlank { stores.firstOrNull()?.name.orEmpty() },
                    appointments = appointmentResult.getOrDefault(emptyList()),
                    error = storesResult.exceptionOrNull()?.localizedMessage ?: appointmentResult.exceptionOrNull()?.localizedMessage,
                )
            }
        }
    }

    fun updateService(value: String) = _state.update { it.copy(selectedService = value) }
    fun updateStore(value: String) = _state.update { it.copy(selectedStore = value) }
    fun updateDate(value: String) = _state.update { it.copy(selectedDate = value) }
    fun updateTime(value: String) = _state.update { it.copy(selectedTime = value) }
    fun updateNotes(value: String) = _state.update { it.copy(notes = value) }

    fun submit() {
        val current = _state.value
        if (current.selectedDate.isBlank() || current.selectedStore.isBlank()) {
            _state.update { it.copy(error = "Please choose a date and store.") }
            return
        }

        viewModelScope.launch {
            _state.update { it.copy(isSubmitting = true, error = null, successMessage = null) }
            appointmentRepository.bookAppointment(
                service = current.selectedService,
                date = current.selectedDate,
                time = current.selectedTime,
                store = current.selectedStore,
                notes = current.notes.takeIf { it.isNotBlank() },
            ).onSuccess { message ->
                _state.update { it.copy(isSubmitting = false, successMessage = message, notes = "") }
                loadData()
            }.onFailure { error ->
                _state.update { it.copy(isSubmitting = false, error = error.localizedMessage ?: "Failed to book appointment") }
            }
        }
    }
}