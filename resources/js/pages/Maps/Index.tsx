import LandingNavbar from "@/components/own-navbar";
import LeafletMap from "@/components/LeaftletMap";
import { Head } from "@inertiajs/react";
import { useState, useEffect } from "react";
import { destinationsData } from "@/components/DestinationsData";
import { municipalityData } from "@/components/MunicipalityData";
import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";

const ItineraryPlanner = () => {
    const uniqueTypes = [
        ...new Set(
            destinationsData.map((destination) => destination.typesOfAttraction)
        ),
    ];
    const municipalities = municipalityData.map(
        (municipality) => municipality.municipality
    );
    const destinationSpots = destinationsData.map(
        (destination) => destination.name
    );

    const [selectedTypes, setSelectedTypes] = useState<string[]>(uniqueTypes);
    const [from, setFrom] = useState<string | null>(null);
    const [to, setTo] = useState<string | null>(null);
    const [distance, setDistance] = useState<string>("");
    const [time, setTime] = useState<string>("");

    const handleCheckboxChange = (type: string) => {
        setSelectedTypes((prevSelectedTypes) =>
            prevSelectedTypes.includes(type)
                ? prevSelectedTypes.filter((t) => t !== type)
                : [...prevSelectedTypes, type]
        );
    };

    const calculateDistance = (
        lat1: number,
        lon1: number,
        lat2: number,
        lon2: number
    ): number => {
        const R = 6371; // Earth's radius in km
        const dLat = (lat2 - lat1) * (Math.PI / 180);
        const dLon = (lon2 - lon1) * (Math.PI / 180);
        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * (Math.PI / 180)) *
                Math.cos(lat2 * (Math.PI / 180)) *
                Math.sin(dLon / 2) *
                Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c; // Distance in km
    };

    useEffect(() => {
        if (from && to) {
            console.log(`From: ${from}, To: ${to}`);
            const fromMunicipality = municipalityData.find(
                (municipality) => municipality.municipality === from
            );
            const toDestination = destinationsData.find(
                (destination) => destination.name === to
            );

            if (fromMunicipality && toDestination) {
                const dist = calculateDistance(
                    fromMunicipality.latitude,
                    fromMunicipality.longitude,
                    toDestination.latitude,
                    toDestination.longitude
                );
                console.log(`Distance: ${dist}`);
                setDistance(`${dist.toFixed(2)} km`);

                const averageSpeed = 40; // km/h
                const travelTime = dist / averageSpeed; // Time in hours
                setTime(`${travelTime.toFixed(2)} hours`);
            } else {
                console.log("From or To destination not found");
            }
        }
    }, [from, to]);

    return (
        <>
            <Head title="Itinerary Planner" />
            <LandingNavbar />

            <div className="mt-20 flex">
                <aside className="w-1/4 h-auto bg-gray-100 p-4 hidden">
                    <div className="mb-10">
                        {uniqueTypes.map((type, index) => (
                            <div key={index} className="mb-2">
                                <label className="flex items-center">
                                    <input
                                        type="checkbox"
                                        checked={selectedTypes.includes(type)}
                                        onChange={() =>
                                            handleCheckboxChange(type)
                                        }
                                        className="text-red-500 mr-2"
                                    />
                                    {type}
                                </label>
                            </div>
                        ))}
                    </div>
                    <Autocomplete
                        options={municipalities}
                        value={from}
                        onChange={(event, newValue) => setFrom(newValue)}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                label="From"
                                variant="outlined"
                            />
                        )}
                        className="mb-5"
                    />
                    <Autocomplete
                        options={destinationSpots}
                        value={to}
                        onChange={(event, newValue) => setTo(newValue)}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                label="To"
                                variant="outlined"
                            />
                        )}
                    />
                    {from && to && (
                        <div className="mt-4">
                            <p>Distance: {distance}</p>
                            <p>Time: {time}</p>
                        </div>
                    )}
                    <div>
                        {/* Suggest 5 nearest locations to the 'To' input */}
                        {to && (
                            <div className="mt-4">
                                <h3 className="font-semibold mb-2">
                                    Nearest Locations:
                                </h3>
                                <ul>
                                    {destinationsData
                                        .filter(
                                            (destination) =>
                                                destination.name !== to
                                        )
                                        .map((destination) => ({
                                            ...destination,
                                            distance: calculateDistance(
                                                destinationsData.find(
                                                    (d) => d.name === to
                                                )!.latitude,
                                                destinationsData.find(
                                                    (d) => d.name === to
                                                )!.longitude,
                                                destination.latitude,
                                                destination.longitude
                                            ),
                                        }))
                                        .sort((a, b) => a.distance - b.distance)
                                        .slice(0, 5)
                                        .map((destination, index) => (
                                            <li key={index}>
                                                {destination.name} -{" "}
                                                {destination.distance.toFixed(
                                                    2
                                                )}{" "}
                                                km
                                            </li>
                                        ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </aside>
                {/* <aside className="w-[5rem] h-auto relative z-10 p-4 mt-.8">
                </aside> */}
                <div className="w-full relative z-10">
                    <LeafletMap selectedTypes={selectedTypes} />
                </div>
            </div>
        </>
    );
};

export default ItineraryPlanner;
