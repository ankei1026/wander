import React from 'react';

const Surigao: React.FC = () => {
    return (
        <div className="text-left">
            <h3 className="mb-2 text-xl font-semibold text-gray-800">
                <span className="mr-2">🚌</span>By Bus (Most Common & Affordable)
            </h3>

            <h4 className="mb-1 text-lg font-medium text-gray-700">From Surigao Airport to Bus Terminal:</h4>
            <p className="mb-4 text-gray-600">
                Take a <span className="font-semibold">tricycle (~₱50-₱100)</span> or a <span className="font-semibold">taxi (~₱150-₱250)</span> to
                Surigao City Integrated Bus Terminal (about 10-15 minutes).
            </p>

            <h4 className="mb-1 text-lg font-medium text-gray-700">From Surigao to Surigao del Sur:</h4>
            <p className="mb-2 text-gray-600">Ride a bus or van bound for your destination:</p>
            <ul className="list-inside list-disc space-y-2 text-gray-600">
                <li>
                    <span className="font-semibold">Bislig City (Mangagoy)</span> – via Bachelor Express (~₱350, 4-5 hours).
                </li>
                <li>
                    <span className="font-semibold">Tandag City</span> – via Bachelor Express (~₱300, 3-4 hours).
                </li>
            </ul>
            <div className="mt-4">
                <span className="mb-1 block font-medium text-gray-700">
                    Available Bus Transport: <span className="font-bold">Bachelor Express</span>
                </span>
                <img src="/assets/images/bus.jpg" alt="Public bus" className="w-full max-w-md rounded shadow" />
            </div>
        </div>
    );
};

export default Surigao;
