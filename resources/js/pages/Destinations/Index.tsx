import React from 'react';
import { Head } from '@inertiajs/react';
import LandingNavbar from '@/components/own-navbar';

export default function Index({ destinations }) {
    // Group destinations by types_of_attraction
    const groupedDestinations = destinations.reduce((groups, destination) => {
        const type = destination.types_of_attraction;
        if (!groups[type]) {
            groups[type] = [];
        }
        groups[type].push(destination);
        return groups;
    }, {});

    return (
        <>
            <Head title="Destinations" />
            <LandingNavbar />

            <div className="max-w-7xl mx-auto px-4 py-8 mt-[80px]">
                <h1 className="text-2xl font-bold text-center mb-6">
                    Destinations in Surigao del Sur
                </h1>

                {Object.entries(groupedDestinations).map(([type, destinations]) => (
                    <div key={type} className="mb-10">
                        <h2 className="text-xl font-semibold mb-4 text-gray-800">{type}</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {destinations.map((destination) => (
                                <div
                                    key={destination.id}
                                    className="bg-white rounded-2xl shadow hover:shadow-lg transition duration-300 overflow-hidden"
                                >
                                    <img
                                        src={destination.image}
                                        alt={destination.name}
                                        className="h-48 w-full object-cover"
                                    />
                                    <div className="p-4">
                                        <h3 className="text-lg font-semibold">{destination.name}</h3>
                                        <p className="text-sm text-gray-500">{destination.municipality}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}
