import Navbar from '@/components/own-navbar';
import { Button } from '@/components/ui/button';
import { type SharedData } from '@/types';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { FaTrash } from 'react-icons/fa';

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
            <div className="px-2 sm:px-6 md:px-5 lg:px-14 py-8 pt-24 flex flex-col justify-center text-center">
                <div className="mx-auto">
                    <h1 className="mb-4 text-2xl font-bold">My Wishlist</h1>

                    {/* Show sign-in message if the user is not authenticated */}
                    {message ? (
                        <p className="text-center text-lg text-red-500">{message}</p>
                    ) : (
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                            {wishlists.length > 0 ? (
                                wishlists.map((wishlist, index) => (
                                    <div key={index} className="h-80 w-80 flex-shrink-0 overflow-hidden border border-black sm:w-80">
                                        <div className="flex h-full flex-col justify-between">
                                            <img src={wishlist.image} alt={wishlist.name} className="h-48 w-full object-cover" />
                                            <div className="p-4 text-left">
                                                <h3 className={`mb-5 font-semibold text-gray-700 ${wishlist.destination_name.length >= 20 ? 'text-sm' : 'text-xl'}`}>
                                                    {wishlist.destination_name}
                                                </h3>

                                                <div className="flex flex-row justify-between">
                                                    <Link href={wishlist.route}>
                                                        <Button
                                                            className="mb-[2px] rounded-lg border-1 border-black bg-white px-4 py-2 font-bold text-black transition-colors hover:bg-black hover:text-white"
                                                            style={{ borderRadius: '0.8rem' }}
                                                        >
                                                            View Destination
                                                        </Button>
                                                    </Link>

                                                    <form onSubmit={(e) => submit(e, wishlist.id)}>
                                                        <Button
                                                            className="rounded-lg bg-transparent px-4 py-2 text-xl font-bold text-red-600 hover:bg-red-600 hover:text-white"
                                                            title="Remove from wishlist"
                                                            style={{ borderRadius: '0.8rem' }}
                                                        >
                                                            <FaTrash />
                                                        </Button>
                                                    </form>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="col-span-full text-center text-gray-500">Your wishlist is empty.</p>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
