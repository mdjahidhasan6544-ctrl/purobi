package com.purobijewellers.app.ui.theme

import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Shapes
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.unit.dp

private val PurobiColorScheme = darkColorScheme(
    primary            = md_theme_dark_primary,
    onPrimary          = md_theme_dark_onPrimary,
    primaryContainer   = md_theme_dark_primaryContainer,
    onPrimaryContainer = md_theme_dark_onPrimaryContainer,
    secondary          = md_theme_dark_secondary,
    onSecondary        = md_theme_dark_onSecondary,
    background         = md_theme_dark_background,
    onBackground       = md_theme_dark_onBackground,
    surface            = md_theme_dark_surface,
    onSurface          = md_theme_dark_onSurface,
    surfaceVariant     = md_theme_dark_surfaceVariant,
    onSurfaceVariant   = md_theme_dark_onSurfaceVariant,
    outline            = md_theme_dark_outline,
    error              = md_theme_dark_error,
    onError            = md_theme_dark_onError,
)

private val PurobiShapes = Shapes(
    extraSmall = RoundedCornerShape(4.dp),
    small      = RoundedCornerShape(8.dp),
    medium     = RoundedCornerShape(12.dp),
    large      = RoundedCornerShape(16.dp),
    extraLarge = RoundedCornerShape(24.dp),
)

@Composable
fun PurobiTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = PurobiColorScheme,
        typography  = PurobiTypography,
        shapes      = PurobiShapes,
        content     = content,
    )
}
