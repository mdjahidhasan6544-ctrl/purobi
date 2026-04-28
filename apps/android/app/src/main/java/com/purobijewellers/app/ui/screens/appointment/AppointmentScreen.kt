package com.purobijewellers.app.ui.screens.appointment

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ArrowBack
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.FilterChip
import androidx.compose.material3.FilterChipDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.material3.TopAppBarDefaults
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.hilt.navigation.compose.hiltViewModel
import com.purobijewellers.app.ui.screens.appointment.viewmodel.AppointmentViewModel
import com.purobijewellers.app.ui.theme.GoldLight
import com.purobijewellers.app.ui.theme.GoldMuted
import com.purobijewellers.app.ui.theme.GoldPrimary
import com.purobijewellers.app.ui.theme.Ivory
import com.purobijewellers.app.ui.theme.IvoryMuted
import com.purobijewellers.app.ui.theme.Obsidian
import com.purobijewellers.app.ui.theme.Surface

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun AppointmentScreen(
    onBack: () -> Unit,
    viewModel: AppointmentViewModel = hiltViewModel(),
) {
    val state by viewModel.state.collectAsState()

    Scaffold(
        containerColor = Obsidian,
        topBar = {
            TopAppBar(
                title = { Text("Appointments", color = GoldLight) },
                navigationIcon = {
                    IconButton(onClick = onBack) {
                        Icon(Icons.Filled.ArrowBack, contentDescription = "Back", tint = GoldPrimary)
                    }
                },
                colors = TopAppBarDefaults.topAppBarColors(containerColor = Surface),
            )
        },
    ) { padding ->
        if (state.isLoading) {
            Column(
                modifier = Modifier.fillMaxSize().padding(padding),
                verticalArrangement = Arrangement.Center,
                horizontalAlignment = Alignment.CenterHorizontally,
            ) {
                CircularProgressIndicator(color = GoldPrimary)
            }
        } else {
            LazyColumn(
                modifier = Modifier.fillMaxSize().padding(padding),
                contentPadding = PaddingValues(16.dp),
                verticalArrangement = Arrangement.spacedBy(16.dp),
            ) {
                item {
                    Card(colors = CardDefaults.cardColors(containerColor = Surface)) {
                        Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
                            Text("Book a visit", style = MaterialTheme.typography.headlineSmall, color = GoldLight)
                            Text("Reserve a private consultation with our jewelry specialists.", color = IvoryMuted)

                            Text("Service", color = GoldMuted, style = MaterialTheme.typography.labelLarge)
                            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                                viewModel.services.forEach { service ->
                                    FilterChip(
                                        selected = state.selectedService == service,
                                        onClick = { viewModel.updateService(service) },
                                        label = { Text(service) },
                                        colors = FilterChipDefaults.filterChipColors(
                                            selectedContainerColor = GoldPrimary,
                                            selectedLabelColor = Obsidian,
                                        ),
                                    )
                                }
                            }

                            OutlinedTextField(
                                value = state.selectedDate,
                                onValueChange = viewModel::updateDate,
                                label = { Text("Preferred date (YYYY-MM-DD)") },
                                modifier = Modifier.fillMaxWidth(),
                            )

                            OutlinedTextField(
                                value = state.selectedStore,
                                onValueChange = viewModel::updateStore,
                                label = { Text("Preferred store") },
                                modifier = Modifier.fillMaxWidth(),
                            )

                            Text("Time slot", color = GoldMuted, style = MaterialTheme.typography.labelLarge)
                            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                                viewModel.timeSlots.forEach { slot ->
                                    FilterChip(
                                        selected = state.selectedTime == slot,
                                        onClick = { viewModel.updateTime(slot) },
                                        label = { Text(slot) },
                                        colors = FilterChipDefaults.filterChipColors(
                                            selectedContainerColor = GoldPrimary,
                                            selectedLabelColor = Obsidian,
                                        ),
                                    )
                                }
                            }

                            OutlinedTextField(
                                value = state.notes,
                                onValueChange = viewModel::updateNotes,
                                label = { Text("Notes") },
                                modifier = Modifier.fillMaxWidth(),
                                minLines = 3,
                            )

                            state.error?.let { Text(it, color = MaterialTheme.colorScheme.error) }
                            state.successMessage?.let { Text(it, color = GoldPrimary) }

                            Button(
                                onClick = viewModel::submit,
                                modifier = Modifier.fillMaxWidth().height(50.dp),
                                colors = ButtonDefaults.buttonColors(containerColor = GoldPrimary, contentColor = Obsidian),
                                enabled = !state.isSubmitting,
                            ) {
                                if (state.isSubmitting) {
                                    CircularProgressIndicator(color = Obsidian)
                                } else {
                                    Text("Book Appointment")
                                }
                            }
                        }
                    }
                }

                item {
                    Text("My Appointments", style = MaterialTheme.typography.headlineSmall, color = GoldLight)
                }

                if (state.appointments.isEmpty()) {
                    item {
                        Text("No appointments yet.", color = IvoryMuted)
                    }
                } else {
                    items(state.appointments) { appointment ->
                        Card(colors = CardDefaults.cardColors(containerColor = Surface)) {
                            Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                                Text(appointment.service, color = Ivory, style = MaterialTheme.typography.titleMedium)
                                Text("${appointment.date} · ${appointment.timeSlot}", color = GoldPrimary)
                                Text(appointment.store, color = IvoryMuted)
                                Text("Status: ${appointment.status}", color = GoldMuted)
                            }
                        }
                    }
                }
            }
        }
    }
}