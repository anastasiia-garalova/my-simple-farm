<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use App\Models\TaskFieldCropAssignment;
use App\Services\TaskFieldCropAssignmentService;
use App\Http\Requests\StoreTaskFieldCropAssignmentRequest;
use App\Http\Requests\UpdateTaskFieldCropAssignmentRequest;
use App\Models\Task;
use App\Models\FieldCropAssignment;
use App\Enums\TaskFieldCropAssignmentStatus;
use Illuminate\Http\RedirectResponse;

class TaskFieldCropAssignmentController extends Controller
{
    public function __construct(
        protected TaskFieldCropAssignmentService $taskFieldCropAssignmentService
    ) {
    }

    public function index(Request $request): Response
    {
        $this->authorize('viewAny', TaskFieldCropAssignment::class);

        $assignments = TaskFieldCropAssignment::query()
            ->with([
                'task:id,title,notes,image_url,task_type_id',
                'task.taskType:id,name',
                'fieldCropAssignment:id,field_id,crop_id,season_id,status,planned_area_hectares,notes',
                'fieldCropAssignment.field:id,farm_id,name',
                'fieldCropAssignment.field.farm:id,name,location',
                'fieldCropAssignment.crop:id,name',
                'fieldCropAssignment.season:id,name,year',
                'creator:id,name,email',
            ])      
            ->latest()
            ->get()
            ->map(fn (TaskFieldCropAssignment $item) => [
                'id' => $item->id,
                'status' => $item->status->value,
                'planned_for' => $item->planned_for?->format('Y-m-d'),
                'cost' => $item->cost,
                'notes' => $item->notes,
                'created_at' => $item->created_at?->toDateTimeString(),
                'task' => [
                    'id' => $item->task?->id,
                    'title' => $item->task?->title,
                    'notes' => $item->task?->notes,
                    'image_url' => $item->task?->image_url,
                    'task_type' => [
                        'id' => $item->task?->taskType?->id,
                        'name' => $item->task?->taskType?->name,
                    ],
                ],
                'field_crop_assignment' => [
                    'id' => $item->fieldCropAssignment?->id,
                    'status' => $item->fieldCropAssignment?->status?->value,
                    'planned_area_hectares' => $item->fieldCropAssignment?->planned_area_hectares,
                    'field' => [
                        'id' => $item->fieldCropAssignment?->field?->id,
                        'name' => $item->fieldCropAssignment?->field?->name,
                        'farm' => [
                            'id' => $item->fieldCropAssignment?->field?->farm?->id,
                            'name' => $item->fieldCropAssignment?->field?->farm?->name,
                            'location' => $item->fieldCropAssignment?->field?->farm?->location,
                        ],
                    ],
                    'crop' => [
                        'id' => $item->fieldCropAssignment?->crop?->id,
                        'name' => $item->fieldCropAssignment?->crop?->name,
                    ],
                    'season' => [
                        'id' => $item->fieldCropAssignment?->season?->id,
                        'name' => $item->fieldCropAssignment?->season?->name,
                        'year' => $item->fieldCropAssignment?->season?->year,
                    ],
                ],
                'creator' => [
                    'id' => $item->creator?->id,
                    'name' => $item->creator?->name,
                    'email' => $item->creator?->email,
                ],
                'can' => [
                    'view' => $request->user()?->can('view', $item) ?? false,
                    'update' => $request->user()?->can('update', $item) ?? false,
                    'delete' => $request->user()?->can('delete', $item) ?? false,
                ],
            ])
            ->values();

        return Inertia::render('task-field-crop-assignments/index', [
            'assignments' => $assignments,
        ]);
    }


