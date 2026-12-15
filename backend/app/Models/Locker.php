<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Locker extends Model
{
    protected $fillable = ['locker_number', 'student_id'];

    // ONE-TO-ONE (inverse): the locker belongs to a student
    public function student(): BelongsTo
    {
        return $this->belongsTo(Student::class);
    }
}
