import ComparativeChart from '@/components/comparativechart';
import FAQAccordion from '@/components/faq';
import LandingFooter from '@/components/own-footer';
import Navbar from '@/components/own-navbar';
import ResearchersAndDeveloper from '@/components/researchers';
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

    const establishments = [
        { type: 'Hotel', name: 'Villa Maria Luisa Inc.', location: 'San Agustin Sur, Tandag City', contact_number: '09308888801' },

        // Mabuhay Accommodation
        { type: 'Mabuhay Accommodation', name: 'G and A Seaside Resort', location: 'Poblacion, Cagwait', contact_number: '09177025674' },
        { type: 'Mabuhay Accommodation', name: 'Monica del Sol Resort', location: 'Cagwait', contact_number: '09161017861' },
        { type: 'Mabuhay Accommodation', name: 'JPL Sandscape Resort', location: 'Lactudan, Cagwait', contact_number: '09270322630' },
        { type: 'Mabuhay Accommodation', name: 'Kaliguan Beach Resort', location: 'Poblacion, Cagwait', contact_number: '09317475915' },
        { type: 'Mabuhay Accommodation', name: 'Hinatuan Adventure Park', location: 'Talisay, Hinatuan', contact_number: '09381192885' },
        { type: 'Mabuhay Accommodation', name: 'Kamayo Hostel', location: 'Zone II, Hinatuan', contact_number: '09564057923' },
        { type: 'Mabuhay Accommodation', name: 'DaVince Hidden Paradise Resort', location: 'Hinatuan', contact_number: '09182469155' },
        { type: 'Mabuhay Accommodation', name: 'Avisha Suites', location: 'Hinatuan', contact_number: '09993881828' },
        { type: 'Mabuhay Accommodation', name: 'La Entrada Resort and Restaurant', location: 'Britania, San Agustin', contact_number: '09178132783' },
        { type: 'Mabuhay Accommodation', name: 'Mapane Sotirela Beach Resort', location: 'Salvacion, San Agustin', contact_number: '09212923884' },
        {
            type: 'Mabuhay Accommodation',
            name: "Ysha's RestoHouse and Catering Services",
            location: 'Britania, San Agustin',
            contact_number: '09614845631',
        },
        { type: 'Mabuhay Accommodation', name: "O's Landing Beach Resort", location: 'Britania, San Agustin', contact_number: '09672118467' },

        // Agri Tourism Camp / Farm Stay
        { type: 'Agri Tourism Camp / Farm Stay', name: 'Alameda Farm, Inc.', location: 'Cala, San Agustin', contact_number: '09172092077' },

        // Agri Tourism Farm Site
        {
            type: 'Agri Tourism Farm Site',
            name: 'City Organic Agri-fishery Tourism Complex',
            location: 'Santa Cruz, Bislig City',
            contact_number: '09399146198',
        },

        // Homestay
        { type: 'Homestay', name: 'Filomena Leisure Parks CO', location: 'Britania, San Agustin', contact_number: '09399146198' },

        // Tour Guide (Community Guide)
        { type: 'Tour Guide (Community Guide)', name: 'Monaliza Costuya Baliguat', location: 'Carrascal', contact_number: '09562247776' },
        { type: 'Tour Guide (Community Guide)', name: 'Marissa De Castro Manzano', location: 'Maharlika, Hinatuan', contact_number: '09064605722' },
        { type: 'Tour Guide (Community Guide)', name: 'Angelina Nazareno Martizano', location: 'Hinatuan', contact_number: '09088630621' },

        // Tourist Land Transport
        {
            type: 'Tourist Land Transport',
            name: 'JODAB Transport Service Cooperative',
            location: 'Mangagoy, Bislig City',
            contact_number: '09480340576',
        },
        {
            type: 'Tourist Land Transport',
            name: 'Carrascal-Cantilan-Madrid-Carmen-Lanuza Transport Cooperative',
            location: 'Pag Antayan, Cantilan',
            contact_number: '09700393773',
        },

        // Travel Agency
        { type: 'Travel Agency', name: 'JVP International Travel and Tours', location: 'Tandag City', contact_number: '09999977865' },

        // Travel and Tour Agency
        { type: 'Travel and Tour Agency', name: 'CMCCL Travel and Tours', location: 'Pag Antayan, Cantilan', contact_number: '09700393773' },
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
                <h2 className="text-3xl font-bold">
                    Welcome to <span className="text-[#EC0001] underline decoration-[#EC0001] underline-offset-4">Surigao del Sur</span>
                </h2>
                <h2 className="mb-8 text-xl text-gray-400">Where Adventure Meets Serenity!</h2>
                <p className="mt-4 text-justify text-lg sm:px-0 md:px-0 lg:px-0">
                    Your Gateway to Nature’s Hidden Treasures! Discover pristine beaches, majestic waterfalls, and lush forests that offer a perfect
                    escape from the hustle and bustle of city life. Immerse yourself in the rich cultural heritage and warm hospitality of the locals
                    as you explore this hidden gem.
                </p>
                <div className="mt-8 text-left">
                    <h2 className="mb-4 text-3xl font-bold">Learn About</h2>
                    <div className="flex flex-col gap-6 md:flex-row">
                        {/* https://www.facebook.com/watch/?v=1882161851840077 */}
                        <div className="flex flex-1 flex-col overflow-hidden">
                            {/* Image with rounded corners */}
                            <div className="relative h-56">
                                <img src="/assets/images/Mamanwas.jpeg" alt="Mamanwas" className="h-full w-full rounded-2xl object-cover" />
                            </div>

                            {/* Text and Button */}
                            <div className="items-left flex flex-1 flex-col justify-end bg-transparent py-4">
                                <h3 className="mb-2 text-2xl font-bold text-gray-900">History</h3>
                                <p className="mb-4 text-left text-gray-600">Brief History of Surigao del Sur</p>
                                <Button
                                    className="rounded-lg border-2 border-[#EC0001] bg-[#EC0001] px-4 py-2 font-bold text-white hover:bg-white hover:text-[#EC0001]"
                                    style={{ borderRadius: '0.8rem' }}
                                    asChild
                                >
                                    <Link href="/history">Read more</Link>
                                </Button>
                            </div>
                        </div>

                        {/* You can add a second div here for the second card if needed */}
                        {/* https://newsfeed.ph/news/surigao-del-sur-hit-by-magnitude-4-4-aftershock-phivolcs-reports/ */}
                        <div className="flex flex-1 flex-col overflow-hidden">
                            {/* Image with rounded corners */}
                            <div className="relative h-56">
                                <img src="/assets/images/Geography.png" alt="Geography" className="h-full w-full rounded-2xl object-cover" />
                            </div>

                            {/* Text and Button */}
                            <div className="items-left flex flex-1 flex-col justify-end bg-transparent py-4">
                                <h3 className="mb-2 text-2xl font-bold text-gray-900">Geography</h3>
                                <p className="mb-4 text-left text-gray-600">Explore the Geography of Surigao del Sur</p>
                                <Button
                                    className="rounded-lg border-2 border-[#EC0001] bg-[#EC0001] px-4 py-2 font-bold text-white hover:bg-white hover:text-[#EC0001]"
                                    style={{ borderRadius: '0.8rem' }}
                                    asChild
                                >
                                    <Link href="/geography">Read more</Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-8 text-left">
                    <h2 className="text-3xl font-bold">Ways to Enter</h2>
                    <p className="mb-4">
                        Bachelor Express have daily trips from Tandag to Davao City, Butuan City, and Surigao city every hour on the hour.{' '}
                    </p>
                    <div className="flex flex-col gap-6 md:flex-row">
                        <div className="flex flex-1 flex-col overflow-hidden">
                            {/* Image with rounded corners */}
                            <div className="relative h-56">
                                <img src="/assets/images/Davao.jpeg" alt="Davao" className="h-full w-full rounded-2xl object-cover" />
                            </div>

                            {/* Text and Button */}
                            <div className="items-left flex flex-1 flex-col justify-end bg-transparent py-4">
                                <h3 className="mb-4 text-2xl font-bold text-gray-900">Davao City</h3>
                                <Button
                                    className="rounded-lg border-2 border-[#EC0001] bg-[#EC0001] px-4 py-2 font-bold text-white hover:bg-white hover:text-[#EC0001]"
                                    style={{ borderRadius: '0.8rem' }}
                                    asChild
                                >
                                    <Link href="/entry/davaocity">Read more</Link>
                                </Button>
                            </div>
                        </div>

                        {/* You can add a second div here for the second card if needed */}
                        {/* https://newsfeed.ph/news/surigao-del-sur-hit-by-magnitude-4-4-aftershock-phivolcs-reports/ */}
                        <div className="flex flex-1 flex-col overflow-hidden">
                            {/* Image with rounded corners */}
                            <div className="relative h-56">
                                <img src="/assets/images/Butuan.webp" alt="Butuan" className="h-full w-full rounded-2xl object-cover" />
                            </div>

                            {/* Text and Button */}
                            <div className="items-left flex flex-1 flex-col justify-end bg-transparent py-4">
                                <h3 className="mb-4 text-2xl font-bold text-gray-900">Agusan del Norte</h3>
                                <Button
                                    className="rounded-lg border-2 border-[#EC0001] bg-[#EC0001] px-4 py-2 font-bold text-white hover:bg-white hover:text-[#EC0001]"
                                    style={{ borderRadius: '0.8rem' }}
                                    asChild
                                >
                                    <Link href="/entry/agusandelnorte">Read more</Link>
                                </Button>
                            </div>
                        </div>

                        {/* You can add a second div here for the second card if needed */}
                        {/* https://newsfeed.ph/news/surigao-del-sur-hit-by-magnitude-4-4-aftershock-phivolcs-reports/ */}
                        <div className="flex flex-1 flex-col overflow-hidden">
                            {/* Image with rounded corners */}
                            <div className="relative h-56">
                                <img src="/assets/images/Surigao.jpg" alt="Surigao" className="h-full w-full rounded-2xl object-cover" />
                            </div>

                            {/* Text and Button */}
                            <div className="items-left flex flex-1 flex-col justify-end bg-transparent py-4">
                                <h3 className="mb-4 text-2xl font-bold text-gray-900">Surigao del Norte</h3>
                                <Button
                                    className="rounded-lg border-2 border-[#EC0001] bg-[#EC0001] px-4 py-2 font-bold text-white hover:bg-white hover:text-[#EC0001]"
                                    style={{ borderRadius: '0.8rem' }}
                                    asChild
                                >
                                    <Link href="/entry/ssurigaodelnorte">Read more</Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white px-10 py-4 pb-8 text-justify sm:px-10 md:px-24 xl:px-[13.2rem]">
                <h2 className="mb-2 text-3xl font-bold">Ready to Explore?</h2>
                <img src="/assets/images/collage.png" alt="Destinations Collage" className="mb-4" />
                <p className="mb-4 text-lg">
                    Surigao del Sur invites you to experience its breathtaking natural wonders, from pristine beaches and majestic waterfalls to lush
                    forests teeming with life. Discover the province’s growing industrial tourism, where local industries and crafts offer unique
                    insights into the region’s progress and culture. Enjoy a variety of sports and recreational facilities, perfect for adventure
                    seekers and families alike. Rejuvenate in health and wellness destinations that promise relaxation and tranquility. Immerse
                    yourself in the vibrant customs and traditions of the locals, and let the rich cultural heritage of Surigao del Sur make your
                    journey truly unforgettable.
                </p>
                <Button
                    className="w-[31.5%] rounded-lg border-2 border-[#EC0001] bg-[#EC0001] px-4 py-2 font-bold text-white hover:bg-white hover:text-[#EC0001]"
                    style={{ borderRadius: '0.8rem' }}
                    asChild
                >
                    <Link href="/destinations">Explore</Link>
                </Button>
            </div>

            <div className="flex h-auto flex-col items-center justify-center bg-gray-100 px-10 py-10 md:px-48 md:flex-row">
                <div className="text-center md:mt-0 md:ml-8 md:w-3/4 md:text-left">
                    <h2 className="mb-4 text-3xl font-bold">Surigao del Sur Maps</h2>
                    <p className="mb-10 text-lg">
                        Discover breathtaking destinations on our interactive map and experience the power of AI-driven recommendations! Find the
                        nearest must-visit tourist spots from any location in easy steps.
                    </p>
                    <Button
                        className="w-[50%] rounded-lg border-2 border-[#EC0001] bg-[#EC0001] px-4 py-2 font-bold text-white hover:bg-white hover:text-[#EC0001]"
                        style={{ borderRadius: '0.8rem' }}
                        asChild
                    >
                        <Link href="/maps">Visit</Link>
                    </Button>
                </div>
                <div className="justify-center md:flex md:w-1/2">
                    <img src="/assets/images/SurigaodelSur.png" alt="Surigao del Sur" className="h-auto max-w-full sm:max-w-[80%] md:max-w-[80%]" />
                </div>
            </div>

            <div className="bg-gray-white flex flex-col justify-center px-2 py-8 pt-16 text-center sm:px-6 md:px-24 lg:px-48">
                <h2 className="mb-8 text-center text-3xl">
                    <span className="font-bold text-[#EC0001] underline decoration-[#EC0001] underline-offset-4">Festivals</span> in Surigao del Sur
                </h2>
                <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left">
                        <thead className="bg-gradient-to-r from-red-500 to-red-700 text-white">
                            <tr>
                                <th className="px-6 py-4 text-sm font-semibold tracking-wider uppercase">City/Municipality</th>
                                <th className="px-6 py-4 text-sm font-semibold tracking-wider uppercase">Festivals/Events</th>
                                <th className="px-6 py-4 text-sm font-semibold tracking-wider uppercase">Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 bg-white">
                            {festivals.map((festival, index) => (
                                <tr
                                    key={index}
                                    className={`hover:bg-gray-100 ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} transition-colors duration-200`}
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

            <div className="flex flex-col justify-center bg-gray-100 px-2 py-8 pt-16 text-center sm:px-6 md:px-24 lg:px-48">
                <h2 className="mb-8 text-center text-3xl">
                    Tourism Related{' '}
                    <span className="font-bold text-[#EC0001] underline decoration-[#EC0001] underline-offset-4">
                        Establishment and City Tour Guides
                    </span>
                </h2>
                <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left">
                        <thead className="bg-gradient-to-r from-red-500 to-red-700 text-white">
                            <tr>
                                <th className="px-6 py-4 text-sm font-semibold tracking-wider uppercase">Type</th>
                                <th className="px-6 py-4 text-sm font-semibold tracking-wider uppercase">Name</th>
                                <th className="px-6 py-4 text-sm font-semibold tracking-wider uppercase">Contact Number</th>
                                <th className="px-6 py-4 text-sm font-semibold tracking-wider uppercase">Location</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 bg-white">
                            {establishments.map((establishments, index) => (
                                <tr
                                    key={index}
                                    className={`hover:bg-gray-100 ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} transition-colors duration-200`}
                                >
                                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{establishments.type}</td>
                                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{establishments.name}</td>
                                    <td className="px-6 py-4 text-sm text-gray-700">{establishments.contact_number}</td>
                                    <td className="px-6 py-4 text-sm text-gray-700">{establishments.location}</td>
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

            <div className="bg-gray-100 py-24 px-10 md:px-24">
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

            <div className="flex h-auto flex-col items-center justify-center bg-gray-100 px-10 md:px-24 py-10 md:flex-row">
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
