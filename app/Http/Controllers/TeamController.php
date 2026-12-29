<?php

namespace App\Http\Controllers;

use App\Enums\TeamStatus;
use App\Http\Requests\StoreTeamRequest;
use App\Http\Requests\UpdateTeamRequest;
use App\Models\Team;
use App\Models\User;
use App\Services\TeamService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\RedirectResponse;

class TeamController extends Controller
{
    public function __construct(
        protected TeamService $TeamService
    ) {
    }

    public function index(Request $request): Response
    {
        $this->authorize('viewAny', Team::class);

        $teams = Team::query()
            ->with([
                'creator:id,name,email',
                'members:id,name,email'
            ])
            ->latest()
            ->get()
            ->map(fn (Team $team) => [
                'id' => $team->id,
                'name' => $team->name,
                'lead_person' => $team->lead_person,
                'status' => $team->status->value,
                'members' => $team->members->map(fn($member) => [
                    'id' => $member->id,
                    'name' => $member->name,
                    'email' => $member->email,
                ]),
                'creator' => [
                    'id' => $team->creator?->id,
                    'name' => $team->creator?->name,
                    'email' => $team->creator?->email,
                ],
                'can' => [
                    'view' => $request->user()?->can('view', $team) ?? false,
                    'update' => $request->user()?->can('update', $team) ?? false,
                ],
            ])
            ->values();

        return Inertia::render('teams/index', [
            'teams' => $teams,
            'statuses' => TeamStatus::values(),
        ]);
    }

    public function create(): Response
    {
        $this->authorize('create', Team::class);

        $allUsers = User::select('id', 'name', 'email')->get();

        return Inertia::render('teams/create', [
            'statuses' => TeamStatus::values(),
            'members' => $allUsers->map(fn($member) => [
                'id' => $member->id,
                'name' => $member->name,
                'email' => $member->email,
            ]),
        ]);
    }

    public function store(StoreTeamRequest $request): RedirectResponse
    {
        $this->authorize('create', Team::class);

        $team = $this->TeamService->create($request->validated(), $request->user());

        $memberIds = $request->input('members', []);
        if (!is_array($memberIds)) {
            $memberIds = [];
        }
        $team->members()->sync($memberIds);

        return redirect()
            ->route('teams.index')
            ->with('success', 'Die Saison wurde erfolgreich angelegt.');
    }

    public function show(Team $team): Response
    {
        $this->authorize('view', $team);

        $team->load('creator:id,name,email');

        return Inertia::render('teams/show', [
            'team' => [
                'id' => $team->id,
                'name' => $team->name,
                'lead_person' => $team->lead_person,
                'status' => $team->status->value,
                'members' => $team->members->map(fn($member) => [
                    'id' => $member->id,
                    'name' => $member->name,
                    'email' => $member->email,
                ]),
                'creator' => [
                    'id' => $team->creator?->id,
                    'name' => $team->creator?->name,
                    'email' => $team->creator?->email,
                ],
                'can' => [
                    'update' => request()->user()?->can('update', $team) ?? false,
                ],
            ],
        ]);
    }

    public function edit(Team $team): Response
    {
        $this->authorize('update', $team);

        $allUsers = User::select('id', 'name', 'email')->get();

        return Inertia::render('teams/edit', [
            'statuses' => TeamStatus::values(),
            'members' => $allUsers->map(fn($member) => [
                'id' => $member->id,
                'name' => $member->name,
                'email' => $member->email,
            ]),
            'team' => [
                'id' => $team->id,
                'name' => $team->name,
                'lead_person' => $team->lead_person,
                'status' => $team->status->value,
                'members' => $team->members->pluck('id')->toArray(),
            ],
        ]);
    }

    public function update(UpdateTeamRequest $request, Team $team): RedirectResponse
    {
        $this->authorize('update', $team);

        $team = $this->TeamService->update($team, $request->validated());

        $memberIds = $request->input('members', []);
        if (!is_array($memberIds)) {
            $memberIds = [];
        }
        $team->members()->sync($memberIds);

        return redirect()
            ->route('teams.show', $team)
            ->with('success', 'Die Saison wurde erfolgreich aktualisiert.');
    }
}
