import LandingNavbar from '@/components/own-navbar';
import { Button } from '@/components/ui/button';
import { Head, Link } from '@inertiajs/react';
import React from 'react';

interface DestinationCategoryProps {
    image: string;
    title: string;
    href: string;
}

const DestinationsIndustrialTourism: React.FC<DestinationCategoryProps> = ({ image, title, href }) => (
    <div className="mx-auto h-80 w-full flex-shrink-0 overflow-hidden border border-black sm:w-80">
        <div className="flex h-full flex-col justify-between">
            <img src={image} alt={title} className="h-48 w-full object-cover" />
            <div className="p-4 text-left">
                <h3
                    className="mb-5 font-semibold"
                    style={{
                        fontSize: title.length > 24 ? '.9rem' : '1.25rem',
                    }}
                >
                    {title}
                </h3>
                <Link href={href} className="cursor-pointer">
                    <Button
                        className="mb-[2px] rounded-lg border border-black bg-[#FFFFFF] px-4 font-bold text-black transition-colors hover:bg-black hover:text-white"
                        style={{ borderRadius: '0.8rem' }}
                    >
                        Learn More
                    </Button>
                </Link>
            </div>
        </div>
    </div>
);

const DestinationCardContainer: React.FC = () => {
    const DestinationCardItems = [
        {
            image: '/assets/images/Amparitas.jpg',
            title: 'Amparitas Integrated Nature Park',
            href: '/destinations/industrial-tourism/amparitas-integrated-nature-park',
        },
        {
            image: '/assets/images/ALAMEDA FARM.jpg',
            title: 'Alameda Farm',
            href: '/destinations/industrial-tourism/alameda-farm',
        },
        {
            image: '/assets/images/RP Botanical Garden.jpg',
            title: 'RP Botanical Garden',
            href: '/destinations/industrial-tourism/rp-botanical-garden',
        },

    ];

    return (
        <div className="px-4 py-8 text-center">
            <div className="flex justify-center">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-1 lg:grid-cols-3">
                    {DestinationCardItems.map((item, index) => (
                        <div key={index} className="flex justify-center">
                            <DestinationsIndustrialTourism image={item.image} title={item.title} href={item.href} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default function Index() {
    return (
        <>
            <Head title="Industrial Tourism" />
            <LandingNavbar />
            <div className="px-24 pt-24 pb-8 sm:px-3 md:px-6 xl:px-[13.2rem]">
                <div className="flex flex-row items-center gap-2">
                    <Link href="/" className="hover:underline">
                        Home
                    </Link>
                    <span>&gt;</span>
                    <Link href="/destinations" className="hover:underline">
                        Destinations
                    </Link>
                    <span>&gt;</span>
                    <Link href="/destinations/industrial-tourism" className="hover:underline">
                        Industrial Tourism
                    </Link>
                </div>
            </div>
            <div>
                <div className="flex items-center justify-center">
                    <h1 className="text-lg font-bold md:text-2xl lg:text-2xl">Industrial Tourism Destinations</h1>
                </div>
                <DestinationCardContainer />
            </div>
        </>
    );
}
