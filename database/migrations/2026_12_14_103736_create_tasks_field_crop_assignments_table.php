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
        Schema::create('tasks_field_crop_assignments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('task_id')->constrained('tasks')->cascadeOnDelete();
            $table->foreignId('field_crop_assignment_id')->constrained('field_crop_assignments')->cascadeOnDelete();
            $table->string('status', 20)->default('planned');
            $table->text('notes')->nullable();
            $table->date('planned_for');
            $table->decimal('cost', 10, 2)->nullable();
            $table->foreignId('created_by')->constrained('users')->cascadeOnDelete();
            $table->timestamps();

            $table->unique(['task_id', 'field_crop_assignment_id', 'planned_for'], 'task_fca_planned_unique');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tasks_field_crop_assignments');
    }
};