    public function create(): Response
    {
        $this->authorize('create', TaskFieldCropAssignment::class);

        return Inertia::render('task-field-crop-assignments/create', [
            'statuses' => TaskFieldCropAssignmentStatus::cases(),
            'tasks' => Task::query()
                ->with('taskType:id,name')
                ->orderBy('title')
                ->get(['id', 'title', 'task_type_id'])
                ->map(fn (Task $task) => [
                    'id' => $task->id,
                    'title' => $task->title,
                    'task_type_name' => $task->taskType?->name,
                ])
                ->values(),
            'field_crop_assignments' => FieldCropAssignment::query()
                ->with([
                    'field:id,farm_id,name',
                    'field.farm:id,name',
                    'crop:id,name',
                    'season:id,name,year',
                ])
                ->latest()
                ->get(['id', 'field_id', 'crop_id', 'season_id', 'status'])
                ->map(fn (FieldCropAssignment $fca) => [
                    'id' => $fca->id,
                    'field_name' => $fca->field?->name,
                    'farm_name' => $fca->field?->farm?->name,
                    'crop_name' => $fca->crop?->name,
                    'season_name' => $fca->season?->name,
                    'season_year' => $fca->season?->year,
                ])
                ->values(),
        ]);
    }

    public function store(StoreTaskFieldCropAssignmentRequest $request): RedirectResponse
    {
        $this->authorize('create', TaskFieldCropAssignment::class);

        $this->taskFieldCropAssignmentService->create($request->validated(), $request->user());

        return redirect()
            ->route('task-field-crop-assignments.index')
            ->with('success', 'Die Aufgaben-Zuordnung wurde erfolgreich angelegt.');
    }

    public function show(TaskFieldCropAssignment $taskFieldCropAssignment): Response
    {
        $this->authorize('view', $taskFieldCropAssignment);

        $taskFieldCropAssignment->load([
            'task:id,title,notes,image_url,task_type_id',
            'task.taskType:id,name',
            'fieldCropAssignment:id,field_id,crop_id,season_id,status,planned_area_hectares,notes',
            'fieldCropAssignment.field:id,farm_id,name,size_hectares',
            'fieldCropAssignment.field.farm:id,name,location',
            'fieldCropAssignment.crop:id,name,category',
            'fieldCropAssignment.season:id,name,year,starts_on,ends_on',
            'creator:id,name,email',
        ]);

        return Inertia::render('task-field-crop-assignments/show', [
            'assignment' => [
                'id' => $taskFieldCropAssignment->id,
                'status' => $taskFieldCropAssignment->status->value,
                'planned_for' => $taskFieldCropAssignment->planned_for?->format('Y-m-d'),
                'cost' => $taskFieldCropAssignment->cost,
                'notes' => $taskFieldCropAssignment->notes,
                'created_at' => $taskFieldCropAssignment->created_at?->toDateTimeString(),
                'task' => [
                    'id' => $taskFieldCropAssignment->task?->id,
                    'title' => $taskFieldCropAssignment->task?->title,
                    'notes' => $taskFieldCropAssignment->task?->notes,
                    'image_url' => $taskFieldCropAssignment->task?->image_url,
                    'task_type' => [
                        'id' => $taskFieldCropAssignment->task?->taskType?->id,
                        'name' => $taskFieldCropAssignment->task?->taskType?->name,
                    ],
                ],
                'field_crop_assignment' => [
                    'id' => $taskFieldCropAssignment->fieldCropAssignment?->id,
                    'status' => $taskFieldCropAssignment->fieldCropAssignment?->status?->value,
                    'planned_area_hectares' => $taskFieldCropAssignment->fieldCropAssignment?->planned_area_hectares,
                    'field' => [
                        'id' => $taskFieldCropAssignment->fieldCropAssignment?->field?->id,
                        'name' => $taskFieldCropAssignment->fieldCropAssignment?->field?->name,
                        'size_hectares' => $taskFieldCropAssignment->fieldCropAssignment?->field?->size_hectares,
                        'farm' => [
                            'id' => $taskFieldCropAssignment->fieldCropAssignment?->field?->farm?->id,
                            'name' => $taskFieldCropAssignment->fieldCropAssignment?->field?->farm?->name,
                            'location' => $taskFieldCropAssignment->fieldCropAssignment?->field?->farm?->location,
                        ],
                    ],
                    'crop' => [
                        'id' => $taskFieldCropAssignment->fieldCropAssignment?->crop?->id,
                        'name' => $taskFieldCropAssignment->fieldCropAssignment?->crop?->name,
                        'category' => $taskFieldCropAssignment->fieldCropAssignment?->crop?->category?->value,
                    ],
                    'season' => [
                        'id' => $taskFieldCropAssignment->fieldCropAssignment?->season?->id,
                        'name' => $taskFieldCropAssignment->fieldCropAssignment?->season?->name,
                        'year' => $taskFieldCropAssignment->fieldCropAssignment?->season?->year,
                        'starts_on' => $taskFieldCropAssignment->fieldCropAssignment?->season?->starts_on?->toDateString(),
                        'ends_on' => $taskFieldCropAssignment->fieldCropAssignment?->season?->ends_on?->toDateString(),
                    ],
                ],
                'creator' => [
                    'id' => $taskFieldCropAssignment->creator?->id,
                    'name' => $taskFieldCropAssignment->creator?->name,
                    'email' => $taskFieldCropAssignment->creator?->email,
                ],
            ],
        ]);
    }

