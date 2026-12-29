import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowLeft, Pencil, Sprout } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';

type ShowProps = {
    task: {
        id: number;
        title: string;
        task_type?: string | null;
        notes?: string | null;
        image_url?: string | null;
        creator: { name?: string | null };
    };
    can?: { update: boolean };
    flash?: { success?: string };
};

export default function TaskShowPage() {
    const { task, can, flash } = usePage<ShowProps>().props;

    return (
        <AppLayout
            breadcrumbs={[
                { title: 'Aufgaben', href: '/tasks' },
                { title: task.title, href: `/tasks/${task.id}` },
            ]}
        >
            <Head title={task.title} />

            <div className="min-h-full bg-[#f7f9f4] p-4 md:p-6">
                <div className="mx-auto max-w-3xl">
                    <div className="mb-4 flex flex-wrap justify-between gap-2">
                        <Button asChild variant="outline" size="sm">
                            <Link href="/tasks">
                                <ArrowLeft size={15} />
                                Zurück
                            </Link>
                        </Button>

                        {can?.update && (
                            <Button
                                asChild
                                size="sm"
                                className="bg-green-700 hover:bg-green-800"
                            >
                                <Link href={`/tasks/${task.id}/edit`}>
                                    <Pencil size={15} />
                                    Bearbeiten
                                </Link>
                            </Button>
                        )}
                    </div>

                    {flash?.success && (
                        <div className="mb-4 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
                            {flash.success}
                        </div>
                    )}

                    <article className="overflow-hidden rounded-2xl border border-green-200 bg-white shadow-sm">
                        {task.image_url ? (
                            <img
                                src={task.image_url}
                                alt={task.title}
                                className="h-64 w-full object-cover"
                            />
                        ) : (
                            <div className="flex h-32 items-center justify-center bg-green-50 text-green-700">
                                <Sprout size={48} strokeWidth={1.4} />
                            </div>
                        )}

                        <div className="p-5 md:p-6">
                            <div className="flex flex-wrap items-center gap-2">
                                <h1 className="text-2xl font-bold break-words text-gray-900">
                                    {task.title}
                                </h1>
                                {task.task_type && (
                                    <Badge className="border-0 bg-green-100 px-3 py-1 text-green-800">
                                        {task.task_type}
                                    </Badge>
                                )}
                            </div>

                            <p className="mt-4 text-sm leading-relaxed whitespace-pre-line text-gray-600">
                                {task.notes || 'Keine Beschreibung vorhanden.'}
                            </p>

                            <p className="mt-5 border-t border-gray-100 pt-3 text-xs text-gray-500">
                                Aufgabe #{task.id}, erstellt von{' '}
                                {task.creator.name ?? 'Unbekannt'}
                            </p>
                        </div>
                    </article>
                </div>
            </div>
        </AppLayout>
    );
}
