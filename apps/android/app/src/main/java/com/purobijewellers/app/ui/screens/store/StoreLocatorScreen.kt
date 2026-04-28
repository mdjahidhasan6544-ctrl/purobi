package com.purobijewellers.app.ui.screens.store

import android.content.Intent
import android.net.Uri
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import androidx.hilt.navigation.compose.hiltViewModel
import com.purobijewellers.app.domain.model.Store
import com.purobijewellers.app.ui.screens.store.viewmodel.StoreViewModel
import com.purobijewellers.app.ui.theme.*

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun StoreLocatorScreen(
    onBack: () -> Unit,
    viewModel: StoreViewModel = hiltViewModel(),
) {
    val state by viewModel.state.collectAsState()
    val context = LocalContext.current

    Scaffold(
        containerColor = Obsidian,
        topBar = {
            TopAppBar(
                title = { Text("Our Stores", style = MaterialTheme.typography.headlineSmall, color = GoldLight) },
                navigationIcon = {
                    IconButton(onClick = onBack) { Icon(Icons.Filled.ArrowBack, "Back", tint = GoldPrimary) }
                },
                colors = TopAppBarDefaults.topAppBarColors(containerColor = Surface),
            )
        },
    ) { padding ->
        Column(modifier = Modifier.fillMaxSize().padding(padding)) {
            // Country filter
            Row(
                modifier = Modifier.fillMaxWidth().padding(16.dp),
                horizontalArrangement = Arrangement.spacedBy(8.dp),
            ) {
                listOf("All", "Bangladesh", "Canada").forEach { country ->
                    FilterChip(
                        selected = state.countryFilter == country,
                        onClick  = { viewModel.setCountryFilter(country) },
                        label    = {
                            val flag = when (country) { "Bangladesh" -> "🇧🇩 " ; "Canada" -> "🇨🇦 "; else -> "" }
                            Text("$flag$country", style = MaterialTheme.typography.labelLarge)
                        },
                        colors = FilterChipDefaults.filterChipColors(
                            selectedContainerColor = GoldPrimary,
                            selectedLabelColor     = Obsidian,
                            containerColor         = Surface,
                            labelColor             = GoldMuted,
                        ),
                    )
                }
            }

            if (state.isLoading) {
                Box(Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                    CircularProgressIndicator(color = GoldPrimary)
                }
            } else {
                LazyColumn(
                    contentPadding = PaddingValues(16.dp),
                    verticalArrangement = Arrangement.spacedBy(12.dp),
                ) {
                    items(viewModel.filteredStores) { store ->
                        StoreCard(
                            store    = store,
                            onDial   = { phone ->
                                val intent = Intent(Intent.ACTION_DIAL, Uri.parse("tel:$phone"))
                                context.startActivity(intent)
                            },
                            onMap    = {
                                val intent = Intent(Intent.ACTION_VIEW, Uri.parse(store.googleMapsUrl))
                                context.startActivity(intent)
                            },
                            onWhatsApp = { wa ->
                                val intent = Intent(Intent.ACTION_VIEW, Uri.parse("https://wa.me/${wa.replace("+", "")}"))
                                context.startActivity(intent)
                            },
                        )
                    }
                }
            }
        }
    }
}

@Composable
private fun StoreCard(
    store: Store,
    onDial: (String) -> Unit,
    onMap: () -> Unit,
    onWhatsApp: (String) -> Unit,
) {
    Card(
        shape  = MaterialTheme.shapes.large,
        colors = CardDefaults.cardColors(containerColor = Surface),
    ) {
        Column(modifier = Modifier.padding(16.dp)) {
            // Header
            Row(verticalAlignment = Alignment.CenterVertically) {
                val flag = if (store.country == "Canada") "🇨🇦" else "🇧🇩"
                Text(flag, style = MaterialTheme.typography.titleLarge)
                Spacer(Modifier.width(8.dp))
                Text(store.name, style = MaterialTheme.typography.titleMedium, color = GoldLight)
            }
            Spacer(Modifier.height(8.dp))

            // Address
            Row(verticalAlignment = Alignment.Top, horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                Icon(Icons.Filled.LocationOn, null, tint = GoldPrimary, modifier = Modifier.size(16.dp))
                Text(store.address, style = MaterialTheme.typography.bodySmall, color = IvoryMuted)
            }
            Spacer(Modifier.height(6.dp))

            // Hours
            Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                Icon(Icons.Filled.AccessTime, null, tint = GoldPrimary, modifier = Modifier.size(16.dp))
                Column {
                    Text(store.hours, style = MaterialTheme.typography.bodySmall, color = IvoryMuted)
                    store.closedOn?.let {
                        Text("Closed on $it", style = MaterialTheme.typography.labelSmall, color = ErrorRed)
                    }
                }
            }
            Spacer(Modifier.height(12.dp))
            Divider(color = Border)
            Spacer(Modifier.height(12.dp))

            // Action buttons
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                store.phones.firstOrNull()?.let { phone ->
                    OutlinedButton(
                        onClick  = { onDial(phone) },
                        modifier = Modifier.weight(1f).height(36.dp),
                        border   = BorderStroke(1.dp, GoldPrimary),
                        colors   = ButtonDefaults.outlinedButtonColors(contentColor = GoldPrimary),
                        shape    = MaterialTheme.shapes.small,
                        contentPadding = PaddingValues(horizontal = 8.dp),
                    ) {
                        Icon(Icons.Filled.Phone, null, modifier = Modifier.size(14.dp))
                        Spacer(Modifier.width(4.dp))
                        Text("Call", style = MaterialTheme.typography.labelSmall)
                    }
                }
                store.whatsapp?.let { wa ->
                    OutlinedButton(
                        onClick  = { onWhatsApp(wa) },
                        modifier = Modifier.weight(1f).height(36.dp),
                        border   = BorderStroke(1.dp, SuccessGreen),
                        colors   = ButtonDefaults.outlinedButtonColors(contentColor = SuccessGreen),
                        shape    = MaterialTheme.shapes.small,
                        contentPadding = PaddingValues(horizontal = 8.dp),
                    ) {
                        Text("💬 WhatsApp", style = MaterialTheme.typography.labelSmall)
                    }
                }
                Button(
                    onClick  = onMap,
                    modifier = Modifier.weight(1f).height(36.dp),
                    colors   = ButtonDefaults.buttonColors(containerColor = GoldPrimary, contentColor = Obsidian),
                    shape    = MaterialTheme.shapes.small,
                    contentPadding = PaddingValues(horizontal = 8.dp),
                ) {
                    Icon(Icons.Filled.Map, null, modifier = Modifier.size(14.dp))
                    Spacer(Modifier.width(4.dp))
                    Text("Maps", style = MaterialTheme.typography.labelSmall)
                }
            }
        }
    }
}
