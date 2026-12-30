<?php

namespace App\Policies;

use App\Models\Customer;
use App\Models\User;
use Illuminate\Auth\Access\Response;

class CustomerPolicy
{

    public function viewAny(User $user): bool
    {
        return $user->hasRole('admin') || $user->can('Vertrieb');
    }

    public function view(User $user, Customer $customer): bool
    {
        return $user->hasRole('admin') || $user->can('Vertrieb');
    }

    public function create(User $user): bool
    {
        return $user->hasRole('admin') || $user->can('Vertrieb');
    }

    public function update(User $user, Customer $customer): bool
    {
        return $user->hasRole('admin') || $user->can('Vertrieb');
    }

    public function delete(User $user, Customer $customer): bool
    {
        return $user->hasRole('admin');
    }

}
