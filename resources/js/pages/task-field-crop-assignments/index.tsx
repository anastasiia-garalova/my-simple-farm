import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    ClipboardList,
    Leaf,
    Tractor,
    Sprout,
    Droplets,
    Wheat,
    Hand,
    Shovel,
    Plus,
    Flower2,
    Bug,
    FlaskConical,
    Scissors,
    Search,
    Eye,
    Pencil,
    Trash2,
    Calendar,
    Building2,
    X,
} from 'lucide-react';
import { useMemo, useState } from 'react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

type AssignmentStatus =
    | 'planned'
    | 'in_progress'
    | 'completed'
    | 'cancelled'
    | string;

type AssignmentItem = {
    id: number;
    status: AssignmentStatus;
    planned_for: string | null;
    cost: number | string | null;
    notes: string | null;
    created_at: string | null;
    task: {
        id: number;
        title: string;
        notes: string | null;
        image_url: string | null;
        task_type: {
            id: number;
            name: string;
        } | null;
    } | null;
    field_crop_assignment: {
        id: number;
        status: string | null;
        planned_area_hectares: number | null;
        field: {
            id: number;
            name: string;
            farm: {
                id: number;
                name: string;
                location: string | null;
            } | null;
        } | null;
        crop: {
            id: number;
            name: string;
        } | null;
        season: {
            id: number;
            name: string;
            year: number | string;
        } | null;
    } | null;
    creator: {
        id: number;
        name: string;
        email: string;
    } | null;
    can: {
        view: boolean;
        update: boolean;
        delete: boolean;
    };
};

type PageProps = {
    assignments: AssignmentItem[];
    flash?: {
        success?: string;
    };
};

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Zugewiesene Aufgaben', href: '/task-field-crop-assignments' },
];

// --- Стили для типов задач (из вашего шаблона) ---
const taskStyles = [
    {
        icon: Shovel,
        color: 'bg-blue-100 text-blue-700',
        border: 'border-blue-200',
    },
    {
        icon: Sprout,
        color: 'bg-green-100 text-green-700',
        border: 'border-green-200',
    },
    {
        icon: Droplets,
        color: 'bg-sky-100 text-sky-700',
        border: 'border-sky-200',
    },
    {
        icon: Wheat,
        color: 'bg-amber-100 text-amber-700',
        border: 'border-amber-200',
    },
    {
        icon: Hand,
        color: 'bg-purple-100 text-purple-700',
        border: 'border-purple-200',
    },
];

function getTaskStyle(type?: string | null) {
    const value = type?.toLowerCase() ?? '';

    if (
        value.includes('saat') ||
        value.includes('pflanz') ||
        value.includes('posev') ||
        value.includes('aussaat')
    ) {
        return taskStyles[1];
    }

    if (
        value.includes('bewässer') ||
        value.includes('wasser') ||
        value.includes('poliv')
    ) {
        return taskStyles[2];
    }

    if (
        value.includes('ernte') ||
        value.includes('uborka') ||
        value.includes('ernten')
    ) {
        return taskStyles[3];
    }

    if (value.includes('hand') || value.includes('manuell')) {
        return taskStyles[4];
    }

    return taskStyles[0];
}

function getFallbackIcon(type?: string | null) {
    const value = type?.toLowerCase() ?? '';

    if (value.includes('ernte') || value.includes('uborka')) {
        return Wheat;
    }

    if (value.includes('bewässer') || value.includes('wasser')) {
        return Droplets;
    }

    if (value.includes('düng') || value.includes('udobren')) {
        return FlaskConical;
    }

    if (value.includes('unkraut') || value.includes('sornyak')) {
        return Bug;
    }

    if (value.includes('aussaat') || value.includes('posev')) {
        return Sprout;
    }

    if (value.includes('hand') || value.includes('manuell')) {
        return Hand;
    }

    if (value.includes('mähen')) {
        return Scissors;
    }

    if (value.includes('pflanz')) {
        return Flower2;
    }

    if (value.includes('boden') || value.includes('vspash')) {
        return Shovel;
    }

    return Tractor;
}

