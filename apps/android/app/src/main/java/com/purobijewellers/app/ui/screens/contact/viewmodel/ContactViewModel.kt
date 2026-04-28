package com.purobijewellers.app.ui.screens.contact.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.purobijewellers.app.domain.repository.SupportRepository
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch
import javax.inject.Inject

data class ContactUiState(
    val name: String = "",
    val email: String = "",
    val message: String = "",
    val isSubmitting: Boolean = false,
    val successMessage: String? = null,
    val error: String? = null,
)

@HiltViewModel
class ContactViewModel @Inject constructor(
    private val supportRepository: SupportRepository,
) : ViewModel() {
    private val _state = MutableStateFlow(ContactUiState())
    val state: StateFlow<ContactUiState> = _state.asStateFlow()

    fun updateName(value: String) = _state.update { it.copy(name = value) }
    fun updateEmail(value: String) = _state.update { it.copy(email = value) }
    fun updateMessage(value: String) = _state.update { it.copy(message = value) }

    fun submit() {
        val current = _state.value
        if (current.name.isBlank() || current.email.isBlank() || current.message.isBlank()) {
            _state.update { it.copy(error = "Please complete all fields.") }
            return
        }

        viewModelScope.launch {
            _state.update { it.copy(isSubmitting = true, error = null, successMessage = null) }
            supportRepository.sendContactMessage(current.name, current.email, current.message)
                .onSuccess { message ->
                    _state.update { it.copy(isSubmitting = false, message = "", successMessage = message) }
                }
                .onFailure { error ->
                    _state.update { it.copy(isSubmitting = false, error = error.localizedMessage ?: "Unable to send message") }
                }
        }
    }
}