<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Club extends Model
{
    protected $fillable = ['name', 'description'];

    // MANY-TO-MANY (inverse): a club has many students
    public function students(): BelongsToMany
    {
        return $this->belongsToMany(Student::class)
            ->withPivot('role')
            ->withTimestamps();
    }
}
