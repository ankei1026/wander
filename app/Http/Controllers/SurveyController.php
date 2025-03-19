<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Auth;
use App\Models\Survey;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class SurveyController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        Log::info('Store method called.');

        try {
            // Validate request data
            $fields = $request->validate([
                'travelerType' => 'required|string',
                'ageGroup' => 'required|string',
                'destinationCategory' => 'required|string',
                'visitedSurigao' => 'required|string',
                'entryPoint' => 'nullable|string',
                'travelFrequency' => 'nullable|string',
                'usedRecommender' => 'required|string',
                'recommenderDetails' => 'nullable|string',
                'responses' => 'required|array',
                'responses.functional' => 'required|array',
                'responses.compatibility' => 'required|array',
                'responses.performance' => 'required|array',
                'responses.portability' => 'required|array',
                'responses.reliability' => 'required|array',
                'responses.security' => 'required|array',
                'responses.usability' => 'required|array',
                'comments' => 'nullable|string',
            ]);

            Log::info('Validation passed.', $fields);

            // Add user ID
            $fields['user_id'] = Auth::id();

            // Separate responses
            $fields['functional_responses'] = json_encode($fields['responses']['functional']);
            $fields['compatibility_responses'] = json_encode($fields['responses']['compatibility']);
            $fields['performance_responses'] = json_encode($fields['responses']['performance']);
            $fields['portability_responses'] = json_encode($fields['responses']['portability']);
            $fields['reliability_responses'] = json_encode($fields['responses']['reliability']);
            $fields['security_responses'] = json_encode($fields['responses']['security']);
            $fields['usability_responses'] = json_encode($fields['responses']['usability']);
            unset($fields['responses']);

            // Create survey
            $survey = Survey::create($fields);

            Log::info('Survey created successfully: ', $survey->toArray());

            return redirect()->back()->with('success', 'Survey Submitted! Thank you for your feedback.');
        } catch (\Exception $e) {
            Log::error('Failed to create survey: ' . $e->getMessage());

            return redirect()->back()->withErrors(['error' => 'Failed to submit survey. Please try again.']);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(Survey $survey)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Survey $survey)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Survey $survey)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Survey $survey)
    {
        //
    }
}
