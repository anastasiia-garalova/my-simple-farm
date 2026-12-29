<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::dropIfExists('harvest_entries');
        Schema::dropIfExists('harvest_losses');
        Schema::dropIfExists('harvests');

        Schema::rename('harvest_teams', 'teams');
        Schema::rename('harvest_team_members', 'team_members');
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::rename('team_members', 'harvest_team_members');
        Schema::rename('teams', 'harvest_teams');

        Schema::create('harvests', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->foreignId('field_crop_assignment_id')->constrained('field_crop_assignments')->cascadeOnDelete();
            $table->date('started_at');
            $table->date('ended_at');
            $table->string('status', 20);
            $table->string('notes', 255)->nullable();
            $table->foreignId('created_by')->constrained('users')->cascadeOnDelete();
            $table->timestamps();
        });

        Schema::create('harvest_losses', function (Blueprint $table) {
            $table->id();
            $table->foreignId('harvest_id')->constrained('harvests')->cascadeOnDelete();;
            $table->string('loss_type', 20);
            $table->decimal('quantity', 8, 2);
            $table->string('reason', 50);
            $table->string('unit', 10);
            $table->date('recorded_at');
            $table->foreignId('created_by')->constrained('users')->cascadeOnDelete();
            $table->timestamps();
        });

        Schema::create('harvest_entries', function (Blueprint $table) {
            $table->id();
            $table->foreignId('harvest_id')->constrained('harvests')->cascadeOnDelete();;
            $table->date('recorded_at');
            $table->decimal('quantity', 8, 2);
            $table->string('unit', 10);
            $table->string('quality_note', 50);
            $table->foreignId('created_by')->constrained('users')->cascadeOnDelete();
            $table->timestamps();
        });
    }
};
