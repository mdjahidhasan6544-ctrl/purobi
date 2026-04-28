package com.purobijewellers.app.data.repository

import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.stringPreferencesKey
import com.purobijewellers.app.data.remote.PurobiApiService
import com.purobijewellers.app.data.remote.dto.AuthRequest
import com.purobijewellers.app.domain.model.User
import com.purobijewellers.app.domain.repository.AuthRepository
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.runBlocking
import javax.inject.Inject

class AuthRepositoryImpl @Inject constructor(
    private val api: PurobiApiService,
    private val dataStore: DataStore<Preferences>,
) : AuthRepository {

    companion object {
        val ACCESS_TOKEN_KEY  = stringPreferencesKey("access_token")
        val REFRESH_TOKEN_KEY = stringPreferencesKey("refresh_token")
        val USER_ID_KEY       = stringPreferencesKey("user_id")
        val USER_NAME_KEY     = stringPreferencesKey("user_name")
        val USER_EMAIL_KEY    = stringPreferencesKey("user_email")
        val USER_AVATAR_KEY   = stringPreferencesKey("user_avatar")
    }

    override suspend fun signInWithGoogle(idToken: String): Result<User> = runCatching {
        val response = api.signInWithGoogle(AuthRequest(idToken))
        dataStore.edit { prefs ->
            prefs[ACCESS_TOKEN_KEY]  = response.accessToken
            prefs[REFRESH_TOKEN_KEY] = response.refreshToken
            prefs[USER_ID_KEY]       = response.user.id
            prefs[USER_NAME_KEY]     = response.user.name
            prefs[USER_EMAIL_KEY]    = response.user.email
            prefs[USER_AVATAR_KEY]   = response.user.avatar ?: ""
        }
        User(
            response.user.id,
            response.user.name,
            response.user.email,
            response.user.avatar,
            response.user.phone,
            response.user.role,
        )
    }

    override suspend fun getMe(): Result<User> = runCatching {
        val dto = api.getMe()
        dataStore.edit { prefs ->
            prefs[USER_ID_KEY]     = dto.id
            prefs[USER_NAME_KEY]   = dto.name
            prefs[USER_EMAIL_KEY]  = dto.email
            prefs[USER_AVATAR_KEY] = dto.avatar ?: ""
        }
        User(dto.id, dto.name, dto.email, dto.avatar, dto.phone, dto.role)
    }

    override suspend fun getCachedUser(): User? {
        val prefs = dataStore.data.first()
        val id = prefs[USER_ID_KEY] ?: return null
        val name = prefs[USER_NAME_KEY] ?: return null
        val email = prefs[USER_EMAIL_KEY] ?: return null
        val avatar = prefs[USER_AVATAR_KEY]?.takeIf { it.isNotBlank() }
        return User(id = id, name = name, email = email, avatar = avatar, phone = null)
    }

    override suspend fun signOut() {
        runCatching { api.logout() }
        dataStore.edit { prefs -> prefs.clear() }
    }

    override fun isLoggedIn(): Boolean {
        return runBlocking {
            dataStore.data.first()[ACCESS_TOKEN_KEY]?.isNotBlank() == true
        }
    }

    suspend fun getAccessToken(): String? =
        dataStore.data.first()[ACCESS_TOKEN_KEY]
}
