import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    Bug,
    Building2,
    Calendar,
    ClipboardCheck,
    Clock,
    Droplets,
    Euro,
    FileText,
    Flower2,
    Hand,
    Leaf,
    MapPin,
    Maximize2,
    Pencil,
    Scissors,
    Shovel,
    Sprout,
    Tractor,
    Trash2,
    User,
    Wheat,
    FlaskConical,
} from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

type AssignmentDetail = {
    id: number;
    status: string;
    planned_for: string | null;
    cost: number | string | null;
    notes: string | null;
    created_at: string | null;
    updated_at?: string | null;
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
        planned_area_hectares: number | string | null;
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
    can?: {
        update?: boolean;
        delete?: boolean;
    };
};

type ShowPageProps = {
    assignment: AssignmentDetail;
    flash?: {
        success?: string;
    };
};

const STATUS_CONFIG: Record<
    string,
    { label: string; badgeClass: string; dotClass: string }
> = {
    planned: {
        label: 'Geplant',
        badgeClass: 'bg-blue-100 text-blue-800 border-blue-200',
        dotClass: 'bg-blue-600',
    },
    in_progress: {
        label: 'In Arbeit',
        badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
        dotClass: 'bg-amber-500',
    },
    completed: {
        label: 'Abgeschlossen',
        badgeClass: 'bg-green-100 text-green-800 border-green-200',
        dotClass: 'bg-green-600',
    },
    cancelled: {
        label: 'Storniert',
        badgeClass: 'bg-gray-100 text-gray-700 border-gray-200',
        dotClass: 'bg-gray-400',
    },
};

function getTaskStyle(type?: string | null) {
    const value = type?.toLowerCase() ?? '';

    if (
        value.includes('saat') ||
        value.includes('pflanz') ||
        value.includes('posev') ||
        value.includes('aussaat')
    ) {
        return {
            icon: Sprout,
            color: 'bg-green-100 text-green-700',
            border: 'border-green-200',
        };
    }

    if (
        value.includes('bewässer') ||
        value.includes('wasser') ||
        value.includes('poliv')
    ) {
        return {
            icon: Droplets,
            color: 'bg-sky-100 text-sky-700',
            border: 'border-sky-200',
        };
    }

    if (
        value.includes('ernte') ||
        value.includes('uborka') ||
        value.includes('ernten')
    ) {
        return {
            icon: Wheat,
            color: 'bg-amber-100 text-amber-700',
            border: 'border-amber-200',
        };
    }

    if (value.includes('hand') || value.includes('manuell')) {
        return {
            icon: Hand,
            color: 'bg-purple-100 text-purple-700',
            border: 'border-purple-200',
        };
    }

    if (value.includes('düng') || value.includes('udobren')) {
        return {
            icon: FlaskConical,
            color: 'bg-emerald-100 text-emerald-700',
            border: 'border-emerald-200',
        };
    }

    if (value.includes('unkraut') || value.includes('sornyak')) {
        return {
            icon: Bug,
            color: 'bg-rose-100 text-rose-700',
            border: 'border-rose-200',
        };
    }

    if (value.includes('mähen')) {
        return {
            icon: Scissors,
            color: 'bg-lime-100 text-lime-700',
            border: 'border-lime-200',
        };
    }

    if (value.includes('pflanz')) {
        return {
            icon: Flower2,
            color: 'bg-pink-100 text-pink-700',
            border: 'border-pink-200',
        };
    }

    if (value.includes('boden') || value.includes('vspash')) {
        return {
            icon: Shovel,
            color: 'bg-blue-100 text-blue-700',
            border: 'border-blue-200',
        };
    }

    return {
        icon: Tractor,
        color: 'bg-blue-100 text-blue-700',
        border: 'border-blue-200',
    };
}

function formatDate(dateString: string | null | undefined): string {
    if (!dateString) {
        return 'Nicht festgelegt';
    }

    const datePart = dateString.slice(0, 10);
    const parts = datePart.split('-');

    if (parts.length !== 3) {
        return dateString;
    }

    const [year, month, day] = parts;

    return `${day}.${month}.${year}`;
}

