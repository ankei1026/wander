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
    <div className="font-montserrat m-2 mx-auto h-80 w-full flex-shrink-0 overflow-hidden border border-black sm:w-80">
        {isUnique ? (
            <div className="flex h-full flex-col justify-start p-4 text-left">
                <h3 className="mb-[14px] text-xl font-semibold">{title}</h3>
                <p className="mb-20">{description}</p>
                <Link href={href} className="hover:cursor-alias">
                    <Button
                        className="rounded-lg border-1 border-[#EC0001] bg-[#EC0001] px-4 py-3 font-bold text-white transition-colors hover:bg-[#F2F2F2] hover:text-[#EC0001]"
                        style={{ borderRadius: '0.8rem' }}
                    >
                        <span className="hidden sm:block">Discover</span> All Destinations
                    </Button>
                </Link>
            </div>
        ) : (
            <div className="flex h-full flex-col justify-between">
                <img src={image} alt={title} className="h-48 w-full object-cover" />
                <div className="p-4 text-left">
                    <h3 className="mb-5 text-xl font-semibold">{title}</h3>
                    <Link href={href} className="hover:cursor-alias">
                        <Button
                            className="mb-[2px] border-1 border-black bg-[#f3f4f6] px-4 font-bold hover:cursor-auto text-black transition-colors hover:bg-black hover:text-[#f3f4f6]"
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
            href: '/destinations/all',
        },
        {
            image: '/assets/images/Enchanted-River.jpg',
            title: 'Nature',
            href: '/destinations/natures',
        },
        {
            image: '/assets/images/Davao.jpeg',
            title: 'Industrial Tourism',
            href: '/destinations/industrial-tourism',
        },
        {
            image: '/assets/images/Butuan.webp',
            title: 'Recreational Facilities',
            href: '/destinations/recreational-facilities',
        },
        {
            image: '/assets/images/Surigao.jpg',
            title: 'Customs and Traditions',
            href: '/destinations/customs-traditions',
        },
        {
            image: '/assets/images/Surigao.jpg',
            title: 'Health and Wellness',
            href: '/destinations/health-wellness',
        },
    ];

    return (
        <div className="bg-gray-white px-4 py-8 pt-16 text-center">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-4 xl:grid-cols-6">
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
