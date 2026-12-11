<?php

use App\Models\Task;
use App\Models\TaskType;
use App\Models\User;
use Database\Seeders\RolesAndPermissionsSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

uses(RefreshDatabase::class);

beforeEach(function () {
    /** @var \Tests\TestCase $this */
    $this->seed(RolesAndPermissionsSeeder::class);
});

function createTaskContext(): array
{
    $user = User::factory()->create(['email_verified_at' => now()]);
    $admin = User::factory()->create(['email_verified_at' => now()]);

    $user->givePermissionTo('manage fields');
    $admin->assignRole('admin');

    $taskType = TaskType::create([
        'name' => 'Test Task',
        'category' => 'harvest',
        'default_unit' => ' test unit',
        'status' => 'active',
        'created_by' => $admin->id,
    ]);

    return [$user, $admin, $taskType];
}

it('stores a task for an admin', function () {
    /** @var \Tests\TestCase $this */
    [, $admin, $taskType] = createTaskContext();

    $this->actingAs($admin)
        ->post('/tasks', [
            'task_type_id' => $taskType->id,
            'title' => 'Aufgabe Sommer',
            'notes' => 'Test Notizen',
            'image_url' => null,
        ])
        ->assertRedirect('/tasks');

    $this->assertDatabaseHas('tasks', [
        'title' => 'Aufgabe Sommer',
        'task_type_id' => $taskType->id,
        'notes' => 'Test Notizen',
        'image_url' => null,
        'created_by' => $admin->id,
    ]);
});

it('returns 404 if task does not exist', function () {
    /** @var \Tests\TestCase $this */
    [, $admin] = createTaskContext();

    $this->actingAs($admin)
        ->get('/tasks/999999')
        ->assertNotFound();
});

it('forbids unauthorized user from editing a task', function () {
    /** @var \Tests\TestCase $this */
    [, $admin, $taskType] = createTaskContext();

    // Создаём задачу от имени администратора
    $task = Task::create([
        'task_type_id' => $taskType->id,
        'title' => 'Aufgabe Sommer',
        'notes' => 'Test Notizen',
        'image_url' => null,
        'created_by' => $admin->id,
    ]);

    // Создаём обычного пользователя без прав на редактирование задач
    $regularUser = User::factory()->create(['email_verified_at' => now()]);

    $this->actingAs($regularUser)
        ->get("/tasks/{$task->id}/edit")
        ->assertForbidden();
});