import Navbar from '@/components/own-navbar';
import { Link } from '@inertiajs/react';
import { useState } from 'react';

const questions = [
    'How satisfied are you with our service?',
    'How easy was it to navigate our website?',
    'How likely are you to recommend us to a friend?',
    'How satisfied are you with our customer support?',
    'How would you rate your overall experience?',
];

export default function SurveyForm() {
    const [responses, setResponses] = useState<{ [key: string]: number | null }>({});
    const [formData, setFormData] = useState({
        travelerType: '',
        ageGroup: '',
        destinationCategory: '',
        visitedSurigao: '',
        entryPoint: '',
        travelFrequency: '',
        usedRecommender: '',
        recommenderDetails: '',
    });

    const handleResponseChange = (questionIndex: string, value: number) => {
        setResponses({
            ...responses,
            [questionIndex]: responses[questionIndex] === value ? null : value,
        });
    };

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Survey Responses:', responses, 'Form Data:', formData);
        alert('Survey Submitted! Thank you for your feedback.');
    };

    return (
        <>
            <Navbar />
            <div className="text-sm pt-24 mx-auto w-sm md:w-md lg:w-lg xl:w-xl">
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

                <p className="mb-4 text-sm">
                    <span className="font-bold">Directions:</span> Please read each statement carefully and select the response and check the
                    indicators that represents your experience with the system. Your honest feedback is highly valued.{' '}
                </p>
                <form onSubmit={handleSubmit}>
                    <strong className="text-sm">Respondents Information</strong>
                    <div className="mb-4">
                        <label>What type of traveler are you?</label>
                        <select name="travelerType" onChange={handleChange} className="w-full border p-2">
                            <option value="">Select</option>
                            <option value="Solo">Solo</option>
                            <option value="With Friends">With Friends</option>
                            <option value="With Family">With Family</option>
                            <option value="Couple">Couple</option>
                        </select>
                    </div>
                    <div className="mb-4">
                        <label>What is your age group?</label>
                        <select name="ageGroup" onChange={handleChange} className="w-full border p-2">
                            <option value="">Select</option>
                            <option value="18-24">18-24</option>
                            <option value="25-34">25-34</option>
                            <option value="35-44">35-44</option>
                            <option value="45-54">45-54</option>
                            <option value="55+">55 and above</option>
                        </select>
                    </div>
                    <div className="mb-4">
                        <label>Which destination category do you prefer?</label>
                        <select name="destinationCategory" onChange={handleChange} className="w-full border p-2">
                            <option value="">Select</option>
                            <option value="Nature">Nature</option>
                            <option value="Industrial Tourism">Industrial Tourism</option>
                            <option value="Recreational Facilities">Recreational Facilities</option>
                            <option value="Customs and Traditions">Customs and Traditions</option>
                            <option value="Health and Wellness">Health and Wellness</option>
                        </select>
                    </div>
                    <div className="mb-4">
                        <label>Have you visited Surigao del Sur before?</label>
                        <select name="visitedSurigao" onChange={handleChange} className="w-full border p-2">
                            <option value="">Select</option>
                            <option value="Yes">Yes</option>
                            <option value="No">No</option>
                        </select>
                    </div>
                    {formData.visitedSurigao === 'Yes' && (
                        <div className="mb-4">
                            <label>Which entry point did you use?</label>
                            <select name="entryPoint" onChange={handleChange} className="w-full border p-2">
                                <option value="">Select</option>
                                <option value="Already in Surigao del Sur">Already in Surigao del Sur</option>
                                <option value="Agusan del Sur">Agusan del Sur</option>
                                <option value="Agusan del Norte">Agusan del Norte</option>
                                <option value="Surigao del Norte">Surigao del Norte</option>
                                <option value="Davao Region">Davao Region</option>
                            </select>
                        </div>
                    )}
                    <div className="mb-4">
                        <label>Have you used a tourist recommender system before?</label>
                        <select name="usedRecommender" onChange={handleChange} className="w-full border p-2">
                            <option value="">Select</option>
                            <option value="Yes">Yes</option>
                            <option value="No">No</option>
                        </select>
                    </div>
                    {formData.usedRecommender === 'Yes' && (
                        <div className="mb-4">
                            <label>Which tourist recommender system did you use before?</label>
                            <input type="text" name="recommenderDetails" onChange={handleChange} className="w-full border p-2" />
                        </div>
                    )}

                    <p>
                        Below is the research instrument adapted from ISO25010 software product quality assessment using the following parameters:
                        Functional Suitability, Performance Efficiency, Compatibility, Usability, Reliability, Security, and Portability.
                    </p>
                    <p>Please evaluate the proposed system by choosing a number from 1 - 5</p>
                    <p className="mb-4 text-sm">
                        <span className="font-bold">Legend:</span>
                        <br />5 – Excellent
                        <br />4 – Very Satisfactory
                        <br />3 – Satisfactory
                        <br />2 – Fair
                        <br />1 – Needs Improvement
                    </p>
                    <strong className="text-sm">Functional Suitability</strong>
                    {[
                        '1. The AI-based tourist recommender system is easy to use.',
                        '2. The AI-based tourist recommender system provides recommendations that are both accurate and personalized based on user input and travel preferences.',
                        '3. The AI-based tourist recommender system adapts its recommendations based on user preferences and feedback.',
                        '4. The AI-Based tourist recommender system provides sufficient information about the recommended destination.',
                        '5. The AI-based tourist recommender system provides sufficient information about the recommended destinations.',
                    ].map((question, index) => (
                        <div key={`functional-${index}`} className="mb-4">
                            <p>{question}</p>
                            <div className="flex space-x-2">
                                {[1, 2, 3, 4, 5].map((value) => (
                                    <button
                                        key={value}
                                        type="button"
                                        className={`flex h-10 w-10 items-center justify-center rounded-md border ${
                                            responses[`functional-${index}`] === value ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700'
                                        }`}
                                        onClick={() => handleResponseChange(`functional-${index}`, value)}
                                    >
                                        {value}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}
                    <strong className="text-sm">Performance Efficiency</strong>
                    {[
                        '1. The AI-based tourist recommender system efficiently provides tourist destination recommendations.',
                        '2. The AI-based tourist recommender system is responsive and free from any performance issues.',
                        '3. The AI-based tourist recommender system provides a seamless experience when navigating between different features.',
                        '4. The AI-based tourist recommender system appears quickly on your device.',
                        '5. The AI-based tourist recommender system minimizes loading times, allowing users to access recommendations with minimal wait time.',
                    ].map((question, index) => (
                        <div key={`performance-${index}`} className="mb-4">
                            <p>{question}</p>
                            <div className="flex space-x-2">
                                {[1, 2, 3, 4, 5].map((value) => (
                                    <button
                                        key={value}
                                        type="button"
                                        className={`flex h-10 w-10 items-center justify-center rounded-md border ${
                                            responses[`performance-${index}`] === value ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700'
                                        }`}
                                        onClick={() => handleResponseChange(`performance-${index}`, value)}
                                    >
                                        {value}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}
                    <strong className="text-sm">Compatibility</strong>
                    {[
                        '1. The AI-based tourist recommender system execute properly on your device (e.g., smartphone, tablet, laptop).',
                        '2. The AI-based tourist recommender system is accessible across multiple platforms (Android, iOS, web).',
                        '3. The AI-based tourist recommender system function correctly regardless of your internet speed or connection type.',
                        '4. The AI-based tourist recommender system provides a smooth and visually consistent experience on your device.',
                        '5. The AI-based tourist recommender system integrate well with other apps or services you use (e.g., Google Maps).',
                    ].map((question, index) => (
                        <div key={`compatibility-${index}`} className="mb-4">
                            <p>{question}</p>
                            <div className="flex space-x-2">
                                {[1, 2, 3, 4, 5].map((value) => (
                                    <button
                                        key={value}
                                        type="button"
                                        className={`flex h-10 w-10 items-center justify-center rounded-md border ${
                                            responses[`compatibility-${index}`] === value ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700'
                                        }`}
                                        onClick={() => handleResponseChange(`compatibility-${index}`, value)}
                                    >
                                        {value}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}
                    <strong className="text-sm">Usability</strong>
                    {[
                        '1. The AI-based tourist recommender system is easy to use and navigate.',
                        '2. The AI-based tourist recommender system provide instruction clearly and easy to understand.',
                        '3. The AI-based tourist recommender system’s interface is intuitive and user-friendly.',
                        '4. The AI-based tourist recommender system is convenient to search for a specific destination.',
                        '5. The AI-based tourist recommender system is easy to use without additional assistance.',
                    ].map((question, index) => (
                        <div key={`usability-${index}`} className="mb-4">
                            <p>{question}</p>
                            <div className="flex space-x-2">
                                {[1, 2, 3, 4, 5].map((value) => (
                                    <button
                                        key={value}
                                        type="button"
                                        className={`flex h-10 w-10 items-center justify-center rounded-md border ${
                                            responses[`usability-${index}`] === value ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700'
                                        }`}
                                        onClick={() => handleResponseChange(`usability-${index}`, value)}
                                    >
                                        {value}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}
                    <strong className="text-sm">Reliability</strong>
                    {[
                        '1. The AI-based tourist recommender system has no errors or crashes while using it.',
                        '2. The AI-based tourist recommender system is stable during continuous use.',
                        '3. The AI-based tourist recommender system successfully loads recommendations accurately and efficiently.',
                        '4. The AI-based tourist recommender system maintains functionality and delivers recommendations without unexpected interruptions or failures.',
                        '5. The AI-based tourist recommender system consistently provide accurate and up-to-date information each time you used it.',
                    ].map((question, index) => (
                        <div key={`reliability-${index}`} className="mb-4">
                            <p>{question}</p>
                            <div className="flex space-x-2">
                                {[1, 2, 3, 4, 5].map((value) => (
                                    <button
                                        key={value}
                                        type="button"
                                        className={`flex h-10 w-10 items-center justify-center rounded-md border ${
                                            responses[`reliability-${index}`] === value ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700'
                                        }`}
                                        onClick={() => handleResponseChange(`reliability-${index}`, value)}
                                    >
                                        {value}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}
                    <strong className="text-sm">Security</strong>
                    {[
                        '1. The AI-based tourist recommender system ensures the safety of your personal data through the implementation of Google Authentication.',
                        '2. The AI-based tourist recommender system provides strong privacy protection, ensuring user trust and data security.',
                        '3. The AI-based tourist recommender system effectively protects user information from unauthorized.',
                        '4. The AI-based tourist recommender system effectively protects our login credentials and personal information.',
                        '5. The AI-based tourist recommender system does not exhibit any noticeable vulnerabilities or security flaws.',
                    ].map((question, index) => (
                        <div key={`security-${index}`} className="mb-4">
                            <p>{question}</p>
                            <div className="flex space-x-2">
                                {[1, 2, 3, 4, 5].map((value) => (
                                    <button
                                        key={value}
                                        type="button"
                                        className={`flex h-10 w-10 items-center justify-center rounded-md border ${
                                            responses[`security-${index}`] === value ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700'
                                        }`}
                                        onClick={() => handleResponseChange(`security-${index}`, value)}
                                    >
                                        {value}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}
                    <strong className="text-sm">Portability</strong>
                    {[
                        '1. The AI-based tourist recommender system work across different devices and platforms (Android, iOS, web).',
                        '2. The AI-based tourist recommender system ensures that all features are accessible and functional regardless of the device used.',
                        '3. The AI-based tourist recommender system makes it easy to switch from one device to another without losing data or progress.',
                        '4. The AI-based tourist recommender system function consistently when accessed from different operating systems (Android, iOS, web).',
                        '5. The AI-based tourist recommender system require minimal effort to access on different platforms.',
                    ].map((question, index) => (
                        <div key={`portability-${index}`} className="mb-4">
                            <p>{question}</p>
                            <div className="flex space-x-2">
                                {[1, 2, 3, 4, 5].map((value) => (
                                    <button
                                        key={value}
                                        type="button"
                                        className={`flex h-10 w-10 items-center justify-center rounded-md border ${
                                            responses[`portability-${index}`] === value ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700'
                                        }`}
                                        onClick={() => handleResponseChange(`portability-${index}`, value)}
                                    >
                                        {value}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}
                    <div className="mb-4">
                        <label>Comments/Recommendations</label>
                        <textarea name="comments" onChange={handleChange} className="w-full border p-2" rows={4}></textarea>
                    </div>
                    <button type="submit" className="mt-4 w-full rounded-md bg-blue-500 px-4 py-2 text-white">
                        Submit
                    </button>
                </form>
            </div>
        </>
    );
}
