<?php

namespace App\Http\Controllers;

use App\Models\Customer;
use App\Services\CustomerService;
use App\Http\Requests\StoreCustomerRequest;
use App\Http\Requests\UpdateCustomerRequest;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\RedirectResponse;

class CustomerController extends Controller
{
    public function __construct(
        protected CustomerService $customerService
    ) {
    }

    public function index(Request $request): Response
    {
        $this->authorize('viewAny', Customer::class);

        $customers = Customer::with([
                'creator:id,name,email'
            ])
            ->latest()
            ->get()
            ->map(fn (Customer $customer) => [
                'id' => $customer->id,
                'name' => $customer->name,
                'email' => $customer->email,
                'phone' => $customer->phone,
                'address' => $customer->address,
                'creator' => [
                    'id' => $customer->creator?->id,
                    'name' => $customer->creator?->name,
                    'email' => $customer->creator?->email,
                ],
                'can' => [
                    'view' => $request->user()?->can('view', $customer) ?? false,
                    'update' => $request->user()?->can('update', $customer) ?? false,
                ],
            ]);

        return Inertia::render('customers/index', [
            'customers' => $customers,
            'can' => [
                'create' => $request->user()?->can('create', Customer::class) ?? false,
            ],
        ]);
    }

    public function create(): Response
    {
        $this->authorize('create', Customer::class);

        return Inertia::render('customers/create');
    }

    public function store(StoreCustomerRequest $request): RedirectResponse
    {
        $this->authorize('create', Customer::class);

        $this->customerService->create($request->validated(), $request->user());

        return redirect()->route('customers.index')->with('success', 'Customer created successfully.');
    }

    public function show(Customer $customer, Request $request): Response
    {
        $this->authorize('view', $customer);

        return Inertia::render('customers/show', [
            'customer' => [
                'id' => $customer->id,
                'name' => $customer->name,
                'email' => $customer->email,
                'phone' => $customer->phone,
                'address' => $customer->address,
                'creator' => [
                    'id' => $customer->creator?->id,
                    'name' => $customer->creator?->name,
                ],
                'can' => [
                    'update' => $request->user()->can('update', $customer),
                    'delete' => $request->user()->can('delete', $customer),
                ],
            ],
        ]);
    }

    public function edit(Customer $customer): Response
    {
        $this->authorize('update', $customer);

        return Inertia::render('customers/edit', [
            'customer' => [
                'id' => $customer->id,
                'name' => $customer->name,
                'email' => $customer->email,
                'phone' => $customer->phone,
                'address' => $customer->address,
            ],
        ]);
    }

    public function update(UpdateCustomerRequest $request, Customer $customer): RedirectResponse
    {
        $this->authorize('update', $customer);

        $this->customerService->update($customer, $request->validated());

        return redirect()->route('customers.index', $customer)->with('success', 'Customer updated successfully.');
    }

    public function destroy(Customer $customer): RedirectResponse
    {
        $this->authorize('delete', $customer);

        $this->customerService->delete($customer);

        return redirect()->route('customers.index')->with('success', 'Customer deleted successfully.');
    }
}


