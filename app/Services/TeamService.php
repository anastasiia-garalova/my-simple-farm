<?php

namespace App\Services;

use App\Models\Team;
use App\Models\User;

class TeamService
{
    /**
     * Create a new class instance.
     */
    public function create(array $data, User $user): Team
    {
        return Team::create([
            'name' => $data['name'],
            'lead_person' => $data['lead_person'],
            'status' => $data['status'],
            'created_by' => $user->id,
        ]);
    }

    public function update(Team $team, array $data): Team
    {
        $team->update([
            'name' => $data['name'],
            'lead_person' => $data['lead_person'],
            'status' => $data['status'],
        ]);

        return $team->refresh();
    }
}
