<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Teacher extends Model
{
    protected $fillable = ['name', 'department'];

    // ONE-TO-MANY: a teacher has many subjects
    public function subjects(): HasMany
    {
        return $this->hasMany(Subject::class);
    }
}
