import { Head, Link, useForm, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    Calendar,
    ClipboardEdit,
    Euro,
    FileText,
    Leaf,
    MapPin,
    Save,
    Sprout,
    Tag,
} from 'lucide-react';
import type { FormEvent } from 'react';

import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

type TaskOption = {
    id: number;
    title: string;
    task_type_name: string | null;
};

type FieldCropAssignmentOption = {
    id: number;
    field_name: string | null;
    farm_name: string | null;
    crop_name: string | null;
    season_name: string | null;
    season_year: number | string | null;
};

type AssignmentData = {
    id: number;
    task_id?: number | string | null;
    field_crop_assignment_id?: number | string | null;
    status: string;
    planned_for: string | null;
    cost: number | string | null;
    notes: string | null;
    task?: {
        id: number;
        title?: string;
    } | null;
    field_crop_assignment?: {
        id: number;
    } | null;
};

type EditPageProps = {
    assignment: AssignmentData;
    statuses?: string[];
    tasks?: TaskOption[];
    field_crop_assignments?: FieldCropAssignmentOption[];
};

const STATUS_LABELS: Record<string, string> = {
    planned: 'Geplant',
    in_progress: 'In Arbeit',
    completed: 'Abgeschlossen',
    cancelled: 'Storniert',
};

export default function TaskFieldCropAssignmentsEdit() {
    const {
        assignment,
        statuses = ['planned', 'in_progress', 'completed', 'cancelled'],
        tasks = [],
        field_crop_assignments = [],
    } = usePage<EditPageProps>().props;

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Einsatzplanung', href: '/task-field-crop-assignments' },
        {
            title: assignment.task?.title || `Einsatz #${assignment.id}`,
            href: `/task-field-crop-assignments/${assignment.id}`,
        },
        {
            title: 'Bearbeiten',
            href: `/task-field-crop-assignments/${assignment.id}/edit`,
        },
    ];

    // Извлекаем ID задачи и привязки поля (поддержка плоской и вложенной структуры)
    const initialTaskId = assignment.task_id ?? assignment.task?.id ?? '';
    const initialFcaId =
        assignment.field_crop_assignment_id ??
        assignment.field_crop_assignment?.id ??
        '';

    // Приводим дату к формату YYYY-MM-DD для <input type="date">
    const initialDate = assignment.planned_for
        ? assignment.planned_for.slice(0, 10)
        : '';

    const { data, setData, patch, processing, errors } = useForm({
        task_id: String(initialTaskId),
        field_crop_assignment_id: String(initialFcaId),
        status: assignment.status || 'planned',
        planned_for: initialDate,
        cost:
            assignment.cost !== null && assignment.cost !== undefined
                ? String(assignment.cost)
                : '',
        notes: assignment.notes ?? '',
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        patch(`/task-field-crop-assignments/${assignment.id}`);
    };

    const formatFcaLabel = (fca: FieldCropAssignmentOption) => {
        const field = fca.field_name || 'Ohne Feld';
        const crop = fca.crop_name || 'Ohne Kultur';
        const farm = fca.farm_name ? ` • ${fca.farm_name}` : '';
        const season = fca.season_name
            ? ` (${fca.season_name} ${fca.season_year ?? ''})`
            : fca.season_year
              ? ` (Saison ${fca.season_year})`
              : '';

        return `${field} — ${crop}${farm}${season}`;
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Zugewiesene Aufgabe bearbeiten" />

            <div className="min-h-full bg-[#f7f9f4] p-4 md:p-6">
                <div className="mx-auto max-w-3xl">
                    {/* COMPACT HEADER */}
                    <div className="relative mb-6 overflow-hidden rounded-2xl bg-gradient-to-r from-[#14532d] to-[#23803c] px-5 py-5 text-white shadow-sm md:px-7">
                        <div className="absolute -top-8 -right-4 opacity-10">
                            <Leaf size={145} />
                        </div>

                        <div className="relative flex items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <div className="rounded-xl bg-white/15 p-2.5">
                                    <ClipboardEdit size={28} />
                                </div>

                                <div>
                                    <h1 className="text-xl font-bold tracking-tight md:text-2xl">
                                        Aufgabenzuweisung bearbeiten
                                    </h1>

                                    <p className="mt-1 text-xs text-green-100 md:text-sm">
                                        Aktualisieren Sie Status, Termin, Kosten
                                        oder Hinweise für diesen Einsatz
                                    </p>
                                </div>
                            </div>

                            <Button
                                asChild
                                variant="ghost"
                                className="hidden text-white hover:bg-white/15 hover:text-white sm:inline-flex"
                            >
                                <Link href="/task-field-crop-assignments">
                                    <ArrowLeft size={16} className="mr-1.5" />
                                    Zurück
                                </Link>
                            </Button>
                        </div>
                    </div>

                    {/* FORM CARD */}
                    <form
                        onSubmit={handleSubmit}
                        className="rounded-2xl border border-green-100 bg-white p-5 shadow-xs md:p-7"
                    >
                        <div className="space-y-5">
                            {/* 1. TASK SELECTION */}
                            <div>
                                <label
                                    htmlFor="task_id"
                                    className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-gray-800"
                                >
                                    <Sprout
                                        size={16}
                                        className="text-green-700"
                                    />
                                    Aufgabe{' '}
                                    <span className="text-red-500">*</span>
                                </label>
                                <select
                                    id="task_id"
                                    value={data.task_id}
                                    onChange={(e) =>
                                        setData('task_id', e.target.value)
                                    }
                                    className="w-full rounded-xl border border-gray-200 bg-[#f7f9f4] px-3.5 py-2.5 text-sm text-gray-900 focus:border-green-600 focus:bg-white focus:ring-2 focus:ring-green-600/20 focus:outline-none"
                                    required
                                >
                                    <option value="" disabled>
                                        Bitte eine Aufgabe auswählen...
                                    </option>
                                    {tasks.map((task) => (
                                        <option key={task.id} value={task.id}>
                                            {task.title}
                                            {task.task_type_name
                                                ? ` (${task.task_type_name})`
                                                : ''}
                                        </option>
                                    ))}
                                </select>
                                {errors.task_id && (
                                    <p className="mt-1 text-xs text-red-600">
                                        {errors.task_id}
                                    </p>
                                )}
                            </div>

                            {/* 2. FIELD & CROP ASSIGNMENT SELECTION */}
                            <div>
                                <label
                                    htmlFor="field_crop_assignment_id"
                                    className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-gray-800"
                                >
                                    <MapPin
                                        size={16}
                                        className="text-green-700"
                                    />
                                    Feld & Kultur (Anbauplanung){' '}
                                    <span className="text-red-500">*</span>
                                </label>
                                <select
                                    id="field_crop_assignment_id"
                                    value={data.field_crop_assignment_id}
                                    onChange={(e) =>
                                        setData(
                                            'field_crop_assignment_id',
                                            e.target.value,
                                        )
                                    }
                                    className="w-full rounded-xl border border-gray-200 bg-[#f7f9f4] px-3.5 py-2.5 text-sm text-gray-900 focus:border-green-600 focus:bg-white focus:ring-2 focus:ring-green-600/20 focus:outline-none"
                                    required
                                >
                                    <option value="" disabled>
                                        Feld, Kultur und Saison auswählen...
                                    </option>
                                    {field_crop_assignments.map((fca) => (
                                        <option key={fca.id} value={fca.id}>
                                            {formatFcaLabel(fca)}
                                        </option>
                                    ))}
                                </select>
                                {errors.field_crop_assignment_id && (
                                    <p className="mt-1 text-xs text-red-600">
                                        {errors.field_crop_assignment_id}
                                    </p>
                                )}
                            </div>

                            {/* 3. DATE, STATUS & COST GRID */}
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                {/* Planned Date */}
                                <div>
                                    <label
                                        htmlFor="planned_for"
                                        className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-gray-800"
                                    >
                                        <Calendar
                                            size={16}
                                            className="text-green-700"
                                        />
                                        Geplantes Datum{' '}
                                        <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        id="planned_for"
                                        type="date"
                                        value={data.planned_for}
                                        onChange={(e) =>
                                            setData(
                                                'planned_for',
                                                e.target.value,
                                            )
                                        }
                                        className="w-full rounded-xl border border-gray-200 bg-[#f7f9f4] px-3.5 py-2 text-sm text-gray-900 focus:border-green-600 focus:bg-white focus:ring-2 focus:ring-green-600/20 focus:outline-none"
                                        required
                                    />
                                    {errors.planned_for && (
                                        <p className="mt-1 text-xs text-red-600">
                                            {errors.planned_for}
                                        </p>
                                    )}
                                </div>

                                {/* Status */}
                                <div>
                                    <label
                                        htmlFor="status"
                                        className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-gray-800"
                                    >
                                        <Tag
                                            size={16}
                                            className="text-green-700"
                                        />
                                        Status{' '}
                                        <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        id="status"
                                        value={data.status}
                                        onChange={(e) =>
                                            setData('status', e.target.value)
                                        }
                                        className="w-full rounded-xl border border-gray-200 bg-[#f7f9f4] px-3.5 py-2.5 text-sm text-gray-900 focus:border-green-600 focus:bg-white focus:ring-2 focus:ring-green-600/20 focus:outline-none"
                                        required
                                    >
                                        {statuses.map((status) => (
                                            <option key={status} value={status}>
                                                {STATUS_LABELS[status] ||
                                                    status}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.status && (
                                        <p className="mt-1 text-xs text-red-600">
                                            {errors.status}
                                        </p>
                                    )}
                                </div>

                                {/* Cost */}
                                <div>
                                    <label
                                        htmlFor="cost"
                                        className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-gray-800"
                                    >
                                        <Euro
                                            size={16}
                                            className="text-green-700"
                                        />
                                        Kosten (€)
                                    </label>
                                    <input
                                        id="cost"
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        placeholder="z. B. 1250.00"
                                        value={data.cost}
                                        onChange={(e) =>
                                            setData('cost', e.target.value)
                                        }
                                        className="w-full rounded-xl border border-gray-200 bg-[#f7f9f4] px-3.5 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-green-600 focus:bg-white focus:ring-2 focus:ring-green-600/20 focus:outline-none"
                                    />
                                    {errors.cost && (
                                        <p className="mt-1 text-xs text-red-600">
                                            {errors.cost}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* 4. NOTES */}
                            <div>
                                <label
                                    htmlFor="notes"
                                    className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-gray-800"
                                >
                                    <FileText
                                        size={16}
                                        className="text-green-700"
                                    />
                                    Bemerkungen & Hinweise
                                </label>
                                <textarea
                                    id="notes"
                                    rows={3}
                                    placeholder="Optionale Details zur Durchführung, Technik oder Materialmenge..."
                                    value={data.notes}
                                    onChange={(e) =>
                                        setData('notes', e.target.value)
                                    }
                                    className="w-full rounded-xl border border-gray-200 bg-[#f7f9f4] p-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-green-600 focus:bg-white focus:ring-2 focus:ring-green-600/20 focus:outline-none"
                                />
                                {errors.notes && (
                                    <p className="mt-1 text-xs text-red-600">
                                        {errors.notes}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* FORM FOOTER ACTIONS */}
                        <div className="mt-7 flex flex-col-reverse items-center justify-end gap-3 border-t border-gray-100 pt-5 sm:flex-row">
                            <Button
                                asChild
                                type="button"
                                variant="outline"
                                className="w-full border-gray-200 text-gray-700 hover:bg-gray-50 sm:w-auto"
                            >
                                <Link href="/task-field-crop-assignments">
                                    Abbrechen
                                </Link>
                            </Button>

                            <Button
                                type="submit"
                                disabled={processing}
                                className="w-full bg-green-700 hover:bg-green-800 sm:w-auto"
                            >
                                <Save size={16} className="mr-1.5" />
                                {processing
                                    ? 'Wird gespeichert...'
                                    : 'Änderungen speichern'}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
