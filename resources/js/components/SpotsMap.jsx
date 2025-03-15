import { MapContainer, TileLayer, Marker, Popup, GeoJSON } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { FaStar } from 'react-icons/fa';
import geoJsonData from '@/components/geodata';
import L from 'leaflet';
import pinlocation from '@/components/pin-location.svg'

const customIcon = L.icon({
    iconUrl: pinlocation, // Ensure the image is in the "public" folder
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
});

const LeafletMap = ({ selectedTypes, destinationsData, center }) => {
    return (
        <MapContainer center={center} zoom={10} className="h-[40vh] w-full">
            <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />

            {/* Display GeoJSON Data */}
            <GeoJSON data={geoJsonData} />

            {/* Display Destination Markers */}
            {destinationsData
                .filter(destination => selectedTypes.includes(destination.typesOfAttraction))
                .map((destination, index) => (
                    <Marker key={index} position={[destination.latitude, destination.longitude]} icon={customIcon}>
                        <Popup>
                            <div>
                                {destination.image && (
                                    <img src={destination.image} alt={destination.name} className="h-24 w-full object-cover" />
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
        </MapContainer>
    );
};

export default LeafletMap;
