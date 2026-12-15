<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    // MANY-TO-MANY: a student can join many clubs, a club has many students.
    // Pivot table name = both model names, singular, alphabetical order.
    public function up(): void
    {
        Schema::create('club_student', function (Blueprint $table) {
            $table->id();
            $table->foreignId('club_id')->constrained()->cascadeOnDelete();
            $table->foreignId('student_id')->constrained()->cascadeOnDelete();
            $table->string('role')->default('member'); // extra pivot column
            $table->timestamps();

            // prevent joining the same club twice
            $table->unique(['club_id', 'student_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('club_student');
    }
};
























































