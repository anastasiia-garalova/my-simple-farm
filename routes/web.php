<?php

use App\Http\Controllers\CropController;
use App\Http\Controllers\FarmController;
use App\Http\Controllers\FieldController;
use App\Http\Controllers\FieldCropAssignmentController;
use App\Http\Controllers\TeamController;
use App\Http\Controllers\SeasonController;
use App\Http\Controllers\TaskController;
use App\Http\Controllers\TaskTypeController;
use App\Http\Controllers\TaskFieldCropAssignmentController;
use App\Http\Controllers\Teaching\PermissionDemoController;
use App\Http\Controllers\CustomerController;

use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;

Route::inertia('/', 'welcome', [
    'canRegister' => Features::enabled(Features::registration()),
])->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');

    Route::get('teaching/permissions', [PermissionDemoController::class, 'show'])
        ->name('teaching.permissions');

    Route::get('teaching/examples/admin', [PermissionDemoController::class, 'adminOnly'])
        ->middleware('role:admin')
        ->name('teaching.examples.admin');

    Route::get('teaching/examples/fields', [PermissionDemoController::class, 'fieldsPermission'])
        ->middleware('permission:manage fields')
        ->name('teaching.examples.fields');

    Route::get('teaching/examples/inventory', [PermissionDemoController::class, 'inventoryRoleOrPermission'])
        ->middleware('role_or_permission:admin|manage inventory')
        ->name('teaching.examples.inventory');
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('farms', [FarmController::class, 'index'])
        ->name('farms.index');

    Route::get('farms/create', [FarmController::class, 'create'])
        ->name('farms.create');

    Route::post('farms', [FarmController::class, 'store'])
        ->name('farms.store');

    Route::get('farms/{farm}', [FarmController::class, 'show'])
        ->name('farms.show');

    Route::get('farms/{farm}/edit', [FarmController::class, 'edit'])
        ->name('farms.edit');

    Route::patch('farms/{farm}', [FarmController::class, 'update'])
        ->name('farms.update');

    Route::get('fields', [FieldController::class, 'index'])
        ->name('fields.index');

    Route::get('fields/create', [FieldController::class, 'create'])
        ->name('fields.create');

    Route::post('fields', [FieldController::class, 'store'])
        ->name('fields.store');

    Route::get('fields/{field}', [FieldController::class, 'show'])
        ->name('fields.show');

    Route::get('fields/{field}/edit', [FieldController::class, 'edit'])
        ->name('fields.edit');

    Route::patch('fields/{field}', [FieldController::class, 'update'])
        ->name('fields.update');

    Route::get('crops', [CropController::class, 'index'])
        ->name('crops.index');

    Route::get('crops/create', [CropController::class, 'create'])
        ->name('crops.create');

    Route::post('crops', [CropController::class, 'store'])
        ->name('crops.store');

    Route::get('crops/{crop}', [CropController::class, 'show'])
        ->name('crops.show');

    Route::get('crops/{crop}/edit', [CropController::class, 'edit'])
        ->name('crops.edit');

    Route::patch('crops/{crop}', [CropController::class, 'update'])
        ->name('crops.update');

    Route::get('seasons', [SeasonController::class, 'index'])
        ->name('seasons.index');

    Route::get('seasons/create', [SeasonController::class, 'create'])
        ->name('seasons.create');

    Route::post('seasons', [SeasonController::class, 'store'])
        ->name('seasons.store');

    Route::get('seasons/{season}', [SeasonController::class, 'show'])
        ->name('seasons.show');

    Route::get('seasons/{season}/edit', [SeasonController::class, 'edit'])
        ->name('seasons.edit');

    Route::patch('seasons/{season}', [SeasonController::class, 'update'])
        ->name('seasons.update');

    Route::get('field-crop-assignments', [FieldCropAssignmentController::class, 'index'])
        ->name('field-crop-assignments.index');

    Route::get('field-crop-assignments/create', [FieldCropAssignmentController::class, 'create'])
        ->name('field-crop-assignments.create');

    Route::post('field-crop-assignments', [FieldCropAssignmentController::class, 'store'])
        ->name('field-crop-assignments.store');

    Route::get('field-crop-assignments/{fieldCropAssignment}', [FieldCropAssignmentController::class, 'show'])
        ->name('field-crop-assignments.show');

    Route::get('field-crop-assignments/{fieldCropAssignment}/edit', [FieldCropAssignmentController::class, 'edit'])
        ->name('field-crop-assignments.edit');

    Route::patch('field-crop-assignments/{fieldCropAssignment}', [FieldCropAssignmentController::class, 'update'])
        ->name('field-crop-assignments.update');

    Route::get('task-types', [TaskTypeController::class, 'index'])
        ->name('task-types.index');

    Route::get('task-types/create', [TaskTypeController::class, 'create'])
        ->name('task-types.create');

    Route::post('task-types', [TaskTypeController::class, 'store'])
        ->name('task-types.store');

    Route::get('task-types/{taskType}', [TaskTypeController::class, 'show'])
        ->name('task-types.show');

    Route::get('task-types/{taskType}/edit', [TaskTypeController::class, 'edit'])
        ->name('task-types.edit');

    Route::patch('task-types/{taskType}', [TaskTypeController::class, 'update'])
        ->name('task-types.update');

    Route::get('tasks', [TaskController::class, 'index'])
        ->name('tasks.index');

    Route::get('tasks/create', [TaskController::class, 'create'])
        ->name('tasks.create');

    Route::post('tasks', [TaskController::class, 'store'])
        ->name('tasks.store');

    Route::get('tasks/{task}', [TaskController::class, 'show'])
        ->name('tasks.show');

    Route::get('tasks/{task}/edit', [TaskController::class, 'edit'])
        ->name('tasks.edit');

    Route::patch('tasks/{task}', [TaskController::class, 'update'])
        ->name('tasks.update');

    Route::get('teams', [TeamController::class, 'index'])
        ->name('teams.index');

    Route::get('teams/create', [TeamController::class, 'create'])
        ->name('teams.create');

    Route::post('teams', [TeamController::class, 'store'])
        ->name('teams.store');

    Route::get('teams/{team}', [TeamController::class, 'show'])
        ->name('teams.show');

    Route::get('teams/{team}/edit', [TeamController::class, 'edit'])
        ->name('teams.edit');

    Route::patch('teams/{team}', [TeamController::class, 'update'])
        ->name('teams.update');

        Route::get('task-field-crop-assignments', [TaskFieldCropAssignmentController::class, 'index'])
        ->name('task-field-crop-assignments.index');

    Route::get('task-field-crop-assignments/create', [TaskFieldCropAssignmentController::class, 'create'])
        ->name('task-field-crop-assignments.create');

    Route::post('task-field-crop-assignments', [TaskFieldCropAssignmentController::class, 'store'])
        ->name('task-field-crop-assignments.store');

    Route::get('task-field-crop-assignments/{taskFieldCropAssignment}', [TaskFieldCropAssignmentController::class, 'show'])
        ->name('task-field-crop-assignments.show');

    Route::get('task-field-crop-assignments/{taskFieldCropAssignment}/edit', [TaskFieldCropAssignmentController::class, 'edit'])
        ->name('task-field-crop-assignments.edit');

    Route::patch('task-field-crop-assignments/{taskFieldCropAssignment}', [TaskFieldCropAssignmentController::class, 'update'])
        ->name('task-field-crop-assignments.update');

    Route::delete('task-field-crop-assignments/{taskFieldCropAssignment}', [TaskFieldCropAssignmentController::class, 'destroy'])
    ->name('task-field-crop-assignments.destroy');

    Route::get('customers', [CustomerController::class, 'index'])
        ->name('customers.index');

    Route::get('customers/create', [CustomerController::class, 'create'])
        ->name('customers.create');

    Route::post('customers', [CustomerController::class, 'store'])
        ->name('customers.store');

    Route::get('customers/{customer}', [CustomerController::class, 'show'])
        ->name('customers.show');

    Route::get('customers/{customer}/edit', [CustomerController::class, 'edit'])
        ->name('customers.edit');

    Route::patch('customers/{customer}', [CustomerController::class, 'update'])
        ->name('customers.update');

    Route::delete('customers/{customer}', [CustomerController::class, 'destroy'])
        ->name('customers.destroy');
});

require __DIR__.'/settings.php';
