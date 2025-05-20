import LandingFooter from '@/components/own-footer';
import Navbar from '@/components/own-navbar';
import { Head } from '@inertiajs/react';

export default function SurigaoDelNorte() {
    return (
        <>
            <Head title="Surigao del Norte Entry Point">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>

            <Navbar />
            <main className="mt-20 flex flex-col items-center">
                <img src="/assets/images/Surigao.jpg" alt="Surigao City" className="h-[50vh] w-full max-w-5xl rounded-lg object-cover shadow" />
                <h3 className="mt-6 text-2xl font-bold text-gray-800">Surigao del Norte Entry Point</h3>
                <section className="mt-6 w-full max-w-3xl rounded-lg bg-white px-6 py-8">
                    <div className="text-left">
                        <h3 className="mb-2 text-xl font-semibold text-gray-800">
                            <span className="mr-2">🚌</span>By Bus (Most Common & Affordable)
                        </h3>

                        <h4 className="mb-1 text-lg font-medium text-gray-700">From Surigao Airport to Bus Terminal:</h4>
                        <p className="mb-4 text-gray-600">
                            Take a <span className="font-semibold">tricycle (~₱50-₱100)</span> or a{' '}
                            <span className="font-semibold">taxi (~₱150-₱250)</span> to Surigao City Integrated Bus Terminal (about 10-15 minutes).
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
                        <h3 className="mt-6 mb-4 text-left text-xl font-bold">Most Common Transportation</h3>
                        <div className="flex flex-col gap-6 md:flex-row md:justify-between">
                            <div className="flex flex-1 flex-col items-center">
                                <span className="mb-2 font-medium text-gray-700">
                                    <span className="font-bold">Bachelor Express</span>
                                </span>
                                <img src="/assets/images/Bus.jpg" alt="Public bus" className="h-60 w-full max-w-xs rounded shadow" />
                            </div>
                            <div className="flex flex-1 flex-col items-center">
                                <span className="mb-2 font-medium text-gray-700">
                                    <span className="font-bold">UV Express Van</span>
                                </span>
                                <img src="/assets/images/UV Express.jpeg" alt="UV Express.jpeg" className="h-60 w-full max-w-xs rounded shadow" />
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <LandingFooter />
        </>
    );
}
