import React from "react";
import LandingNavbar from "../../../Components/LandingNavbar";
import { Head, Link } from "@inertiajs/react";
import { Button } from "@heroui/react";
import SpotsMap from "../../../components/spotsmap";
import { Tabs, Tab, Card, CardBody } from "@heroui/react";
import { FaHeart } from "react-icons/fa";

export default function Index() {
    const SpotData = [
        {
            typesOfAttraction: "Nature",
            name: "Enchanted River",
            municipality: "Hinatuan",
            image: "/assets/images/Enchanted-River.jpg",
            latitude: 8.3694,
            longitude: 126.3347,
            Reviews: "4.6 (1,696)",
        },
    ];

    const center = [SpotData[0].latitude, SpotData[0].longitude];

    return (
        <>
            <Head title="Enchanted River" />
            <LandingNavbar />
            <div
                className="px-24 md:px-6 xl:px-[13.2rem] pt-24 pb-8"
                style={{ fontFamily: "Montserrat, sans-serif" }}
            >
                <div className="flex flex-row items-center gap-2 text-sm md:text-base lg:text-base">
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
            <div className="overflow-hidden">
                {/* <div className="flex justify-center items-center mb-8 gap-4"></div> */}
                <div className="relative">
                    <img
                        src="/assets/images/Enchanted-River.jpg"
                        alt=""
                        className="h-[40vh] w-full sm:h-[60vh]"
                    />
                    <div className="absolute bottom-0 left-0 w-full h-full bg-gradient-to-t from-black to-transparent opacity-50"></div>
                    <div className="absolute bottom-4 pr-7 text-white flex items-center justify-around w-full">
                        <div className="flex items-center gap-2">
                            <h1 className="font-bold text-lg md:text-2xl lg:text-4xl">
                                {SpotData[0].name}
                            </h1>
                            <p>{SpotData[0].Reviews}</p>
                        </div>
                        <Button
                            className="flex items-center gap-2 text-sm md:text-medium border-white border-2 bg-white font-bold hover:text-white hover:bg-black hover:border-black"
                            title="Add to Wishlist"
                        >
                            <FaHeart className="text-red" />
                            Add to Wishlist
                        </Button>
                    </div>
                </div>

                <div className="px-24 md:px-24 xl:px-[13.2rem] pt-8">
                    <div>
                        <p className="text-sm md:text-base pb-4">
                            <span className="font-bold">Enchanted River</span>{" "}
                            is a stunning natural wonder located in{" "}
                            <span className="font-bold">
                                Hinatuan, Surigao del Sur, in the Philippines
                            </span>
                            . This deep-blue river flows through the middle of a
                            lush forest, creating a picturesque and serene
                            destination for travelers. It is about a 6-hour
                            drive from Davao City and is accessible via road
                            from nearby towns like Bislig and Tandag. The river
                            is famous for its crystal-clear waters, which appear
                            to glow in various shades of blue, making it a
                            must-visit attraction in the Caraga region.
                        </p>

                        <p className="text-sm md:text-base">
                            It is known for its mysterious depth and unique
                            marine ecosystem. Despite being a river, it has a
                            saltwater composition, which is believed to be due
                            to an underground connection to the sea. Local
                            legends and folklore add to its mystical charm, with
                            stories of supernatural beings guarding its waters.
                            One of the most popular activities at the Enchanted
                            River is the daily fish-feeding ritual, where large,
                            colorful fish emerge from the depths, seemingly
                            appearing out of nowhere. Swimming is allowed in
                            designated areas, and visitors can also explore
                            nearby caves and waterfalls to complete their
                            adventure.
                        </p>
                    </div>
                </div>
                <div className="px-24 md:px-24 xl:px-[13.2rem] pt-8 pb-8 relative z-10 w-full h-[40vh]">
                    <h3 className="font-bold text-lg md:text-xl lg:text-2xl mb-4">
                        Enchanted River on Maps
                    </h3>
                    <SpotsMap
                        selectedTypes={["Nature"]}
                        destinationsData={SpotData}
                        center={center}
                    />
                </div>
                <div className="flex w-full flex-col px-24 md:px-24 xl:px-[13.2rem] mt-24 pt-8">
                    <Tabs aria-label="Options">
                        <Tab key="photos" title="Photos">
                            <Card>
                                <CardBody>
                                    Lorem ipsum dolor sit amet, consectetur
                                    adipiscing elit, sed do eiusmod tempor
                                    incididunt ut labore et dolore magna aliqua.
                                    Ut enim ad minim veniam, quis nostrud
                                    exercitation ullamco laboris nisi ut aliquip
                                    ex ea commodo consequat.
                                </CardBody>
                            </Card>
                        </Tab>
                        <Tab key="music" title="Music">
                            <Card>
                                <CardBody>
                                    Ut enim ad minim veniam, quis nostrud
                                    exercitation ullamco laboris nisi ut aliquip
                                    ex ea commodo consequat. Duis aute irure
                                    dolor in reprehenderit in voluptate velit
                                    esse cillum dolore eu fugiat nulla pariatur.
                                </CardBody>
                            </Card>
                        </Tab>
                        <Tab key="videos" title="Videos">
                            <Card>
                                <CardBody>
                                    Excepteur sint occaecat cupidatat non
                                    proident, sunt in culpa qui officia deserunt
                                    mollit anim id est laborum.
                                </CardBody>
                            </Card>
                        </Tab>
                    </Tabs>
                </div>
            </div>
        </>
    );
}
