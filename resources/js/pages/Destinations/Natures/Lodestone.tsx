import LandingNavbar from '@/components/own-navbar';
import SpotsMap from '@/components/SpotsMap';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { type SharedData } from '@/types';
import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { FaHeart, FaStar } from 'react-icons/fa';

export default function Index({ comments }: { comments: { id: number; content: string; user: { name: string } }[] }) {
    const { auth } = usePage<SharedData>().props;
    const user = auth?.user;

    const [showAlert, setShowAlert] = useState(false);

    const wishlistForm = useForm({
        destination_name: '',
        route: '',
        image: '',
        user_id: user?.id,
    });

    const commentForm = useForm({
        content: '',
    });

    function handleWishlistSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (!user) {
            setShowAlert(true);
            setTimeout(() => setShowAlert(false), 3000);
            return;
        }

        router.post('/wishlists', wishlistForm.data, {
            onSuccess: () => {
                console.log('Added to Wishlist!');
            },
            onError: (errors) => {
                console.error('Failed to add:', errors);
            },
        });
    }

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (!user) {
            alert('Please sign in to post a comment.');
            return;
        }

        commentForm.post('/comments', {
            onSuccess: () => {
                commentForm.setData('content', ''); // Clear input after successful submission
            },
        });
    }

    const SpotData = [
        {
            typesOfAttraction: 'Nature',
            name: 'Lodestone Shores Resort',
            municipality: 'Hinatuan',
            image: '/assets/images/Lodestone.jpg',
            route: '/destinations/natures/lodestone',
            image_source: 'https://phshirt.com/surigao-del-sur/hinatuan/lodgestone-shores-resort-hinatuan/',
            latitude: 8.3742,
            longitude: 126.3345,
            Reviews: '4.6 (41)',
        },
    ];

    const center = [SpotData[0].latitude, SpotData[0].longitude];

    return (
        <>
            <Head title="Lodestone Shores Resort" />
            <LandingNavbar />
            <div className="px-3 pt-24 pb-8 text-sm sm:px-3 md:px-6 xl:px-[13.2rem]">
                <div className="flex flex-row items-center gap-2">
                    <Link href="/" className="hover:underline">
                        Home
                    </Link>
                    <span>&gt;</span>
                    <Link href="/destinations" className="hover:underline">
                        Destinations
                    </Link>
                    <span>&gt;</span>
                    <Link href="/destinations/natures" className="hover:underline">
                        Natures
                    </Link>
                    <span>&gt;</span>
                    <Link href={SpotData[0].route} className="hover:underline">
                        {SpotData[0].name}
                    </Link>
                </div>
            </div>
            <div>
                <div className="mb-8 flex items-center justify-center">
                    <h1 className="text-lg font-bold md:text-2xl lg:text-4xl">{SpotData[0].name}</h1>
                </div>
                <img src={SpotData[0].image} alt="Lodestone Shores Resort" className="h-[40vh] w-full sm:h-[60vh]" />

                <div className="flex justify-between gap-4 px-3 pt-8 sm:px-3 md:px-24 xl:px-[13.2rem]">
                    <p className="flex items-center gap-2">
                        Reviews: <FaStar className="text-yellow-400" /> <span className="font-bold">{SpotData[0].Reviews}</span>
                    </p>
                    <form onSubmit={handleWishlistSubmit}>
                        <button
                            type="submit"
                            className="flex cursor-pointer items-center gap-2 font-bold hover:underline"
                            onClick={() => {
                                if (!user) return;
                                wishlistForm.setData({
                                    destination_name: SpotData[0].name,
                                    route: SpotData[0].route,
                                    image: SpotData[0].image,
                                    user_id: user?.id,
                                });
                            }}
                        >
                            <FaHeart className="text-red-600" />
                            Add to Wishlist
                        </button>
                    </form>
                    {showAlert && (
                        <Alert className="fixed top-5 left-1/2 -translate-x-1/2 transform rounded-lg bg-red-500 px-4 py-2 text-white shadow-lg">
                            <AlertTitle className="font-bold">Sign in required</AlertTitle>
                            <AlertDescription>Please sign in to add to wishlist.</AlertDescription>
                        </Alert>
                    )}
                </div>
                <div className="px-3 pt-8 sm:px-3 md:px-24 xl:px-[13.2rem]">
                    <p>
                        Image Source:{' '}
                        <a href={SpotData[0].image_source} className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">
                            {SpotData[0].image_source}
                        </a>
                    </p>
                </div>

                <div className="px-3 pt-8 sm:px-3 md:px-24 xl:px-[13.2rem]">
                    <div>
                        <p className="pb-4 text-lg md:text-base">
                            <span className="font-bold">Lodestone Shores Resort</span> is a beautiful seaside retreat located in{' '}
                            <span className="font-bold">Hinatuan, Surigao del Sur, in the Philippines</span>
                            {', '}Situated along the pristine coastline, this resort offers stunning views of the Pacific Ocean, making it a perfect
                            getaway for travelers seeking relaxation and adventure. It is easily accessible from the town center and is a great stop
                            for those exploring Hinatuan’s famous attractions, such as the Enchanted River and nearby island destinations. With its
                            peaceful ambiance and natural beauty, Lodestone Shores Resort provides a refreshing escape from the busy city life.
                        </p>

                        <p className="text-lg md:text-base">
                            It is known for its cozy accommodations, well-maintained beachfront, and a variety of activities that allow guests to
                            fully enjoy their stay. Visitors can take a dip in the clear waters, lounge on the sandy shore, or engage in water
                            activities like snorkeling and kayaking. The resort also offers delicious local seafood dishes and has spaces for
                            gatherings, making it an ideal spot for families, couples, and groups. Whether you’re looking to unwind by the sea or
                            explore the wonders of Hinatuan, Lodestone Shores Resort provides a perfect balance of comfort and adventure.
                        </p>
                    </div>
                </div>
                <div className="relative z-10 mb-24 h-[40vh] w-full px-24 pt-8 pb-8 sm:px-3 md:px-24 xl:px-[13.2rem]">
                    <h3 className="mb-4 text-lg font-bold md:text-xl lg:text-2xl">{SpotData[0].name} on Maps</h3>
                    <SpotsMap selectedTypes={['Nature']} destinationsData={SpotData} center={center} />
                </div>

                <div className="relative z-10 mb-12 h-[40vh] w-full px-24 pt-8 sm:px-3 md:px-24 xl:px-[13.2rem]">
                    <h3 className="mb-4 text-lg font-bold md:text-xl lg:text-2xl">Comments</h3>
                    <form onSubmit={submit}>
                        <Textarea
                            className="mt-2 mb-4"
                            placeholder="Type your thoughts here."
                            value={commentForm.data.content}
                            onChange={(e) => commentForm.setData('content', e.target.value)}
                        />
                        <Button className="w-full" type="submit">
                            Submit
                        </Button>
                    </form>

                    {/* ✅ Render Comments */}
                    <div className="mt-6 space-y-4">
                        {comments && comments.length > 0 ? (
                            comments.map((comment) => (
                                <div key={comment.id} className="border-b pb-2">
                                    <p className="font-bold">{comment.user.name}</p>
                                    <p>{comment.content}</p>
                                </div>
                            ))
                        ) : (
                            <p>No comments yet.</p>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}
