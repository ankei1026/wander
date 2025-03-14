import { useState, useEffect } from "react";
import LandingNavbar from "../../../Components/LandingNavbar";
import { Head, Link } from "@inertiajs/react";
import SpotsMap from "../../../components/spotsmap";
import { FaHeart, FaStar } from "react-icons/fa";
import SignInDialog from "../../../Components/SignInDialog";
import axios from "axios";
import AlertComponent from "../../../Components/Alert";
import CommentSection from "../../../Components/CommentSection";

interface User {
    id: number;
    token: string;
}

interface Auth {
    user?: User | null;
}

export default function Index({ auth }: { auth: Auth }) {
    const SpotData = [
        {
            typesOfAttraction: "Nature",
            name: "Lodestone Shores Resort",
            municipality: "Hinatuan",
            image: "/assets/images/Lodestone.jpg",
            latitude: 8.3742,
            longitude: 126.3345,
            Reviews: "4.6 (41)",
        },
    ];

    const center = [SpotData[0].latitude, SpotData[0].longitude];

    const [isSignInDialogOpen, setIsSignInDialogOpen] = useState(false);
    const isLoggedIn = Boolean(auth?.user);
    const [alert, setAlert] = useState<{
        title: string;
        description: string;
    } | null>(null);

    useEffect(() => {
        if (auth?.user) {
            localStorage.setItem('token', auth.user.token);
            console.log("token", auth.user.token);
        }
    }, [auth]);


    const handleAddToWishlist = () => {
        console.log("Add to Wishlist button clicked");
        if (!isLoggedIn) {
            setIsSignInDialogOpen(true);
        } else {
            axios
                .post("/wishlist", {

                    destination_name: SpotData[0].name,
                    image: SpotData[0].image,
                    route: window.location.pathname,
                }, {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                    }
                })
                .then((response) => {
                    setAlert({
                        title: "Added to Wishlist",
                        description:
                            "The destination has been added to your wishlist.",

                    });
                })
                .catch((error) => {
                    console.error(
                        "Error adding to wishlist:",
                        error.response || error.message
                    );
                    setAlert({
                        title: "Error",
                        description:
                            "There was an error adding the destination to your wishlist.",
                    });
                });
        }
    };

    return (
        <>
            <Head title="Lodestone Shores Resort" />
            <LandingNavbar />
            <div className="px-24 sm:px-3 md:px-6 xl:px-[13.2rem] pt-24 pb-8">
                <div className="flex flex-row items-center gap-2">
                    <Link href="/" className="hover:underline">
                        Home
                    </Link>
                    <span>&gt;</span>
                    <Link href="/destinations" className="hover:underline">
                        Destinations
                    </Link>
                    <span>&gt;</span>
                    <Link
                        href="/destinations/natures"
                        className="hover:underline"
                    >
                        Natures
                    </Link>
                    <span>&gt;</span>
                    <Link
                        href="/destinations/natures/enchanted-river"
                        className="hover:underline"
                    >
                        {SpotData[0].name}
                    </Link>
                </div>
            </div>
            <div>
                <div className="flex justify-center items-center mb-8">
                    <h1 className="font-bold text-lg md:text-2xl lg:text-4xl">
                        {SpotData[0].name}
                    </h1>
                </div>
                <img
                    src={SpotData[0].image}
                    alt="Lodestone Shores Resort"
                    className="h-[40vh] w-full sm:h-[60vh]"
                />
                <div className="px-24 sm:px-3 md:px-24 xl:px-[13.2rem] pt-8 flex gap-4 justify-between">
                    <p className="flex items-center gap-2">
                        Reviews: <FaStar className="text-yellow-400" />{" "}
                        <span className="font-bold">{SpotData[0].Reviews}</span>
                    </p>
                    <button
                        className="flex items-center gap-2 font-bold hover:underline"
                        onClick={handleAddToWishlist}
                    >
                        <FaHeart className="text-red-600" />
                        Add to Wishlist
                    </button>
                </div>
                <div className="px-24 sm:px-3 md:px-24 xl:px-[13.2rem] pt-8">
                    <p>
                        Image Source:{" "}
                        <a
                            href="https://phshirt.com/surigao-del-sur/hinatuan/lodgestone-shores-resort-hinatuan/"
                            className="text-blue-500 hover:underline"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            https://phshirt.com/surigao-del-sur/hinatuan/lodgestone-shores-resort-hinatuan/
                        </a>
                    </p>
                </div>
                <div className="px-24 sm:px-3 md:px-24 xl:px-[13.2rem] pt-8">
                    <div>
                        <p className="text-lg md:text-base pb-4">
                            <span className="font-bold">
                                Lodestone Shores Resort
                            </span>{" "}
                            is a beautiful seaside retreat located in{" "}
                            <span className="font-bold">
                                Hinatuan, Surigao del Sur, in the Philippines
                            </span>
                            {", "}Situated along the pristine coastline, this
                            resort offers stunning views of the Pacific Ocean,
                            making it a perfect getaway for travelers seeking
                            relaxation and adventure. It is easily accessible
                            from the town center and is a great stop for those
                            exploring Hinatuan’s famous attractions, such as the
                            Enchanted River and nearby island destinations. With
                            its peaceful ambiance and natural beauty, Lodestone
                            Shores Resort provides a refreshing escape from the
                            busy city life.
                        </p>

                        <p className="text-lg md:text-base">
                            It is known for its cozy accommodations,
                            well-maintained beachfront, and a variety of
                            activities that allow guests to fully enjoy their
                            stay. Visitors can take a dip in the clear waters,
                            lounge on the sandy shore, or engage in water
                            activities like snorkeling and kayaking. The resort
                            also offers delicious local seafood dishes and has
                            spaces for gatherings, making it an ideal spot for
                            families, couples, and groups. Whether you’re
                            looking to unwind by the sea or explore the wonders
                            of Hinatuan, Lodestone Shores Resort provides a
                            perfect balance of comfort and adventure.
                        </p>
                    </div>
                </div>
                <div className="px-24 sm:px-3 md:px-24 xl:px-[13.2rem] pt-8 pb-8 relative z-10 w-full h-[40vh] mb-36">
                    <h3 className="font-bold text-lg md:text-xl lg:text-2xl mb-4">
                        {SpotData[0].name} on Maps
                    </h3>
                    <SpotsMap
                        selectedTypes={["Nature"]}
                        destinationsData={SpotData}
                        center={center}
                    />
                </div>
                {isSignInDialogOpen && (
                    <SignInDialog
                        isOpen={isSignInDialogOpen}
                        onClose={() => setIsSignInDialogOpen(false)}
                    />
                )}
                {alert && (
                    <AlertComponent
                        title={alert.title}
                        description={alert.description}
                    />
                )}
            </div>
            <div className="px-24 sm:px-3 md:px-24 xl:px-[13.2rem]">
                {/* add input here that user can comment */}
                {auth?.user?.id !== undefined && (
                    <CommentSection userId={0} token={""} />
                )}
            </div>
        </>
    );
}
