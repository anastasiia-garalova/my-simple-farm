import { Head, Link, useForm, usePage } from '@inertiajs/react';
import type { FormEvent } from 'react';

import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';

type EditProps = {
    task: {
        id: number;
        title: string;
        task_type_id: number | null;
        notes: string | null;
    };
    taskTypes: { id: number; name: string }[];
};

const field =
    'mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-green-600 focus:ring-2 focus:ring-green-200 focus:outline-none';

export default function TaskEditPage() {
    const { task, taskTypes } = usePage<EditProps>().props;
    const { data, setData, patch, processing, errors } = useForm({
        title: task.title,
        task_type_id: String(task.task_type_id ?? ''),
        notes: task.notes ?? '',
    });

    function submit(event: FormEvent) {
        event.preventDefault();
        patch(`/tasks/${task.id}`);
    }

    return (
        <AppLayout
            breadcrumbs={[
                { title: 'Aufgaben', href: '/tasks' },
                { title: 'Bearbeiten', href: `/tasks/${task.id}/edit` },
            ]}
        >
            <Head title="Aufgabe bearbeiten" />

            <div className="min-h-full bg-[#f7f9f4] p-4 md:p-6">
                <form
                    onSubmit={submit}
                    className="mx-auto max-w-2xl space-y-4 rounded-2xl border border-green-200 bg-white p-5 shadow-sm md:p-6"
                >
                    <h1 className="text-xl font-bold text-gray-900">
                        Aufgabe bearbeiten
                    </h1>

                    <label className="block text-sm font-medium text-gray-700">
                        Titel
                        <input
                            className={field}
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                            required
                        />
                        {errors.title && (
                            <span className="text-red-600">{errors.title}</span>
                        )}
                    </label>

                    <label className="block text-sm font-medium text-gray-700">
                        Art der Aufgabe
                        <select
                            className={field}
                            value={data.task_type_id}
                            onChange={(e) =>
                                setData('task_type_id', e.target.value)
                            }
                            required
                        >
                            <option value="">Bitte wählen</option>
                            {taskTypes.map((type) => (
                                <option key={type.id} value={type.id}>
                                    {type.name}
                                </option>
                            ))}
                        </select>
                        {errors.task_type_id && (
                            <span className="text-red-600">
                                {errors.task_type_id}
                            </span>
                        )}
                    </label>

                    <label className="block text-sm font-medium text-gray-700">
                        Beschreibung
                        <textarea
                            className={field}
                            rows={4}
                            value={data.notes}
                            onChange={(e) => setData('notes', e.target.value)}
                        />
                        {errors.notes && (
                            <span className="text-red-600">{errors.notes}</span>
                        )}
                    </label>

                    <div className="flex justify-end gap-2">
                        <Button asChild variant="outline">
                            <Link href={`/tasks/${task.id}`}>Abbrechen</Link>
                        </Button>
                        <Button
                            type="submit"
                            disabled={processing}
                            className="bg-green-700 hover:bg-green-800"
                        >
                            Änderungen speichern
                        </Button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
