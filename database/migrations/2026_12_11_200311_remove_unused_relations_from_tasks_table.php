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
            $table->dropConstrainedForeignId('field_id');
            $table->dropConstrainedForeignId('season_id');
            $table->dropConstrainedForeignId('combined_task_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('tasks', function (Blueprint $table) {
            $table->foreignId('field_id')->nullable()->constrained('fields')->cascadeOnDelete();
            $table->foreignId('season_id')->nullable()->constrained('seasons')->onDelete('set null');
            $table->foreignId('combined_task_id')->nullable()->constrained('combined_tasks')->onDelete('set null');
        });
    }
};
