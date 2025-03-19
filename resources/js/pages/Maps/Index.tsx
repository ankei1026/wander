import { destinationsData } from '@/components/DestinationsData';
import LeafletMap from '@/components/LeaftletMap';
import { municipalityData } from '@/components/MunicipalityData';
import LandingNavbar from '@/components/own-navbar';
import { Head } from '@inertiajs/react';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import { useEffect, useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa'; // Import FaBars and FaTimes

const MapConstructor = () => {
    const uniqueTypes = [...new Set(destinationsData.map((destination) => destination.typesOfAttraction))];
    const municipalities = municipalityData.map((municipality) => municipality.municipality);
    const destinationSpots = destinationsData.map((destination) => destination.name);

    const [selectedTypes, setSelectedTypes] = useState<string[]>(uniqueTypes);
    const [from, setFrom] = useState<string | null>(null);
    const [to, setTo] = useState<string | null>(null);
    const [distance, setDistance] = useState<string>('');
    const [time, setTime] = useState<string>('');
    const [fromCoordinates, setFromCoordinates] = useState<{ latitude: number; longitude: number } | null>(null);
    const [toCoordinates, setToCoordinates] = useState<{ latitude: number; longitude: number } | null>(null);
    const [isSidebarVisible, setIsSidebarVisible] = useState<boolean>(false);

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
            const toDestination = destinationsData.find((destination) => destination.name === to);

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
            const toDestination = destinationsData.find((destination) => destination.name === to);
            if (toDestination) {
                setToCoordinates({
                    latitude: toDestination.latitude,
                    longitude: toDestination.longitude,
                });
            }
        }
    }, [from, to]);

    return (
        <>
            <Head title="Maps" />
            <LandingNavbar />

            <div className="mt-20 flex">
                <aside
                    className={`fixed top-0 left-0 h-full w-100 transform bg-white p-4 transition-transform duration-300 ease-in-out ${isSidebarVisible ? 'z-20 translate-x-0' : 'z-20 -translate-x-full'}`}
                >
                    <div className="mt-20 mb-2 flex items-center justify-between">
                        <h2 className="text-sm font-semibold">Filters</h2>
                        <button onClick={() => setIsSidebarVisible(false)} className="text-black cursor-pointer">
                            <FaTimes size={20} />
                        </button>
                    </div>
                    <div className="mb-2 text-sm border-1 border-gray-400 p-2">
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
                    <p className='text-sm mt-4 mb-4'>
                        <strong>Direction:</strong>{" "} The From-To feature specifies the starting point of a selection, while the to feature specifies the ending point.
                        Together, it calculates the shortest path of the destination.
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
                        {to && (
                            <div className="mt-4">
                                <h3 className="mb-2 font-semibold text-sm">Nearest Locations:</h3>
                                <ul className='text-sm gap-5'>
                                    {destinationsData
                                        .filter((destination) => destination.name !== to)
                                        .map((destination) => ({
                                            ...destination,
                                            distance: calculateDistance(
                                                destinationsData.find((d) => d.name === to)!.latitude,
                                                destinationsData.find((d) => d.name === to)!.longitude,
                                                destination.latitude,
                                                destination.longitude,
                                            ),
                                        }))
                                        .sort((a, b) => a.distance - b.distance)
                                        .slice(0, 5)
                                        .map((destination, index) => (
                                            <li key={index}>
                                                {destination.name} - {destination.distance.toFixed(2)} km
                                            </li>
                                        ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </aside>
                <aside className="h-auto w-auto bg-white p-2">
                    <button
                        className="flex flex-col items-center rounded-lg border-1 border-gray-400 p-2 cursor-pointer"
                        onClick={() => setIsSidebarVisible(!isSidebarVisible)}

                    >
                        <FaBars />
                        Menu
                    </button>
                </aside>
                <div className="relative z-10 w-full">
                    <LeafletMap selectedTypes={selectedTypes} from={fromCoordinates} to={toCoordinates} />
                </div>
            </div>
        </>
    );
};

export default MapConstructor;
