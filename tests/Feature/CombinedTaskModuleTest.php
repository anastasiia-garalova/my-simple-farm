<?php

namespace Tests\Feature;

use App\Enums\CombinedTaskStatus;
use App\Models\CombinedTask;
use App\Models\User;
use Database\Seeders\RolesAndPermissionsSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CombinedTaskModuleTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(RolesAndPermissionsSeeder::class);
    }

    public function test_index_displays_combined_tasks(): void
    {
        $user = User::factory()->create(['email_verified_at' => now()]);
        $user->assignRole('admin');
        $this->actingAs($user);

        // Проверьте, какие поля в таблице combined_tasks обязательны (NOT NULL)
        $combinedTask = CombinedTask::create([
            'name' => 'Kombi Boden & Saat',
            'description' => 'Beschreibung',
            'status' => CombinedTaskStatus::Active->value,
            'created_by' => $user->id,
        ]);

        $response = $this->get(route('combined-tasks.index'));
        $response->assertStatus(200);
        $response->assertSee($combinedTask->name);
    }

    public function test_store_creates_combined_task(): void
    {
        $user = User::factory()->create(['email_verified_at' => now()]);
        $user->assignRole('admin');
        $this->actingAs($user);

        $response = $this->post(route('combined-tasks.store'), [
            'name' => 'Neue Kombi-Aufgabe',
            'description' => 'Beschreibung',
            'status' => CombinedTaskStatus::Active->value,
        ]);

        $response->assertRedirect(route('combined-tasks.index'));
        $this->assertDatabaseHas('combined_tasks', ['name' => 'Neue Kombi-Aufgabe']);
    }

    public function test_unauthorized_user_cannot_create_combined_task(): void
    {
        // Логиним обычного пользователя без роли admin, чтобы получить 403 вместо редиректа на логин
        $user = User::factory()->create(['email_verified_at' => now()]);
        $this->actingAs($user);

        $response = $this->post(route('combined-tasks.store'), [
            'name' => 'Unauthorized Kombi-Aufgabe',
            'description' => 'Beschreibung',
            'status' => CombinedTaskStatus::Active->value,
        ]);

        $response->assertStatus(403);
    }
}
