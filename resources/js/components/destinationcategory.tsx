import { Button } from '@/components/ui/button';
import { Link } from '@inertiajs/react';
import React from 'react';

interface DestinationCategoryProps {
    image: string;
    title: string;
    href: string;
    isUnique?: boolean;
    description?: string;
}

const DestinationCategory: React.FC<DestinationCategoryProps> = ({ image, title, href, isUnique, description }) => (
    <div className="m-2 mx-auto h-80 w-80 flex-shrink-0 overflow-hidden border border-black sm:w-80">
        {isUnique ? (
            <div className="flex h-full flex-col justify-start p-4 text-left">
                <h3 className="mb-[14px] text-xl font-semibold">{title}</h3>
                <p className="mb-20">{description}</p>
                <Link href={href} className="hover:cursor-alias">
                    <Button
                        className="rounded-lg border-1 border-[#EC0001] bg-[#EC0001] px-4 py-3 font-bold text-white transition-colors hover:bg-[#F2F2F2] hover:text-[#EC0001]"
                        style={{ borderRadius: '0.8rem' }}
                    >
                        Discover All Destinations
                    </Button>
                </Link>
            </div>
        ) : (
            <div className="flex h-full flex-col justify-between">
                <img src={image} alt={title} className="h-48 w-full object-cover" />
                <div className="p-4 text-left">
                    <h3 className="mb-5 text-xl font-semibold">{title}</h3>
                    <Link href={href} className="cursor-pointer">
                        <Button
                            className="mb-[2px] border-1 border-black bg-gray-100 px-4 font-bold hover:cursor-auto text-black transition-colors hover:bg-black hover:text-[#f3f4f6]"
                            style={{ borderRadius: '0.8rem' }}
                        >
                            Discover Destinations
                        </Button>
                    </Link>
                </div>
            </div>
        )}
    </div>
);

const DestinationCategoryContainer: React.FC = () => {
    const categories = [
        {
            image: '',
            title: "Choose your Destination based on your heart's desire!",
            description: 'Traveling to Surigao del Sur offers a lot of destinations, it is for you to discover.',
            isUnique: true,
            href: '/destinations',
        },
        {
            image: '/assets/images/Enchanted-River.jpg',
            title: 'Nature',
            href: '/destinations/natures',
        },
        {
            image: '/assets/images/Amparitas Integrated Nature Park.jpg',
            title: 'Industrial Tourism',
            href: '/destinations/industrial-tourism',
        },
        {
            image: '/assets/images/harip ocean beach.jpg',
            title: 'Recreational Facilities',
            href: '/destinations/recreational-facilities',
        },
        {
            image: '/assets/images/Kubo Cafe.jpg',
            title: 'Customs and Traditions',
            href: '/destinations/customs-traditions',
        },
        {
            image: '/assets/images/Bogac Cold Spring And Beto Lagoon.jpg',
            title: 'Health and Wellness',
            href: '/destinations/health-wellness',
        },
    ];

    return (
        <div className="bg-gray-white px-2 sm:px-6 md:px-24 lg:px-48 py-8 pt-16 flex flex-col justify-center text-center">
            <h2 className="mb-8 text-center text-3xl">
                    Tourist <span className="font-bold text-[#EC0001] underline decoration-[#EC0001] underline-offset-4">Destinations</span> in
                    Surigao del Sur
                </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6">
                {categories.map((item, index) => (
                    <div key={index} className="col-span-2 row-span-5 xl:col-span-2">
                        <DestinationCategory
                            image={item.image}
                            title={item.title}
                            href={item.href}
                            isUnique={item.isUnique}
                            description={item.description}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DestinationCategoryContainer;
