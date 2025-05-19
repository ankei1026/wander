import React from 'react';

const Butuan: React.FC = () => {
    return (
        <div className="bg-white text-left">
            <h3 className="mb-2 text-xl font-semibold text-gray-800">
                <span className="mr-2">🚌</span>By Bus (Most Common & Affordable)
            </h3>

            <h4 className="mb-1 text-lg font-medium text-gray-700">From Butuan Airport to Bus Terminal:</h4>
            <p className="mb-4 text-gray-600">
                Take a <span className="font-semibold">tricycle (₱50)</span> or a <span className="font-semibold">taxi (₱150-₱200)</span> to Langihan
                Bus Terminal (about 15-20 minutes).
            </p>

            <h4 className="mb-1 text-lg font-medium text-gray-700">From Butuan to Surigao del Sur:</h4>
            <p className="mb-2 text-gray-600">Ride a bus or van heading to your specific destination in Surigao del Sur:</p>
            <ul className="list-inside list-disc space-y-2 text-left text-gray-600">
                <li>
                    <span className="font-semibold">Bislig City (Mangagoy)</span> – via Bachelor Express or Davao-bound buses (~₱350, 5-6 hours).
                </li>
                <li>
                    <span className="font-semibold">Tandag City</span> – via Bachelor Express (~₱300, 4-5 hours).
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
                    Most Common Tricycle: <span className="font-bold">Bao-bao</span>
                </span>
                <img src="/assets/images/Bao-bao.jpg" alt="Public bus" className="w-full max-w-md rounded shadow" />
            </div>
        </div>
    );
};

export default Butuan;
