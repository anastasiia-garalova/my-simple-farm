<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class HarvestTeamMember extends Model
{
    protected $fillable = [
        'harvest_team_id',
        'user_id',
        'status',
        'created_by',
    ];

    public function harvestTeam()
    {
        return $this->belongsTo(HarvestTeam::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
