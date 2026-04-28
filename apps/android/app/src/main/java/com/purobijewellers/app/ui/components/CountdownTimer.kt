package com.purobijewellers.app.ui.components

import androidx.compose.animation.core.*
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import com.purobijewellers.app.ui.theme.*
import kotlinx.coroutines.delay
import java.time.Instant
import java.time.temporal.ChronoUnit

@Composable
fun CountdownTimer(scheduledAt: String, modifier: Modifier = Modifier) {
    var timeLeft by remember { mutableStateOf(computeTimeLeft(scheduledAt)) }

    LaunchedEffect(scheduledAt) {
        while (timeLeft.totalSeconds > 0) {
            delay(1000)
            timeLeft = computeTimeLeft(scheduledAt)
        }
    }

    Row(
        modifier = modifier,
        horizontalArrangement = Arrangement.spacedBy(6.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        TimeUnit(timeLeft.days, "D")
        Separator()
        TimeUnit(timeLeft.hours, "H")
        Separator()
        TimeUnit(timeLeft.minutes, "M")
        Separator()
        TimeUnit(timeLeft.seconds, "S")
    }
}

@Composable
private fun TimeUnit(value: Long, label: String) {
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Box(
            modifier = Modifier
                .size(36.dp)
                .background(Surface, MaterialTheme.shapes.small),
            contentAlignment = Alignment.Center,
        ) {
            Text(
                text  = value.toString().padStart(2, '0'),
                style = MaterialTheme.typography.titleMedium,
                color = GoldPrimary,
            )
        }
        Text(label, style = MaterialTheme.typography.labelSmall, color = GoldMuted)
    }
}

@Composable
private fun Separator() {
    Text(":", style = MaterialTheme.typography.titleMedium, color = GoldPrimary, textAlign = TextAlign.Center)
}

private data class TimeRemaining(val days: Long, val hours: Long, val minutes: Long, val seconds: Long, val totalSeconds: Long)

private fun computeTimeLeft(scheduledAt: String): TimeRemaining {
    return try {
        val target = Instant.parse(scheduledAt)
        val now    = Instant.now()
        val secs   = ChronoUnit.SECONDS.between(now, target).coerceAtLeast(0)
        TimeRemaining(
            days    = secs / 86400,
            hours   = (secs % 86400) / 3600,
            minutes = (secs % 3600) / 60,
            seconds = secs % 60,
            totalSeconds = secs,
        )
    } catch (e: Exception) {
        TimeRemaining(0, 0, 0, 0, 0)
    }
}
