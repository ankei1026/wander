import LandingFooter from '@/components/own-footer';
import Navbar from '@/components/own-navbar';
import { Head } from '@inertiajs/react';

export default function AgusanDelNorte() {
    return (
        <>
            <Head title="Agusan del Norte Entry Point">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>

            <Navbar />
            <main className="mt-20 flex flex-col items-center">
                <img
                    src="/assets/images/Butuan.webp"
                    alt="Butuan"
                    className="h-[50vh] w-full max-w-5xl object-cover rounded-lg shadow"
                />
                <h3 className="mt-6 text-2xl font-bold text-gray-800">Butuan City Entry Point</h3>
                <section className="w-full max-w-3xl rounded-lg bg-white px-6 py-8">
                    <div className="text-left mb-4">
                        <h3 className="flex items-center text-xl font-semibold text-gray-800">
                            <span className="mr-2">🚌</span> By Bus (Most Common & Affordable)
                        </h3>
                    </div>
                    <div className="mb-4">
                        <h4 className="text-lg font-medium text-gray-700">
                            From Butuan Airport to Bus Terminal:
                        </h4>
                        <p className="text-gray-600">
                            Take a <span className="font-semibold">tricycle (₱50)</span> or a <span className="font-semibold">taxi (₱150-₱200)</span> to Langihan
                            Bus Terminal (about 15-20 minutes).
                        </p>
                    </div>
                    <div className="mb-4">
                        <h4 className="text-lg font-medium text-gray-700">From Butuan to Surigao del Sur:</h4>
                        <p className="text-gray-600 mb-2">Ride a bus or van heading to your specific destination in Surigao del Sur:</p>
                        <ul className="list-inside list-disc space-y-1 text-gray-600 pl-4">
                            <li>
                                <span className="font-semibold">Bislig City (Mangagoy)</span> – via Bachelor Express or Davao-bound buses (~₱350, 5-6 hours).
                            </li>
                            <li>
                                <span className="font-semibold">Tandag City</span> – via Bachelor Express (~₱300, 4-5 hours).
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
                                <span className="font-bold">Bao-bao Tricycle</span>
                            </span>
                            <img
                                src="/assets/images/Bao-bao.jpg"
                                alt="Bao-bao Tricycle"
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
