package com.purobijewellers.app.ui.theme

import androidx.compose.material3.Typography
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.Font
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp


val PurobiTypography = Typography(
    displayLarge = TextStyle(
        fontFamily  = FontFamily.Serif,
        fontWeight  = FontWeight.Normal,
        fontSize    = 57.sp,
        lineHeight  = 64.sp,
        letterSpacing = (-0.25).sp,
        color       = GoldLight,
    ),
    displayMedium = TextStyle(
        fontFamily  = FontFamily.Serif,
        fontWeight  = FontWeight.Normal,
        fontSize    = 45.sp,
        lineHeight  = 52.sp,
        color       = GoldLight,
    ),
    displaySmall = TextStyle(
        fontFamily  = FontFamily.Serif,
        fontWeight  = FontWeight.Normal,
        fontSize    = 36.sp,
        lineHeight  = 44.sp,
        color       = GoldLight,
    ),
    headlineLarge = TextStyle(
        fontFamily  = FontFamily.Serif,
        fontWeight  = FontWeight.SemiBold,
        fontSize    = 32.sp,
        lineHeight  = 40.sp,
        color       = Ivory,
    ),
    headlineMedium = TextStyle(
        fontFamily  = FontFamily.Serif,
        fontWeight  = FontWeight.SemiBold,
        fontSize    = 28.sp,
        lineHeight  = 36.sp,
        color       = Ivory,
    ),
    headlineSmall = TextStyle(
        fontFamily  = FontFamily.Serif,
        fontWeight  = FontWeight.SemiBold,
        fontSize    = 24.sp,
        lineHeight  = 32.sp,
        color       = Ivory,
    ),
    titleLarge = TextStyle(
        fontFamily  = FontFamily.SansSerif,
        fontWeight  = FontWeight.Normal,
        fontSize    = 22.sp,
        lineHeight  = 28.sp,
        color       = Ivory,
    ),
    titleMedium = TextStyle(
        fontFamily  = FontFamily.SansSerif,
        fontWeight  = FontWeight.Medium,
        fontSize    = 16.sp,
        lineHeight  = 24.sp,
        letterSpacing = 0.15.sp,
        color       = Ivory,
    ),
    bodyLarge = TextStyle(
        fontFamily  = FontFamily.SansSerif,
        fontWeight  = FontWeight.Normal,
        fontSize    = 16.sp,
        lineHeight  = 24.sp,
        color       = IvoryMuted,
    ),
    bodyMedium = TextStyle(
        fontFamily  = FontFamily.SansSerif,
        fontWeight  = FontWeight.Normal,
        fontSize    = 14.sp,
        lineHeight  = 20.sp,
        color       = IvoryMuted,
    ),
    bodySmall = TextStyle(
        fontFamily  = FontFamily.SansSerif,
        fontWeight  = FontWeight.Normal,
        fontSize    = 12.sp,
        lineHeight  = 16.sp,
        color       = IvoryMuted,
    ),
    labelLarge = TextStyle(
        fontFamily  = FontFamily.SansSerif,
        fontWeight  = FontWeight.Medium,
        fontSize    = 14.sp,
        lineHeight  = 20.sp,
        letterSpacing = 0.1.sp,
        color       = GoldPrimary,
    ),
    labelSmall = TextStyle(
        fontFamily  = FontFamily.SansSerif,
        fontWeight  = FontWeight.Medium,
        fontSize    = 11.sp,
        lineHeight  = 16.sp,
        letterSpacing = 0.5.sp,
        color       = GoldMuted,
    ),
)
