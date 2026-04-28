package com.purobijewellers.app.ui.navigation

sealed class Screen(val route: String) {
    // Onboarding / Auth
    object Splash      : Screen("splash")
    object Onboarding  : Screen("onboarding")
    object SignIn      : Screen("sign_in")

    // Main bottom nav
    object Home        : Screen("home")
    object Necklace    : Screen("necklace")
    object Bangles     : Screen("bangles")
    object Earrings    : Screen("earrings")
    object Profile     : Screen("profile")

    // Detail screens
    object ProductDetail : Screen("product/{slug}") {
        fun createRoute(slug: String) = "product/$slug"
    }

    // Drawer screens
    object StoreLocator   : Screen("stores")
    object Appointment    : Screen("appointment")
    object Contact        : Screen("contact")
    object Notifications  : Screen("notifications")
    object Settings       : Screen("settings")
    object MyOrders       : Screen("my_orders")
    object Wishlist       : Screen("wishlist")
}
