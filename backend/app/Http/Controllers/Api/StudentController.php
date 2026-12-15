<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Student;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class StudentController extends Controller
{
    // GET: /api/students
    public function index()
    {
        return response()->json([
            'message' => 'Students retrieved successfully.',
            'data' => Student::orderBy('id', 'desc')->get(),
        ]);
    }

    // POST: /api/students
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:students,email'],
           'status' => ['sometimes', 'required', 'in:Active,Inactive'],
        ]);

        $student = Student::create($validated);

        return response()->json([
            'message' => 'Student created successfully.',
            'data' => $student,
        ], 201);
    }

    // GET: /api/students/{id}
    public function show(Student $student)
    {
        return response()->json([
            'data' => $student,
        ]);
    }

    // PUT/PATCH: /api/students/{id}
    public function update(Request $request, Student $student)
{
    $validated = $request->validate([
        'name' => ['required', 'string', 'max:255'],
        'email' => [
            'required',
            'email',
            'max:255',
            Rule::unique('students', 'email')->ignore($student->id),
        ],
        'status' => ['sometimes', 'required', 'in:Active,Inactive'],
    ]);

    $student->update($validated);

    return response()->json([
        'message' => 'Student updated successfully.',
        'data' => $student->fresh(),
    ]);
}


    // DELETE: /api/students/{id}
    public function destroy(Student $student)
    {
        $student->delete();

        return response()->json([
            'message' => 'Student deleted successfully.',
        ]);
    }
}