// --- Конфигурация статусов ---
const STATUS_CONFIG: Record<
    string,
    { label: string; badgeClass: string; dotClass: string }
> = {
    planned: {
        label: 'Geplant',
        badgeClass:
            'bg-blue-100 text-blue-800 border-blue-200 hover:bg-blue-100',
        dotClass: 'bg-blue-600',
    },
    in_progress: {
        label: 'In Arbeit',
        badgeClass:
            'bg-amber-100 text-amber-800 border-amber-200 hover:bg-amber-100',
        dotClass: 'bg-amber-500',
    },
    completed: {
        label: 'Abgeschlossen',
        badgeClass:
            'bg-green-100 text-green-800 border-green-200 hover:bg-green-100',
        dotClass: 'bg-green-600',
    },
    cancelled: {
        label: 'Storniert',
        badgeClass:
            'bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-100',
        dotClass: 'bg-gray-400',
    },
};

const TABS = [
    { id: 'all', label: 'Alle' },
    { id: 'planned', label: 'Geplant' },
    { id: 'in_progress', label: 'In Arbeit' },
    { id: 'completed', label: 'Abgeschlossen' },
];

function formatDate(dateString: string | null): string {
    if (!dateString) {
        return 'Ohne Datum';
    }

    const parts = dateString.split('-');

    if (parts.length !== 3) {
        return dateString;
    }

    const [year, month, day] = parts;

    return `${day}.${month}.${year}`;
}

