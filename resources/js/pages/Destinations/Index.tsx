import LandingNavbar from '@/components/own-navbar';
import { Head, usePage, Link } from '@inertiajs/react';
import { Inertia } from '@inertiajs/inertia';
import { useState } from 'react';
import { FaHeart } from 'react-icons/fa';

interface Destination {
    id: number;
    name: string;
    municipality: string;
    types_of_attraction: string;
    image: string;
    reviews: number;
}

export default function Index({ destinations, mostWishlisted = [] }: { destinations: Destination[]; mostWishlisted?: Destination[] }) {
    const { auth } = usePage().props;
    const groupedDestinations = destinations.reduce(
        (groups, destination) => {
            const type = destination.types_of_attraction;
            if (!groups[type]) {
                groups[type] = [];
            }
            groups[type].push(destination);
            return groups;
        },
        {} as Record<string, Destination[]>,
    );

    const [processing, setProcessing] = useState(false);

    const [addedIds, setAddedIds] = useState<number[]>([]);

    const handleAddToWishlist = (destination: Destination) => {
        setProcessing(true);
        Inertia.post(
            '/wishlists',
            {
                destination_name: destination.name,
                reviews: destination.reviews,
                municipality: destination.municipality,
                image: destination.image,
            },
            {
                onSuccess: () => {
                    setAddedIds((prev) => [...prev, destination.id]);
                    Inertia.visit('/wishlists');
                },
                onFinish: () => {
                    setProcessing(false);
                },
            }
        );
    };

    return (
        <>
            <Head title="Destinations" />
            <LandingNavbar />

            <div className="mx-auto mt-[80px] max-w-7xl px-4 py-8">
                <h1 className="mb-6 text-center text-2xl font-bold">Recommended Destinations</h1>

                {/* Most Wishlisted Section */}
                {mostWishlisted.length > 0 && (
                    <div className="mb-10">
                        <h2 className="mb-4 text-xl font-bold text-red-600">Most Added to Wishlist</h2>
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                            {mostWishlisted.map((destination) => (
                                <div
                                    key={destination.id}
                                    className="overflow-hidden rounded-2xl bg-white shadow transition duration-300 hover:shadow-lg"
                                >
                                    <img src={destination.image} alt={destination.name} className="h-48 w-full object-cover" />
                                    <div className="p-4">
                                        <h3 className={`font-semibold ${destination.name.length > 23 ? 'text-sm' : 'text-lg'}`}>
                                            {destination.name}
                                        </h3>
                                        <p className="text-sm text-gray-500">{destination.municipality}</p>
                                        {auth?.user ? (
                                            <button
                                                className="mt-2 flex items-center gap-2 text-sm text-red-600 hover:underline disabled:opacity-50"
                                                onClick={() => handleAddToWishlist(destination)}
                                                disabled={processing || addedIds.includes(destination.id)}
                                            >
                                                <FaHeart />
                                                {addedIds.includes(destination.id) ? 'Added!' : 'Add to Wishlist'}
                                            </button>
                                        ) : (
                                            <Link
                                                href="/login"
                                                className="mt-2 flex items-center gap-2 text-sm text-red-600 hover:underline"
                                            >
                                                <FaHeart />
                                                Login to Add to Wishlist
                                            </Link>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                <h1 className="mb-6 text-center text-2xl font-bold">Destinations in Surigao del Sur</h1>

                {Object.entries(groupedDestinations).map(([type, group]) => (
                    <div key={type} className="mb-10">
                        <h2 className="mb-4 text-xl font-semibold text-gray-800">{type}</h2>
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                            {group.map((destination) => (
                                <div
                                    key={destination.id}
                                    className="overflow-hidden rounded-2xl bg-white shadow transition duration-300 hover:shadow-lg"
                                >
                                    <img src={destination.image} alt={destination.name} className="h-48 w-full object-cover" />
                                    <div className="p-4">
                                        <h3 className={`font-semibold ${destination.name.length > 23 ? 'text-sm' : 'text-lg'}`}>
                                            {destination.name}
                                        </h3>
                                        <p className="text-sm text-gray-500">{destination.municipality}</p>
                                        {auth?.user ? (
                                            <button
                                                className="mt-2 flex items-center gap-2 text-sm text-red-600 hover:underline disabled:opacity-50"
                                                onClick={() => handleAddToWishlist(destination)}
                                                disabled={processing || addedIds.includes(destination.id)}
                                            >
                                                <FaHeart />
                                                {addedIds.includes(destination.id) ? 'Added!' : 'Add to Wishlist'}
                                            </button>
                                        ) : (
                                            <Link
                                                href="/login"
                                                className="mt-2 flex items-center gap-2 text-sm text-red-600 hover:underline"
                                            >
                                                <FaHeart />
                                                Login to Add to Wishlist
                                            </Link>
                                        )}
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
