<?php

use App\Models\Crop;
use App\Models\Farm;
use App\Models\Field;
use App\Models\FieldCropAssignment;
use App\Models\Season;
use App\Models\Task;
use App\Models\TaskFieldCropAssignment;
use App\Models\TaskType;
use App\Models\User;
use App\Enums\TaskTypeCategory;
use App\Enums\TaskTypeStatus;
use Database\Seeders\RolesAndPermissionsSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->seed(RolesAndPermissionsSeeder::class);
});

function createAssignmentContext(User $user): array
{
    $farm = Farm::create([
        'name' => 'Hof Nord',
        'location' => 'Kissing',
        'contact_person' => 'Max Weber',
        'status' => 'active',
        'created_by' => $user->id,
    ]);

    $field = Field::create([
        'farm_id' => $farm->id,
        'name' => 'Feld 1',
        'size_hectares' => 12.5,
        'soil_type' => 'Lehm',
        'status' => 'available',
        'created_by' => $user->id,
    ]);

    $crop = Crop::create([
        'name' => 'Winterweizen',
        'category' => 'grain',
        'status' => 'active',
        'notes' => null,
        'created_by' => $user->id,
    ]);

    $season = Season::create([
        'name' => 'Herbst',
        'year' => 2026,
        'starts_on' => '2026-09-01',
        'ends_on' => '2026-12-31',
        'status' => 'active',
        'created_by' => $user->id,
    ]);

    $fieldCropAssignment = FieldCropAssignment::create([
        'field_id' => $field->id,
        'crop_id' => $crop->id,
        'season_id' => $season->id,
        'status' => 'planned',
        'planned_area_hectares' => 10.0,
        'notes' => null,
        'created_by' => $user->id,
    ]);

    $taskType = TaskType::create([
        'name' => 'Aussaat',
        'category' => TaskTypeCategory::Sowing,
        'default_unit' => 'ha',
        'status' => TaskTypeStatus::Active,
        'created_by' => $user->id,
    ]);

    $task = Task::create([
        'title' => 'Weizen aussäen',
        'task_type_id' => $taskType->id,
        'notes' => 'Saatstärke 180 kg/ha',
        'created_by' => $user->id,
    ]);



    return compact('farm', 'field', 'crop', 'season', 'fieldCropAssignment', 'taskType', 'task');
}

it('renders the index and create pages for authorized users', function () {
    $user = User::factory()->create([
        'email_verified_at' => now(),
    ]);
    $user->givePermissionTo('manage fields');

    $this->actingAs($user)
        ->get('/task-field-crop-assignments')
        ->assertOk();

    $this->actingAs($user)
        ->get('/task-field-crop-assignments/create')
        ->assertOk();
});

it('stores a task field crop assignment with valid relations', function () {
    $user = User::factory()->create([
        'email_verified_at' => now(),
    ]);
    $user->givePermissionTo('manage fields');

    $context = createAssignmentContext($user);

    $this->actingAs($user)
        ->post('/task-field-crop-assignments', [
            'task_id' => $context['task']->id,
            'field_crop_assignment_id' => $context['fieldCropAssignment']->id,
            'status' => 'planned',
            'planned_for' => '2026-12-14',
            'cost' => 1250.50,
            'notes' => 'Morgens bei trockenem Boden starten.',
        ])
        ->assertRedirect('/task-field-crop-assignments');

    $this->assertDatabaseHas('tasks_field_crop_assignments', [
        'task_id' => $context['task']->id,
        'field_crop_assignment_id' => $context['fieldCropAssignment']->id,
        'status' => 'planned',
        'planned_for' => '2026-12-14',
        'cost' => 1250.50,
        'created_by' => $user->id,
    ]);
});

it('validates required fields and existing relations on store', function () {
    $user = User::factory()->create([
        'email_verified_at' => now(),
    ]);
    $user->assignRole('admin');

    $this->actingAs($user)
        ->from('/task-field-crop-assignments/create')
        ->post('/task-field-crop-assignments', [
            'task_id' => 999999,
            'field_crop_assignment_id' => 999999,
            'status' => 'invalid_status',
            'planned_for' => '',
            'cost' => -50,
        ])
        ->assertRedirect('/task-field-crop-assignments/create')
        ->assertSessionHasErrors([
            'task_id',
            'field_crop_assignment_id',
            'status',
            'planned_for',
            'cost',
        ]);
});

it('updates an existing task field crop assignment', function () {
    $user = User::factory()->create([
        'email_verified_at' => now(),
    ]);
    $user->givePermissionTo('manage fields');

    $context = createAssignmentContext($user);

    $assignment = TaskFieldCropAssignment::create([
        'task_id' => $context['task']->id,
        'field_crop_assignment_id' => $context['fieldCropAssignment']->id,
        'status' => 'planned',
        'planned_for' => '2026-12-14',
        'cost' => 800.00,
        'notes' => 'Initiale Planung',
        'created_by' => $user->id,
    ]);

    $this->actingAs($user)
        ->patch("/task-field-crop-assignments/{$assignment->id}", [
            'task_id' => $context['task']->id,
            'field_crop_assignment_id' => $context['fieldCropAssignment']->id,
            'status' => 'active',
            'planned_for' => '2026-12-16',
            'cost' => 950.75,
            'notes' => 'Arbeiten laufen planmäßig.',
        ])
        ->assertRedirect('/task-field-crop-assignments');

    $this->assertDatabaseHas('tasks_field_crop_assignments', [
        'id' => $assignment->id,
        'status' => 'active',
        'planned_for' => '2026-12-16',
        'cost' => 950.75,
        'notes' => 'Arbeiten laufen planmäßig.',
    ]);
});

it('forbids unauthorized users from creating or deleting assignments', function () {
    $creator = User::factory()->create([
        'email_verified_at' => now(),
    ]);
    $unauthorizedUser = User::factory()->create([
        'email_verified_at' => now(),
    ]);

    $context = createAssignmentContext($creator);

    $assignment = TaskFieldCropAssignment::create([
        'task_id' => $context['task']->id,
        'field_crop_assignment_id' => $context['fieldCropAssignment']->id,
        'status' => 'planned',
        'planned_for' => '2026-12-14',
        'cost' => 500.00,
        'created_by' => $creator->id,
    ]);

    $this->actingAs($unauthorizedUser)
        ->get('/task-field-crop-assignments/create')
        ->assertForbidden();

    $this->actingAs($unauthorizedUser)
        ->delete("/task-field-crop-assignments/{$assignment->id}")
        ->assertForbidden();

    $this->assertDatabaseHas('tasks_field_crop_assignments', [
        'id' => $assignment->id,
    ]);
});

it('deletes a task field crop assignment for a user with permission', function () {
    $user = User::factory()->create([
        'email_verified_at' => now(),
    ]);
    $user->assignRole('admin');

    $context = createAssignmentContext($user);

    $assignment = TaskFieldCropAssignment::create([
        'task_id' => $context['task']->id,
        'field_crop_assignment_id' => $context['fieldCropAssignment']->id,
        'status' => 'planned',
        'planned_for' => '2026-12-14',
        'cost' => 420.00,
        'created_by' => $user->id,
    ]);

    $this->actingAs($user)
        ->delete("/task-field-crop-assignments/{$assignment->id}")
        ->assertRedirect('/task-field-crop-assignments');

    $this->assertDatabaseMissing('tasks_field_crop_assignments', [
        'id' => $assignment->id,
    ]);
});
