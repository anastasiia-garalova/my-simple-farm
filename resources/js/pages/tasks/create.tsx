import { Head, Link, useForm, usePage } from '@inertiajs/react';
import type { FormEvent } from 'react';

import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';

type CreateProps = {
    taskTypes: { id: number; name: string }[];
};

const field =
    'mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-green-600 focus:ring-2 focus:ring-green-200 focus:outline-none';

export default function TaskCreatePage() {
    const { taskTypes } = usePage<CreateProps>().props;
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        task_type_id: '',
        notes: '',
    });

    function submit(event: FormEvent) {
        event.preventDefault();
        post('/tasks');
    }

    return (
        <AppLayout
            breadcrumbs={[
                { title: 'Aufgaben', href: '/tasks' },
                { title: 'Neue Aufgabe', href: '/tasks/create' },
            ]}
        >
            <Head title="Neue Aufgabe" />

            <div className="min-h-full bg-[#f7f9f4] p-4 md:p-6">
                <form
                    onSubmit={submit}
                    className="mx-auto max-w-2xl space-y-4 rounded-2xl border border-green-200 bg-white p-5 shadow-sm md:p-6"
                >
                    <h1 className="text-xl font-bold text-gray-900">
                        Neue Aufgabe erstellen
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
                            <Link href="/tasks">Abbrechen</Link>
                        </Button>
                        <Button
                            type="submit"
                            disabled={processing}
                            className="bg-green-700 hover:bg-green-800"
                        >
                            Aufgabe speichern
                        </Button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
