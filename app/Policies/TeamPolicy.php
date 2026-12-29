<?php

namespace App\Policies;

use App\Enums\TeamStatus;
use App\Models\Team;
use App\Models\User;
use Illuminate\Auth\Access\Response;

class TeamPolicy
{
    /**
     * Determine whether the user can view any models.
     */
    public function viewAny(User $user): bool
    {
        return $user->hasRole('admin') || $user->can('manage fields');
    }

    /**
     * Determine whether the user can view the model.
     */
    public function view(User $user, Team $team): bool
    {
        return $user->hasRole('admin')
            || $user->can('manage fields')
            || $team->status === TeamStatus::Inactive;
    }

    /**
     * Determine whether the user can create models.
     */
    public function create(User $user): bool
    {
        return $user->hasRole('admin') || $user->can('manage fields');
    }

    /**
     * Determine whether the user can update the model.
     */
    public function update(User $user, Team $team): bool
    {
        if ($user->hasRole('admin')) {
            return true;
        }

        if ( $team->status === TeamStatus::Inactive) {
            return false;
        }

        return $user->can('manage fields');
    }
}
