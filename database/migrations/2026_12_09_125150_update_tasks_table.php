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
        Schema::table('tasks', function (Blueprint $table) {
            
            $table->dropForeign(['field_id']);
            $table->dropForeign(['season_id']);
            $table->dropForeign(['combined_task_id']);

            $table->dropColumn([
                'field_id',
                'season_id',
                'combined_task_id',
                'planned_for',
                'status',
            ]);

            $table->string('image_url', 255)->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('tasks', function (Blueprint $table) {
            $table->dropForeign(['image_url']);

            $table->dropColumn([
                'image_url',
            ]);

            $table->foreignId('field_id')->constrained('fields')->cascadeOnDelete();;
            $table->foreignId('season_id')->nullable()->constrained('seasons')->nullOnDelete();
            $table->foreignId('combined_task_id')->nullable()->constrained('combined_tasks')->nullOnDelete();
            $table->dateTime('planned_for');
            $table->string('status', 20);
        });
    }
};
