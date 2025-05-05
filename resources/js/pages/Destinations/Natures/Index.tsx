import LandingNavbar from '@/components/own-navbar';
import { Button } from '@/components/ui/button';
import { Head, Link } from '@inertiajs/react';
import React from 'react';

interface DestinationCategoryProps {
    image: string;
    title: string;
    href: string;
}

const DestinationNatures: React.FC<DestinationCategoryProps> = ({ image, title, href }) => (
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
            image: '/assets/images/Enchanted-River.jpg',
            title: 'Enchanted River ',
            href: '/destinations/natures/enchanted-river',
        },
        {
            image: '/assets/images/Lodestone.jpg',
            title: 'Lodestone Shores Resort',
            href: '/destinations/natures/lodestone',
        },
        {
            image: '/assets/images/Rock Island Resort.jpg',
            title: 'Rock Island Resort',
            href: '/destinations/natures/rock-island',
        },
        {
            image: '/assets/images/Turtle IslandVanishing Island.jpg',
            title: 'Turtle Island/Vanishing Island',
            href: '/destinations/natures/vanishing-island',
        },
        {
            image: '/assets/images/Britania Group of Islets.jpg',
            title: 'Britania Group of Islets',
            href: '/destinations/natures/britania-group-of-islets',
        },
        {
            image: '/assets/images/Japanese Rock Formationjpg.jpg',
            title: 'Japanese Rock Formation',
            href: '/destinations/natures/japanese-rock-formation',
        },
        {
            image: '/assets/images/cagwait white sand beach.avif',
            title: 'Cagwait White Sand Beach',
            href: '/destinations/natures/cagwait-white-sand-beach',
        },
        {
            image: '/assets/images/tinuy an falls.jpg',
            title: 'Tinuy-an Falls',
            href: '/destinations/natures/tinuy-an-falls',
        },
        {
            image: '/assets/images/Green Falls.jpg',
            title: 'Green Falls',
            href: '/destinations/natures/green-falls',
        },
        {
            image: '/assets/images/Lubcon Falls.jpg',
            title: 'Lubcon Falls',
            href: '/destinations/natures/lubcon-falls',
        },
        {
            image: '/assets/images/Laswitan Lagoon.jpg',
            title: 'Laswitan Lagoon',
            href: '/destinations/natures/laswitan-lagoon',
        },
        {
            image: '/assets/images/Magkawas Falls & Green Paradise.jpg',
            title: 'Magkawas Falls & Green Paradise',
            href: '/destinations/natures/magkawas-falls-and-green-paradise',
        },
        {
            image: '/assets/images/Lanuza Marine Park & Sanctuary.JPG',
            title: 'Lanuza Marine Park & Sanctuary',
            href: '/destinations/natures/lanuza-marine-park-and-sanctuary',
        },
        {
            image: '/assets/images/LIBTONG COVE.jpg',
            title: 'Libtong Cove',
            href: '/destinations/natures/libtong-cove',
        },
        {
            image: '/assets/images/Magroyong Inadjasan Tagbalogo Falls.jpg',
            title: 'Magroyong Inadjasan Tagbalogo Falls',
            href: '/destinations/natures/magroyong-inadjasan-tagbalogo-falls',
        },
        {
            image: '/assets/images/Bao-bao Falls.jpg',
            title: 'Bao-bao Falls',
            href: '/destinations/natures/baobao-falls',
        },
        {
            image: '/assets/images/MARIHATAG TREE PARK.jpg',
            title: 'Marihatag Tree Park',
            href: '/destinations/natures/marihatag-tree-park',
        },
        {
            image: '/assets/images/LIBUACAN FALLS.jpg',
            title: 'Libuacan Falls',
            href: '/destinations/natures/libuacan-falls',
        },

    ];

    return (
        <div className="px-4 py-8 text-center">
            <div className="flex justify-center">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-1 lg:grid-cols-3">
                    {DestinationCardItems.map((item, index) => (
                        <div key={index} className="flex justify-center">
                            <DestinationNatures image={item.image} title={item.title} href={item.href} />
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
            <Head title="Natures" />
            <LandingNavbar />
            <div className="px-3 pt-24 pb-8 sm:px-3 md:px-6 xl:px-[13.2rem]">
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
                <div className="flex items-center justify-center">
                    <h1 className="text-lg font-bold md:text-2xl lg:text-2xl">Natures Destinations</h1>
                </div>
                <DestinationCardContainer />
            </div>
        </>
    );
}
