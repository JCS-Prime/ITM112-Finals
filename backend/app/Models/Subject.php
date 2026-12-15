<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Subject extends Model
{
    protected $fillable = ['title', 'code', 'teacher_id'];

    // ONE-TO-MANY (inverse): a subject belongs to one teacher
    public function teacher(): BelongsTo
    {
        return $this->belongsTo(Teacher::class);
    }
}
