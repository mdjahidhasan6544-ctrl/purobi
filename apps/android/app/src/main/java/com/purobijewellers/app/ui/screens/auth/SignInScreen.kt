package com.purobijewellers.app.ui.screens.auth

import android.app.Activity
import android.content.Context
import android.content.ContextWrapper
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.platform.LocalContext
import androidx.credentials.CredentialManager
import androidx.credentials.CustomCredential
import androidx.credentials.GetCredentialRequest
import androidx.hilt.navigation.compose.hiltViewModel
import com.google.android.libraries.identity.googleid.GetGoogleIdOption
import com.google.android.libraries.identity.googleid.GoogleIdTokenCredential
import com.purobijewellers.app.BuildConfig
import com.purobijewellers.app.ui.theme.*
import com.purobijewellers.app.ui.screens.auth.viewmodel.AuthViewModel
import com.purobijewellers.app.ui.screens.auth.viewmodel.AuthUiState
import kotlinx.coroutines.launch

private tailrec fun Context.findActivity(): Activity? = when (this) {
    is Activity -> this
    is ContextWrapper -> baseContext.findActivity()
    else -> null
}

@Composable
fun SignInScreen(
    onSignInSuccess: () -> Unit,
    onBack: () -> Unit,
    viewModel: AuthViewModel = hiltViewModel(),
) {
    val uiState by viewModel.uiState.collectAsState()
    val context = LocalContext.current
    val credentialManager = remember(context) { CredentialManager.create(context) }
    val coroutineScope = rememberCoroutineScope()

    LaunchedEffect(uiState) {
        if (uiState is AuthUiState.Success) onSignInSuccess()
    }

    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(Brush.verticalGradient(listOf(Obsidian, Surface))),
        contentAlignment = Alignment.Center,
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(32.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
        ) {
            // Logo / brand mark
            Text("💎", style = MaterialTheme.typography.displayMedium)
            Spacer(Modifier.height(16.dp))
            Text(
                text  = "Purobi Jewellers",
                style = MaterialTheme.typography.headlineMedium,
                color = GoldLight,
            )
            Text(
                text  = "Crafted in Gold, Worn with Soul",
                style = MaterialTheme.typography.bodyMedium,
                color = GoldMuted,
                textAlign = TextAlign.Center,
            )
            Spacer(Modifier.height(56.dp))

            // Google Sign-In button
            OutlinedButton(
                onClick  = {
                    val activity = context.findActivity()
                    if (activity == null) {
                        viewModel.onSignInError("Unable to launch Google Sign-In on this screen.")
                    } else {
                        coroutineScope.launch {
                            try {
                                val googleIdOption = GetGoogleIdOption.Builder()
                                    .setServerClientId(BuildConfig.GOOGLE_WEB_CLIENT_ID)
                                    .setFilterByAuthorizedAccounts(false)
                                    .setAutoSelectEnabled(false)
                                    .build()

                                val request = GetCredentialRequest.Builder()
                                    .addCredentialOption(googleIdOption)
                                    .build()

                                val result = credentialManager.getCredential(
                                    context = activity,
                                    request = request,
                                )

                                val credential = result.credential
                                if (
                                    credential is CustomCredential &&
                                    credential.type == GoogleIdTokenCredential.TYPE_GOOGLE_ID_TOKEN_CREDENTIAL
                                ) {
                                    val googleCredential = GoogleIdTokenCredential.createFrom(credential.data)
                                    viewModel.onGoogleIdTokenReceived(googleCredential.idToken)
                                } else {
                                    viewModel.onSignInError("Google Sign-In credential was not returned.")
                                }
                            } catch (error: Exception) {
                                viewModel.onSignInError(error.localizedMessage ?: "Google Sign-In failed")
                            }
                        }
                    }
                },
                modifier = Modifier.fillMaxWidth().height(52.dp),
                border   = BorderStroke(1.dp, GoldPrimary),
                colors   = ButtonDefaults.outlinedButtonColors(contentColor = Ivory),
                shape    = MaterialTheme.shapes.medium,
                enabled  = uiState !is AuthUiState.Loading,
            ) {
                if (uiState is AuthUiState.Loading) {
                    CircularProgressIndicator(
                        modifier = Modifier.size(20.dp),
                        color    = GoldPrimary,
                        strokeWidth = 2.dp,
                    )
                } else {
                    Text("🔵  Continue with Google", style = MaterialTheme.typography.titleMedium)
                }
            }

            Spacer(Modifier.height(24.dp))

            // Error state
            if (uiState is AuthUiState.Error) {
                Card(
                    colors = CardDefaults.cardColors(containerColor = ErrorRed.copy(alpha = 0.15f)),
                    shape  = MaterialTheme.shapes.small,
                ) {
                    Text(
                        text     = (uiState as AuthUiState.Error).message,
                        modifier = Modifier.padding(12.dp),
                        color    = ErrorRed,
                        style    = MaterialTheme.typography.bodySmall,
                    )
                }
            }

            Spacer(Modifier.height(32.dp))
            TextButton(onClick = onBack) {
                Text("Continue as Guest", color = GoldMuted)
            }
        }
    }
}
