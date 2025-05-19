import LeafletMap from '@/components/LeafletMap';
import { municipalityData } from '@/components/MunicipalityData';
import LandingNavbar from '@/components/own-navbar';
import { Head } from '@inertiajs/react';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import { useEffect, useState } from 'react';
import { FaBars, FaHeart, FaStar, FaTimes } from 'react-icons/fa'; // Import FaBars, FaTimes, and FaStar

type Destination = {
    id: number;
    types_of_attraction: string;
    name: string;
    municipality: string;
    description: string;
    image: string;
    image_source: string;
    latitude: number;
    longitude: number;
    reviews: string;
};

type Props = {
    destinations: Destination[];
};

const Index = ({ destinations = [] }: Props) => {
    console.log(destinations);

    const uniqueTypes = [...new Set(destinations.map((destination) => destination.types_of_attraction))];
    const municipalities = municipalityData.map((municipality) => municipality.municipality);
    const destinationSpots = destinations.map((destination) => destination.name);

    const [selectedTypes, setSelectedTypes] = useState<string[]>(uniqueTypes);
    const [from, setFrom] = useState<string | null>(null);
    const [to, setTo] = useState<string | null>(null);
    const [distance, setDistance] = useState<string>('');
    const [time, setTime] = useState<string>('');
    const [fromCoordinates, setFromCoordinates] = useState<{ latitude: number; longitude: number } | null>(null);
    const [toCoordinates, setToCoordinates] = useState<{ latitude: number; longitude: number } | null>(null);
    const [isSidebarVisible, setIsSidebarVisible] = useState<boolean>(false);
    const [activeMarker, setActiveMarker] = useState<number | null>(null);
    const [sidePanelData, setSidePanelData] = useState<Destination | null>(null);
    const [isSidePanelCollapsed, setIsSidePanelCollapsed] = useState(false);

    const handleCheckboxChange = (type: string) => {
        setSelectedTypes((prevSelectedTypes) =>
            prevSelectedTypes.includes(type) ? prevSelectedTypes.filter((t) => t !== type) : [...prevSelectedTypes, type],
        );
    };

    const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
        const R = 6371; // Earth's radius in km
        const dLat = (lat2 - lat1) * (Math.PI / 180);
        const dLon = (lon2 - lon1) * (Math.PI / 180);
        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c; // Distance in km
    };

    useEffect(() => {
        if (from && to) {
            console.log(`From: ${from}, To: ${to}`);
            const fromMunicipality = municipalityData.find((municipality) => municipality.municipality === from);
            const toDestination = destinations.find((destination) => destination.name === to);

            if (fromMunicipality && toDestination) {
                const dist = calculateDistance(
                    fromMunicipality.latitude,
                    fromMunicipality.longitude,
                    toDestination.latitude,
                    toDestination.longitude,
                );
                console.log(`Distance: ${dist}`);
                setDistance(`${dist.toFixed(2)} km`);

                const averageSpeed = 40; // km/h
                const travelTime = dist / averageSpeed; // Time in hours
                setTime(`${travelTime.toFixed(2)} hours`);
            } else {
                console.log('From or To destination not found');
            }
        }
    }, [from, to]);

    useEffect(() => {
        if (from) {
            const fromMunicipality = municipalityData.find((municipality) => municipality.municipality === from);
            if (fromMunicipality) {
                setFromCoordinates({
                    latitude: fromMunicipality.latitude,
                    longitude: fromMunicipality.longitude,
                });
            }
        }
        if (to) {
            const toDestination = destinations.find((destination) => destination.name === to);
            if (toDestination) {
                setToCoordinates({
                    latitude: toDestination.latitude,
                    longitude: toDestination.longitude,
                });
            }
        }
    }, [from, to]);

    // Handler for marker click from LeafletMap
    const handleMarkerClick = (destination: Destination, index: number) => {
        if (activeMarker === index) {
            setActiveMarker(null);
            setSidePanelData(null);
            setIsSidePanelCollapsed(false);
        } else {
            setActiveMarker(index);
            setSidePanelData(destination);
            setIsSidePanelCollapsed(false);
        }
    };

    // Handler for closing the side panel
    const handleClosePanel = () => {
        setActiveMarker(null);
        setSidePanelData(null);
        setIsSidePanelCollapsed(false);
    };

    // Handler for collapsing/expanding the side panel
    const handleCollapsePanel = () => {
        setIsSidePanelCollapsed((prev) => !prev);
    };

    return (
        <>
            <Head title="Maps" />
            <LandingNavbar />

            <div className="mt-20 flex">
                {/* Side Panel for Spot Details */}
                {sidePanelData && (
                    <div
                        className={`fixed top-0 left-0 z-[1000] mt-[80px] flex transform flex-col border-r border-gray-200 bg-white shadow-2xl transition-transform duration-300 ease-in-out ${isSidePanelCollapsed ? '-translate-x-full' : 'translate-x-0'} h-[calc(100vh-80px)] w-[380px] max-w-full`}
                    >
                        {/* Close Button - Center Right */}
                        <button
                            className="absolute top-1/2 right-0 z-[1120] flex h-10 w-10 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-2xl font-bold text-gray-400 shadow hover:text-gray-700 focus:outline-none"
                            onClick={handleClosePanel}
                            aria-label="Close"
                        >
                            &times;
                        </button>
                        {/* Image */}
                        {sidePanelData.image && (
                            <img src={sidePanelData.image} alt={sidePanelData.name} className="h-48 w-full rounded-b-lg object-cover" />
                        )}
                        <div className="flex flex-1 flex-col overflow-y-auto p-6">
                            <h2 className="mb-1 text-2xl font-bold text-black">{sidePanelData.name}</h2>
                            <div className="mb-2 text-base text-gray-600">{sidePanelData.types_of_attraction}</div>
                            <div className="flex gap-2">
                                <button
                                    className="flex items-center text-left gap-2 rounded py-2 font-semibold hover:underline hover:cursor-pointer"
                                    aria-label="Add to Wishlist"
                                >
                                    <FaHeart className="text-red-600" />
                                    Add to Wishlist
                                </button>
                            </div>
                            <div className="mb-2 flex items-center">
                                <span className="mr-2">Online Reviews:</span>
                                <FaStar className="mr-1 text-yellow-400" />
                                <span>{sidePanelData.reviews}</span>
                            </div>

                            <p className="pt-5">{sidePanelData.description}</p>
                            <div className="pt-5">
                                <h3 className="text-xl font-bold">Comments</h3>
                                <textarea
                                    className="mt-2 w-full rounded border border-gray-300 p-2 text-sm focus:border-blue-400 focus:outline-none"
                                    rows={3}
                                    placeholder="Add a comment..."
                                    disabled
                                ></textarea>
                                <p className="mt-1 text-xs text-gray-400">Commenting feature coming soon.</p>
                            </div>
                        </div>
                    </div>
                )}
                <aside
                    className={`fixed top-0 left-0 z-40 h-full w-100 transform bg-white p-4 transition-transform duration-300 ease-in-out ${isSidebarVisible ? 'z-20 translate-x-0' : 'z-20 -translate-x-full'}`}
                >
                    <div className="mt-20 mb-2 flex items-center justify-between">
                        <h2 className="text-sm font-semibold">Filters</h2>
                        <button onClick={() => setIsSidebarVisible(false)} className="cursor-pointer text-black">
                            <FaTimes size={20} />
                        </button>
                    </div>
                    <div className="mb-2 border-1 border-gray-400 p-2 text-sm">
                        {uniqueTypes.map((type, index) => (
                            <div key={index} className="">
                                <label className="flex items-center">
                                    <input
                                        type="checkbox"
                                        checked={selectedTypes.includes(type)}
                                        onChange={() => handleCheckboxChange(type)}
                                        className="mr-2 text-red-500"
                                    />
                                    {type}
                                </label>
                            </div>
                        ))}
                    </div>
                    <p className="mt-4 mb-4 text-sm">
                        <strong>Direction:</strong> The From-To feature specifies the starting point of a selection, while the to feature specifies
                        the ending point. Together, it calculates the shortest path of the destination.
                    </p>
                    <Autocomplete
                        options={municipalities}
                        value={from}
                        onChange={(event, newValue) => setFrom(newValue)}
                        renderInput={(params) => <TextField {...params} label="From" variant="outlined" />}
                        className="mb-3"
                    />
                    <Autocomplete
                        options={destinationSpots}
                        value={to}
                        onChange={(event, newValue) => setTo(newValue)}
                        renderInput={(params) => <TextField {...params} label="To" variant="outlined" />}
                    />
                    <div>
                        {/* Suggest 5 nearest locations to the 'To' input */}
                        {to && destinations.length > 0 && destinations.find((d) => d.name === to) && (
                            <div className="mt-4">
                                <h3 className="mb-2 text-sm font-semibold">Nearest Locations:</h3>
                                <ul className="gap-5 text-sm">
                                    {destinations
                                        .filter((destination) => destination.name !== to)
                                        .map((destination) => {
                                            const toDestination = destinations.find((d) => d.name === to);
                                            if (!toDestination || !destination) return null; // Ensure destination isn't null

                                            return {
                                                ...destination,
                                                distance: calculateDistance(
                                                    toDestination.latitude,
                                                    toDestination.longitude,
                                                    destination.latitude,
                                                    destination.longitude,
                                                ),
                                            };
                                        })
                                        .filter((destination) => destination !== null) // Ensure no nulls
                                        .sort((a, b) => a.distance - b.distance)
                                        .slice(0, 5)
                                        .map((destination, index) => (
                                            <li key={index}>{destination?.name}</li> // Safe access with `destination?.name`
                                        ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </aside>
                <button
                    className="fixed top-1/2 left-0 z-30 -translate-y-1/2 transform rounded-r-lg bg-gray-100 p-2 text-sm text-black shadow-md"
                    onClick={() => setIsSidebarVisible(!isSidebarVisible)}
                >
                    {isSidebarVisible ? <FaTimes size={20} /> : <FaBars size={20} />}
                </button>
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
