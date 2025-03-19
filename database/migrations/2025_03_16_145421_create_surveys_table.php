<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('surveys', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('travelerType');
            $table->string('ageGroup');
            $table->string('destinationCategory');
            $table->string('visitedSurigao');
            $table->string('entryPoint')->nullable();
            $table->string('travelFrequency')->nullable();
            $table->string('usedRecommender');
            $table->string('recommenderDetails')->nullable();
            $table->json('functional_responses');
            $table->json('compatibility_responses');
            $table->json('performance_responses');
            $table->json('portability_responses');
            $table->json('reliability_responses');
            $table->json('security_responses');
            $table->json('usability_responses');
            $table->text('comments')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('surveys');
    }
};
