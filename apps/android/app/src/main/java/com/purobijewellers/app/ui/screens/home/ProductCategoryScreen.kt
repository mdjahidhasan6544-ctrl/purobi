package com.purobijewellers.app.ui.screens.home

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.grid.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ArrowBack
import androidx.compose.material.icons.filled.FilterList
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.hilt.navigation.compose.hiltViewModel
import com.purobijewellers.app.ui.components.ProductCard
import com.purobijewellers.app.ui.screens.home.viewmodel.HomeViewModel
import com.purobijewellers.app.ui.theme.*

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ProductCategoryScreen(
    category: String,
    onProductClick: (slug: String) -> Unit,
    onBack: () -> Unit,
    viewModel: HomeViewModel = hiltViewModel(),
) {
    val state by viewModel.state.collectAsState()

    LaunchedEffect(category) { viewModel.selectCategory(category) }

    Scaffold(
        containerColor = Obsidian,
        topBar = {
            TopAppBar(
                title = { Text(category, style = MaterialTheme.typography.headlineSmall, color = GoldLight) },
                navigationIcon = {
                    IconButton(onClick = onBack) {
                        Icon(Icons.Filled.ArrowBack, "Back", tint = GoldPrimary)
                    }
                },
                actions = {
                    IconButton(onClick = {}) {
                        Icon(Icons.Filled.FilterList, "Filter", tint = GoldPrimary)
                    }
                },
                colors = TopAppBarDefaults.topAppBarColors(containerColor = Surface),
            )
        },
    ) { padding ->
        if (state.isLoading) {
            Box(Modifier.fillMaxSize().background(Obsidian).padding(padding), contentAlignment = Alignment.Center) {
                CircularProgressIndicator(color = GoldPrimary)
            }
        } else {
            LazyVerticalGrid(
                columns = GridCells.Fixed(2),
                modifier = Modifier.fillMaxSize().background(Obsidian).padding(padding),
                contentPadding = PaddingValues(8.dp),
            ) {
                items(state.products) { product ->
                    ProductCard(
                        product         = product,
                        isWishlisted    = product.id in state.wishlistIds,
                        onCardClick     = { onProductClick(product.slug) },
                        onWishlistClick = { viewModel.toggleWishlist(product.id) },
                        modifier        = Modifier.padding(6.dp),
                    )
                }
            }
        }
    }
}
