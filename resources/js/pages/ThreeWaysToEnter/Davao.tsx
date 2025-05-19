import React from 'react';

const Davao: React.FC = () => {
    return (
        <div className="bg-white text-left">
            <h3 className="mb-2 flex items-center text-xl font-semibold text-gray-800">
                <span className="mr-2">🚌</span> By Bus (Most Common & Affordable)
            </h3>

            <h4 className="mb-1 text-lg font-medium text-gray-700">From Davao Airport to Ecoland Bus Terminal:</h4>
            <p className="mb-4 text-gray-600">
                Take a <span className="font-semibold">taxi (~₱200-₱300, 30-40 minutes)</span>. Alternatively, ride a jeepney to the city center, then
                transfer to another going to Ecoland Bus Terminal.
            </p>

            <h4 className="mb-1 text-lg font-medium text-gray-700">From Davao to Surigao del Sur:</h4>
            <p className="mb-2 text-gray-600">Ride a bus or van bound for your destination:</p>
            <ul className="list-inside list-disc space-y-2 text-gray-600">
                <li>
                    <span className="font-semibold">Bislig City (Mangagoy)</span> – via Bachelor Express (~₱550, 6-7 hours).
                </li>
                <li>
                    <span className="font-semibold">Tandag City</span> – via Bachelor Express (~₱500, 7-8 hours).
                </li>
            </ul>
            <div className="mt-4">
                <span className="mb-1 block font-medium text-gray-700">
                    Available Bus Transport: <span className="font-bold">Bachelor Express</span>
                </span>
                <img src="/assets/images/bus.jpg" alt="Public bus" className="w-full max-w-md rounded shadow" />
            </div>
            <div className="mt-4">
                <span className="mb-1 block font-medium text-gray-700">
                    Most Common Taxi: <span className="font-bold">Maligaya Taxi</span>
                </span>
                <img src="/assets/images/Taxi.jpg" alt="Public bus" className="w-full max-w-md rounded shadow" />
            </div>
        </div>
    );
};

export default Davao;
