import { Button } from "@/components/ui/button"
import React, { useState } from "react";
import Davao from "@/pages/ThreeWaysToEnter/Davao";
import Butuan from "@/pages/ThreeWaysToEnter/Butuan";
import Surigao from "@/pages/ThreeWaysToEnter/Surigao";

interface ThreeWaysCarouselProps {
  image: string;
  title: string;
}

const ThreeWaysCarousel: React.FC<ThreeWaysCarouselProps> = ({ image, title }) => {
  const [showModal, setShowModal] = useState(false);

  const renderModalContent = () => {
    switch (title) {
      case "Davao Airport":
        return <Davao />;
      case "Butuan Airport":
        return <Butuan />;
      case "Surigao Airport":
        return <Surigao />;
      default:
        return null;
    }
  };

  return (
    <>
      <div className="border-1 border-black w-80 flex-shrink-0 mx-auto">
        <img src={image} alt={title} className="w-full h-48 object-cover" />
        <div className="py-2">
          <h3 className="text-xl font-semibold mb-4 mt-2">{title}</h3>
          <Button
            className="mb-[10px] border-1 border-black bg-white px-4 font-bold hover:cursor-auto text-black transition-colors hover:bg-black hover:text-[#f3f4f6]"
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
          <div style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }} className="mt-16 fixed inset-0 flex justify-center items-center z-40">
            <div className="bg-white p-6 rounded-lg relative max-w-lg w-full">
              <img src={image} alt={title} className="w-full h-48 object-cover mb-4" />
              <h2 className="text-2xl font-semibold mb-4">{title}</h2>
              {renderModalContent()}
              <div className="flex justify-center mt-4">
                <Button
                  className="bg-black text-white font-bold py-2 px-4"
                  onClick={() => setShowModal(false)}
                >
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
    { image: "/assets/images/Davao.jpeg", title: "Davao Airport" },
    { image: "/assets/images/Butuan.webp", title: "Butuan Airport" },
    { image: "/assets/images/Surigao.jpg", title: "Surigao Airport" },
  ];

  return (
    <div className="px-2 sm:px-6 md:px-24 lg:px-48 py-8 pt-16 flex flex-col justify-center text-center">
      <h2 className="text-3xl text-center mb-2">
        3 Ways To Enter Surigao del Sur
      </h2>
      <p className="mb-8 text-lg">
        You can enter Surigao del Sur in these entry points if you are outside in Surigao del Sur.
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6">
        <div className="col-span-2 xl:col-span-2 row-span-5">
          <ThreeWaysCarousel image={carouselItems[0].image} title={carouselItems[0].title} />
        </div>
        <div className="col-span-2 xl:col-span-2 row-span-5">
          <ThreeWaysCarousel image={carouselItems[1].image} title={carouselItems[1].title} />
        </div>
        <div className="col-span-2 xl:col-span-2 row-span-5">
          <ThreeWaysCarousel image={carouselItems[2].image} title={carouselItems[2].title} />
        </div>
      </div>
    </div>
  );
};

export default ThreeWaysCarouselContainer;