    public function edit(TaskFieldCropAssignment $taskFieldCropAssignment): Response
    {
        $this->authorize('update', $taskFieldCropAssignment);

        return Inertia::render('task-field-crop-assignments/edit', [
            'assignment' => [
                'id' => $taskFieldCropAssignment->id,
                'task_id' => $taskFieldCropAssignment->task_id,
                'field_crop_assignment_id' => $taskFieldCropAssignment->field_crop_assignment_id,
                'status' => $taskFieldCropAssignment->status->value,
                'planned_for' => $taskFieldCropAssignment->planned_for?->format('Y-m-d'),
                'cost' => $taskFieldCropAssignment->cost,
                'notes' => $taskFieldCropAssignment->notes,
            ],
            'statuses' => TaskFieldCropAssignmentStatus::cases(),
            'tasks' => Task::query()
                ->with('taskType:id,name')
                ->orderBy('title')
                ->get(['id', 'title', 'task_type_id'])
                ->map(fn (Task $task) => [
                    'id' => $task->id,
                    'title' => $task->title,
                    'task_type_name' => $task->taskType?->name,
                ])
                ->values(),
            'field_crop_assignments' => FieldCropAssignment::query()
                ->with([
                    'field:id,farm_id,name',
                    'field.farm:id,name',
                    'crop:id,name',
                    'season:id,name,year',
                ])
                ->latest()
                ->get(['id', 'field_id', 'crop_id', 'season_id', 'status'])
                ->map(fn (FieldCropAssignment $fca) => [
                    'id' => $fca->id,
                    'field_name' => $fca->field?->name,
                    'farm_name' => $fca->field?->farm?->name,
                    'crop_name' => $fca->crop?->name,
                    'season_name' => $fca->season?->name,
                    'season_year' => $fca->season?->year,
                ])
                ->values(),
        ]);
    }

    public function update(UpdateTaskFieldCropAssignmentRequest $request, TaskFieldCropAssignment $taskFieldCropAssignment): RedirectResponse
    {
        $this->authorize('update', $taskFieldCropAssignment);

        $this->taskFieldCropAssignmentService->update($taskFieldCropAssignment, $request->validated());

        return redirect()
            ->route('task-field-crop-assignments.index')
            ->with('success', 'Die Aufgaben-Zuordnung wurde erfolgreich aktualisiert.');
    }

    public function destroy(TaskFieldCropAssignment $taskFieldCropAssignment): RedirectResponse
    {
        $this->authorize('delete', $taskFieldCropAssignment);

        $taskFieldCropAssignment->delete();

        return redirect()
            ->route('task-field-crop-assignments.index')
            ->with('success', 'Die Aufgaben-Zuordnung wurde erfolgreich gelöscht.');
    }
}
