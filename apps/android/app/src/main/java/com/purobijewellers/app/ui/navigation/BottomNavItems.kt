package com.purobijewellers.app.ui.navigation

import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material.icons.outlined.*
import androidx.compose.ui.graphics.vector.ImageVector

data class BottomNavItem(
    val screen: Screen,
    val label: String,
    val selectedIcon: ImageVector,
    val unselectedIcon: ImageVector,
)

val bottomNavItems = listOf(
    BottomNavItem(Screen.Home,     "Home",     Icons.Filled.Home,          Icons.Outlined.Home),
    BottomNavItem(Screen.Necklace, "Necklace", Icons.Filled.Spa,           Icons.Outlined.Spa),
    BottomNavItem(Screen.Bangles,  "Bangles",  Icons.Filled.AutoAwesome,   Icons.Outlined.AutoAwesome),
    BottomNavItem(Screen.Earrings, "Earrings", Icons.Filled.Stars,         Icons.Outlined.Stars),
    BottomNavItem(Screen.Profile,  "Profile",  Icons.Filled.Person,        Icons.Outlined.Person),
)
