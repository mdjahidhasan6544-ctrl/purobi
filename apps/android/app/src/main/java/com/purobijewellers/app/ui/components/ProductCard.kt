package com.purobijewellers.app.ui.components

import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Favorite
import androidx.compose.material.icons.filled.FavoriteBorder
import androidx.compose.material.icons.filled.Star
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import coil3.compose.AsyncImage
import com.purobijewellers.app.domain.model.Product
import com.purobijewellers.app.ui.theme.*

@Composable
fun ProductCard(
    product: Product,
    isWishlisted: Boolean,
    onCardClick: () -> Unit,
    onWishlistClick: () -> Unit,
    modifier: Modifier = Modifier,
) {
    Card(
        modifier  = modifier
            .width(180.dp)
            .clickable(onClick = onCardClick),
        shape     = MaterialTheme.shapes.medium,
        colors    = CardDefaults.cardColors(containerColor = Surface),
        elevation = CardDefaults.cardElevation(defaultElevation = 2.dp),
    ) {
        Column {
            // Image with badges overlay
            Box(modifier = Modifier.height(200.dp).fillMaxWidth()) {
                AsyncImage(
                    model             = product.images.firstOrNull(),
                    contentDescription = product.name,
                    contentScale      = ContentScale.Crop,
                    modifier          = Modifier.fillMaxSize().clip(MaterialTheme.shapes.medium),
                )
                // Gradient overlay
                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .background(Brush.verticalGradient(
                            listOf(androidx.compose.ui.graphics.Color.Transparent,
                                   Obsidian.copy(alpha = 0.4f)),
                            startY = 100f,
                        )),
                )
                // Badges
                Row(
                    modifier = Modifier.align(Alignment.TopStart).padding(8.dp),
                    horizontalArrangement = Arrangement.spacedBy(4.dp),
                ) {
                    if (product.isNew) GoldBadge("NEW")
                    if (product.isSale) RubyBadge("SALE")
                }
                // Wishlist
                IconButton(
                    onClick  = onWishlistClick,
                    modifier = Modifier.align(Alignment.TopEnd),
                ) {
                    Icon(
                        imageVector = if (isWishlisted) Icons.Filled.Favorite else Icons.Filled.FavoriteBorder,
                        contentDescription = "Wishlist",
                        tint = if (isWishlisted) Ruby else Ivory.copy(alpha = 0.8f),
                        modifier = Modifier.size(20.dp),
                    )
                }
            }

            // Info
            Column(modifier = Modifier.padding(12.dp)) {
                Text(
                    text     = product.name,
                    style    = MaterialTheme.typography.titleMedium.copy(fontSize = androidx.compose.ui.unit.TextUnit(13f, androidx.compose.ui.unit.TextUnitType.Sp)),
                    color    = Ivory,
                    maxLines = 2,
                    overflow = TextOverflow.Ellipsis,
                )
                Spacer(Modifier.height(4.dp))
                Text(
                    text  = product.material,
                    style = MaterialTheme.typography.labelSmall,
                    color = GoldMuted,
                )
                Spacer(Modifier.height(6.dp))
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(6.dp),
                ) {
                    Text(product.displayPrice, style = MaterialTheme.typography.labelLarge, color = GoldPrimary)
                    product.discountPrice?.let {
                        Text(
                            text  = product.originalPrice,
                            style = MaterialTheme.typography.labelSmall,
                            color = IvoryMuted,
                            textDecoration = androidx.compose.ui.text.style.TextDecoration.LineThrough,
                        )
                    }
                }
                Spacer(Modifier.height(6.dp))
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Icon(Icons.Filled.Star, null, tint = GoldPrimary, modifier = Modifier.size(12.dp))
                    Spacer(Modifier.width(3.dp))
                    Text("${product.rating}", style = MaterialTheme.typography.labelSmall, color = IvoryMuted)
                    Text(" (${product.reviewCount})", style = MaterialTheme.typography.labelSmall, color = IvoryMuted)
                }
            }
        }
    }
}

@Composable
private fun GoldBadge(text: String) {
    Surface(
        color = GoldPrimary,
        shape = MaterialTheme.shapes.extraSmall,
    ) {
        Text(
            text     = text,
            style    = MaterialTheme.typography.labelSmall,
            color    = Obsidian,
            modifier = Modifier.padding(horizontal = 6.dp, vertical = 2.dp),
        )
    }
}

@Composable
private fun RubyBadge(text: String) {
    Surface(color = Ruby, shape = MaterialTheme.shapes.extraSmall) {
        Text(
            text     = text,
            style    = MaterialTheme.typography.labelSmall,
            color    = Ivory,
            modifier = Modifier.padding(horizontal = 6.dp, vertical = 2.dp),
        )
    }
}
