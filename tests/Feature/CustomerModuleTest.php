<?php

namespace Tests\Feature;

use App\Models\Customer;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CustomerModuleTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(\Database\Seeders\RolesAndPermissionsSeeder::class);
    }

    public function test_index_displays_customers(): void
    {
        $user = User::factory()->create();
        $this->actingAs($user);
        $user->assignRole('admin');

        $customer = Customer::create([
            'name' => 'Max Mustermann',
            'email' => 'max@example.de',
            'phone' => '+49 123 456789',
            'address' => 'Hauptstrasse 1, Burghausen',
            'created_by' => $user->id,
        ]);

        $response = $this->get(route('customers.index'));
        $response->assertStatus(200);
        $response->assertSee($customer->name);
    }

    public function test_store_creates_customer(): void
    {
        $user = User::factory()->create();
        $this->actingAs($user);
        $user->assignRole('admin');

        $response = $this->post(route('customers.store'), [
            'name' => 'Neuer Kunde',
            'email' => 'neu@example.de',
            'phone' => '+49 987 654321',
            'address' => 'Bahnhofstrasse 2, Burghausen',
        ]);

        $response->assertRedirect(route('customers.index'));
        $this->assertDatabaseHas('customers', [
            'name' => 'Neuer Kunde',
            'created_by' => $user->id,
        ]);
    }

    public function test_unauthorized_user_cannot_create_customer(): void
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        $response = $this->post(route('customers.store'), [
            'name' => 'Unauthorized Kunde',
            'email' => 'nein@example.de',
            'phone' => '+49 111 222333',
            'address' => 'Testweg 3, Burghausen',
        ]);

        $response->assertStatus(403);
    }

    public function test_guest_is_redirected_to_login(): void
    {
        $response = $this->post(route('customers.store'), []);
        $response->assertRedirect(route('login'));
    }
}