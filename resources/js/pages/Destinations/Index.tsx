import LandingNavbar from '@/components/own-navbar';
import { Head, usePage, Link } from '@inertiajs/react';
import { Inertia } from '@inertiajs/inertia';
import { useState, useEffect } from 'react';
import { FaHeart } from 'react-icons/fa';

interface Destination {
    id: number;
    name: string;
    municipality: string;
    types_of_attraction: string;
    image: string;
    image_url?: string;        // Add these optional fields
    display_image?: string;     // Add these optional fields
    image_source?: string;      // Add these optional fields
    reviews: number;
}

export default function Index({ destinations, mostWishlisted = [] }: { destinations: Destination[]; mostWishlisted?: Destination[] }) {
    const { auth } = usePage().props;
    
    // Debug: Check what image data we're receiving
    useEffect(() => {
        if (destinations.length > 0) {
            console.log('First destination image data:', {
                image: destinations[0].image,
                image_url: destinations[0].image_url,
                display_image: destinations[0].display_image,
                image_source: destinations[0].image_source
            });
        }
    }, [destinations]);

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
                image: destination.image, // This will store the path, not the URL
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

    // Helper function to get the best available image
    const getImageSrc = (destination: Destination): string => {
        // Priority: display_image -> image_url -> image -> image_source -> placeholder
        if (destination.display_image) {
            return destination.display_image;
        }
        if (destination.image_url) {
            return destination.image_url;
        }
        if (destination.image) {
            // If it's just a path, convert to storage URL
            return `/storage/${destination.image}`;
        }
        if (destination.image_source) {
            return destination.image_source;
        }
        return '/images/placeholder.jpg';
    };

    // Image error handler
    const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
        console.log('Image failed to load:', e.currentTarget.src);
        e.currentTarget.src = '/images/placeholder.jpg';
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
                                    <img 
                                        src={getImageSrc(destination)} 
                                        alt={destination.name} 
                                        className="h-48 w-full object-cover"
                                        onError={handleImageError}
                                    />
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
                                    <img 
                                        src={getImageSrc(destination)} 
                                        alt={destination.name} 
                                        className="h-48 w-full object-cover"
                                        onError={handleImageError}
                                    />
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