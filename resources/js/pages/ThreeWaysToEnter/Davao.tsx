import React from "react";

const Davao: React.FC = () => {
    return (
        <div className="bg-white text-left">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
                By Bus (Most Common & Affordable)
            </h3>

            <h4 className="text-lg font-medium text-gray-700 mb-1">
                From Davao Airport to Ecoland Bus Terminal:
            </h4>
            <p className="text-gray-600 mb-4">
                Take a{" "}
                <span className="font-semibold">
                    taxi (~₱200-₱300, 30-40 minutes)
                </span>
                . Alternatively, ride a jeepney to the city center, then
                transfer to another going to Ecoland Bus Terminal.
            </p>

            <h4 className="text-lg font-medium text-gray-700 mb-1">
                From Davao to Surigao del Sur:
            </h4>
            <p className="text-gray-600 mb-2">
                Ride a bus or van bound for your destination:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>
                    <span className="font-semibold">
                        Bislig City (Mangagoy)
                    </span>{" "}
                    – via Bachelor Express (~₱550, 6-7 hours).
                </li>
                <li>
                    <span className="font-semibold">Tandag City</span> – via
                    Bachelor Express (~₱500, 7-8 hours).
                </li>
            </ul>
        </div>
    );
};

export default Davao;
