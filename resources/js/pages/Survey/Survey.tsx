import Navbar from '@/components/own-navbar';
import { Head } from '@inertiajs/react';

export default function SurveyForm() {

    return (
        <>
            <Head title='Survey' />
            <Navbar />
            <div className="mx-auto w-sm pt-24 text-sm md:w-md lg:w-lg xl:w-xl">
                <h2 className="mb-4 text-base font-bold">
                    THESIS TITLE: WANDER SURIGAO DEL SUR: AN AI-BASED TOURIST ATTRACTION RECOMMENDER SYSTEM USING PATH OPTIMIZATION AND K-NEAREST
                    NEIGHBORS ALGORITHM
                </h2>

                <p className="mb-4 text-sm">Dear Respondents,</p>
                <p className="mb-4 text-sm">Warm Greetings!</p>

                <p className="mb-4 text-sm">
                    This survey aims to evaluate the quality of the Wander Surigao del Sur system and assess user satisfaction. Your feedback will
                    help enhance the system’s functionality, performance efficiency, compatibility, usability, reliability, security, and portability.
                    Additionally, it will contribute to improving the overall user experience in terms of effectiveness, satisfaction, safety, and
                    adaptability to different contexts.
                </p>
                <p className="mb-4 text-sm">
                    In compliance with Republic Act No. 10173, also known as the Data Privacy Act of 2012, we ensure that all personal data collected
                    in this survey will be handled with the highest level of confidentiality. The information provided will be used solely for
                    research and evaluation purposes related to the Tourism System for Surigao Del Sur. Participation in this survey is voluntary, and
                    respondents have the right to access, correct, or request the deletion of their data at any time. By proceeding with this survey,
                    you acknowledge that you have read and understood this notice.
                </p>

                <p className="mb-4 text-sm">Thank you so much!</p>
                <p className="mb-4 text-sm">The Researchers,</p>
                <ul className="mb-4 text-sm">
                    <li>Albaracin, Jently</li>
                    <li>Borlado, Kenneth</li>
                    <li>Fuentes, Angelo</li>
                    <li>Galela, Ronnel</li>
                    <li>Sabanal, Errol</li>
                </ul>
                <div className='w-full mb-4'>
                    <a href="https://forms.gle/qPEXzDK7XJ7xUXHPA" target="_blank" rel="noopener noreferrer" className='inline-block px-4 py-2 text-white bg-red-600 border-2 border-red-600 rounded-md w-full text-center hover:text-black hover:bg-white'>
                        Proceed
                    </a>
                </div>
            </div>
        </>
    );
}
