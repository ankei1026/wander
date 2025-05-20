import LandingFooter from '@/components/own-footer';
import Navbar from '@/components/own-navbar';
import { Head } from '@inertiajs/react';

export default function Geography() {
    return (
        <>
            <Head title="Geography">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>

            <Navbar />

            <img src="/assets/images/Geography.png" alt="Mamanwas" className="mt-20 h-[50vh] w-full object-cover" />
            <div className="bg-white px-10 py-12 pb-8 text-center sm:px-10 md:px-24 xl:px-[13.2rem]">
                <h2 className="mb-8 text-3xl font-bold">
                    Surigao del Sur's <span className="text-[#EC0001] underline decoration-[#EC0001] underline-offset-4">Geography</span> 🌍
                </h2>
                <p className="mt-4 text-justify text-lg sm:px-0 md:px-0 lg:px-0">
                    Surigao del Sur is naturally advantaged. It is located at the northeastern coast of Mindanao facing the Pacific Ocean. It is
                    approximately 300 kilometers in length and 50 kilometers at its widest stretch. It is bounded on the Northwest by the Province of
                    Surigao del Norte; on the Southeast by Davao Oriental; on the East by the Pacific Ocean; and on the West and Southwest by the
                    provinces of Agusan del Norte and Agusan del Sur. The Diwata Mountain Range lines the northwestern boundaries of the province.
                    Surigao del Sur is a province of the infant CARAGA REGION.
                </p>
                <p className="text-right text-gray-500 italic">From - Provincial Tourism</p>
                {/* <p>Image Source: <span><a href="https://newsfeed.ph/news/surigao-del-sur-hit-by-magnitude-4-4-aftershock-phivolcs-reports/">https://newsfeed.ph/news/surigao-del-sur-hit-by-magnitude-4-4-aftershock-phivolcs-reports/</a></span></p> */}
            </div>
            <LandingFooter />
        </>
    );
}
