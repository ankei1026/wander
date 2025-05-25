import LandingFooter from '@/components/own-footer';
import Navbar from '@/components/own-navbar';
import { Head } from '@inertiajs/react';

export default function Geography() {
    return (
        <>
            <Head title="Davao City Entry Point">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>

            <Navbar />
            <main className="mt-20 flex flex-col items-center">
                <img
                    src="/assets/images/Davao.jpeg"
                    alt="Davao"
                    className="h-[50vh] w-full max-w-5xl object-cover rounded-lg shadow"
                />
                <h3 className="text-2xl font-bold text-gray-800">Davao City Entry Point</h3>
                <section className="mt-6 w-full max-w-3xl rounded-lg bg-white px-6 py-8">
                    <div className="text-left mb-4">
                        <h3 className="flex items-center text-xl font-semibold text-gray-800">
                            <span className="mr-2">🚌</span> By Bus (Most Common & Affordable)
                        </h3>
                    </div>
                    <div className="mb-4">
                        <h4 className="text-lg font-medium text-gray-700">
                            From Davao Airport to Ecoland Bus Terminal:
                        </h4>
                        <p className="text-gray-600">
                            Take a <span className="font-semibold">taxi (~₱200-₱300, 30-40 minutes)</span>. Or ride a jeepney to the city
                            center, then transfer to another going to Ecoland Bus Terminal.
                        </p>
                    </div>
                    <div className="mb-4">
                        <h4 className="text-lg font-medium text-gray-700">From Davao to Surigao del Sur:</h4>
                        <p className="text-gray-600 mb-2">Ride a bus or van bound for your destination:</p>
                        <ul className="list-inside list-disc space-y-1 text-gray-600 pl-4">
                            <li>
                                <span className="font-semibold">Bislig City (Mangagoy)</span> – via Bachelor Express (~₱550, 6-7 hours).
                            </li>
                            <li>
                                <span className="font-semibold">Tandag City</span> – via Bachelor Express (~₱500, 7-8 hours).
                            </li>
                        </ul>
                    </div>
                    <h3 className='text-left mb-4 mt-6 text-xl font-bold'>Most Common Transportation</h3>
                    <div className="flex flex-col gap-6 md:flex-row md:justify-between">

                        <div className="flex-1 flex flex-col items-center">
                            <span className="mb-2 font-medium text-gray-700">
                                <span className="font-bold">Bachelor Express</span>
                            </span>
                            <img
                                src="/assets/images/Bus.jpg"
                                alt="Public bus"
                                className="w-full max-w-xs h-60 rounded shadow"
                            />
                        </div>
                        <div className="flex-1 flex flex-col items-center">
                            <span className="mb-2 font-medium text-gray-700">
                                <span className="font-bold">Maligaya Taxi</span>
                            </span>
                            <img
                                src="/assets/images/Taxi.jpg"
                                alt="Maligaya Taxi"
                                className="w-full max-w-xs rounded shadow h-60 object-cover"
                            />
                        </div>
                    </div>
                </section>
            </main>
            <LandingFooter />
        </>
    );
}
