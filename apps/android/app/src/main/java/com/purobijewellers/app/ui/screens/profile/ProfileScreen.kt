package com.purobijewellers.app.ui.screens.profile

import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material.icons.outlined.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.unit.dp
import androidx.hilt.navigation.compose.hiltViewModel
import androidx.navigation.NavController
import com.purobijewellers.app.ui.navigation.Screen
import com.purobijewellers.app.ui.screens.auth.viewmodel.AuthViewModel
import com.purobijewellers.app.ui.theme.*

@Composable
fun ProfileScreen(
    navController: NavController,
    authViewModel: AuthViewModel = hiltViewModel(),
) {
    val uiState by authViewModel.uiState.collectAsState()
    val currentUser by authViewModel.currentUser.collectAsState()

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(Obsidian)
            .verticalScroll(rememberScrollState()),
    ) {
        // Header
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(200.dp)
                .background(androidx.compose.ui.graphics.Brush.verticalGradient(listOf(Surface, Obsidian))),
            contentAlignment = Alignment.Center,
        ) {
            Column(horizontalAlignment = Alignment.CenterHorizontally) {
                // Avatar
                Box(
                    modifier = Modifier
                        .size(80.dp)
                        .clip(CircleShape)
                        .background(GoldPrimary.copy(alpha = 0.2f))
                        .border(2.dp, GoldPrimary, CircleShape),
                    contentAlignment = Alignment.Center,
                ) {
                    Icon(Icons.Filled.Person, null, tint = GoldPrimary, modifier = Modifier.size(40.dp))
                }
                Spacer(Modifier.height(12.dp))
                Text(currentUser?.name ?: "My Account", style = MaterialTheme.typography.headlineSmall, color = GoldLight)
                Text(
                    currentUser?.email ?: "Sign in to access your orders & wishlist",
                    style = MaterialTheme.typography.bodySmall,
                    color = IvoryMuted,
                )
            }
        }

        Spacer(Modifier.height(8.dp))

        if (currentUser == null) {
            Card(
                modifier = Modifier.fillMaxWidth().padding(16.dp),
                colors   = CardDefaults.cardColors(containerColor = Surface),
                shape    = MaterialTheme.shapes.large,
            ) {
                Column(modifier = Modifier.padding(16.dp)) {
                    Button(
                        onClick  = { navController.navigate(Screen.SignIn.route) },
                        modifier = Modifier.fillMaxWidth().height(52.dp),
                        colors   = ButtonDefaults.buttonColors(containerColor = GoldPrimary, contentColor = Obsidian),
                        shape    = MaterialTheme.shapes.medium,
                    ) {
                        Text("Sign In / Register", style = MaterialTheme.typography.titleMedium)
                    }
                }
            }
        } else {
            Card(
                modifier = Modifier.fillMaxWidth().padding(16.dp),
                colors   = CardDefaults.cardColors(containerColor = Surface),
                shape    = MaterialTheme.shapes.large,
            ) {
                Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
                    Text(
                        text = "Signed in as ${currentUser?.name}",
                        style = MaterialTheme.typography.titleMedium,
                        color = Ivory,
                    )
                    OutlinedButton(
                        onClick = { authViewModel.signOut() },
                        modifier = Modifier.fillMaxWidth(),
                        border = BorderStroke(1.dp, GoldPrimary),
                    ) {
                        Text("Sign Out", color = GoldPrimary)
                    }
                }
            }
        }

        // Menu items
        ProfileSection(title = "My Activity") {
            ProfileMenuItem(icon = Icons.Outlined.ShoppingBag, label = "My Orders") { navController.navigate(Screen.MyOrders.route) }
            ProfileMenuItem(icon = Icons.Outlined.FavoriteBorder, label = "Wishlist") { navController.navigate(Screen.Wishlist.route) }
            ProfileMenuItem(icon = Icons.Outlined.CalendarToday, label = "My Appointments") { navController.navigate(Screen.Appointment.route) }
            ProfileMenuItem(icon = Icons.Outlined.Notifications, label = "Notifications") { navController.navigate(Screen.Notifications.route) }
        }

        ProfileSection(title = "Explore") {
            ProfileMenuItem(icon = Icons.Outlined.LocationOn, label = "Store Locations") { navController.navigate(Screen.StoreLocator.route) }
            ProfileMenuItem(icon = Icons.Outlined.Phone, label = "Contact Us") { navController.navigate(Screen.Contact.route) }
        }

        ProfileSection(title = "Preferences") {
            ProfileMenuItem(icon = Icons.Outlined.Settings, label = "Settings") { navController.navigate(Screen.Settings.route) }
            ProfileMenuItem(icon = Icons.Outlined.Info, label = "About Purobi Jewellers") {}
        }

        Spacer(Modifier.height(24.dp))

        // Version
        Text(
            text     = "Purobi Jewellers v1.0.0",
            style    = MaterialTheme.typography.labelSmall,
            color    = IvoryMuted.copy(0.5f),
            modifier = Modifier.align(Alignment.CenterHorizontally),
        )
        Spacer(Modifier.height(80.dp))
    }
}

@Composable
private fun ProfileSection(title: String, content: @Composable ColumnScope.() -> Unit) {
    Column(modifier = Modifier.padding(horizontal = 16.dp, vertical = 8.dp)) {
        Text(title, style = MaterialTheme.typography.labelLarge, color = GoldMuted, modifier = Modifier.padding(bottom = 8.dp))
        Card(
            colors = CardDefaults.cardColors(containerColor = Surface),
            shape  = MaterialTheme.shapes.large,
        ) {
            Column(content = content)
        }
    }
}

@Composable
private fun ProfileMenuItem(icon: ImageVector, label: String, onClick: () -> Unit) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .clickable(onClick = onClick)
            .padding(16.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(12.dp),
    ) {
        Icon(icon, null, tint = GoldPrimary, modifier = Modifier.size(20.dp))
        Text(label, style = MaterialTheme.typography.bodyLarge, color = Ivory, modifier = Modifier.weight(1f))
        Icon(Icons.Filled.ChevronRight, null, tint = IvoryMuted, modifier = Modifier.size(18.dp))
    }
    Divider(color = Border, thickness = 0.5.dp, modifier = Modifier.padding(start = 48.dp))
}
