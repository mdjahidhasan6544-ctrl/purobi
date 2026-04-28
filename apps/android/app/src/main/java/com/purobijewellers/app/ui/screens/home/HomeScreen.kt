package com.purobijewellers.app.ui.screens.home

import androidx.compose.foundation.*
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.grid.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.blur
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.hilt.navigation.compose.hiltViewModel
import coil3.compose.AsyncImage
import com.purobijewellers.app.domain.model.Product
import com.purobijewellers.app.domain.model.UpcomingProduct
import com.purobijewellers.app.ui.components.CountdownTimer
import com.purobijewellers.app.ui.components.ProductCard
import com.purobijewellers.app.ui.screens.home.viewmodel.HomeViewModel
import com.purobijewellers.app.ui.theme.*

@Composable
fun HomeScreen(
    onProductClick: (slug: String) -> Unit,
    onStoreClick: () -> Unit,
    viewModel: HomeViewModel = hiltViewModel(),
) {
    val state by viewModel.state.collectAsState()

    if (state.isLoading) {
        Box(Modifier.fillMaxSize().background(Obsidian), contentAlignment = Alignment.Center) {
            CircularProgressIndicator(color = GoldPrimary)
        }
        return
    }

    LazyVerticalGrid(
        columns   = GridCells.Fixed(2),
        modifier  = Modifier.fillMaxSize().background(Obsidian),
        contentPadding = PaddingValues(bottom = 80.dp),
    ) {
        // ── Hero Banner ──
        item(span = { GridItemSpan(2) }) {
            HeroBannerSection()
        }

        // ── Material Filter Chips ──
        item(span = { GridItemSpan(2) }) {
            MaterialFilterChips(
                materials        = viewModel.materials,
                selectedMaterial = state.selectedMaterial,
                onSelect         = viewModel::selectMaterial,
            )
        }

        // ── Upcoming Section ──
        if (state.upcoming.isNotEmpty()) {
            item(span = { GridItemSpan(2) }) {
                UpcomingSection(
                    items     = state.upcoming,
                    onNotify  = viewModel::notifyMe,
                )
            }
        }

        // ── Section Header ──
        item(span = { GridItemSpan(2) }) {
            Row(
                modifier = Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 8.dp),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Text("New Arrivals", style = MaterialTheme.typography.headlineSmall, color = GoldLight)
                Spacer(Modifier.weight(1f))
                TextButton(onClick = {}) {
                    Text("View All →", color = GoldPrimary, style = MaterialTheme.typography.labelLarge)
                }
            }
        }

        // ── Category Tabs ──
        item(span = { GridItemSpan(2) }) {
            CategoryTabs(
                categories       = viewModel.categories,
                selectedCategory = state.selectedCategory,
                onSelect         = viewModel::selectCategory,
            )
        }

        // ── Product Grid ──
        items(state.products, span = { GridItemSpan(1) }) { product ->
            ProductCard(
                product        = product,
                isWishlisted   = product.id in state.wishlistIds,
                onCardClick    = { onProductClick(product.slug) },
                onWishlistClick = { viewModel.toggleWishlist(product.id) },
                modifier       = Modifier.padding(6.dp),
            )
        }

        // ── Empty state ──
        if (state.products.isEmpty()) {
            item(span = { GridItemSpan(2) }) {
                Box(
                    modifier = Modifier.fillMaxWidth().padding(32.dp),
                    contentAlignment = Alignment.Center,
                ) {
                    Text("No products found", color = IvoryMuted, style = MaterialTheme.typography.bodyLarge)
                }
            }
        }

        // ── Store Banner ──
        item(span = { GridItemSpan(2) }) {
            StoreBannerSection(onClick = onStoreClick)
        }
    }
}

// ── Hero Banner ─────────────────────────────────────────────────────────────
@Composable
private fun HeroBannerSection() {
    Box(
        modifier = Modifier
            .fillMaxWidth()
            .height(280.dp)
            .background(Brush.verticalGradient(listOf(Surface, Obsidian))),
        contentAlignment = Alignment.Center,
    ) {
        Column(horizontalAlignment = Alignment.CenterHorizontally, modifier = Modifier.padding(24.dp)) {
            Text("💎", style = MaterialTheme.typography.displaySmall)
            Spacer(Modifier.height(8.dp))
            Text(
                text      = "Purobi Jewellers",
                style     = MaterialTheme.typography.displaySmall,
                color     = GoldLight,
                textAlign = TextAlign.Center,
            )
            Text(
                text      = "Crafted in Gold, Worn with Soul",
                style     = MaterialTheme.typography.bodyLarge,
                color     = GoldMuted,
                textAlign = TextAlign.Center,
            )
            Spacer(Modifier.height(16.dp))
            Button(
                onClick = {},
                colors  = ButtonDefaults.buttonColors(containerColor = GoldPrimary, contentColor = Obsidian),
                shape   = MaterialTheme.shapes.medium,
            ) {
                Text("Explore Collection", style = MaterialTheme.typography.labelLarge)
            }
        }
    }
}

