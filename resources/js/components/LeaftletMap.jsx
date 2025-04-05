import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, GeoJSON, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { FaStar } from 'react-icons/fa';
import { destinationsData } from '@/components/DestinationsData';
import L from 'leaflet';
import 'leaflet-routing-machine';
import geoJsonData from '@/components/geodata';
import pinlocation from '@/components/pin-location.svg';
import redpinlocation from '@/components/red-pin-location.webp';
import './MapComponent.css'


// Define custom icon
const customIcon = L.icon({
    iconUrl: pinlocation, // Ensure the path is correct
    iconSize: [32, 32], // Adjust size as needed
    iconAnchor: [16, 32], // Center bottom of icon
    popupAnchor: [0, -32], // Adjust popup position
});

// Define custom icon for routing
const routingIcon = L.icon({
    iconUrl: redpinlocation, // Ensure the path is correct
    iconSize: [32, 52], // Adjust size as needed
    iconAnchor: [16, 52], // Center bottom of icon
    popupAnchor: [0, -32], // Adjust popup position
});

// Routing Machine Component
const RoutingMachine = ({ from, to }) => {
    const map = useMap();

    useEffect(() => {
        if (!map || !from || !to) return;

        const routingControl = L.Routing.control({
            waypoints: [
                L.latLng(from.latitude, from.longitude), // Starting point
                L.latLng(to.latitude, to.longitude) // Destination point
            ],
            routeWhileDragging: false,
            containerClassName: 'custom-routing-panel',
            createMarker: function(i, waypoint, n) {
                return L.marker(waypoint.latLng, {
                    icon: routingIcon
                });
            }
        }).addTo(map);

        return () => map.removeControl(routingControl);
    }, [map, from, to]);

    return null;
};

const LeafletMap = ({ selectedTypes, from, to }) => {
    return (
        <MapContainer
            center={[8.6972, 126.3518]}
            zoom={10}
            className="h-[calc(100vh-80px)] w-full"
        >
            <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />

            {/* Display Destination Markers */}
            {destinationsData
                .filter(destination => selectedTypes.includes(destination.typesOfAttraction))
                .map((destination, index) => (
                    <Marker key={index} position={[destination.latitude, destination.longitude]} icon={customIcon}>
                        <Popup>
                            <div className='h-auto w-[150px]'>
                                {destination.image && (
                                    <img src={destination.image} alt={destination.name} className="h-24 w-36 object-cover" />
                                )}
                                <div className="text-left pt-2">
                                    <strong className='mb-4'>{destination.name}</strong><br />
                                    {destination.typesOfAttraction}<br />
                                    <div className="flex items-center">
                                        <FaStar color="blue" className="mr-1" /> {destination.Reviews}
                                    </div>
                                </div>
                            </div>
                        </Popup>
                    </Marker>
                ))}

            {/* Display GeoJSON Polygon */}
            <GeoJSON data={geoJsonData} style={{ color: "blue", weight: 2, fillOpacity: 0.2 }} />

            {/* Add Routing Machine */}
            <RoutingMachine from={from} to={to} />
        </MapContainer>
    );
};

export default LeafletMap;
