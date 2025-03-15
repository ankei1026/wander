import LandingNavbar from '@/components/own-navbar';
import { Button } from '@/components/ui/button';
import { Head, Link } from '@inertiajs/react';
import React from 'react';

interface DestinationCategoryProps {
    image: string;
    title: string;
    href: string;
}

const DestinationCategory: React.FC<DestinationCategoryProps> = ({ image, title, href }) => {
    return (
        <div className="m-2 mx-auto h-80 w-80 flex-shrink-0 overflow-hidden border border-black sm:w-80">
            <div className="flex h-full flex-col justify-between">
                <img src={image} alt={title} className="h-48 w-full object-cover" />
                <div className="p-4 text-left">
                    <h3 className="mb-5 text-xl font-semibold">{title}</h3>
                    <Link href={href} className="cursor-pointer">
                        <Button
                            className="mb-[2px] border-1 border-black bg-whitepx-4 font-bold text-black  transition-colors hover:cursor-auto hover:bg-black hover:text-[#f3f4f6]"
                            style={{ borderRadius: '0.8rem' }}
                        >
                            Discover Destinations
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

const DestinationCategoryContainer = () => {
    const categories = [
        { image: '/assets/images/Enchanted-River.jpg', title: 'Nature', href: '/destinations/natures' },
        { image: '/assets/images/Amparitas Integrated Nature Park.jpg', title: 'Industrial Tourism', href: '/destinations/industrial-tourism' },
        { image: '/assets/images/harip ocean beach.jpg', title: 'Recreational Facilities', href: '/destinations/recreational-facilities' },
        { image: '/assets/images/Kubo Cafe.jpg', title: 'Customs and Traditions', href: '/destinations/customs-traditions' },
        { image: '/assets/images/Bogac Cold Spring And Beto Lagoon.jpg', title: 'Health and Wellness', href: '/destinations/health-wellness' },
    ];

    return (
        <div className="bg-gray-white px-2 sm:px-6 md:px-24 lg:px-48 py-8 pt-16 flex flex-col justify-center text-center">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6">
                {categories.map((item, index) => (
                    <div key={index} className="col-span-2 row-span-5 xl:col-span-2">
                        <DestinationCategory
                            image={item.image}
                            title={item.title}
                            href={item.href}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default function Index() {
    return (
        <>
            <Head title="Destinations" />
            <LandingNavbar />
            <div className="px-10 pt-24 sm:px-10 pb-8 md:px-24 xl:px-[13.2rem]">
                <div className="flex flex-row items-center gap-2">
                    <Link href="/" className="hover:underline">
                        Home
                    </Link>
                    <span>&gt;</span>
                    <Link href="/destinations" className="hover:underline">
                        Destinations
                    </Link>
                </div>
            </div>
            <div className="flex items-center justify-center">
                <h1 className="text-lg font-bold md:text-2xl lg:text-2xl">Destinations Category in Surigao del Sur</h1>
            </div>
            <DestinationCategoryContainer />
        </>
    );
}
