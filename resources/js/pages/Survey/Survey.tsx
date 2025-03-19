import Navbar from '@/components/own-navbar';
import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';

const RatingQuestion = ({ question, index, responses, handleResponseChange }) => (
    <div className="mb-4">
        <p>{question}</p>
        <div className="flex space-x-2">
            {[1, 2, 3, 4, 5].map((value) => (
                <button
                    key={value}
                    type="button"
                    aria-label={`Rate ${value}`}
                    className={`flex h-10 w-10 items-center justify-center rounded-md border ${
                        responses[index] === value ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700'
                    }`}
                    onClick={() => handleResponseChange(index, value)}
                >
                    {value}
                </button>
            ))}
        </div>
    </div>
);

export default function SurveyForm() {
    const { data, setData, post } = useForm({
        travelerType: '',
        ageGroup: '',
        destinationCategory: '',
        visitedSurigao: '',
        entryPoint: '',
        usedRecommender: '',
        recommenderDetails: '',
        functional_responses1: '',
        functional_responses2: '',
        functional_responses3: '',
        functional_responses4: '',
        functional_responses5: '',
        compatibility_responses1: '',
        compatibility_responses2: '',
        compatibility_responses3: '',
        compatibility_responses4: '',
        compatibility_responses5: '',
        performance_responses1: '',
        performance_responses2: '',
        performance_responses3: '',
        performance_responses4: '',
        performance_responses5: '',
        portability_responses1: '',
        portability_responses2: '',
        portability_responses3: '',
        portability_responses4: '',
        portability_responses5: '',
        reliability_responses1: '',
        reliability_responses2: '',
        reliability_responses3: '',
        reliability_responses4: '',
        reliability_responses5: '',
        security_responses1: '',
        security_responses2: '',
        security_responses3: '',
        security_responses4: '',
        security_responses5: '',
        usability_responses1: '',
        usability_responses2: '',
        usability_responses3: '',
        usability_responses4: '',
        usability_responses5: '',
        comments: '',
    });

    const [errors, setErrors] = useState({});

    const handleResponseChange = (questionIndex: string, value: number) => {
        setData(questionIndex, value);
    };

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement | HTMLTextAreaElement>) => {
        setData(e.target.name, e.target.value);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Form data before submission:', data);

        post('/surveys', {
            data,
            onSuccess: () => {
              alert('Survey Submitted! Thank you for your feedback.');
            },
            onError: (errors) => {
              console.error('Form submission errors:', errors);
              setErrors(errors);
              alert(errors.error || 'Failed to submit survey. Please try again.');
            },
          });

    };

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
