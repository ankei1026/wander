import LandingFooter from '@/components/own-footer';
import Navbar from '@/components/own-navbar';
import { Head } from '@inertiajs/react';

const History = () => {
    return (
        <>
            <Head title="History">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>

            <Navbar />

            <img src="/assets/images/Mamanwas.jpeg" alt="Mamanwas" className="mt-20 h-[70vh] w-full object-cover" />

            <div className="px-6 py-12 sm:px-10 md:px-24 xl:px-[13.2rem]">
                <div className="rounded-2xl bg-white p-8 text-center">
                    <h2 className="mb-6 text-3xl font-bold text-gray-800">
                        Surigao del Sur's <span className="text-[#EC0001] underline decoration-[#EC0001] underline-offset-4">History</span> ⏳
                    </h2>

                    <div className="space-y-6 text-justify text-lg text-gray-700">
                        <p>
                            Old folks still like to recount how some Visayan fishermen, forced by strong currents in what is now Surigao Strait,
                            sought refuge in one of the huts somewhere in the province. The locals or Mamanwas thought the fishermen wanted to take
                            the hut by force or by “agaw”. This term was given the prefix “suri” and “Suriagaw” was formed. In time, it was shortened
                            to Surigao.
                        </p>

                        <p>
                            Still another version recounts that, before the Spaniards came, the original inhabitants were the Mamanwas and Manobos.
                            The Visayans then came and settled on the island with the natives. One of the natives was Saliagao, who lived by the mouth
                            of the river. From his name came “Surigao”.
                        </p>

                        <p>
                            But no matter how Surigao got its name, it is a fact that Surigao del Sur, being a marvel in terms of natural resources,
                            is already an indispensable part of the Philippine map.
                        </p>

                        <p>
                            Surigao del Sur was created as the 56th independent Philippine province on June 19, 1960 by virtue of House Bill No. 3058,
                            also known as Republic Act No. 2786, authored by then Representative Reynaldo P. Honrado. It was formally created and
                            inaugurated on September 18, 1960, at the capital town of Tandag, the seat of the Provincial government. Its first
                            appointed and elected Governor was the late Recaredo B. Castillo, followed by the late Gov. Adela Serra Ty.
                        </p>

                        <p className="text-right text-gray-500 italic">From - Provincial Tourism</p>
                    </div>

                </div>
                <p className='text-left'>
                        Image Source:{' '}
                        <span>
                            <a href="https://www.facebook.com/watch/?v=1882161851840077">https://www.facebook.com/watch/?v=1882161851840077</a>
                        </span>{' '}
                    </p>
            </div>

            <LandingFooter />
        </>
    );
};

export default History;
