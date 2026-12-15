<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Student extends Model
{
    protected $fillable = ['name', 'email','status'];

    // ONE-TO-ONE: a student has one locker
    public function locker(): HasOne
    {
        return $this->hasOne(Locker::class);
    }

    // MANY-TO-MANY: a student belongs to many clubs
    public function clubs(): BelongsToMany
    {
        return $this->belongsToMany(Club::class)
            ->withPivot('role')
            ->withTimestamps();
    }
}
