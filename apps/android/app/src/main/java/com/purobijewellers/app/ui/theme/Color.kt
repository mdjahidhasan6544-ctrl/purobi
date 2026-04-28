package com.purobijewellers.app.ui.theme

import androidx.compose.ui.graphics.Color

// Brand palette — mirrors web globals.css tokens
val GoldPrimary    = Color(0xFFC9A84C)   // 18k warm gold
val GoldLight      = Color(0xFFE8D48B)   // Champagne
val GoldDark       = Color(0xFF8B6914)   // Antique gold
val GoldMuted      = Color(0xFF6B5B2E)   // Muted gold (text on dark)

val Obsidian       = Color(0xFF0A0A0A)   // Background
val Surface        = Color(0xFF141414)   // Card bg
val SurfaceAlt     = Color(0xFF1E1E1E)
val Border         = Color(0xFF2A2A2A)

val Ivory          = Color(0xFFFAF6F0)   // Warm white
val IvoryMuted     = Color(0xFFC8C4BC)

val Ruby           = Color(0xFF9B1B30)
val Emerald        = Color(0xFF1A4A3A)
val Sapphire       = Color(0xFF1B2A6A)

val ErrorRed       = Color(0xFFE53935)
val SuccessGreen   = Color(0xFF2E7D32)

// Material 3 roles (dark scheme)
val md_theme_dark_primary           = GoldPrimary
val md_theme_dark_onPrimary         = Obsidian
val md_theme_dark_primaryContainer  = GoldDark
val md_theme_dark_onPrimaryContainer= GoldLight
val md_theme_dark_secondary         = Emerald
val md_theme_dark_onSecondary       = Ivory
val md_theme_dark_background        = Obsidian
val md_theme_dark_onBackground      = Ivory
val md_theme_dark_surface           = Surface
val md_theme_dark_onSurface         = Ivory
val md_theme_dark_surfaceVariant    = SurfaceAlt
val md_theme_dark_onSurfaceVariant  = IvoryMuted
val md_theme_dark_outline           = Border
val md_theme_dark_error             = ErrorRed
val md_theme_dark_onError           = Ivory
