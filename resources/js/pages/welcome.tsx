import ComparativeChart from '@/components/comparativechart';
import DestinationCarouselContainer from '@/components/destinationcategory';
import FAQAccordion from '@/components/faq';
import LandingFooter from '@/components/own-footer';
import Navbar from '@/components/own-navbar';
import ResearchersAndDeveloper from '@/components/researchers';
import ThreeWaysCarouselContainer from '@/components/threewaysurigaodelsur';
import { Button } from '@/components/ui/button';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    const festivals = [
        { city: 'Surigao del Sur', festival: "Araw ng Surigao del Sur Ka'liga Tu Sur Festival", date: 'June 19' },
        { city: 'Carrascal', festival: 'Pahinungod Festival', date: 'July 14-16(every 2 years)' },
        { city: 'Cantilan', festival: 'Sirong Festival', date: 'August 14' },
        { city: 'Madrid', festival: 'Magdadaro Festival', date: 'May 15' },
        { city: 'Carmen', festival: 'Makong Kaumahan Festival', date: 'November 17' },
        { city: 'Lanuza', festival: 'Lanuza Surfing Festival', date: '2nd week of November' },
        { city: 'Cortes', festival: 'Kadagatan Festival', date: 'September 29 - October 1' },
        { city: 'Tandag City', festival: 'Sangka-an Festival', date: '2nd week of September' },
        { city: 'Tandag City', festival: 'Patronal Fiesta Celebration', date: 'September 8-10' },
        { city: 'Tandag City', festival: 'Charter Day', date: 'June 23' },
        { city: 'Tandag City', festival: 'Diwatahan Festival', date: '3rd Sunday of January' },
        { city: 'Tago', festival: 'Kasuba-an Festival', date: 'August 23' },
        { city: 'San Miguel', festival: 'Humayanon Festival', date: 'June 16' },
        { city: 'Bayabas', festival: 'Gakit Festival', date: '2nd week of November' },
        { city: 'Cagwait', festival: 'Kaliguan Festival', date: 'June 24' },
        { city: 'Marihatag', festival: 'Abaca Festival', date: 'August 5' },
        { city: 'San Augustin', festival: 'Kalumonan Festival', date: 'August 24 - 28' },
        { city: 'Lianga', festival: 'Inato Festival', date: 'October 17' },
        { city: 'Barobo', festival: 'Sarapang Festival', date: 'October 24' },
        { city: 'Tagbina', festival: 'Kaalimayon Festival', date: 'June 21' },
        { city: 'Hinatuan', festival: 'Paladong Festival', date: 'August 28' },
        { city: 'Bislig City', festival: 'Tinuy-an Sayaw Festival', date: '3rd week of September' },
        { city: 'Lingig', festival: 'Sidong Festival', date: 'August 10' },

    ];

    return (
        <>
            <Head title="Home">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>

            <Navbar />

            <div className="flex h-[70vh] items-center justify-center bg-[url('/assets/SDSbanner.gif')] bg-cover bg-center">
                <div className="items-center text-center text-white">
                    <h1 className="text-4xl font-bold">Wander Surigao del Sur</h1>
                    <p className="mt-2 text-xl">The shangri-la by the pacific</p>
                </div>
            </div>

            <div className="bg-white px-10 py-12 pb-8 text-center sm:px-10 md:px-24 xl:px-[13.2rem]">
                <h2 className="mb-8 text-2xl font-bold">
                    Welcome to <span className="text-[#EC0001] underline decoration-[#EC0001] underline-offset-4">Surigao del Sur</span> Where
                    Adventure Meets Serenity!
                </h2>
                <p className="mt-4 text-lg sm:px-0 md:px-0 lg:px-0">
                    Your Gateway to Nature’s Hidden Treasures! Discover pristine beaches, majestic waterfalls, and lush forests that offer a perfect
                    escape from the hustle and bustle of city life. Immerse yourself in the rich cultural heritage and warm hospitality of the locals
                    as you explore this hidden gem.
                </p>
            </div>

            <div className="bg-gray-100">
                <DestinationCarouselContainer />
            </div>

            <div className="bg-white">
                <ThreeWaysCarouselContainer />
            </div>

            <div className="flex h-auto flex-col items-center justify-center bg-gray-100 px-24 py-10 md:flex-row">
                <div className="justify-center md:flex md:w-1/2">
                    <img src="/assets/images/SurigaodelSur.png" alt="Surigao del Sur" className="h-auto max-w-full sm:max-w-[80%] md:max-w-[80%]" />
                </div>

                <div className="text-center md:mt-0 md:ml-8 md:w-3/4 md:text-left">
                    <h2 className="mb-4 text-3xl font-bold">Surigao del Sur Maps</h2>
                    <p className="mb-10 text-lg">
                        Discover breathtaking destinations on our interactive map and experience the power of AI-driven recommendations! Find the
                        nearest must-visit tourist spots from any location in easy steps.
                    </p>
                    <Button
                        className="rounded-lg border-2 border-[#EC0001] bg-[#EC0001] px-4 py-2 font-bold text-white transition-colors hover:bg-gray-100 hover:text-[#EC0001]"
                        style={{ borderRadius: '0.8rem' }}
                    >
                        <Link href="/maps">Check it out</Link>
                    </Button>
                </div>
            </div>

            <div className="bg-gray-white flex flex-col justify-center px-2 py-8 pt-16 text-center sm:px-6 md:px-24 lg:px-48">
                <h2 className="mb-8 text-center text-3xl">
                    <span className="font-bold text-[#EC0001] underline decoration-[#EC0001] underline-offset-4">Festivals</span> in Surigao del Sur
                </h2>
                <div className="overflow-x-auto shadow-lg rounded-lg">
                    <table className="w-full border-collapse text-left">
                        <thead className="bg-gradient-to-r from-red-500 to-red-700 text-white">
                            <tr>
                                <th className="px-6 py-4 text-sm font-semibold uppercase tracking-wider">City/Municipality</th>
                                <th className="px-6 py-4 text-sm font-semibold uppercase tracking-wider">Festivals/Events</th>
                                <th className="px-6 py-4 text-sm font-semibold uppercase tracking-wider">Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 bg-white">
                            {festivals.map((festival, index) => (
                                <tr
                                    key={index}
                                    className={`hover:bg-gray-100 ${
                                        index % 2 === 0 ? 'bg-gray-50' : 'bg-white'
                                    } transition-colors duration-200`}
                                >
                                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{festival.city}</td>
                                    <td className="px-6 py-4 text-sm text-gray-700">{festival.festival}</td>
                                    <td className="px-6 py-4 text-sm text-gray-700">{festival.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="px-16 py-24 text-center">
                <h2 className="mb-8 text-center text-3xl">
                    Comparative Data on Tourist Arrivals in{' '}
                    <span className="font-bold text-[#EC0001] underline decoration-[#EC0001] underline-offset-4">Surigao del Sur</span>
                </h2>
                <ComparativeChart />
            </div>

            <div className="bg-gray-100 p-24">
                <h1 className="mb-10 text-3xl">
                    Surigao del Sur Tourist FAQs <span className="font-bold">(Frequently Asked Questions)</span>
                </h1>
                <FAQAccordion />
            </div>

            <div className="bg-white px-16 py-24 text-center">
                <h2 className="mb-8 text-center text-3xl">
                    Developer and Researchers of{' '}
                    <span className="font-bold text-[#EC0001] underline decoration-[#EC0001] underline-offset-4">WanderSur-Sur</span>
                </h2>
                <ResearchersAndDeveloper />
            </div>

            <div className="flex h-auto flex-col items-center justify-center bg-gray-100 px-24 py-10 md:flex-row">
                <div className="justify-center md:flex md:w-1/2">
                    <img src="/assets/images/online-survey-icon.svg" className="size-70 text-red-900" />
                </div>

                <div className="mt-8 text-center md:mt-0 md:ml-8 md:w-3/4 md:text-left">
                    <h2 className="mb-4 text-3xl font-bold">Take Part in Our Research by Answering Our Survey</h2>
                    <p className="mb-10 text-lg">
                        Help us in our research by taking our survey. Your cooperation is highly appreciated. Any information you provide will be kept
                        confidential.
                    </p>
                    <Button
                        className="rounded-lg border-2 border-[#EC0001] bg-[#EC0001] px-4 py-2 font-bold text-white transition-colors hover:bg-gray-100 hover:text-[#EC0001]"
                        style={{ borderRadius: '0.8rem' }}
                    >
                        <Link href="/survey">Start</Link>
                    </Button>
                </div>
            </div>

            <LandingFooter />
        </>
    );
}