// ── Material Filter Chips ────────────────────────────────────────────────────
@Composable
private fun MaterialFilterChips(
    materials: List<String>,
    selectedMaterial: String,
    onSelect: (String) -> Unit,
) {
    LazyRow(
        modifier = Modifier.fillMaxWidth().padding(vertical = 8.dp),
        contentPadding = PaddingValues(horizontal = 16.dp),
        horizontalArrangement = Arrangement.spacedBy(8.dp),
    ) {
        items(materials) { mat ->
            val isSelected = mat == selectedMaterial
            FilterChip(
                selected = isSelected,
                onClick  = { onSelect(mat) },
                label    = { Text(mat, style = MaterialTheme.typography.labelLarge) },
                colors   = FilterChipDefaults.filterChipColors(
                    selectedContainerColor   = GoldPrimary,
                    selectedLabelColor       = Obsidian,
                    containerColor           = Surface,
                    labelColor               = GoldMuted,
                ),
                border   = FilterChipDefaults.filterChipBorder(
                    borderColor         = Border,
                    selectedBorderColor = GoldPrimary,
                    enabled             = true,
                    selected            = isSelected,
                ),
            )
        }
    }
}

// ── Category Tabs ─────────────────────────────────────────────────────────────
@Composable
private fun CategoryTabs(
    categories: List<String>,
    selectedCategory: String,
    onSelect: (String) -> Unit,
) {
    ScrollableTabRow(
        selectedTabIndex     = categories.indexOf(selectedCategory).coerceAtLeast(0),
        containerColor       = Obsidian,
        contentColor         = GoldPrimary,
        edgePadding          = 16.dp,
        indicator            = { tabPositions ->
            val idx = categories.indexOf(selectedCategory).coerceAtLeast(0)
            val tab = tabPositions[idx]
            Box(
                Modifier
                    .padding(start = tab.left, end = tab.right)
                    .fillMaxWidth()
                    .height(2.dp)
                    .background(GoldPrimary)
            )
        },
    ) {
        categories.forEachIndexed { _, cat ->
            Tab(
                selected = cat == selectedCategory,
                onClick  = { onSelect(cat) },
                text     = { Text(cat, style = MaterialTheme.typography.labelLarge) },
                selectedContentColor   = GoldPrimary,
                unselectedContentColor = IvoryMuted,
            )
        }
    }
}

// ── Upcoming Section ─────────────────────────────────────────────────────────
@Composable
private fun UpcomingSection(items: List<UpcomingProduct>, onNotify: (String) -> Unit) {
    Column(modifier = Modifier.fillMaxWidth().padding(vertical = 12.dp)) {
        Row(
            modifier = Modifier.fillMaxWidth().padding(horizontal = 16.dp),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Text("⏳ Coming Soon", style = MaterialTheme.typography.headlineSmall, color = GoldLight)
        }
        Spacer(Modifier.height(12.dp))
        LazyRow(
            contentPadding = PaddingValues(horizontal = 16.dp),
            horizontalArrangement = Arrangement.spacedBy(12.dp),
        ) {
            items(items) { item ->
                UpcomingCard(item = item, onNotify = { onNotify(item.id) })
            }
        }
    }
}

@Composable
private fun UpcomingCard(item: UpcomingProduct, onNotify: () -> Unit) {
    Card(
        modifier = Modifier.width(200.dp),
        shape    = MaterialTheme.shapes.large,
        colors   = CardDefaults.cardColors(containerColor = Surface),
    ) {
        Column {
            Box(modifier = Modifier.height(160.dp).fillMaxWidth()) {
                AsyncImage(
                    model             = item.teaseImageUrl,
                    contentDescription = item.name,
                    contentScale      = ContentScale.Crop,
                    modifier          = Modifier.fillMaxSize().blur(12.dp),
                )
                Box(
                    modifier = Modifier.fillMaxSize().background(Obsidian.copy(alpha = 0.5f)),
                    contentAlignment = Alignment.Center,
                ) {
                    Column(horizontalAlignment = Alignment.CenterHorizontally) {
                        Surface(color = GoldPrimary, shape = RoundedCornerShape(50)) {
                            Text(
                                "Coming Soon",
                                style    = MaterialTheme.typography.labelSmall,
                                color    = Obsidian,
                                modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp),
                            )
                        }
                        Spacer(Modifier.height(8.dp))
                        CountdownTimer(scheduledAt = item.scheduledAt)
                    }
                }
            }
            Column(modifier = Modifier.padding(12.dp)) {
                Text(item.name, style = MaterialTheme.typography.titleMedium, color = Ivory, maxLines = 1)
                Spacer(Modifier.height(8.dp))
                OutlinedButton(
                    onClick = onNotify,
                    modifier = Modifier.fillMaxWidth().height(36.dp),
                    border   = BorderStroke(1.dp, GoldPrimary),
                    colors   = ButtonDefaults.outlinedButtonColors(contentColor = GoldPrimary),
                    shape    = MaterialTheme.shapes.small,
                ) {
                    Icon(Icons.Filled.Notifications, null, modifier = Modifier.size(14.dp))
                    Spacer(Modifier.width(4.dp))
                    Text("Notify Me", style = MaterialTheme.typography.labelSmall)
                }
            }
        }
    }
}

// ── Store Banner ─────────────────────────────────────────────────────────────
@Composable
private fun StoreBannerSection(onClick: () -> Unit) {
    Card(
        modifier = Modifier.fillMaxWidth().padding(16.dp),
        shape    = MaterialTheme.shapes.large,
        colors   = CardDefaults.cardColors(containerColor = Emerald),
        onClick  = onClick,
    ) {
        Row(
            modifier = Modifier.padding(20.dp),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Column(modifier = Modifier.weight(1f)) {
                Text("6 Showrooms", style = MaterialTheme.typography.headlineSmall, color = GoldLight)
                Text("Dhaka · Canada", style = MaterialTheme.typography.bodyMedium, color = Ivory.copy(0.8f))
            }
            Icon(Icons.Filled.LocationOn, null, tint = GoldPrimary, modifier = Modifier.size(32.dp))
        }
    }
}