function formatCost(cost: number | string | null | undefined): string {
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

export default function TaskFieldCropAssignmentsShow() {
    const { assignment, flash } = usePage<ShowPageProps>().props;

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Einsatzplanung', href: '/task-field-crop-assignments' },
        {
            title: assignment.task?.title || `Einsatz #${assignment.id}`,
            href: `/task-field-crop-assignments/${assignment.id}`,
        },
    ];

    const typeName = assignment.task?.task_type?.name;
    const style = getTaskStyle(typeName);
    const TaskIcon = style.icon;

    const statusInfo = STATUS_CONFIG[assignment.status] || {
        label: assignment.status,
        badgeClass: 'bg-gray-100 text-gray-700 border-gray-200',
        dotClass: 'bg-gray-500',
    };

    const fca = assignment.field_crop_assignment;
    const fieldName = fca?.field?.name || 'Ohne Feld';
    const cropName = fca?.crop?.name || 'Ohne Kultur';
    const farmName = fca?.field?.farm?.name;
    const farmLocation = fca?.field?.farm?.location;
    const seasonLabel = fca?.season
        ? fca.season.name
            ? `${fca.season.name} (${fca.season.year})`
            : `Saison ${fca.season.year}`
        : null;

    const handleDelete = () => {
        if (
            confirm(
                `Möchten Sie den Einsatz „${assignment.task?.title || 'Unbenannt'}“ wirklich unwiderruflich löschen?`,
            )
        ) {
            router.delete(`/task-field-crop-assignments/${assignment.id}`);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={assignment.task?.title || 'Einsatzdetails'} />

            <div className="min-h-full bg-[#f7f9f4] p-4 md:p-6">
                <div className="mx-auto max-w-4xl">
                    {/* COMPACT HEADER */}
                    <div className="relative mb-6 overflow-hidden rounded-2xl bg-gradient-to-r from-[#14532d] to-[#23803c] px-5 py-5 text-white shadow-sm md:px-7">
                        <div className="absolute -top-8 -right-4 opacity-10">
                            <Leaf size={145} />
                        </div>

                        <div className="relative flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                            <div className="flex items-center gap-3">
                                <div className="rounded-xl bg-white/15 p-2.5">
                                    <ClipboardCheck size={28} />
                                </div>

                                <div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h1 className="text-xl font-bold tracking-tight md:text-2xl">
                                            {assignment.task?.title ||
                                                'Einsatzdetails'}
                                        </h1>
                                    </div>

                                    <p className="mt-1 text-xs text-green-100 md:text-sm">
                                        {typeName ||
                                            'Landwirtschaftliche Arbeit'}{' '}
                                        • Einsatz #{assignment.id}
                                    </p>
                                </div>
                            </div>

                            <Button
                                asChild
                                variant="ghost"
                                className="self-start text-white hover:bg-white/15 hover:text-white sm:self-auto"
                            >
                                <Link href="/task-field-crop-assignments">
                                    <ArrowLeft size={16} className="mr-1.5" />
                                    Zur Übersicht
                                </Link>
                            </Button>
                        </div>
                    </div>

                    {/* FLASH MESSAGE */}
                    {flash?.success && (
                        <div className="mb-5 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
                            <div className="flex items-center gap-2">
                                <Leaf size={18} />
                                {flash.success}
                            </div>
                        </div>
                    )}

                    {/* TOP ACTION & STATUS BAR */}
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-green-100 bg-white px-5 py-3.5 shadow-xs">
                        <div className="flex items-center gap-3">
                            <span className="text-xs font-semibold tracking-wider text-gray-400 uppercase">
                                Aktueller Status:
                            </span>
                            <Badge
                                variant="outline"
                                className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold ${statusInfo.badgeClass}`}
                            >
                                <span
                                    className={`h-2 w-2 rounded-full ${statusInfo.dotClass}`}
                                />
                                {statusInfo.label}
                            </Badge>
                        </div>

                        <div className="flex items-center gap-2">
                            {assignment.can?.update !== false && (
                                <Button
                                    asChild
                                    size="sm"
                                    className="bg-amber-600 text-white hover:bg-amber-700"
                                >
                                    <Link
                                        href={`/task-field-crop-assignments/${assignment.id}/edit`}
                                    >
                                        <Pencil size={15} className="mr-1.5" />
                                        Bearbeiten
                                    </Link>
                                </Button>
                            )}

                            {assignment.can?.delete !== false && (
                                <Button
                                    type="button"
                                    size="sm"
                                    variant="outline"
                                    onClick={handleDelete}
                                    className="border-red-200 text-red-700 hover:bg-red-50 hover:text-red-800"
                                >
                                    <Trash2 size={15} className="mr-1.5" />
                                    Löschen
                                </Button>
                            )}
                        </div>
                    </div>

                    {/* MAIN DETAILS GRID */}
                    <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                        {/* LEFT COLUMN (2/3): TASK & NOTES */}
                        <div className="space-y-5 lg:col-span-2">
                            {/* Task Overview Card */}
                            <div className="rounded-2xl border border-green-100 bg-white p-5 shadow-xs md:p-6">
                                <h2 className="mb-4 text-xs font-semibold tracking-wider text-gray-400 uppercase">
                                    Aufgabenbeschreibung
                                </h2>

                                <div className="flex items-start gap-4">
                                    {assignment.task?.image_url ? (
                                        <img
                                            src={assignment.task.image_url}
                                            alt={assignment.task.title}
                                            className="h-16 w-16 shrink-0 rounded-xl border border-gray-200 object-cover"
                                        />
                                    ) : (
                                        <div
                                            className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border ${style.border} ${style.color}`}
                                        >
                                            <TaskIcon size={30} />
                                        </div>
                                    )}

                                    <div className="min-w-0 flex-1">
                                        <h3 className="text-lg font-bold text-gray-900">
                                            {assignment.task?.title ||
                                                'Unbenannte Aufgabe'}
                                        </h3>
                                        <p className="mt-0.5 text-sm font-medium text-green-700">
                                            {typeName || 'Allgemeine Arbeit'}
                                        </p>

                                        {assignment.task?.notes && (
                                            <div className="mt-3 rounded-xl bg-[#f7f9f4] p-3.5 text-sm leading-relaxed text-gray-700">
                                                {assignment.task.notes}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Assignment Notes Card */}
                            <div className="rounded-2xl border border-green-100 bg-white p-5 shadow-xs md:p-6">
                                <div className="mb-3 flex items-center gap-2">
                                    <FileText
                                        size={17}
                                        className="text-green-700"
                                    />
                                    <h2 className="text-sm font-bold text-gray-900">
                                        Bemerkungen zu diesem Einsatz
                                    </h2>
                                </div>

                                {assignment.notes ? (
                                    <p className="text-sm leading-relaxed whitespace-pre-line text-gray-700">
                                        {assignment.notes}
                                    </p>
                                ) : (
                                    <p className="text-sm text-gray-400 italic">
                                        Keine zusätzlichen Bemerkungen
                                        hinterlegt.
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* RIGHT COLUMN (1/3): KEY METRICS & CONTEXT */}
                        <div className="space-y-5">
                            {/* Date & Cost Card */}
                            <div className="rounded-2xl border border-green-100 bg-white p-5 shadow-xs">
                                <h2 className="mb-4 text-xs font-semibold tracking-wider text-gray-400 uppercase">
                                    Termin & Kosten
                                </h2>

                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-700">
                                            <Calendar size={20} />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500">
                                                Geplantes Datum
                                            </p>
                                            <p className="text-base font-bold text-gray-900 tabular-nums">
                                                {formatDate(
                                                    assignment.planned_for,
                                                )}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="border-t border-gray-100 pt-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                                                <Euro size={20} />
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-500">
                                                    Geplante / Ist-Kosten
                                                </p>
                                                <p className="text-base font-bold text-gray-900 tabular-nums">
                                                    {formatCost(
                                                        assignment.cost,
                                                    )}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Field & Crop Context Card */}
                            <div className="rounded-2xl border border-green-100 bg-white p-5 shadow-xs">
                                <h2 className="mb-4 text-xs font-semibold tracking-wider text-gray-400 uppercase">
                                    Standort & Kultur
                                </h2>

                                <div className="space-y-3.5 text-sm">
                                    <div className="flex items-start gap-2.5">
                                        <MapPin
                                            size={17}
                                            className="mt-0.5 shrink-0 text-green-700"
                                        />
                                        <div>
                                            <p className="font-bold text-gray-900">
                                                {fieldName}
                                            </p>
                                            <p className="font-medium text-green-800">
                                                Kultur: {cropName}
                                            </p>
                                        </div>
                                    </div>

                                    {farmName && (
                                        <div className="flex items-start gap-2.5 border-t border-gray-100 pt-3">
                                            <Building2
                                                size={17}
                                                className="mt-0.5 shrink-0 text-gray-400"
                                            />
                                            <div>
                                                <p className="font-medium text-gray-900">
                                                    {farmName}
                                                </p>
                                                {farmLocation && (
                                                    <p className="text-xs text-gray-500">
                                                        {farmLocation}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {seasonLabel && (
                                        <div className="flex items-center gap-2.5 border-t border-gray-100 pt-3">
                                            <Clock
                                                size={17}
                                                className="shrink-0 text-gray-400"
                                            />
                                            <span className="text-gray-700">
                                                {seasonLabel}
                                            </span>
                                        </div>
                                    )}

                                    {fca?.planned_area_hectares && (
                                        <div className="flex items-center gap-2.5 border-t border-gray-100 pt-3">
                                            <Maximize2
                                                size={17}
                                                className="shrink-0 text-gray-400"
                                            />
                                            <span className="text-gray-700">
                                                Fläche:{' '}
                                                {fca.planned_area_hectares} ha
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Metadata Card */}
                            {(assignment.creator?.name ||
                                assignment.created_at) && (
                                <div className="rounded-2xl border border-green-100 bg-white px-5 py-4 text-xs text-gray-500 shadow-xs">
                                    {assignment.creator?.name && (
                                        <div className="flex items-center gap-2">
                                            <User
                                                size={15}
                                                className="text-gray-400"
                                            />
                                            <span>
                                                Erstellt von:{' '}
                                                <strong className="font-medium text-gray-700">
                                                    {assignment.creator.name}
                                                </strong>
                                            </span>
                                        </div>
                                    )}

                                    {assignment.created_at && (
                                        <div
                                            className={`flex items-center gap-2 ${
                                                assignment.creator?.name
                                                    ? 'mt-2'
                                                    : ''
                                            }`}
                                        >
                                            <Calendar
                                                size={15}
                                                className="text-gray-400"
                                            />
                                            <span>
                                                Angelegt am:{' '}
                                                <strong className="font-medium text-gray-700">
                                                    {formatDate(
                                                        assignment.created_at,
                                                    )}
                                                </strong>
                                            </span>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
