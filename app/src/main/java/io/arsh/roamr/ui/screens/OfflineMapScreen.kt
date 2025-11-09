package io.arsh.roamr.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import io.arsh.roamr.ui.components.MapDestinationCard
import io.arsh.roamr.ui.components.OSMMapView
import org.osmdroid.util.GeoPoint

@Composable
fun OfflineMapScreen() {
    var searchQuery by remember { mutableStateOf("") }
    var showMap by remember { mutableStateOf(true) }

    val popularDestinations = listOf(
        "Tokyo, Japan 🇯🇵" to GeoPoint(35.6762, 139.6503),
        "Paris, France 🇫🇷" to GeoPoint(48.8566, 2.3522),
        "New York, USA 🇺🇸" to GeoPoint(40.7128, -74.0060),
        "London, UK 🇬🇧" to GeoPoint(51.5074, -0.1278),
        "Dubai, UAE 🇦🇪" to GeoPoint(25.2048, 55.2708),
        "Rome, Italy 🇮🇹" to GeoPoint(41.9028, 12.4964),
        "Sydney, Australia 🇦🇺" to GeoPoint(-33.8688, 151.2093),
        "Seoul, South Korea 🇰🇷" to GeoPoint(37.5665, 126.9780),
        "Bangkok, Thailand 🇹🇭" to GeoPoint(13.7563, 100.5018),
        "Singapore 🇸🇬" to GeoPoint(1.3521, 103.8198)
    )

    var selectedLocation by remember { mutableStateOf(popularDestinations[0].second) }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background)
    ) {
        // Top bar with title and search
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .background(MaterialTheme.colorScheme.surface)
                .padding(16.dp)
        ) {
            Text(
                text = "Offline Maps",
                style = MaterialTheme.typography.headlineSmall,
                fontWeight = FontWeight.SemiBold,
                color = MaterialTheme.colorScheme.onBackground
            )

            Spacer(Modifier.height(12.dp))

            // Search bar
            OutlinedTextField(
                value = searchQuery,
                onValueChange = { searchQuery = it },
                modifier = Modifier.fillMaxWidth(),
                placeholder = { Text("Search for a city or region...", fontSize = 14.sp) },
                leadingIcon = {
                    Icon(
                        imageVector = Icons.Filled.Search,
                        contentDescription = "Search",
                        tint = MaterialTheme.colorScheme.primary
                    )
                },
                shape = RoundedCornerShape(16.dp),
                colors = OutlinedTextFieldDefaults.colors(
                    focusedBorderColor = MaterialTheme.colorScheme.primary,
                    unfocusedBorderColor = MaterialTheme.colorScheme.outline
                ),
                singleLine = true
            )
        }

        // Toggle between map and list view
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 16.dp, vertical = 8.dp),
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            FilterChip(
                selected = showMap,
                onClick = { showMap = true },
                label = { Text("Map View") },
                leadingIcon = {
                    Icon(
                        imageVector = Icons.Filled.Map,
                        contentDescription = "Map",
                        modifier = Modifier.size(18.dp)
                    )
                }
            )
            FilterChip(
                selected = !showMap,
                onClick = { showMap = false },
                label = { Text("List View") },
                leadingIcon = {
                    Icon(
                        imageVector = Icons.Filled.List,
                        contentDescription = "List",
                        modifier = Modifier.size(18.dp)
                    )
                }
            )
        }

        if (showMap) {
            // Map view
            var mapZoom by remember { mutableStateOf(12.0) }
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .weight(1f)
            ) {
                OSMMapView(
                    modifier = Modifier.fillMaxSize(),
                    initialLocation = selectedLocation,
                    initialZoom = mapZoom,
                    selectedLocation = selectedLocation
                )

                // Map controls overlay
                Column(
                    modifier = Modifier
                        .align(Alignment.BottomEnd)
                        .padding(16.dp)
                ) {
                    FloatingActionButton(
                        onClick = { mapZoom += 1 },
                        containerColor = MaterialTheme.colorScheme.surface,
                        modifier = Modifier.size(48.dp)
                    ) {
                        Icon(Icons.Filled.Add, "Zoom In")
                    }
                    Spacer(Modifier.height(8.dp))
                    FloatingActionButton(
                        onClick = { mapZoom = (mapZoom - 1).coerceAtLeast(3.0) },
                        containerColor = MaterialTheme.colorScheme.surface,
                        modifier = Modifier.size(48.dp)
                    ) {
                        Icon(Icons.Filled.Remove, "Zoom Out")
                    }
                }
            }
        } else {
            // List view with destinations
            LazyColumn(
                modifier = Modifier.weight(1f),
                contentPadding = PaddingValues(16.dp),
                verticalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                item {
                    // Info Card
                    Card(
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(16.dp),
                        colors = CardDefaults.cardColors(
                            containerColor = MaterialTheme.colorScheme.primaryContainer.copy(alpha = 0.3f)
                        )
                    ) {
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(16.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Icon(
                                imageVector = Icons.Filled.Info,
                                contentDescription = "Info",
                                tint = MaterialTheme.colorScheme.primary,
                                modifier = Modifier.size(24.dp)
                            )
                            Spacer(Modifier.width(12.dp))
                            Column {
                                Text(
                                    "Offline Maps Available",
                                    style = MaterialTheme.typography.bodyLarge,
                                    fontWeight = FontWeight.Medium,
                                    fontSize = 14.sp
                                )
                                Spacer(Modifier.height(2.dp))
                                Text(
                                    "No internet? No problem! Maps work offline.",
                                    style = MaterialTheme.typography.bodySmall,
                                    fontSize = 12.sp,
                                    color = MaterialTheme.colorScheme.onSurfaceVariant
                                )
                            }
                        }
                    }
                }

                items(popularDestinations) { (destination, location) ->
                    MapDestinationCard(destination) {
                        selectedLocation = location
                        showMap = true
                    }
                }
            }
        }
    }
}
