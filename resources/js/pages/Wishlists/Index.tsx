import Navbar from '@/components/own-navbar';
import { Button } from '@/components/ui/button';
import { type SharedData } from '@/types';
import { Head, useForm, usePage } from '@inertiajs/react';
import { FaTrash, FaStar, FaHeart } from 'react-icons/fa';

export default function Wishlist({ wishlists, message }) {
    const { auth } = usePage<SharedData>().props;

    console.log('Wishlists:', wishlists);

    const { delete: destroy } = useForm();

    function submit(e: React.FormEvent<HTMLFormElement>, id: number) {
        e.preventDefault();
        destroy(`/wishlists/${id}`);
    }

    return (
        <>
            <Head title="Wishlist" />
            <Navbar />
            <div className="mx-auto mt-[80px] max-w-7xl px-4 py-8">
                <h1 className="mb-6 text-center text-2xl font-bold">My Wishlist</h1>
                {/* Show login prompt if not authenticated */}
                {!auth.user ? (
                    <div className="text-center">
                        <p className="mb-4 text-lg text-black">Login to Add your Wishlist</p>
                    </div>
                ) : message ? (
                    <p className="text-center text-lg text-red-500">{message}</p>
                ) : (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                        {wishlists.length > 0 ? (
                            wishlists.map((wishlist) => (
                                <div
                                    key={wishlist.id}
                                    className="overflow-hidden rounded-2xl bg-white shadow transition duration-300 hover:shadow-lg"
                                >
                                    <img src={wishlist.image} alt={wishlist.destination_name} className="h-48 w-full object-cover" />
                                    <div className="p-4">
                                        <h3 className={`font-semibold ${wishlist.destination_name.length > 23 ? 'text-sm' : 'text-lg'}`}>{wishlist.destination_name}</h3>
                                        <p className="text-sm text-gray-500">{wishlist.municipality}</p>
                                        <form onSubmit={(e) => submit(e, wishlist.id)}>
                                            <button
                                                className="mt-2 flex items-center gap-2 text-sm text-red-600 hover:underline"
                                                title="Remove from wishlist"
                                                type="submit"
                                            >
                                                <FaTrash /> Remove from Wishlist
                                            </button>
                                        </form>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="col-span-full text-center text-gray-500">Your wishlist is empty.</p>
                        )}
                    </div>
                )}
            </div>
        </>
    );
}
