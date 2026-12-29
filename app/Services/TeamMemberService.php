<?php

namespace App\Services;

use App\Models\TeamMember;
use App\Models\User;

class TeamMemberService
{

    public function create(array $data, User $user): TeamMember
    {
        return TeamMember::create([
            'team_id' => $data['team_id'],
            'user_id' => $data['user_id'],
            'status' => $data['status'],
            'created_by' => $user->id,
        ]);
    }

    public function update(TeamMember $teamMember, array $data): TeamMember
    {
        $teamMember->update([
            'team_id' => $data['team_id'],
            'user_id' => $data['user_id'],
            'status' => $data['status'],
        ]);

        return $teamMember->refresh();
    }
}
