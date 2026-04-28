package com.purobijewellers.app.ui.screens.orders

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ArrowBack
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.material3.TopAppBarDefaults
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.purobijewellers.app.ui.theme.GoldLight
import com.purobijewellers.app.ui.theme.GoldPrimary
import com.purobijewellers.app.ui.theme.IvoryMuted
import com.purobijewellers.app.ui.theme.Obsidian
import com.purobijewellers.app.ui.theme.Surface

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun OrdersScreen(onBack: () -> Unit) {
    Scaffold(
        containerColor = Obsidian,
        topBar = {
            TopAppBar(
                title = { Text("My Orders", color = GoldLight) },
                navigationIcon = {
                    IconButton(onClick = onBack) {
                        Icon(Icons.Filled.ArrowBack, contentDescription = "Back", tint = GoldPrimary)
                    }
                },
                colors = TopAppBarDefaults.topAppBarColors(containerColor = Surface),
            )
        },
    ) { padding ->
        Box(modifier = Modifier.fillMaxSize().padding(padding), contentAlignment = Alignment.Center) {
            Column(horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.spacedBy(12.dp)) {
                Text("No orders yet", color = GoldLight)
                Text("Your completed purchases and order milestones will appear here.", color = IvoryMuted)
                Button(onClick = onBack, colors = ButtonDefaults.buttonColors(containerColor = GoldPrimary, contentColor = Obsidian)) {
                    Text("Continue Browsing")
                }
            }
        }
    }
}