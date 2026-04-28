package com.purobijewellers.app.ui

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import com.purobijewellers.app.ui.navigation.PurobiNavHost
import com.purobijewellers.app.ui.navigation.Screen
import com.purobijewellers.app.ui.navigation.bottomNavItems
import com.purobijewellers.app.ui.theme.GoldPrimary
import com.purobijewellers.app.ui.theme.Obsidian
import com.purobijewellers.app.ui.theme.Surface

// Screens where bottom nav should be hidden
private val noBottomNavRoutes = setOf(
    Screen.Onboarding.route,
    Screen.SignIn.route,
    Screen.ProductDetail.route.substringBefore("{"),
    Screen.StoreLocator.route,
    Screen.Appointment.route,
    Screen.Contact.route,
    Screen.Notifications.route,
    Screen.Settings.route,
    Screen.MyOrders.route,
    Screen.Wishlist.route,
)

@Composable
fun PurobiJewellersApp() {
    val navController = rememberNavController()
    val navBackStack by navController.currentBackStackEntryAsState()
    val currentRoute = navBackStack?.destination?.route

    val showBottomBar = noBottomNavRoutes.none { currentRoute?.startsWith(it) == true }

    Scaffold(
        containerColor = Obsidian,
        bottomBar = {
            if (showBottomBar) {
                NavigationBar(
                    containerColor = Surface,
                    tonalElevation = androidx.compose.ui.unit.Dp.Hairline,
                ) {
                    bottomNavItems.forEach { item ->
                        val selected = currentRoute == item.screen.route
                        NavigationBarItem(
                            selected = selected,
                            onClick  = {
                                navController.navigate(item.screen.route) {
                                    popUpTo(navController.graph.startDestinationId) { saveState = true }
                                    launchSingleTop = true
                                    restoreState    = true
                                }
                            },
                            icon = {
                                Icon(
                                    imageVector = if (selected) item.selectedIcon else item.unselectedIcon,
                                    contentDescription = item.label,
                                )
                            },
                            label    = { Text(item.label, style = MaterialTheme.typography.labelSmall) },
                            colors   = NavigationBarItemDefaults.colors(
                                selectedIconColor   = GoldPrimary,
                                selectedTextColor   = GoldPrimary,
                                indicatorColor      = GoldPrimary.copy(alpha = 0.15f),
                                unselectedIconColor = androidx.compose.ui.graphics.Color(0xFF888888),
                                unselectedTextColor = androidx.compose.ui.graphics.Color(0xFF888888),
                            ),
                        )
                    }
                }
            }
        },
    ) { innerPadding ->
        Box(modifier = Modifier.padding(innerPadding)) {
            PurobiNavHost(navController = navController)
        }
    }
}
