package com.purobijewellers.app.ui.screens.product

import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.text.style.TextDecoration
import androidx.compose.ui.unit.dp
import androidx.hilt.navigation.compose.hiltViewModel
import coil3.compose.AsyncImage
import com.purobijewellers.app.ui.screens.product.viewmodel.ProductDetailViewModel
import com.purobijewellers.app.ui.theme.*

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ProductDetailScreen(
    slug: String,
    onBack: () -> Unit,
    onBookAppointment: () -> Unit,
    viewModel: ProductDetailViewModel = hiltViewModel(),
) {
    val state by viewModel.state.collectAsState()

    LaunchedEffect(slug) { viewModel.loadProduct(slug) }

    Scaffold(
        containerColor = Obsidian,
        topBar = {
            TopAppBar(
                title = {},
                navigationIcon = {
                    IconButton(onClick = onBack) {
                        Icon(Icons.Filled.ArrowBack, "Back", tint = GoldPrimary)
                    }
                },
                actions = {
                    IconButton(onClick = viewModel::toggleWishlist) {
                        Icon(
                            imageVector = if (state.isWishlisted) Icons.Filled.Favorite else Icons.Filled.FavoriteBorder,
                            contentDescription = "Wishlist",
                            tint = if (state.isWishlisted) Ruby else Ivory,
                        )
                    }
                    IconButton(onClick = {}) {
                        Icon(Icons.Filled.Share, "Share", tint = Ivory)
                    }
                },
                colors = TopAppBarDefaults.topAppBarColors(containerColor = Obsidian),
            )
        },
        bottomBar = {
            state.product?.let { product ->
                Surface(color = Surface, tonalElevation = 8.dp) {
                    Row(
                        modifier = Modifier.fillMaxWidth().padding(16.dp),
                        horizontalArrangement = Arrangement.spacedBy(12.dp),
                    ) {
                        OutlinedButton(
                            onClick  = onBookAppointment,
                            modifier = Modifier.weight(1f).height(52.dp),
                            border   = BorderStroke(1.dp, GoldPrimary),
                            colors   = ButtonDefaults.outlinedButtonColors(contentColor = GoldPrimary),
                            shape    = MaterialTheme.shapes.medium,
                        ) {
                            Icon(Icons.Filled.CalendarToday, null, modifier = Modifier.size(16.dp))
                            Spacer(Modifier.width(6.dp))
                            Text("Book Appointment")
                        }
                        Button(
                            onClick  = {},
                            modifier = Modifier.weight(1f).height(52.dp),
                            colors   = ButtonDefaults.buttonColors(containerColor = GoldPrimary, contentColor = Obsidian),
                            shape    = MaterialTheme.shapes.medium,
                        ) {
                            Icon(Icons.Filled.ShoppingBag, null, modifier = Modifier.size(16.dp))
                            Spacer(Modifier.width(6.dp))
                            Text("Add to Cart")
                        }
                    }
                }
            }
        },
    ) { padding ->
        when {
            state.isLoading -> Box(Modifier.fillMaxSize().background(Obsidian).padding(padding), contentAlignment = Alignment.Center) {
                CircularProgressIndicator(color = GoldPrimary)
            }
            state.error != null -> Box(Modifier.fillMaxSize().padding(padding), contentAlignment = Alignment.Center) {
                Text(state.error ?: "Error", color = ErrorRed)
            }
            state.product != null -> {
                val product = state.product!!
                var selectedImageIdx by remember { mutableIntStateOf(0) }

                Column(
                    modifier = Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(padding),
                ) {
                    // Main image
                    Box(modifier = Modifier.fillMaxWidth().height(360.dp)) {
                        AsyncImage(
                            model             = product.images.getOrNull(selectedImageIdx),
                            contentDescription = product.name,
                            contentScale      = ContentScale.Crop,
                            modifier          = Modifier.fillMaxSize(),
                        )
                        Box(
                            modifier = Modifier.fillMaxSize().background(
                                Brush.verticalGradient(listOf(androidx.compose.ui.graphics.Color.Transparent, Obsidian), startY = 200f)
                            ),
                        )
                    }

                    // Thumbnail strip
                    if (product.images.size > 1) {
                        LazyRow(
                            modifier = Modifier.padding(12.dp),
                            horizontalArrangement = Arrangement.spacedBy(8.dp),
                        ) {
                            itemsIndexed(product.images) { idx, url ->
                                AsyncImage(
                                    model             = url,
                                    contentDescription = null,
                                    contentScale      = ContentScale.Crop,
                                    modifier          = Modifier
                                        .size(60.dp)
                                        .clip(MaterialTheme.shapes.small)
                                        .border(
                                            width  = if (idx == selectedImageIdx) 2.dp else 0.dp,
                                            color  = GoldPrimary,
                                            shape  = MaterialTheme.shapes.small,
                                        )
                                        .clickable { selectedImageIdx = idx },
                                )
                            }
                        }
                    }

                    // Product info
                    Column(modifier = Modifier.padding(horizontal = 16.dp)) {
                        // Badges
                        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            if (product.isNew) Surface(color = GoldPrimary, shape = MaterialTheme.shapes.extraSmall) {
                                Text("NEW", style = MaterialTheme.typography.labelSmall, color = Obsidian, modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp))
                            }
                            if (!product.inStock) Surface(color = ErrorRed.copy(0.2f), shape = MaterialTheme.shapes.extraSmall) {
                                Text("OUT OF STOCK", style = MaterialTheme.typography.labelSmall, color = ErrorRed, modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp))
                            }
                        }
                        Spacer(Modifier.height(8.dp))
                        Text(product.name, style = MaterialTheme.typography.headlineMedium, color = Ivory)
                        Spacer(Modifier.height(4.dp))
                        Text(product.category + " · " + product.material, style = MaterialTheme.typography.bodyMedium, color = GoldMuted)
                        Spacer(Modifier.height(12.dp))

                        // Rating
                        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(4.dp)) {
                            repeat(5) { i ->
                                Icon(
                                    Icons.Filled.Star,
                                    null,
                                    tint     = if (i < product.rating.toInt()) GoldPrimary else Border,
                                    modifier = Modifier.size(16.dp),
                                )
                            }
                            Text("${product.rating} (${product.reviewCount} reviews)", style = MaterialTheme.typography.bodySmall, color = IvoryMuted)
                        }
                        Spacer(Modifier.height(12.dp))

                        // Price
                        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                            Text(product.displayPrice, style = MaterialTheme.typography.headlineSmall, color = GoldPrimary)
                            product.discountPrice?.let {
                                Text(product.originalPrice, style = MaterialTheme.typography.bodyLarge, color = IvoryMuted, textDecoration = TextDecoration.LineThrough)
                            }
                            product.discountPercent?.let {
                                Surface(color = Ruby, shape = MaterialTheme.shapes.extraSmall) {
                                    Text("$it% OFF", style = MaterialTheme.typography.labelSmall, color = Ivory, modifier = Modifier.padding(horizontal = 6.dp, vertical = 2.dp))
                                }
                            }
                        }
                        Spacer(Modifier.height(16.dp))

                        // Spec chips
                        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            product.weight?.let { SpecChip("⚖️ $it") }
                            SpecChip("✨ ${product.material}")
                        }
                        Spacer(Modifier.height(16.dp))

                        // Description
                        product.description?.let {
                            Text("About this piece", style = MaterialTheme.typography.titleMedium, color = GoldLight)
                            Spacer(Modifier.height(8.dp))
                            Text(it, style = MaterialTheme.typography.bodyMedium, color = IvoryMuted)
                            Spacer(Modifier.height(24.dp))
                        }

                        // WhatsApp enquiry
                        OutlinedButton(
                            onClick  = {},
                            modifier = Modifier.fillMaxWidth().height(48.dp),
                            border   = BorderStroke(1.dp, SuccessGreen),
                            colors   = ButtonDefaults.outlinedButtonColors(contentColor = SuccessGreen),
                            shape    = MaterialTheme.shapes.medium,
                        ) {
                            Text("💬  WhatsApp Enquiry")
                        }
                        Spacer(Modifier.height(16.dp))
                    }
                }
            }
        }
    }
}

@Composable
private fun SpecChip(text: String) {
    Surface(color = SurfaceAlt, shape = MaterialTheme.shapes.small) {
        Text(text, style = MaterialTheme.typography.labelSmall, color = GoldMuted, modifier = Modifier.padding(horizontal = 10.dp, vertical = 6.dp))
    }
}
