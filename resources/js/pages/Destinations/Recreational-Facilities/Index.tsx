import LandingNavbar from '@/components/own-navbar';
import { Button } from '@/components/ui/button';
import { Head, Link } from '@inertiajs/react';
import React from 'react';

interface DestinationCategoryProps {
    image: string;
    title: string;
    href: string;
}

const DestinationsRecreationalFacilities: React.FC<DestinationCategoryProps> = ({ image, title, href }) => (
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
            image: '/assets/images/Harip Ocean Side Beach.jpg',
            title: 'Harip Ocean Side Beach',
            href: '/destinations/recreational-facilities/harip-ocean-side-beach',
        },
        {
            image: '/assets/images/Davince Hidden Paradise.jpg',
            title: 'Davince Hidden Paradise',
            href: '/destinations/recreational-facilities/davince-hidden-paradise',
        },
        {
            image: '/assets/images/Hinatuan adventure park .jpg',
            title: 'Hinatuan Adventure Park',
            href: '/destinations/recreational-facilities/hinatuan-adventure-park',
        },
        {
            image: '/assets/images/bogac.jpg',
            title: 'Bogac Cold Spring & Bito Lagoon',
            href: '/destinations/recreational-facilities/bogac-cold-spring-&-bito-lagoon',
        },
        {
            image: '/assets/images/3as resort .jpg',
            title: '3A’s Resort',
            href: '/destinations/recreational-facilities/3As-resort',
        },
        {
            image: '/assets/images/Don Chenlie Beach Resort.jpg',
            title: 'Don Chenlie Beach Resort',
            href: '/destinations/recreational-facilities/don-chenlie-beach-resort',
        },
        {
            image: '/assets/images/Panaraga Beach.jpg',
            title: 'Panaraga Beach',
            href: '/destinations/recreational-facilities/panaraga-beach',
        },
        {
            image: '/assets/images/SeaPark Fishpen & Resort .jpg',
            title: 'Sea Park Fishpen & Resort',
            href: '/destinations/recreational-facilities/sea-park-fishpen-&-resort',
        },
        {
            image: '/assets/images/Lizvil Beach Resort.jpg',
            title: 'Lizvil Beach Resort',
            href: '/destinations/recreational-facilities/lizvil-beach-resort',
        },
        {
            image: '/assets/images/CocoCay Beach Resort.jpg',
            title: 'CocoCay Beach Resort',
            href: '/destinations/recreational-facilities/cococay-beach-resort',
        },
        {
            image: '/assets/images/Lanuza Surfing Paradise.webp',
            title: 'Lanuza Surfing Paradise',
            href: '/destinations/recreational-facilities/lanuza-surfing-paradise',
        },
        {
            image: '/assets/images/Calmares Beach.jpg',
            title: 'Calmares Beach',
            href: '/destinations/recreational-facilities/calmares-beach',
        },

    ];

    return (
        <div className="px-4 py-8 text-center">
            <div className="flex justify-center">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-1 lg:grid-cols-3">
                    {DestinationCardItems.map((item, index) => (
                        <div key={index} className="flex justify-center">
                            <DestinationsRecreationalFacilities image={item.image} title={item.title} href={item.href} />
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
            <Head title="Recreational Facilities" />
            <LandingNavbar />
            <div className="px-24 pt-24 sm:px-3 pb-8 md:px-6 xl:px-[13.2rem]">
                <div className="flex flex-row items-center gap-2">
                    <Link href="/" className="hover:underline">
                        Home
                    </Link>
                    <span>&gt;</span>
                    <Link href="/destinations" className="hover:underline">
                        Destinations
                    </Link>
                    <span>&gt;</span>
                    <Link href="/destinations/recreational-facilities" className="hover:underline">
                        Recreational Facilities
                    </Link>
                </div>
            </div>
            <div>
                <div className="flex items-center justify-center">
                    <h1 className="text-lg font-bold md:text-2xl lg:text-2xl">Recreational Facilities Destinations</h1>
                </div>
                <DestinationCardContainer />
            </div>
        </>
    );
}
