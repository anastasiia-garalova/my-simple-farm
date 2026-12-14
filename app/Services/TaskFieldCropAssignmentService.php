<?php

namespace App\Services;

use App\Models\TaskFieldCropAssignment;
use App\Models\User;
use App\Enums\TaskFieldCropAssignmentStatus;

class TaskFieldCropAssignmentService
{
    public function create(array $data, User $user): TaskFieldCropAssignment
    {
        return TaskFieldCropAssignment::create([
            'task_id' => $data['task_id'],
            'field_crop_assignment_id' => $data['field_crop_assignment_id'],
            'planned_for' => $data['planned_for'],
            'status' => $data['status'] ?? TaskFieldCropAssignmentStatus::Planned,
            'cost' => $data['cost'] ?? null,
            'notes' => $data['notes'] ?? null,
            'created_by' => $user->id,
        ]);
    }

    public function update(TaskFieldCropAssignment $taskFieldCropAssignment, array $data): TaskFieldCropAssignment
    {
        $taskFieldCropAssignment->update([
            'task_id' => $data['task_id'],
            'field_crop_assignment_id' => $data['field_crop_assignment_id'],
            'planned_for' => $data['planned_for'],
            'status' => $data['status'] ?? TaskFieldCropAssignmentStatus::Planned,
            'cost' => $data['cost'] ?? null,
            'notes' => $data['notes'] ?? null,
        ]);

        return $taskFieldCropAssignment->refresh();
    }
}
