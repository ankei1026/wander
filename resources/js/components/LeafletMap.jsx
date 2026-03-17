import React, { useEffect, useState, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, GeoJSON, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import 'leaflet-routing-machine';
import geoJsonData from '@/components/geodata';
import pinlocation from '@/components/squat-marker-cyan.svg';
import redpinlocation from '@/components/squat-marker-red.svg';
import greenpinlocation from '@/components/squat-marker-green.svg';
import './MapComponent.css';

const customIcon = L.icon({
    iconUrl: pinlocation,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
});

const routingIcon = L.icon({
    iconUrl: redpinlocation,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
});

const clickedIcon = L.icon({
    iconUrl: greenpinlocation,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
});

const RoutingMachine = ({ from, to }) => {
    const map = useMap();

    useEffect(() => {
        if (!map || !from || !to) return;

        const routingControl = L.Routing.control({
            waypoints: [
                L.latLng(from.latitude, from.longitude),
                L.latLng(to.latitude, to.longitude),
            ],
            routeWhileDragging: false,
            containerClassName: 'leaflet-routing-container',
            createMarker: function (i, waypoint) {
                return L.marker(waypoint.latLng, { icon: routingIcon });
            },
        }).addTo(map);

        return () => map.removeControl(routingControl);
    }, [map, from, to]);

    return null;
};

const LeafletMap = ({ selectedTypes, from, to, destinations, onMarkerClick, activeMarker }) => {
    const [searchTerm, setSearchTerm] = useState('');

    // Expose setMapSearchTerm globally so parent can clear search bar
    if (typeof window !== 'undefined') {
        window.setMapSearchTerm = setSearchTerm;
    }
    const [suggestions, setSuggestions] = useState([]);
    const mapRef = useRef();
    const markerRefs = useRef([]);

    const handleSearchChange = (e) => {
        const value = e.target.value;
        setSearchTerm(value);

        if (value.trim() === '') {
            setSuggestions([]);
        } else {
            const filtered = destinations.filter((d) =>
                d.name.toLowerCase().includes(value.toLowerCase())
            );
            setSuggestions(filtered);
        }
    };

    const handleSuggestionClick = (destination, index) => {
        setSearchTerm(destination.name);
        setSuggestions([]);

        if (onMarkerClick) onMarkerClick(destination, index);

        if (mapRef.current) {
            mapRef.current.setView([destination.latitude, destination.longitude], 14);
        }

        // Open the corresponding popup
        markerRefs.current[index]?.openPopup();
    };

    const handleMarkerClick = (destination, index) => {
        // Only highlight marker and update search input, do NOT open side panel
        setSearchTerm(destination.name);
        setSuggestions([]);
        // Open the marker popup when marker is activated from sidebar or search
        if (markerRefs.current[index]) {
            markerRefs.current[index].openPopup();
        }
        // Do NOT call onMarkerClick here
    };

    // Remove search term and close popup if marker is not active
    useEffect(() => {
        if (activeMarker === null) {
            setSearchTerm('');
            // Close all popups if no marker is active
            if (typeof window !== 'undefined' && window.closeMapMarkerPopup) {
                markerRefs.current.forEach((ref, idx) => {
                    if (ref) window.closeMapMarkerPopup(idx);
                });
            }
        }
    }, [activeMarker]);

    // Only open side panel, do not set active marker here
    const handleMoreInfoClick = (destination, index) => {
        if (typeof window !== 'undefined' && window.handleOpenSidePanel) {
            window.handleOpenSidePanel(destination);
        }
    };

    // Expose global functions to open/close marker popup by index
    useEffect(() => {
        if (typeof window !== 'undefined') {
            window.openMapMarkerPopup = (index) => {
                if (markerRefs.current[index]) {
                    markerRefs.current[index].openPopup();
                }
            };
            window.closeMapMarkerPopup = (index) => {
                if (markerRefs.current[index]) {
                    markerRefs.current[index].closePopup();
                }
            };
        }
    }, []);

    return (
        <div className="relative w-full z-10 h-[calc(100vh-80px)]">
            {/* Search Bar */}
            <div className="absolute z-[1000] top-4 left-1/2 transform -translate-x-1/2 bg-white rounded-lg shadow-md w-80 p-3">
                <input
                    type="text"
                    placeholder="Search destination..."
                    value={searchTerm}
                    onChange={handleSearchChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-blue-200"
                />
                {suggestions.length > 0 && (
                    <ul className="mt-2 max-h-48 overflow-y-auto border border-gray-200 rounded shadow bg-white">
                        {suggestions.map((destination, index) => (
                            <li
                                key={destination.id}
                                onClick={() => handleSuggestionClick(destination, destinations.indexOf(destination))}
                                className="px-3 py-2 hover:bg-blue-100 cursor-pointer text-sm"
                            >
                                {destination.name}
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            {/* Map */}
            <div className="flex-1">
                <MapContainer
                    center={[8.6972, 126.3518]}
                    zoom={10}
                    whenCreated={(mapInstance) => {
                        mapRef.current = mapInstance;
                    }}
                    className="h-[calc(100vh-80px)] w-full"
                >
                    <TileLayer
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    />

                    {/* Destination Markers */}
                    {destinations
                        .filter((destination) => selectedTypes.includes(destination.types_of_attraction))
                        .map((destination, index) => (
                            <Marker
                                key={destination.id || index}
                                ref={(ref) => (markerRefs.current[index] = ref)}
                                position={[destination.latitude, destination.longitude]}
                                icon={activeMarker === index ? clickedIcon : customIcon}
                                eventHandlers={{
                                    click: () => {
                                        handleMarkerClick(destination, index);
                                        if (onMarkerClick) onMarkerClick(destination, index); // Only highlight marker
                                    },
                                    popupclose: () => {
                                        // When popup is closed, deactivate marker if it was active
                                        if (activeMarker === index && typeof onMarkerClick === 'function') {
                                            // Deactivate marker
                                            onMarkerClick(destination, null);
                                        }
                                    },
                                }}
                            >
                                <Popup>
                                    <div className="h-auto w-[200px] p-2">
                                        {/* UPDATED: Use display_image with fallback */}
                                        {destination.display_image ? (
                                            <img
                                                src={destination.display_image}
                                                alt={destination.name}
                                                className="h-28 w-full object-cover rounded-md shadow-md mb-3"
                                                onError={(e) => {
                                                    console.log('Image failed to load:', destination.display_image);
                                                    // Try fallback to image_source if available
                                                    if (destination.image_source && e.target.src !== destination.image_source) {
                                                        e.target.src = destination.image_source;
                                                    } else {
                                                        // Set placeholder
                                                        e.target.src = '/images/placeholder.jpg';
                                                        e.target.alt = 'Image not available';
                                                    }
                                                }}
                                            />
                                        ) : destination.image_source ? (
                                            <img
                                                src={destination.image_source}
                                                alt={destination.name}
                                                className="h-28 w-full object-cover rounded-md shadow-md mb-3"
                                                onError={(e) => {
                                                    e.target.src = '/images/placeholder.jpg';
                                                    e.target.alt = 'Image not available';
                                                }}
                                            />
                                        ) : (
                                            <div className="h-28 w-full bg-gray-200 rounded-md shadow-md mb-3 flex items-center justify-center">
                                                <span className="text-gray-400 text-sm">No image</span>
                                            </div>
                                        )}
                                        <div className="text-left leading-tight space-y-0">
                                            <h3 className="font-bold text-lg text-gray-800 mb-4 leading-none">
                                                {destination.name}
                                            </h3>
                                            <span className="text-sm text-gray-600 leading-none">
                                                {destination.types_of_attraction}
                                            </span>
                                        </div>
                                        <button
                                            className="mt-3 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded shadow"
                                            onClick={e => {
                                                e.stopPropagation();
                                                handleMoreInfoClick(destination, index);
                                            }}
                                        >
                                            Click More
                                        </button>
                                    </div>
                                </Popup>
                            </Marker>
                        ))}

                    {/* Province Borders */}
                    <GeoJSON data={geoJsonData} style={{ color: 'gray', weight: 2, fillOpacity: 0.2 }} />

                    {/* Routing */}
                    <RoutingMachine from={from} to={to} />
                </MapContainer>
            </div>
        </div>
    );
};

export default LeafletMap;