package com.purobijewellers.app.ui.screens.auth

import androidx.compose.animation.*
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import com.purobijewellers.app.ui.theme.*
import kotlinx.coroutines.launch

data class OnboardingPage(
    val title: String,
    val subtitle: String,
    val emoji: String,
)

private val pages = listOf(
    OnboardingPage("Heritage Since 1994", "Crafted in gold, worn with soul. Discover timeless jewellery that tells your story.", "💎"),
    OnboardingPage("6 Showrooms Nationwide", "Visit us in Banani, Dhanmondi, Chandni Chawk, Jamuna Future Park, and Canada.", "📍"),
    OnboardingPage("Book Appointments", "Schedule a personal shopping session or custom consultation with our expert artisans.", "🗓️"),
)

@OptIn(ExperimentalFoundationApi::class)
@Composable
fun OnboardingScreen(onSkip: () -> Unit, onSignIn: () -> Unit) {
    val pagerState = rememberPagerState { pages.size }
    val scope = rememberCoroutines()

    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(Brush.verticalGradient(listOf(Obsidian, Surface))),
    ) {
        Column(modifier = Modifier.fillMaxSize()) {
            // Skip button
            Row(
                modifier = Modifier.fillMaxWidth().padding(16.dp),
                horizontalArrangement = Arrangement.End,
            ) {
                TextButton(onClick = onSkip) {
                    Text("Skip", color = GoldMuted, style = MaterialTheme.typography.labelLarge)
                }
            }

            // Pager
            HorizontalPager(
                state    = pagerState,
                modifier = Modifier.weight(1f),
            ) { page ->
                OnboardingPageContent(pages[page])
            }

            // Dots + CTA
            Column(
                modifier = Modifier.fillMaxWidth().padding(32.dp),
                horizontalAlignment = Alignment.CenterHorizontally,
            ) {
                // Dot indicators
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    repeat(pages.size) { idx ->
                        val isSelected = pagerState.currentPage == idx
                        Box(
                            modifier = Modifier
                                .clip(CircleShape)
                                .size(if (isSelected) 24.dp else 8.dp, 8.dp)
                                .background(if (isSelected) GoldPrimary else Border),
                        )
                    }
                }
                Spacer(Modifier.height(32.dp))

                if (pagerState.currentPage == pages.lastIndex) {
                    Button(
                        onClick = onSignIn,
                        modifier = Modifier.fillMaxWidth().height(52.dp),
                        colors = ButtonDefaults.buttonColors(containerColor = GoldPrimary, contentColor = Obsidian),
                        shape  = MaterialTheme.shapes.medium,
                    ) {
                        Text("Get Started", style = MaterialTheme.typography.titleMedium)
                    }
                    Spacer(Modifier.height(12.dp))
                    TextButton(onClick = onSkip) {
                        Text("Continue as Guest", color = GoldMuted)
                    }
                } else {
                    Button(
                        onClick = { scope.launch { pagerState.animateScrollToPage(pagerState.currentPage + 1) } },
                        modifier = Modifier.fillMaxWidth().height(52.dp),
                        colors = ButtonDefaults.buttonColors(containerColor = GoldPrimary, contentColor = Obsidian),
                        shape  = MaterialTheme.shapes.medium,
                    ) {
                        Text("Next", style = MaterialTheme.typography.titleMedium)
                    }
                }
            }
        }
    }
}

@Composable
private fun OnboardingPageContent(page: OnboardingPage) {
    Column(
        modifier = Modifier.fillMaxSize().padding(horizontal = 32.dp),
        verticalArrangement = Arrangement.Center,
        horizontalAlignment = Alignment.CenterHorizontally,
    ) {
        Text(page.emoji, style = MaterialTheme.typography.displayLarge)
        Spacer(Modifier.height(32.dp))
        Text(
            text      = page.title,
            style     = MaterialTheme.typography.headlineMedium,
            textAlign = TextAlign.Center,
            color     = Ivory,
        )
        Spacer(Modifier.height(16.dp))
        Text(
            text      = page.subtitle,
            style     = MaterialTheme.typography.bodyLarge,
            textAlign = TextAlign.Center,
            color     = IvoryMuted,
        )
    }
}

@Composable
private fun rememberCoroutines() = rememberCoroutineScope()
