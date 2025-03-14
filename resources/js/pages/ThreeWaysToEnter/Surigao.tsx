import React from "react";

const Surigao: React.FC = () => {
    return (
        <div className="text-left">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
                By Bus (Most Common & Affordable)
            </h3>

            <h4 className="text-lg font-medium text-gray-700 mb-1">
                From Surigao Airport to Bus Terminal:
            </h4>
            <p className="text-gray-600 mb-4">
                Take a{" "}
                <span className="font-semibold">tricycle (~₱50-₱100)</span> or a{" "}
                <span className="font-semibold">taxi (~₱150-₱250)</span> to
                Surigao City Integrated Bus Terminal (about 10-15 minutes).
            </p>

            <h4 className="text-lg font-medium text-gray-700 mb-1">
                From Surigao to Surigao del Sur:
            </h4>
            <p className="text-gray-600 mb-2">
                Ride a bus or van bound for your destination:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>
                    <span className="font-semibold">
                        Bislig City (Mangagoy)
                    </span>{" "}
                    – via Bachelor Express (~₱350, 4-5 hours).
                </li>
                <li>
                    <span className="font-semibold">Tandag City</span> – via
                    Bachelor Express (~₱300, 3-4 hours).
                </li>
            </ul>
        </div>
    );
};

export default Surigao;
