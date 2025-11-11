package io.arsh.roamr.ui.components

import androidx.compose.foundation.layout.*
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.scale
import androidx.compose.ui.unit.dp
import com.airbnb.lottie.compose.*

@Composable
fun InteractiveGlobe(
    modifier: Modifier = Modifier,
    isScrolling: Boolean = false
) {
    val composition by rememberLottieComposition(LottieCompositionSpec.Asset("earth_animation.json"))
    val progress by animateLottieCompositionAsState(
        composition = composition,
        isPlaying = !isScrolling,
        restartOnPlay = false,
        iterations = LottieConstants.IterateForever
    )

    Box(
        modifier = modifier,
        contentAlignment = Alignment.Center
    ) {
        LottieAnimation(
            composition = composition,
            progress = { progress },
            modifier = Modifier
                .fillMaxSize()
                .scale(1.4f)
                .padding(vertical = 0.dp)
        )
    }
}
