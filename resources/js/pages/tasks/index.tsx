import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowUpRight,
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
} from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

type TaskEntry = {
    id: number;
    title: string;
    task_type?: string | null;
    notes?: string | null;
    image_url?: string | null;
    creator: {
        id?: number;
        name?: string | null;
    };
    can: {
        view: boolean;
        update: boolean;
    };
};

type TaskIndexPageProps = {
    tasks: TaskEntry[];
    flash?: {
        success?: string;
    };
};

const breadcrumbs: BreadcrumbItem[] = [{ title: 'Aufgaben', href: '/tasks' }];

const taskStyles = [
    {
        icon: Shovel,
        color: 'bg-blue-100 text-blue-700',
        badge: 'bg-blue-100 text-blue-800',
        border: 'border-blue-200',
        background: 'bg-blue-50',
    },
    {
        icon: Sprout,
        color: 'bg-green-100 text-green-700',
        badge: 'bg-green-100 text-green-800',
        border: 'border-green-200',
        background: 'bg-green-50',
    },
    {
        icon: Droplets,
        color: 'bg-sky-100 text-sky-700',
        badge: 'bg-sky-100 text-sky-800',
        border: 'border-sky-200',
        background: 'bg-sky-50',
    },
    {
        icon: Wheat,
        color: 'bg-amber-100 text-amber-700',
        badge: 'bg-amber-100 text-amber-800',
        border: 'border-amber-200',
        background: 'bg-amber-50',
    },
    {
        icon: Hand,
        color: 'bg-purple-100 text-purple-700',
        badge: 'bg-purple-100 text-purple-800',
        border: 'border-purple-200',
        background: 'bg-purple-50',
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

export default function TaskIndexPage() {
    const { tasks, flash } = usePage<TaskIndexPageProps>().props;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Landwirtschaftliche Aufgaben" />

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
                                    Landwirtschaftliche Aufgaben
                                </h1>

                                <p className="mt-1 text-xs text-green-100 md:text-sm">
                                    Verwaltung Ihrer landwirtschaftlichen
                                    Arbeiten
                                </p>
                            </div>
                        </div>

                        <div className="hidden items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium sm:flex">
                            <ClipboardList size={17} />
                            {tasks.length} Aufgaben
                        </div>
                    </div>
                </div>

                {/* TITLE AND ACTION */}
                <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">
                            Alle Aufgaben
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Übersicht Ihrer landwirtschaftlichen Tätigkeiten.
                        </p>
                    </div>

                    <Button asChild className="bg-green-700 hover:bg-green-800">
                        <Link href="/tasks/create">
                            <Plus size={17} />
                            Neue Aufgabe erstellen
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

                {/* TASK LIST */}
                {tasks.length === 0 ? (
                    <div className="rounded-2xl border-2 border-dashed border-green-200 bg-white px-6 py-12 text-center">
                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-700">
                            <Sprout size={36} />
                        </div>

                        <h3 className="text-lg font-bold text-gray-900">
                            Noch keine Aufgaben vorhanden
                        </h3>

                        <p className="mt-2 text-sm text-gray-500">
                            Erstellen Sie Ihre erste landwirtschaftliche
                            Aufgabe.
                        </p>

                        <Button
                            asChild
                            className="mt-5 bg-green-700 hover:bg-green-800"
                        >
                            <Link href="/tasks/create">
                                <Plus size={17} />
                                Erste Aufgabe erstellen
                            </Link>
                        </Button>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {tasks.map((task) => {
                            const style = getTaskStyle(task.task_type);
                            const TaskIcon = getFallbackIcon(task.task_type);

                            return (
                                <article
                                    key={task.id}
                                    className={`group overflow-hidden rounded-2xl border ${style.border} bg-white shadow-sm transition-shadow hover:shadow-md`}
                                >
                                    <div className="flex flex-col sm:flex-row">
                                        {/* SMALL IMAGE */}
                                        <div className="relative h-40 shrink-0 overflow-hidden bg-gray-100 sm:h-[145px] sm:w-[215px] md:w-[240px]">
                                            {task.image_url ? (
                                                <img
                                                    src={task.image_url}
                                                    alt={task.title}
                                                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                                />
                                            ) : (
                                                <div
                                                    className={`flex h-full w-full flex-col items-center justify-center ${style.background}`}
                                                >
                                                    <TaskIcon
                                                        size={48}
                                                        strokeWidth={1.4}
                                                        className={style.color
                                                            .split(' ')
                                                            .pop()}
                                                    />

                                                    <span className="mt-2 text-xs font-medium text-gray-500">
                                                        Landwirtschaft
                                                    </span>
                                                </div>
                                            )}

                                            <div className="absolute top-2 left-2 rounded-md bg-white/90 px-2 py-1 text-[10px] font-bold text-gray-600 shadow-sm">
                                                #{task.id}
                                            </div>
                                        </div>

                                        {/* TASK INFORMATION */}
                                        <div className="min-w-0 flex-1 p-4 md:px-6">
                                            <div className="flex flex-wrap items-start justify-between gap-3">
                                                <div className="flex min-w-0 flex-wrap items-center gap-2">
                                                    <h3 className="text-lg font-bold break-words text-gray-900">
                                                        {task.title}
                                                    </h3>
                                                </div>

                                                <div className="flex shrink-0 gap-2">
                                                    {task.can.view && (
                                                        <Button
                                                            asChild
                                                            size="sm"
                                                            variant="outline"
                                                            className="border-green-200 text-green-800 hover:bg-green-50"
                                                        >
                                                            <Link
                                                                href={`/tasks/${task.id}`}
                                                            >
                                                                Details
                                                                <ArrowUpRight
                                                                    size={15}
                                                                />
                                                            </Link>
                                                        </Button>
                                                    )}
                                                    {task.can.update && (
                                                        <Button
                                                            asChild
                                                            size="sm"
                                                            className="bg-green-700 hover:bg-green-800"
                                                        >
                                                            <Link
                                                                href={`/tasks/${task.id}/edit`}
                                                            >
                                                                Bearbeiten
                                                            </Link>
                                                        </Button>
                                                    )}
                                                </div>
                                            </div>

                                            <p className="mt-2 text-sm text-gray-500">
                                                {task.task_type && (
                                                    <Badge
                                                        className={`${style.badge} border-0 px-3 py-1`}
                                                    >
                                                        {task.task_type}
                                                    </Badge>
                                                )}
                                            </p>
                                            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-gray-600">
                                                {task.notes ||
                                                    'Keine Beschreibung vorhanden.'}
                                            </p>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
