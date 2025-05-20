import { Link } from "lucide-react";
import React from "react";

const LandingFooter: React.FC = () => {
    return (
        <section
            className="bg-white pb-10"
        >
            <div className="px-10 md:px-24 py-10 text-center border-b border-black-100 mb-20">
                <p className="text-center italic">
                    <span className="font-bold text-red-600">Note:{" "}</span> Wander Surigao del Sur is a research project created
                    by students of North Eastern Mindanao State University. This
                    project compiles online resources and information to offer a
                    detailed guide for tourists exploring Surigao del Sur. The
                    data, including images, reviews, and other relevant details,
                    are gathered from the internet and are not the property of
                    the developers.
                </p>
            </div>
            <div className="px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl">
                <div className="grid grid-cols-2 md:col-span-2 lg:grid-cols-4 gap-y-16 gap-x-12">
                    <div className="col-span-2 md:col-span-3 lg:col-span-2 lg:pr-8">
                        <img
                            className="w-auto h-24"
                            src="/assets/images/WanderLogo.png"
                            alt="WanderSur-Sur Logo"
                        />

                        <p className="text-base leading-relaxed text-gray-600 mt-7 ml-5">
                            Wander Surigao del Sur: An AI-based Tourist
                            Recommender System Using K-Nearest Neighbors and
                            Path Optimization Algorithms
                        </p>
                    </div>

                    <div>
                        <p className="text-sm font-semibold tracking-widest text-gray-400 uppercase">
                            Researchers
                        </p>

                        <ul className="mt-6 space-y-4">
                            <li>Jently Albaracin</li>
                            <li>Kenneth Bolado</li>
                            <li>Angelo Fuentes</li>
                            <li>Ronnel Galela</li>
                            <li>Errol Sabanal</li>
                        </ul>
                    </div>

                    <div>
                        <p className="text-sm font-semibold tracking-widest text-gray-400 uppercase">
                            Professor
                        </p>

                        <ul className="mt-6 space-y-4">
                            <li>Catherine Alimboyong, DIT</li>
                        </ul>

                        <p className="mt-6 text-sm font-semibold tracking-widest text-gray-400 uppercase">
                            Adviser
                        </p>

                        <ul className="mt-6 space-y-4">
                            <li>Vincent Estrada, MSCS</li>
                        </ul>
                    </div>

                    <div>
                        <p className="text-sm font-semibold tracking-widest text-gray-400 uppercase">
                            Tags
                        </p>

                        <ul className="mt-6 space-y-4">
                            <li>Provincial Tourism</li>
                            <li>Mary Vil C. Chan</li>
                        </ul>
                    </div>

                    <div>
                        <p className="text-sm font-semibold tracking-widest text-gray-400 uppercase">
                            Helping Hands
                        </p>

                        <ul className="mt-6 space-y-4">
                            <li>Andrei Varela</li>
                        </ul>
                    </div>

                    <div>
                        <p className="text-sm font-semibold tracking-widest text-gray-400 uppercase">
                            Provincial Tourism Office
                        </p>

                        <ul className="mt-6 space-y-4">
                            <li>(086) 211-3947</li>
                            <li>tourismdivision2016@gmail.com</li>
                            <Link href="https://www.facebook.com/ProvincialTourismOfficeofSurSur">Facebook - Provincial Tourism Office of Surigao del Sur</Link>
                        </ul>
                    </div>
                </div>

                <hr className="mt-16 mb-10 border-gray-200" />
                <p className="text-sm text-center text-gray-600">
                    © Copyright 2025, All Rights Reserved by Wander Surigao del
                    Sur
                </p>
            </div>
        </section>
    );
};

export default LandingFooter;
