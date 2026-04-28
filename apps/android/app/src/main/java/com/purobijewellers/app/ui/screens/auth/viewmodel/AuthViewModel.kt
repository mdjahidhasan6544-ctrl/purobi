package com.purobijewellers.app.ui.screens.auth.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.purobijewellers.app.domain.model.User
import com.purobijewellers.app.domain.repository.AuthRepository
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch
import javax.inject.Inject

sealed class AuthUiState {
    object Idle    : AuthUiState()
    object Loading : AuthUiState()
    data class Success(val name: String) : AuthUiState()
    data class Error(val message: String) : AuthUiState()
}

@HiltViewModel
class AuthViewModel @Inject constructor(
    private val authRepository: AuthRepository,
) : ViewModel() {

    private val _uiState = MutableStateFlow<AuthUiState>(AuthUiState.Idle)
    val uiState: StateFlow<AuthUiState> = _uiState
    private val _currentUser = MutableStateFlow<User?>(null)
    val currentUser = _currentUser.asStateFlow()

    init {
        restoreSession()
    }

    private fun restoreSession() {
        viewModelScope.launch {
            _currentUser.value = authRepository.getCachedUser()
            if (authRepository.isLoggedIn()) {
                authRepository.getMe().onSuccess { user ->
                    _currentUser.value = user
                }
            }
        }
    }

    /** Called after Google Credential Manager returns an idToken */
    fun onGoogleIdTokenReceived(idToken: String) {
        _uiState.value = AuthUiState.Loading
        viewModelScope.launch {
            authRepository.signInWithGoogle(idToken)
                .onSuccess { user ->
                    _currentUser.value = user
                    _uiState.value = AuthUiState.Success(user.name)
                }
                .onFailure { e  -> _uiState.value = AuthUiState.Error(e.localizedMessage ?: "Sign-in failed") }
        }
    }

    fun onSignInError(message: String) {
        _uiState.value = AuthUiState.Error(message)
    }

    fun signOut() {
        viewModelScope.launch {
            authRepository.signOut()
            _currentUser.value = null
            _uiState.value = AuthUiState.Idle
        }
    }
}
