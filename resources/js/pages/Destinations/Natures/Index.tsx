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
    <div className="font-montserrat mx-auto h-80 w-full flex-shrink-0 overflow-hidden border border-black sm:w-80">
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
            href: '/destinations/natures/rock-island-resort',
        },
        // {
        //     image: "/assets/images/Butuan.webp",
        //     title: "Lubcon Falls",
        //     href: "/",
        // },
        // {
        //     image: "/assets/images/Surigao.jpg",
        //     title: "Vanishing Island",
        //     href: "/",
        // },
        // {
        //     image: "/assets/images/Surigao.jpg",
        //     title: "Britania Group of Islet",
        //     href: "/",
        // },
        // {
        //     image: "/assets/images/Enchanted-River.jpg",
        //     title: "Japanese Rock Formation",
        //     href: "/",
        // },
        // {
        //     image: "/assets/images/Davao.jpeg",
        //     title: "Puting Buhangin Beach",
        //     href: "/",
        // },
        // {
        //     image: "/assets/images/Butuan.webp",
        //     title: "Villa Azarcon",
        //     href: "/",
        // },
        // {
        //     image: "/assets/images/Surigao.jpg",
        //     title: "Green Falls",
        //     href: "/",
        // },
        // {
        //     image: "/assets/images/Surigao.jpg",
        //     title: "Laswitan Lagoon",
        //     href: "/",
        // },
        // {
        //     image: "/assets/images/Enchanted-River.jpg",
        //     title: "Magkawas Falls & Green Paradise",
        //     href: "/",
        // },
        // {
        //     image: "/assets/images/Davao.jpeg",
        //     title: "Lanuza Marine Park & Sanctuary",
        //     href: "/",
        // },
        // {
        //     image: "/assets/images/Butuan.webp",
        //     title: "Lubcon Falls",
        //     href: "/",
        // },
        // {
        //     image: "/assets/images/Surigao.jpg",
        //     title: "Vanishing Island",
        //     href: "/",
        // },
        // {
        //     image: "/assets/images/Surigao.jpg",
        //     title: "Britania Group of Islet",
        //     href: "/",
        // },
        // {
        //     image: "/assets/images/Enchanted-River.jpg",
        //     title: "Japanese Rock Formation",
        //     href: "/",
        // },
        // {
        //     image: "/assets/images/Davao.jpeg",
        //     title: "Puting Buhangin Beach",
        //     href: "/",
        // },
        // {
        //     image: "/assets/images/Butuan.webp",
        //     title: "Villa Azarcon",
        //     href: "/",
        // },
        // {
        //     image: "/assets/images/Surigao.jpg",
        //     title: "Green Falls",
        //     href: "/",
        // },
        // {
        //     image: "/assets/images/Surigao.jpg",
        //     title: "Laswitan Lagoon",
        //     href: "/",
        // },
    ];

    return (
        <div className="px-4 py-8 text-center" style={{ fontFamily: 'Montserrat, sans-serif' }}>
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
            <Head title="Destinations" />
            <LandingNavbar />
            <div className="px-24 pt-24 pb-8 md:px-6 xl:px-[13.2rem]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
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
            <div style={{ fontFamily: 'Montserrat, sans-serif' }}>
                <div className="flex items-center justify-center">
                    <h1 className="text-lg font-bold md:text-2xl lg:text-2xl">Natures Destinations</h1>
                </div>
                <DestinationCardContainer />
            </div>
        </>
    );
}
