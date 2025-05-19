import { Button } from '@/components/ui/button';
import Butuan from '@/pages/ThreeWaysToEnter/Butuan';
import Davao from '@/pages/ThreeWaysToEnter/Davao';
import Surigao from '@/pages/ThreeWaysToEnter/Surigao';
import React, { useState } from 'react';

interface ThreeWaysCarouselProps {
    image: string;
    title: string;
}

const ThreeWaysCarousel: React.FC<ThreeWaysCarouselProps> = ({ image, title }) => {
    const [showModal, setShowModal] = useState(false);

    const renderModalContent = () => {
        switch (title) {
            case 'Davao City':
                return <Davao />;
            case 'Agusan del Norte':
                return <Butuan />;
            case 'Surigao del Norte':
                return <Surigao />;
            default:
                return null;
        }
    };

    return (
        <>
            <div className="mx-auto w-80 flex-shrink-0 border-1 border-black text-left">
                <img src={image} alt={title} className="h-48 w-full object-cover" />
                <div className="py-2 pl-5">
                    <h3 className="mt-2 mb-4 text-xl font-semibold">{title}</h3>
                    <Button
                        className="mb-[10px] border-1 border-black bg-white px-4 font-bold text-black transition-colors hover:cursor-auto hover:bg-black hover:text-[#f3f4f6]"
                        style={{ borderRadius: '0.8rem' }}
                        onClick={() => {
                            setShowModal(true);
                        }}
                    >
                        Learn More
                    </Button>
                </div>
            </div>

            {showModal && (
                <>
                    <div style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }} className="fixed inset-0 z-40 mt-16 flex items-center justify-center">
                        <div className="relative h-[80%] w-full max-w-lg rounded-lg bg-white p-6">
                            <img src={image} alt={title} className="mb-4 h-48 w-full object-cover" />
                            <h2 className="mb-4 text-2xl font-semibold">{title}</h2>
                            <div className="max-h-[46%] overflow-y-auto">{renderModalContent()}</div>

                            <div className="mt-4 flex justify-center">
                                <Button className="bg-black px-4 py-2 font-bold text-white" onClick={() => setShowModal(false)}>
                                    Close
                                </Button>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </>
    );
};

const ThreeWaysCarouselContainer: React.FC = () => {
    const carouselItems = [
        { image: '/assets/images/Davao.jpeg', title: 'Davao City' },
        { image: '/assets/images/Butuan.webp', title: 'Agusan del Norte' },
        { image: '/assets/images/Surigao.jpg', title: 'Surigao del Norte' },
    ];

    return (
        <div className="flex flex-col justify-center px-2 py-8 pt-16 text-center sm:px-6 md:px-24 lg:px-48">
            <h2 className="mb-2 text-center text-3xl">Ways To Enter Surigao del Sur</h2>
            <p className="mb-8 text-lg">
                Bachelor Express have daily trips from Tandag to Davao City, Butuan City, and Surigao city every hour on the hour. There are also
                vans-for-hire, within Tandag City, commuting is through tricycle and "tri-sikad".
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6">
                <div className="col-span-2 row-span-5 xl:col-span-2">
                    <ThreeWaysCarousel image={carouselItems[0].image} title={carouselItems[0].title} />
                </div>
                <div className="col-span-2 row-span-5 xl:col-span-2">
                    <ThreeWaysCarousel image={carouselItems[1].image} title={carouselItems[1].title} />
                </div>
                <div className="col-span-2 row-span-5 xl:col-span-2">
                    <ThreeWaysCarousel image={carouselItems[2].image} title={carouselItems[2].title} />
                </div>
            </div>
        </div>
    );
};

export default ThreeWaysCarouselContainer;
