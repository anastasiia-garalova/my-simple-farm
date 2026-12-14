<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use App\Enums\TaskFieldCropAssignmentStatus;

class UpdateTaskFieldCropAssignmentRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'task_id' => ['required', 'exists:tasks,id'],
            'field_crop_assignment_id' => ['required', 'exists:field_crop_assignments,id'],
            'status' => ['required', 'in:' . implode(',', TaskFieldCropAssignmentStatus::values())],
            'notes' => ['nullable', 'string'],
            'planned_for' => ['required', 'date'],
            'cost' => ['nullable', 'numeric', 'min:0', 'max:99999999.99'],
        ];
    }
}