function formatCost(cost: number | string | null): string {
    if (cost === null || cost === undefined || cost === '') {
        return '—';
    }

    const num = typeof cost === 'string' ? parseFloat(cost) : cost;

    if (isNaN(num)) {
        return '—';
    }

    return (
        new Intl.NumberFormat('de-DE', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(num) + ' €'
    );
}

export default function TaskFieldCropAssignmentsIndex() {
    const { assignments = [], flash } = usePage<PageProps>().props;

    const [searchQuery, setSearchQuery] = useState('');
    const [activeStatus, setActiveStatus] = useState<string>('all');
    const [selectedFarmId, setSelectedFarmId] = useState<string>('all');
    const [selectedSeasonId, setSelectedSeasonId] = useState<string>('all');

    const { farms, seasons } = useMemo(() => {
        const farmMap = new Map<number, string>();
        const seasonMap = new Map<number, string>();

        assignments.forEach((item) => {
            const farm = item.field_crop_assignment?.field?.farm;

            if (farm?.id && farm?.name) {
                farmMap.set(farm.id, farm.name);
            }

            const season = item.field_crop_assignment?.season;

            if (season?.id) {
                const label = season.name
                    ? `${season.name} (${season.year})`
                    : `Saison ${season.year}`;
                seasonMap.set(season.id, label);
            }
        });

        return {
            farms: Array.from(farmMap.entries()).map(([id, name]) => ({
                id: String(id),
                name,
            })),
            seasons: Array.from(seasonMap.entries()).map(([id, name]) => ({
                id: String(id),
                name,
            })),
        };
    }, [assignments]);

    const statusCounts = useMemo(() => {
        const counts: Record<string, number> = { all: assignments.length };
        assignments.forEach((item) => {
            counts[item.status] = (counts[item.status] || 0) + 1;
        });

        return counts;
    }, [assignments]);

    const filteredAssignments = useMemo(() => {
        return assignments.filter((item) => {
            if (activeStatus !== 'all' && item.status !== activeStatus) {
                return false;
            }

            if (
                selectedFarmId !== 'all' &&
                String(item.field_crop_assignment?.field?.farm?.id) !==
                    selectedFarmId
            ) {
                return false;
            }

            if (
                selectedSeasonId !== 'all' &&
                String(item.field_crop_assignment?.season?.id) !==
                    selectedSeasonId
            ) {
                return false;
            }

            if (searchQuery.trim() !== '') {
                const q = searchQuery.toLowerCase().trim();
                const title = item.task?.title?.toLowerCase() || '';
                const typeName =
                    item.task?.task_type?.name?.toLowerCase() || '';
                const fieldName =
                    item.field_crop_assignment?.field?.name?.toLowerCase() ||
                    '';
                const cropName =
                    item.field_crop_assignment?.crop?.name?.toLowerCase() || '';

                if (
                    !title.includes(q) &&
                    !typeName.includes(q) &&
                    !fieldName.includes(q) &&
                    !cropName.includes(q)
                ) {
                    return false;
                }
            }

            return true;
        });
    }, [
        assignments,
        activeStatus,
        selectedFarmId,
        selectedSeasonId,
        searchQuery,
    ]);

    const hasActiveFilters =
        searchQuery !== '' ||
        activeStatus !== 'all' ||
        selectedFarmId !== 'all' ||
        selectedSeasonId !== 'all';

    const resetFilters = () => {
        setSearchQuery('');
        setActiveStatus('all');
        setSelectedFarmId('all');
        setSelectedSeasonId('all');
    };

    const handleDelete = (id: number, title?: string) => {
        if (
            confirm(
                `Möchten Sie die zugewiesene Aufgabe „${title || 'Unbenannt'}“ wirklich löschen?`,
            )
        ) {
            router.delete(`/task-field-crop-assignments/${id}`, {
                preserveScroll: true,
            });
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Zugewiesene Aufgaben" />

            <div className="min-h-full bg-[#f7f9f4] p-4 md:p-6">
                {/* COMPACT HEADER */}
                <div className="relative mb-6 overflow-hidden rounded-2xl bg-gradient-to-r from-[#14532d] to-[#23803c] px-5 py-5 text-white shadow-sm md:px-7">
                    <div className="absolute -top-8 -right-4 opacity-10">
                        <Leaf size={145} />
                    </div>

                    <div className="relative flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <div className="rounded-xl bg-white/15 p-2.5">
                                <Sprout size={30} />
                            </div>

                            <div>
                                <h1 className="text-xl font-bold tracking-tight md:text-2xl">
                                    Zugewiesene Aufgaben
                                </h1>

                                <p className="mt-1 text-xs text-green-100 md:text-sm">
                                    Operative Übersicht der Feldarbeiten,
                                    Termine und Kosten
                                </p>
                            </div>
                        </div>

                        <div className="hidden items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium sm:flex">
                            <ClipboardList size={17} />
                            {assignments.length} Einsätze
                        </div>
                    </div>
                </div>

                {/* TITLE AND ACTION */}
                <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">
                            Einsatzplanung
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Filtern Sie nach Status, Betrieb oder Saison, um
                            Arbeiten schnell zu finden.
                        </p>
                    </div>

                    <Button asChild className="bg-green-700 hover:bg-green-800">
                        <Link href="/task-field-crop-assignments/create">
                            <Plus size={17} />
                            Aufgabe zuweisen
                        </Link>
                    </Button>
                </div>

                {/* SUCCESS MESSAGE */}
                {flash?.success && (
                    <div className="mb-5 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
                        <div className="flex items-center gap-2">
                            <Leaf size={18} />
                            {flash.success}
                        </div>
                    </div>
                )}

                {/* FILTER BAR (1 ROW ON DESKTOP) */}
                <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-green-100 bg-white p-3 shadow-xs lg:flex-row lg:items-center lg:justify-between">
                    {/* Status Tabs */}
                    <div className="flex items-center gap-1 overflow-x-auto pb-1 lg:pb-0">
                        {TABS.map((tab) => {
                            const isActive = activeStatus === tab.id;
                            const count = statusCounts[tab.id] || 0;

                            return (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => setActiveStatus(tab.id)}
                                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors ${
                                        isActive
                                            ? 'bg-green-700 text-white shadow-xs'
                                            : 'text-gray-600 hover:bg-green-50 hover:text-green-800'
                                    }`}
                                >
                                    {tab.label}
                                    <span
                                        className={`rounded-full px-1.5 py-0.5 text-xs ${
                                            isActive
                                                ? 'bg-green-800 text-green-100'
                                                : 'bg-gray-100 text-gray-600'
                                        }`}
                                    >
                                        {count}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Search & Dropdowns */}
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                        {/* Search */}
                        <div className="relative flex-1 sm:w-56">
                            <Search
                                size={16}
                                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                            />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Aufgabe, Feld, Kultur..."
                                className="w-full rounded-xl border border-gray-200 bg-[#f7f9f4] py-1.5 pr-8 pl-9 text-sm text-gray-900 placeholder:text-gray-400 focus:border-green-600 focus:bg-white focus:ring-2 focus:ring-green-600/20 focus:outline-none"
                            />
                            {searchQuery && (
                                <button
                                    type="button"
                                    onClick={() => setSearchQuery('')}
                                    className="absolute top-1/2 right-2.5 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    <X size={14} />
                                </button>
                            )}
                        </div>

                        {/* Farm Filter */}
                        <div className="relative">
                            <Building2
                                size={15}
                                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                            />
                            <select
                                value={selectedFarmId}
                                onChange={(e) =>
                                    setSelectedFarmId(e.target.value)
                                }
                                aria-label="Betrieb filtern"
                                className="w-full cursor-pointer rounded-xl border border-gray-200 bg-[#f7f9f4] py-1.5 pr-7 pl-8 text-sm text-gray-700 focus:border-green-600 focus:bg-white focus:ring-2 focus:ring-green-600/20 focus:outline-none sm:w-44"
                            >
                                <option value="all">Alle Betriebe</option>
                                {farms.map((farm) => (
                                    <option key={farm.id} value={farm.id}>
                                        {farm.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Season Filter */}
                        <div className="relative">
                            <Calendar
                                size={15}
                                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                            />
                            <select
                                value={selectedSeasonId}
                                onChange={(e) =>
                                    setSelectedSeasonId(e.target.value)
                                }
                                aria-label="Saison filtern"
                                className="w-full cursor-pointer rounded-xl border border-gray-200 bg-[#f7f9f4] py-1.5 pr-7 pl-8 text-sm text-gray-700 focus:border-green-600 focus:bg-white focus:ring-2 focus:ring-green-600/20 focus:outline-none sm:w-40"
                            >
                                <option value="all">Alle Saisons</option>
                                {seasons.map((season) => (
                                    <option key={season.id} value={season.id}>
                                        {season.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {hasActiveFilters && (
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={resetFilters}
                                className="text-gray-500 hover:text-gray-800"
                            >
                                <X size={15} className="mr-1" />
                                Zurücksetzen
                            </Button>
                        )}
                    </div>
                </div>

                {/* MAIN CONTENT: EMPTY STATE OR LIST */}
                {filteredAssignments.length === 0 ? (
                    <div className="rounded-2xl border-2 border-dashed border-green-200 bg-white px-6 py-12 text-center">
                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-700">
                            <Sprout size={36} />
                        </div>

                        <h3 className="text-lg font-bold text-gray-900">
                            Keine zugewiesenen Aufgaben gefunden
                        </h3>

                        <p className="mt-2 text-sm text-gray-500">
                            {hasActiveFilters
                                ? 'Passen Sie Ihre Suchkriterien an oder setzen Sie die Filter zurück.'
                                : 'Weisen Sie Ihre erste landwirtschaftliche Aufgabe einem Feld zu.'}
                        </p>

                        {hasActiveFilters ? (
                            <Button
                                type="button"
                                variant="outline"
                                onClick={resetFilters}
                                className="mt-5 border-green-200 text-green-800 hover:bg-green-50"
                            >
                                Filter zurücksetzen
                            </Button>
                        ) : (
                            <Button
                                asChild
                                className="mt-5 bg-green-700 hover:bg-green-800"
                            >
                                <Link href="/task-field-crop-assignments/create">
                                    <Plus size={17} />
                                    Erste Aufgabe zuweisen
                                </Link>
                            </Button>
                        )}
                    </div>
                ) : (
                    <>
                        {/* DESKTOP VIEW: STRUCTURED TABLE GRID */}
                        <div className="hidden overflow-hidden rounded-2xl border border-green-100 bg-white shadow-xs md:block">
                            {/* Header Row */}
                            <div className="grid grid-cols-12 items-center gap-4 border-b border-gray-100 bg-[#f7f9f4]/80 px-5 py-3 text-xs font-semibold tracking-wider text-gray-500 uppercase">
                                <div className="col-span-2">Datum & Status</div>
                                <div className="col-span-4">Aufgabe</div>
                                <div className="col-span-3">Feld & Kultur</div>
                                <div className="col-span-2 text-right">
                                    Kosten
                                </div>
                                <div className="col-span-1 text-right">
                                    Aktionen
                                </div>
                            </div>

                            {/* Data Rows */}
                            <div className="divide-y divide-gray-100">
                                {filteredAssignments.map((item) => {
                                    const typeName = item.task?.task_type?.name;
                                    const style = getTaskStyle(typeName);
                                    const TaskIcon = getFallbackIcon(typeName);

                                    const statusInfo = STATUS_CONFIG[
                                        item.status
                                    ] || {
                                        label: item.status,
                                        badgeClass:
                                            'bg-gray-100 text-gray-700 border-gray-200',
                                        dotClass: 'bg-gray-500',
                                    };

                                    const fieldName =
                                        item.field_crop_assignment?.field
                                            ?.name || 'Ohne Feld';
                                    const cropName =
                                        item.field_crop_assignment?.crop
                                            ?.name || 'Ohne Kultur';
                                    const farmName =
                                        item.field_crop_assignment?.field?.farm
                                            ?.name;
                                    const seasonYear =
                                        item.field_crop_assignment?.season
                                            ?.year;
                                    const seasonName =
                                        item.field_crop_assignment?.season
                                            ?.name;

                                    return (
                                        <div
                                            key={item.id}
                                            className="grid grid-cols-12 items-center gap-4 px-5 py-3.5 transition-colors hover:bg-green-50/40"
                                        >
                                            {/* Col 1: Date & Status */}
                                            <div className="col-span-2 flex flex-col items-start gap-1.5">
                                                <span className="text-sm font-bold text-gray-900">
                                                    {formatDate(
                                                        item.planned_for,
                                                    )}
                                                </span>
                                                <Badge
                                                    variant="outline"
                                                    className={`inline-flex items-center gap-1.5 font-medium ${statusInfo.badgeClass}`}
                                                >
                                                    <span
                                                        className={`h-1.5 w-1.5 rounded-full ${statusInfo.dotClass}`}
                                                    />
                                                    {statusInfo.label}
                                                </Badge>
                                            </div>

                                            {/* Col 2: Task (40x40 thumbnail + bold title + gray type) */}
                                            <div className="col-span-4 flex min-w-0 items-center gap-3">
                                                {item.task?.image_url ? (
                                                    <img
                                                        src={
                                                            item.task.image_url
                                                        }
                                                        alt={item.task.title}
                                                        className="h-10 w-10 shrink-0 rounded-lg border border-gray-200 object-cover"
                                                    />
                                                ) : (
                                                    <div
                                                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${style.border} ${style.color}`}
                                                    >
                                                        <TaskIcon size={20} />
                                                    </div>
                                                )}

                                                <div className="min-w-0">
                                                    <div className="truncate font-semibold text-gray-900">
                                                        {item.task?.title ||
                                                            'Unbenannte Aufgabe'}
                                                    </div>
                                                    <div className="truncate text-xs text-gray-500">
                                                        {typeName ||
                                                            'Allgemeine Arbeit'}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Col 3: Field & Crop Context */}
                                            <div className="col-span-3 min-w-0">
                                                <div className="truncate text-sm font-medium text-gray-900">
                                                    {fieldName}{' '}
                                                    <span className="text-gray-400">
                                                        •
                                                    </span>{' '}
                                                    <span className="text-green-800">
                                                        {cropName}
                                                    </span>
                                                </div>
                                                <div className="mt-0.5 flex items-center gap-1.5 truncate text-xs text-gray-500">
                                                    {farmName && (
                                                        <span>{farmName}</span>
                                                    )}
                                                    {farmName &&
                                                        (seasonName ||
                                                            seasonYear) && (
                                                            <span>•</span>
                                                        )}
                                                    {(seasonName ||
                                                        seasonYear) && (
                                                        <span>
                                                            {seasonName
                                                                ? `${seasonName} ${seasonYear}`
                                                                : `Saison ${seasonYear}`}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Col 4: Cost (Right aligned) */}
                                            <div className="col-span-2 text-right">
                                                <span
                                                    className={`text-sm font-semibold tabular-nums ${
                                                        item.cost !== null
                                                            ? 'text-gray-900'
                                                            : 'text-gray-400'
                                                    }`}
                                                >
                                                    {formatCost(item.cost)}
                                                </span>
                                            </div>

                                            {/* Col 5: Actions */}
                                            <div className="col-span-1 flex items-center justify-end gap-1">
                                                {item.can?.view && (
                                                    <Link
                                                        href={`/task-field-crop-assignments/${item.id}`}
                                                        title="Ansehen"
                                                        className="rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-green-100 hover:text-green-800"
                                                    >
                                                        <Eye size={16} />
                                                    </Link>
                                                )}

                                                {item.can?.update && (
                                                    <Link
                                                        href={`/task-field-crop-assignments/${item.id}/edit`}
                                                        title="Bearbeiten"
                                                        className="rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-amber-100 hover:text-amber-800"
                                                    >
                                                        <Pencil size={16} />
                                                    </Link>
                                                )}

                                                {item.can?.delete && (
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleDelete(
                                                                item.id,
                                                                item.task
                                                                    ?.title,
                                                            )
                                                        }
                                                        title="Löschen"
                                                        className="rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-red-100 hover:text-red-700"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* MOBILE VIEW: CARDS */}
                        <div className="space-y-3 md:hidden">
                            {filteredAssignments.map((item) => {
                                const typeName = item.task?.task_type?.name;
                                const style = getTaskStyle(typeName);
                                const TaskIcon = getFallbackIcon(typeName);

                                const statusInfo = STATUS_CONFIG[
                                    item.status
                                ] || {
                                    label: item.status,
                                    badgeClass:
                                        'bg-gray-100 text-gray-700 border-gray-200',
                                    dotClass: 'bg-gray-500',
                                };

                                const fieldName =
                                    item.field_crop_assignment?.field?.name ||
                                    'Ohne Feld';
                                const cropName =
                                    item.field_crop_assignment?.crop?.name ||
                                    'Ohne Kultur';
                                const farmName =
                                    item.field_crop_assignment?.field?.farm
                                        ?.name;
                                const seasonYear =
                                    item.field_crop_assignment?.season?.year;
                                const seasonName =
                                    item.field_crop_assignment?.season?.name;

                                return (
                                    <div
                                        key={item.id}
                                        className="rounded-2xl border border-green-100 bg-white p-4 shadow-xs"
                                    >
                                        {/* Top: Date + Status + Cost */}
                                        <div className="mb-3 flex items-center justify-between border-b border-gray-100 pb-2.5">
                                            <div className="flex items-center gap-2">
                                                <span className="text-sm font-bold text-gray-900">
                                                    {formatDate(
                                                        item.planned_for,
                                                    )}
                                                </span>
                                                <Badge
                                                    variant="outline"
                                                    className={`inline-flex items-center gap-1 text-xs font-medium ${statusInfo.badgeClass}`}
                                                >
                                                    <span
                                                        className={`h-1.5 w-1.5 rounded-full ${statusInfo.dotClass}`}
                                                    />
                                                    {statusInfo.label}
                                                </Badge>
                                            </div>

                                            <span
                                                className={`text-sm font-semibold tabular-nums ${
                                                    item.cost !== null
                                                        ? 'text-gray-900'
                                                        : 'text-gray-400'
                                                }`}
                                            >
                                                {formatCost(item.cost)}
                                            </span>
                                        </div>

                                        {/* Middle: Task */}
                                        <div className="mb-3 flex items-center gap-3">
                                            {item.task?.image_url ? (
                                                <img
                                                    src={item.task.image_url}
                                                    alt={item.task.title}
                                                    className="h-10 w-10 shrink-0 rounded-lg border border-gray-200 object-cover"
                                                />
                                            ) : (
                                                <div
                                                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${style.border} ${style.color}`}
                                                >
                                                    <TaskIcon size={20} />
                                                </div>
                                            )}

                                            <div className="min-w-0">
                                                <div className="truncate font-semibold text-gray-900">
                                                    {item.task?.title ||
                                                        'Unbenannte Aufgabe'}
                                                </div>
                                                <div className="truncate text-xs text-gray-500">
                                                    {typeName ||
                                                        'Allgemeine Arbeit'}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Context: Field, Crop, Farm, Season */}
                                        <div className="mb-3 rounded-xl bg-[#f7f9f4] px-3 py-2 text-xs">
                                            <div className="font-medium text-gray-900">
                                                {fieldName}{' '}
                                                <span className="text-gray-400">
                                                    •
                                                </span>{' '}
                                                <span className="text-green-800">
                                                    {cropName}
                                                </span>
                                            </div>
                                            <div className="mt-0.5 text-gray-500">
                                                {farmName && (
                                                    <span>{farmName}</span>
                                                )}
                                                {farmName &&
                                                    (seasonName ||
                                                        seasonYear) && (
                                                        <span> • </span>
                                                    )}
                                                {(seasonName || seasonYear) && (
                                                    <span>
                                                        {seasonName
                                                            ? `${seasonName} ${seasonYear}`
                                                            : `Saison ${seasonYear}`}
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        {/* Bottom: Actions */}
                                        <div className="flex items-center justify-end gap-1.5 border-t border-gray-100 pt-2.5">
                                            {item.can?.view && (
                                                <Link
                                                    href={`/task-field-crop-assignments/${item.id}`}
                                                    className="rounded-lg bg-green-50 p-2 text-green-800 transition-colors hover:bg-green-100"
                                                    title="Ansehen"
                                                >
                                                    <Eye size={16} />
                                                </Link>
                                            )}

                                            {item.can?.update && (
                                                <Link
                                                    href={`/task-field-crop-assignments/${item.id}/edit`}
                                                    className="rounded-lg bg-amber-50 p-2 text-amber-800 transition-colors hover:bg-amber-100"
                                                    title="Bearbeiten"
                                                >
                                                    <Pencil size={16} />
                                                </Link>
                                            )}

                                            {item.can?.delete && (
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleDelete(
                                                            item.id,
                                                            item.task?.title,
                                                        )
                                                    }
                                                    className="rounded-lg bg-red-50 p-2 text-red-700 transition-colors hover:bg-red-100"
                                                    title="Löschen"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </>
                )}
            </div>
        </AppLayout>
    );
}
