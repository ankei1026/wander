import React from "react";

const Butuan: React.FC = () => {
  return (
    <div className="bg-white text-left">
      <h3 className="text-xl font-semibold text-gray-800 mb-2">By Bus (Most Common & Affordable)</h3>

      <h4 className="text-lg font-medium text-gray-700 mb-1">From Butuan Airport to Bus Terminal:</h4>
      <p className="text-gray-600 mb-4">Take a <span className="font-semibold">tricycle (₱50)</span> or a <span className="font-semibold">taxi (₱150-₱200)</span> to Langihan Bus Terminal (about 15-20 minutes).</p>

      <h4 className="text-lg font-medium text-gray-700 mb-1">From Butuan to Surigao del Sur:</h4>
      <p className="text-gray-600 mb-2">Ride a bus or van heading to your specific destination in Surigao del Sur:</p>
      <ul className="list-disc list-inside text-gray-600 space-y-2 text-left">
        <li><span className="font-semibold">Bislig City (Mangagoy)</span> – via Bachelor Express or Davao-bound buses (~₱350, 5-6 hours).</li>
        <li><span className="font-semibold">Tandag City</span> – via Bachelor Express (~₱300, 4-5 hours).</li>
      </ul>
    </div>
  );
};

export default Butuan;
