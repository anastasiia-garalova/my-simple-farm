<?php

namespace App\Policies;

use App\Models\TaskFieldCropAssignment;
use App\Models\User;
use App\Enums\TaskFieldCropAssignmentStatus;

class TaskFieldCropAssignmentPolicy
{

    public function viewAny(User $user): bool
    {
        return $user->hasRole('admin') || $user->can('manage fields');
    }

    public function view(User $user, TaskFieldCropAssignment $taskFieldCropAssignment): bool
    {
        return $user->hasRole('admin')
            || $user->can('manage fields')
            || $taskFieldCropAssignment->created_by === $user->id;
    }

    public function create(User $user): bool
    {
        return $user->hasRole('admin') || $user->can('manage fields');
    }

    public function update(User $user, TaskFieldCropAssignment $taskFieldCropAssignment): bool
    {
        if ($user->hasRole('admin')) {
            return true;
        }

        if (in_array($taskFieldCropAssignment->status, [
            TaskFieldCropAssignmentStatus::Completed,
            TaskFieldCropAssignmentStatus::Cancelled,
        ], true)) {
            return false;
        }

        return $user->can('manage fields');
    }

    public function delete(User $user, TaskFieldCropAssignment $taskFieldCropAssignment): bool
    {
        if ($user->hasRole('admin')) {
            return true;
        }

        if (in_array($taskFieldCropAssignment->status, [
            TaskFieldCropAssignmentStatus::Completed,
            TaskFieldCropAssignmentStatus::Cancelled,
        ], true)) {
            return false;
        }

        return $user->can('manage fields');
    }
}
