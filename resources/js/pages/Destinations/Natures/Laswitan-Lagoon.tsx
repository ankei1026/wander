import LandingNavbar from '@/components/own-navbar';
import SpotsMap from '@/components/SpotsMap';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import CommentSection from '@/pages/Destinations/commentsection';
import { type SharedData } from '@/types';
import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { FaHeart, FaStar } from 'react-icons/fa';

export default function Index() {
    const { auth } = usePage<SharedData>().props;
    const user = auth?.user;

    const [comments, setComments] = useState([]);

    useEffect(() => {
        fetch(`/comments/fetch/${SpotData[0].name}`)
            .then((response) => response.json())
            .then((data) => setComments(data))
            .catch((error) => console.error('Error fetching comments:', error));
    }, []);

    const SpotData = [
        {
            typesOfAttraction: 'Nature',
            name: 'Laswitan Lagoon',
            municipality: 'Cortes',
            image: '/assets/images/Laswitan Lagoon.jpg',
            route: 'destinations/natures/laswitan-lagoon',
            image_source: 'https://steemit.com/appics/@jemmanuel/appics-v1-appics-im-94245',
            latitude: 9.3121047,
            longitude: 126.191722,
            Reviews: '4.4 (255)',
        },
    ];

    const [showAlert, setShowAlert] = useState(false);
    const wishlistForm = useForm({
        destination_name: '',
        route: '',
        image: '',
        user_id: user?.id,
    });

    const commentForm = useForm({
        destination_name: SpotData[0].name, // Ensure destination_name is included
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

    const center = [SpotData[0].latitude, SpotData[0].longitude];

    return (
        <>
            <Head title={SpotData[0].name} />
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
                </div>
            </div>
            <div>
                <div className="mb-8 flex items-center justify-center">
                    <h1 className="text-lg font-bold md:text-2xl lg:text-4xl">{SpotData[0].name}</h1>
                </div>
                <img src={SpotData[0].image} alt="Lodestone Shores Resort" className="h-[40vh] w-full sm:h-[60vh]" />

                <div className="flex justify-between gap-4 px-3 pt-8 sm:px-3 md:px-24 xl:px-[13.2rem]">
                    <p className="flex items-center gap-2">
                        Online Reviews: <FaStar className="text-yellow-400" /> <span className="font-bold">{SpotData[0].Reviews}</span>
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
                            A unique natural wonder, Laswitan Lagoon is a saltwater lagoon formed by the powerful waves of the Pacific Ocean crashing
                            against the rock formations. The impact creates a stunning waterfall-like effect, as seawater splashes over the cliffs and
                            flows into the lagoon.
                        </p>

                        <p className="text-lg md:text-base">
                            Visitors can swim in the calm waters of the lagoon while enjoying the dramatic display of nature’s power. The best time to
                            visit is during the Ber months (September–December), when the waves are at their strongest, creating the most impressive
                            splashes. Laswitan Lagoon is a must-see destination for those looking for something different from the typical beach and
                            waterfall attractions.
                        </p>
                    </div>
                </div>
                <div className="relative z-10 mb-24 h-[40vh] w-full px-3 pt-8 sm:px-3 md:px-24 xl:px-[13.2rem]">
                    <h3 className="mb-4 text-lg font-bold md:text-xl lg:text-2xl">{SpotData[0].name} on Maps</h3>
                    <SpotsMap selectedTypes={['Nature']} destinationsData={SpotData} center={center} />
                </div>

                <div className="relative z-10 mb-12 h-[40vh] w-full px-3 pt-8 sm:px-3 md:px-24 xl:px-[13.2rem]">
                    <CommentSection destinationName={SpotData[0].name} comments={comments} />
                </div>
            </div>
        </>
    );
}
