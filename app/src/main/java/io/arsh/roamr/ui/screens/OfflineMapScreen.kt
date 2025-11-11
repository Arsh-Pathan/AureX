package io.arsh.roamr.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.zIndex
import io.arsh.roamr.ui.components.MapDestinationCard
import io.arsh.roamr.ui.components.OSMMapView
import org.osmdroid.util.GeoPoint

@Composable
fun OfflineMapScreen() {
    var searchQuery by remember { mutableStateOf("") }
    var showMap by remember { mutableStateOf(true) }

    val popularDestinations = listOf(
        "Tokyo" to GeoPoint(35.6762, 139.6503),
        "Paris" to GeoPoint(48.8566, 2.3522),
        "New York" to GeoPoint(40.7128, -74.0060),
        "London" to GeoPoint(51.5074, -0.1278),
        "Dubai" to GeoPoint(25.2048, 55.2708),
        "Rome" to GeoPoint(41.9028, 12.4964),
        "Sydney" to GeoPoint(-33.8688, 151.2093),
        "Seoul" to GeoPoint(37.5665, 126.9780),
        "Bangkok" to GeoPoint(13.7563, 100.5018),
        "Singapore" to GeoPoint(1.3521, 103.8198)
    )

    var selectedLocation by remember { mutableStateOf(popularDestinations[0].second) }
    var mapZoom by remember { mutableStateOf(12.0) }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background)
    ) {

        Column(
            modifier = Modifier
                .fillMaxWidth()
                .shadow(2.dp, RoundedCornerShape(bottomStart = 20.dp, bottomEnd = 20.dp))
                .background(MaterialTheme.colorScheme.surface)
                .padding(16.dp)
        ) {
            Text(
                text = "Offline Maps",
                style = MaterialTheme.typography.headlineSmall.copy(
                    fontWeight = FontWeight.Bold,
                    color = MaterialTheme.colorScheme.onSurface
                )
            )

            Spacer(Modifier.height(12.dp))

            OutlinedTextField(
                value = searchQuery,
                onValueChange = { searchQuery = it },
                modifier = Modifier
                    .fillMaxWidth()
                    .shadow(1.dp, RoundedCornerShape(16.dp)),
                placeholder = { Text("Search for a city...", fontSize = 14.sp) },
                leadingIcon = {
                    Icon(
                        imageVector = Icons.Filled.Search,
                        contentDescription = "Search",
                        tint = MaterialTheme.colorScheme.primary
                    )
                },
                shape = RoundedCornerShape(16.dp),
                singleLine = true,
                trailingIcon = {
                    if (searchQuery.isNotEmpty()) {
                        IconButton(onClick = { searchQuery = "" }) {
                            Icon(Icons.Filled.Close, contentDescription = "Clear")
                        }
                    }
                }
            )

            LaunchedEffect(searchQuery) {
                val found = popularDestinations.firstOrNull {
                    it.first.equals(searchQuery.trim(), ignoreCase = true)
                }
                if (found != null) {
                    selectedLocation = found.second
                    showMap = true
                }
            }
        }

        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 16.dp, vertical = 10.dp),
            horizontalArrangement = Arrangement.SpaceEvenly
        ) {
            FilterChip(
                selected = showMap,
                onClick = { showMap = true },
                label = { Text("Map View") },
                leadingIcon = {
                    Icon(Icons.Filled.Map, contentDescription = "Map", modifier = Modifier.size(18.dp))
                }
            )
            FilterChip(
                selected = !showMap,
                onClick = { showMap = false },
                label = { Text("List View") },
                leadingIcon = {
                    Icon(Icons.Filled.List, contentDescription = "List", modifier = Modifier.size(18.dp))
                }
            )
        }

        if (showMap) {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .weight(1f)
                    .clip(RoundedCornerShape(topStart = 16.dp, topEnd = 16.dp))
                    .background(MaterialTheme.colorScheme.surfaceVariant)
                    .zIndex(0f)
            ) {
                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .clip(RoundedCornerShape(16.dp))
                        .zIndex(0f)
                ) {
                    OSMMapView(
                        modifier = Modifier.fillMaxSize(),
                        initialLocation = selectedLocation,
                        initialZoom = mapZoom,
                        selectedLocation = selectedLocation,
                    )
                }
            }
        } else {
            LazyColumn(
                modifier = Modifier
                    .weight(1f)
                    .fillMaxWidth(),
                contentPadding = PaddingValues(16.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                item {
                    Card(
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(16.dp),
                        colors = CardDefaults.cardColors(
                            containerColor = MaterialTheme.colorScheme.primaryContainer.copy(alpha = 0.25f)
                        ),
                        elevation = CardDefaults.cardElevation(2.dp)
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
                                modifier = Modifier.size(28.dp)
                            )
                            Spacer(Modifier.width(12.dp))
                            Column {
                                Text(
                                    "Offline Maps Available",
                                    style = MaterialTheme.typography.bodyLarge.copy(
                                        fontWeight = FontWeight.Medium
                                    )
                                )
                                Spacer(Modifier.height(2.dp))
                                Text(
                                    "No internet? No problem! Maps work offline seamlessly.",
                                    style = MaterialTheme.typography.bodySmall,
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
