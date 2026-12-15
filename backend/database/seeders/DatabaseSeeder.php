<?php

namespace Database\Seeders;

use App\Models\Club;
use App\Models\Locker;
use App\Models\Student;
use App\Models\Subject;
use App\Models\Teacher;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Students + one-to-one lockers
        $ana  = Student::create(['name' => 'Ana Reyes',   'email' => 'ana@example.com']);
        $ben  = Student::create(['name' => 'Ben Santos',  'email' => 'ben@example.com']);
        $cara = Student::create(['name' => 'Cara Lim',    'email' => 'cara@example.com']);

        Locker::create(['locker_number' => 'A-101', 'student_id' => $ana->id]);
        Locker::create(['locker_number' => 'A-102', 'student_id' => $ben->id]);
        Locker::create(['locker_number' => 'B-201', 'student_id' => $cara->id]);

        // Teachers + one-to-many subjects
        $mr = Teacher::create(['name' => 'Mr. Dela Cruz', 'department' => 'Science']);
        $ms = Teacher::create(['name' => 'Ms. Garcia',    'department' => 'Mathematics']);

        $mr->subjects()->createMany([
            ['title' => 'Biology',   'code' => 'SCI101'],
            ['title' => 'Chemistry', 'code' => 'SCI102'],
            ['title' => 'Physics',   'code' => 'SCI103'],
        ]);
        $ms->subjects()->createMany([
            ['title' => 'Algebra',  'code' => 'MAT101'],
            ['title' => 'Calculus', 'code' => 'MAT201'],
        ]);

        // Clubs + many-to-many membership
        $coding = Club::create(['name' => 'Coding Club',  'description' => 'Learn to build apps']);
        $chess  = Club::create(['name' => 'Chess Club',   'description' => 'Weekly matches']);
        $art    = Club::create(['name' => 'Art Club',     'description' => 'Drawing and painting']);

        $ana->clubs()->attach($coding->id, ['role' => 'president']);
        $ana->clubs()->attach($chess->id);
        $ben->clubs()->attach([$coding->id, $art->id]);
        $cara->clubs()->attach($chess->id, ['role' => 'secretary']);
    }
}
