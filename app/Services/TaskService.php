<?php

namespace App\Services;

use App\Models\Task;
use App\Models\User;

class TaskService
{

    public function create(array $data, User $user): Task
    {
        return Task::create([
            'task_type_id' => $data['task_type_id'],
            'title' => $data['title'],
            'notes' => $data['notes'] ?? null,
            'image_url' => $data['image_url'] ?? null,
            'created_by' => $user->id,
        ]);
    }

    public function update(Task $task, array $data): Task
    {
        $task->update([
            'task_type_id' => $data['task_type_id'],
            'title' => $data['title'],
            'notes' => $data['notes'] ?? null,
            'image_url' => $data['image_url'] ?? null,
        ]);

        return $task->refresh();
    }
}
