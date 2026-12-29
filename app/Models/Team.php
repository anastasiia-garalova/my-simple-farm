<?php

namespace App\Models;

use App\Enums\TeamStatus;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Team extends Model
{

    protected $fillable = [
        'name',
        'lead_person',
        'status',
        'created_by',
    ];

    protected $casts = [
      'status' => TeamStatus::class,
    ];

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function members()
    {
        return $this->belongsToMany( User::class, 'team_members', 'team_id','user_id'
        );
    }
}
