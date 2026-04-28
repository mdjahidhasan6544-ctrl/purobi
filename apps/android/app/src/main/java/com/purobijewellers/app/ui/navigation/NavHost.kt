package com.purobijewellers.app.ui.navigation

import androidx.compose.runtime.Composable
import androidx.navigation.NavHostController
import androidx.navigation.NavType
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.navArgument
import com.purobijewellers.app.ui.screens.appointment.AppointmentScreen
import com.purobijewellers.app.ui.screens.auth.OnboardingScreen
import com.purobijewellers.app.ui.screens.auth.SignInScreen
import com.purobijewellers.app.ui.screens.contact.ContactScreen
import com.purobijewellers.app.ui.screens.home.HomeScreen
import com.purobijewellers.app.ui.screens.home.ProductCategoryScreen
import com.purobijewellers.app.ui.screens.notifications.NotificationsScreen
import com.purobijewellers.app.ui.screens.orders.OrdersScreen
import com.purobijewellers.app.ui.screens.product.ProductDetailScreen
import com.purobijewellers.app.ui.screens.profile.ProfileScreen
import com.purobijewellers.app.ui.screens.settings.SettingsScreen
import com.purobijewellers.app.ui.screens.store.StoreLocatorScreen
import com.purobijewellers.app.ui.screens.wishlist.WishlistScreen

@Composable
fun PurobiNavHost(navController: NavHostController) {
    NavHost(
        navController   = navController,
        startDestination = Screen.Onboarding.route,
    ) {
        composable(Screen.Onboarding.route) {
            OnboardingScreen(
                onSkip    = { navController.navigate(Screen.Home.route) { popUpTo(Screen.Onboarding.route) { inclusive = true } } },
                onSignIn  = { navController.navigate(Screen.SignIn.route) },
            )
        }
        composable(Screen.SignIn.route) {
            SignInScreen(
                onSignInSuccess = { navController.navigate(Screen.Home.route) { popUpTo(Screen.Onboarding.route) { inclusive = true } } },
                onBack = { navController.popBackStack() },
            )
        }
        composable(Screen.Home.route) {
            HomeScreen(
                onProductClick = { slug -> navController.navigate(Screen.ProductDetail.createRoute(slug)) },
                onStoreClick   = { navController.navigate(Screen.StoreLocator.route) },
            )
        }
        composable(Screen.Necklace.route) {
            ProductCategoryScreen(
                category       = "Necklace",
                onProductClick = { slug -> navController.navigate(Screen.ProductDetail.createRoute(slug)) },
                onBack         = { navController.popBackStack() },
            )
        }
        composable(Screen.Bangles.route) {
            ProductCategoryScreen(
                category       = "Bangles",
                onProductClick = { slug -> navController.navigate(Screen.ProductDetail.createRoute(slug)) },
                onBack         = { navController.popBackStack() },
            )
        }
        composable(Screen.Earrings.route) {
            ProductCategoryScreen(
                category       = "Earrings",
                onProductClick = { slug -> navController.navigate(Screen.ProductDetail.createRoute(slug)) },
                onBack         = { navController.popBackStack() },
            )
        }
        composable(Screen.Profile.route) {
            ProfileScreen(navController = navController)
        }
        composable(
            route     = Screen.ProductDetail.route,
            arguments = listOf(navArgument("slug") { type = NavType.StringType }),
        ) { backStackEntry ->
            ProductDetailScreen(
                slug   = backStackEntry.arguments?.getString("slug") ?: "",
                onBack = { navController.popBackStack() },
                onBookAppointment = { navController.navigate(Screen.Appointment.route) },
            )
        }
        composable(Screen.StoreLocator.route) {
            StoreLocatorScreen(onBack = { navController.popBackStack() })
        }
        composable(Screen.Appointment.route) {
            AppointmentScreen(onBack = { navController.popBackStack() })
        }
        composable(Screen.Contact.route) {
            ContactScreen(onBack = { navController.popBackStack() })
        }
        composable(Screen.Notifications.route) {
            NotificationsScreen(onBack = { navController.popBackStack() })
        }
        composable(Screen.Settings.route) {
            SettingsScreen(onBack = { navController.popBackStack() })
        }
        composable(Screen.MyOrders.route) {
            OrdersScreen(onBack = { navController.popBackStack() })
        }
        composable(Screen.Wishlist.route) {
            WishlistScreen(
                onBack = { navController.popBackStack() },
                onProductClick = { slug -> navController.navigate(Screen.ProductDetail.createRoute(slug)) },
            )
        }
    }
}
