package io.arsh.roamr.ui.components

import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.viewinterop.AndroidView
import org.osmdroid.config.Configuration
import org.osmdroid.util.GeoPoint
import org.osmdroid.views.MapView
import org.osmdroid.views.overlay.Marker

@Composable
fun OSMMapView(
    modifier: Modifier = Modifier,
    initialLocation: GeoPoint,
    initialZoom: Double = 12.0,
    selectedLocation: GeoPoint? = null
) {
    val context = LocalContext.current

    AndroidView(
        modifier = modifier,
        factory = { ctx ->
            // Ensure context is initialized for osmdroid
            Configuration.getInstance().load(ctx, ctx.getSharedPreferences("osmdroid", 0))
            val mapView = MapView(ctx)
            mapView.setMultiTouchControls(true)
            mapView.controller.setZoom(initialZoom)
            mapView.controller.setCenter(initialLocation)
            mapView.minZoomLevel = 3.0
            mapView.maxZoomLevel = 20.0

            // Add marker for selected location
            val marker = Marker(mapView).apply {
                position = selectedLocation ?: initialLocation
                setAnchor(Marker.ANCHOR_CENTER, Marker.ANCHOR_BOTTOM)
            }
            mapView.overlays.add(marker)

            mapView
        },
        update = { mapView ->
            mapView.controller.setCenter(selectedLocation ?: initialLocation)
            // Move marker if needed
            mapView.overlays.filterIsInstance<Marker>().forEach {
                it.position = selectedLocation ?: initialLocation
            }
            mapView.invalidate()
        }
    )
}
