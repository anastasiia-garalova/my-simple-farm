<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TaskFieldCropAssignment extends Model
{
    protected $table = 'tasks_field_crop_assignments';

    protected $fillable = [
        'task_id',
        'field_crop_assignment_id',
        'status',
        'notes',
        'planned_for',
        'cost',
        'created_by',
    ];

    public function task()
    {
        return $this->belongsTo(Task::class);
    }

    public function fieldCropAssignment()
    {
        return $this->belongsTo(FieldCropAssignment::class);
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }
}
