<?php

use App\Http\Controllers\AuthController;
use App\Models\Club;
use App\Models\Student;
use App\Models\Teacher;
use Illuminate\Support\Facades\Route;

// ---------- Guest only (dili makita kung naka-login na) ----------
Route::middleware('guest')->group(function () {
    Route::get('/register', [AuthController::class, 'showRegister'])->name('register');
    Route::post('/register', [AuthController::class, 'register']);

    Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
    Route::post('/login', [AuthController::class, 'login']);
});

// ---------- Logged-in only ----------
Route::middleware('auth')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

    // Main page
    Route::get('/', fn () => view('home'))->name('home');

    // ONE-TO-ONE: /one-to-one
    Route::get('/one-to-one', function () {
        $students = Student::with('locker')->get();

        return $students->map(fn ($s) => [
            'student' => $s->name,
            'locker'  => $s->locker?->locker_number,
        ]);
    });

    // ONE-TO-MANY: /one-to-many
    Route::get('/one-to-many', function () {
        $teachers = Teacher::with('subjects')->get();

        return $teachers->map(fn ($t) => [
            'teacher'  => $t->name,
            'subjects' => $t->subjects->pluck('title'),
        ]);
    });

    // MANY-TO-MANY: /many-to-many
    Route::get('/many-to-many', function () {
        $students = Student::with('clubs')->get();

        return $students->map(fn ($s) => [
            'student' => $s->name,
            'clubs'   => $s->clubs->map(fn ($c) => [
                'club' => $c->name,
                'role' => $c->pivot->role,
            ]),
        ]);
    });

    // attach / sync / detach demo: /many-to-many/demo
    Route::get('/many-to-many/demo', function () {
        $ben   = Student::where('email', 'ben@example.com')->first();
        $chess = Club::where('name', 'Chess Club')->first();
        $art   = Club::where('name', 'Art Club')->first();

        $ben->clubs()->attach($chess->id);
        $ben->clubs()->detach($art->id);
        $ben->clubs()->sync([$chess->id]);

        return $ben->fresh()->clubs->pluck('name');
    });
});