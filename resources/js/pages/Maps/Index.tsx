import LeafletMap from '@/components/LeafletMap';
import { municipalityData } from '@/components/MunicipalityData';
import LandingNavbar from '@/components/own-navbar';
import { Head, usePage } from '@inertiajs/react';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import { useEffect, useState } from 'react';
import { FaBars, FaStar, FaTimes } from 'react-icons/fa';
import Commentsection from './Commentsection';

type Destination = {
    id: number;
    types_of_attraction: string;
    name: string;
    municipality: string;
    description: string;
    image: string;
    image_url: string;        // Add this
    display_image: string;     // Add this
    image_source: string;
    latitude: number;
    longitude: number;
    reviews: string;
};

type Props = {
    destinations: Destination[];
};

const Index = ({ destinations = [] }: Props) => {
    // Helper to get query params
    function getQueryParam(param: string): string | null {
        if (typeof window === 'undefined') return null;
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get(param);
    }
    const uniqueTypes = [...new Set(destinations.map((d) => d.types_of_attraction))];
    const municipalities = municipalityData.map((m) => m.municipality);
    const destinationSpots = destinations.map((d) => d.name);

    const [selectedTypes, setSelectedTypes] = useState<string[]>(uniqueTypes);
    const [from, setFrom] = useState<string | null>(null);
    const [to, setTo] = useState<string | null>(null);
    const [distance, setDistance] = useState<string>('');
    const [time, setTime] = useState<string>('');
    const [fromCoordinates, setFromCoordinates] = useState<{ latitude: number; longitude: number } | null>(null);
    const [toCoordinates, setToCoordinates] = useState<{ latitude: number; longitude: number } | null>(null);
    const [isSidebarVisible, setIsSidebarVisible] = useState(false);
    const [activeMarker, setActiveMarker] = useState<number | null>(null);
    const [sidePanelData, setSidePanelData] = useState<Destination | null>(null);
    const [isSidePanelCollapsed, setIsSidePanelCollapsed] = useState(false);
    const [searchTerm, setSearchTerm] = useState<string>('');

    // Sync ?to= param in URL with state (works on mount and when URL changes)
    useEffect(() => {
        const toParam = getQueryParam('to');
        if (toParam && destinationSpots.includes(toParam)) {
            setTo((prev) => (prev !== toParam ? toParam : prev));
            setSearchTerm((prev) => (prev !== toParam ? toParam : prev));
        }
    }, [typeof window !== 'undefined' ? window.location.search : '']);

    // Utility: Haversine formula
    const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
        const R = 6371;
        const dLat = ((lat2 - lat1) * Math.PI) / 180;
        const dLon = ((lon2 - lon1) * Math.PI) / 180;
        const a = Math.sin(dLat / 2) ** 2 + Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    };

    // Get K nearest neighbors to destination
    const getKNearestDestinations = (target: Destination, k: number): Destination[] => {
        return destinations
            .filter((d) => d.name !== target.name)
            .map((d) => ({ ...d, distance: calculateDistance(target.latitude, target.longitude, d.latitude, d.longitude) }))
            .sort((a, b) => a.distance - b.distance)
            .slice(0, k);
    };

    // Update Distance and Travel Time
    useEffect(() => {
        const fromData = municipalityData.find((m) => m.municipality === from);
        const toData = destinations.find((d) => d.name === to);
        if (fromData && toData) {
            const dist = calculateDistance(fromData.latitude, fromData.longitude, toData.latitude, toData.longitude);
            const travelTime = dist / 40;
            setDistance(`${dist.toFixed(2)} km`);
            setTime(`${travelTime.toFixed(2)} hours`);
        }
    }, [from, to]);

    // Set coordinates for routing
    useEffect(() => {
        const fromData = municipalityData.find((m) => m.municipality === from);
        const toData = destinations.find((d) => d.name === to);
        setFromCoordinates(fromData ? { latitude: fromData.latitude, longitude: fromData.longitude } : null);
        setToCoordinates(toData ? { latitude: toData.latitude, longitude: toData.longitude } : null);
    }, [from, to]);

    // Marker interaction: Toggle active marker, update searchbar, close side panel if deactivating
    const handleMarkerClick = (destination: Destination, index: number) => {
        if (activeMarker === index) {
            // Deactivate marker, clear searchbar, close side panel
            setActiveMarker(null);
            setSearchTerm('');
            setSidePanelData(null);
            if (typeof window !== 'undefined' && window.setMapSearchTerm) window.setMapSearchTerm('');
        } else {
            // Activate marker, update searchbar, do not open side panel
            setActiveMarker(index);
            setSearchTerm(destination.name);
            if (typeof window !== 'undefined' && window.setMapSearchTerm) window.setMapSearchTerm(destination.name);
            // Do not open side panel here
        }
    };

    // Open side panel for a destination (e.g., from a 'Click More' button)
    const handleOpenSidePanel = (destination: Destination) => {
        setSidePanelData(destination);
        setIsSidePanelCollapsed(false);
        // Do not change activeMarker or searchTerm here
    };

    // Expose to window for LeafletMap popup button
    if (typeof window !== 'undefined') {
        window.handleOpenSidePanel = handleOpenSidePanel;
    }

    // Expose to window for LeafletMap popup button
    if (typeof window !== 'undefined') {
        window.handleOpenSidePanel = handleOpenSidePanel;
    }

    return (
        <>
            <Head title="Maps" />
            <LandingNavbar />
            <div className="mt-20">
                {/* Sidebar for filters and input */}
                <aside
                    className={`fixed top-0 left-0 z-40 h-full w-[300px] transform bg-white p-4 shadow-lg transition-transform duration-300 ${isSidebarVisible ? 'translate-x-0' : '-translate-x-full'}`}
                >
                    <div className="mt-20 mb-4 flex items-center justify-between">
                        <h2 className="text-base font-semibold">Filters</h2>
                        <FaTimes onClick={() => setIsSidebarVisible(false)} className="cursor-pointer" />
                    </div>
                    <div className="space-y-2 text-sm">
                        {uniqueTypes.map((type) => (
                            <label key={type} className="block">
                                <input
                                    type="checkbox"
                                    checked={selectedTypes.includes(type)}
                                    onChange={() =>
                                        setSelectedTypes((prev) => (prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]))
                                    }
                                    className="mr-2"
                                />
                                {type}
                            </label>
                        ))}
                    </div>

                    <div className="mt-6 text-sm">
                        <p className="mb-2 font-medium">From-To Route</p>
                        <Autocomplete
                            options={municipalities}
                            value={from}
                            onChange={(e, v) => setFrom(v)}
                            renderInput={(params) => <TextField {...params} label="From" variant="outlined" />}
                            className="mb-3"
                        />
                        <Autocomplete
                            options={destinationSpots}
                            value={to}
                            onChange={(e, v) => setTo(v)}
                            renderInput={(params) => <TextField {...params} label="To" variant="outlined" />}
                            className="mb-3"
                        />
                    </div>

                    {to && (
                        <div className="mt-5 text-left">
                            <h3 className="text-sm font-semibold">Nearest Destinations</h3>
                            <span className="text-sm text-gray-400">Click the Spots to Display</span>
                            <ul className="mt-2 list-inside list-disc space-y-1 text-sm">
                                {getKNearestDestinations(destinations.find((d) => d.name === to)!, 5).map((dest, i) => {
                                    // Find the index of the destination in the main destinations array
                                    const destIndex = destinations.findIndex((d) => d.name === dest.name);
                                    return (
                                        <li key={i}>
                                            <button
                                                className="marker-btn text-blue-600 hover:underline focus:outline-none"
                                                onClick={() => {
                                                    if (activeMarker === destIndex) {
                                                        handleMarkerClick(dest, destIndex);
                                                        // Close the marker popup when deactivating
                                                        if (typeof window !== 'undefined' && window.closeMapMarkerPopup) {
                                                            window.closeMapMarkerPopup(destIndex);
                                                        }
                                                    } else {
                                                        handleMarkerClick(dest, destIndex);
                                                        if (typeof window !== 'undefined' && window.openMapMarkerPopup) {
                                                            window.openMapMarkerPopup(destIndex);
                                                        }
                                                    }
                                                }}
                                            >
                                                {dest.name}
                                            </button>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    )}
                </aside>

                {/* Sidebar Toggle Button */}
                <button
                    className="fixed top-1/2 left-0 z-30 -translate-y-1/2 rounded-r-lg bg-white p-2 shadow"
                    onClick={() => setIsSidebarVisible(!isSidebarVisible)}
                >
                    {isSidebarVisible ? <FaTimes /> : <FaBars />}
                </button>

                {/* Side Panel for Destination Info */}
               {/* Side Panel for Destination Info */}
{sidePanelData && (
    <div
        className={`fixed overflow-auto top-0 left-0 z-40 mt-20 h-[calc(100vh-80px)] w-[380px] bg-white shadow-xl transition-transform duration-300 ease-in-out ${isSidePanelCollapsed ? '-translate-x-full' : 'translate-x-0'} side-panel`}
    >
        <button
            className="fixed top-1/4 right-4 translate-x-1/2 -translate-y-1/2 transform rounded-full bg-white p-2 shadow"
            onClick={() => {
                setSidePanelData(null);
            }}
        >
            &times;
        </button>
        
        {/* Updated image section with storage link support */}
        {sidePanelData.display_image ? (
            <img 
                src={sidePanelData.display_image} 
                alt={sidePanelData.name} 
                className="h-48 w-full rounded-b object-cover"
                onError={(e) => {
                    // Fallback if image fails to load
                    console.log('Image failed to load:', sidePanelData.display_image);
                    e.currentTarget.src = '/images/placeholder.jpg'; // Make sure you have a placeholder
                }}
            />
        ) : (
            <div className="h-48 w-full rounded-b bg-gray-200 flex items-center justify-center">
                <span className="text-gray-400">No image available</span>
            </div>
        )}
        
        <div className="p-4 text-sm">
            <h2 className="text-xl font-bold">{sidePanelData.name}</h2>
            <p className="text-gray-600">{sidePanelData.types_of_attraction}</p>
            {sidePanelData.image_source && (
                <p className="mt-2 text-gray-600">
                    Image Source:{' '}
                    <span className="text-gray-500">
                        <a href={sidePanelData.image_source} target="_blank" rel="noopener noreferrer">
                            Click Here
                        </a>
                    </span>
                </p>
            )}
            <div className="mt-2 flex items-center">
                <FaStar className="mr-1 text-yellow-400" />
                <span className="text-gray-600">
                    Online Reviews: <span className="text-gray-500">{sidePanelData.reviews}</span>
                </span>
            </div>
            <p className="mt-4">{sidePanelData.description}</p>
            {/* Comment Section */}
            <div className="mt-4">
                <Commentsection 
                    destinationName={sidePanelData.name} 
                    currentUserId={usePage().props.auth?.user?.id} 
                />
            </div>
        </div>
    </div>
)}

                {/* Main Map */}
                <div className="relative z-10 w-full">
                    <LeafletMap
                        selectedTypes={selectedTypes}
                        from={fromCoordinates}
                        to={toCoordinates}
                        destinations={destinations}
                        onMarkerClick={handleMarkerClick}
                        activeMarker={activeMarker}
                    />
                </div>
            </div>
        </>
    );
};

export default Index;
