import { Head, Link, usePage } from '@inertiajs/react';
import {
    Eye,
    Mail,
    MapPin,
    Pencil,
    Phone,
    Plus,
    Search,
    UserRound,
    Users,
    UsersRound,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

type CustomerEntry = {
    id: number;
    name: string;
    email: string;
    phone: string | null;
    address: string | null;
    creator: {
        id: number | null;
        name: string | null;
        email: string | null;
    };
    can: {
        view: boolean;
        update: boolean;
    };
};

type CustomersIndexPageProps = {
    customers: CustomerEntry[];
    can: {
        create: boolean;
    };
    flash?: {
        success?: string;
    };
};

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Customers', href: '/customers' },
];

export default function CustomersIndexPage() {
    const { customers, can, flash } = usePage<CustomersIndexPageProps>().props;

    const [search, setSearch] = useState('');

    const filteredCustomers = useMemo(() => {
        const query = search.toLowerCase();

        return customers.filter((customer) =>
            [
                customer.name,
                customer.email,
                customer.phone ?? '',
                customer.address ?? '',
            ].some((value) => value.toLowerCase().includes(query)),
        );
    }, [customers, search]);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Customers" />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                {/* Header */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <UsersRound className="h-4 w-4" />
                            Kundenverwaltung
                        </div>

                        <h1 className="text-2xl font-bold tracking-tight">
                            Kunden
                        </h1>

                        <p className="text-sm text-muted-foreground">
                            Verwaltung und Übersicht aller Kunden.
                        </p>
                    </div>

                    {can.create && (
                        <Button asChild>
                            <Link href="/customers/create">
                                <Plus className="mr-2 h-4 w-4" />
                                Neuen Kunden anlegen
                            </Link>
                        </Button>
                    )}
                </div>

                {flash?.success && (
                    <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800 dark:border-green-900 dark:bg-green-950 dark:text-green-300">
                        {flash.success}
                    </div>
                )}

                {/* Statistics */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <Card>
                        <CardContent className="flex items-center gap-4 p-5">
                            <div className="rounded-xl bg-primary/10 p-3 text-primary">
                                <Users className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Kunden insgesamt
                                </p>
                                <p className="text-2xl font-bold">
                                    {customers.length}
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="flex items-center gap-4 p-5">
                            <div className="rounded-xl bg-blue-500/10 p-3 text-blue-600">
                                <UserRound className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Suchergebnisse
                                </p>
                                <p className="text-2xl font-bold">
                                    {filteredCustomers.length}
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Customer list */}
                <Card>
                    <CardHeader className="gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="space-y-1">
                            <CardTitle>Kundenübersicht</CardTitle>
                            <CardDescription>
                                Alle registrierten Kunden und ihre Kontaktdaten.
                            </CardDescription>
                        </div>

                        <div className="relative w-full sm:max-w-xs">
                            <Search className="absolute top-2.5 left-3 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Kunden suchen..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="pl-9"
                            />
                        </div>
                    </CardHeader>

                    <CardContent>
                        {filteredCustomers.length === 0 ? (
                            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed py-12 text-center">
                                <Users className="mb-3 h-10 w-10 text-muted-foreground/50" />
                                <h3 className="font-semibold">
                                    Keine Kunden gefunden
                                </h3>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    Es wurden keine passenden Kunden gefunden.
                                </p>
                            </div>
                        ) : (
                            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                                {filteredCustomers.map((customer) => (
                                    <div
                                        key={customer.id}
                                        className="group rounded-xl border bg-card p-5 transition-all hover:border-primary/40 hover:shadow-md"
                                    >
                                        <div className="mb-4 flex items-start justify-between gap-3">
                                            <div className="flex min-w-0 items-center gap-3">
                                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                                                    <UserRound className="h-5 w-5" />
                                                </div>

                                                <div className="min-w-0">
                                                    <h3 className="truncate font-semibold">
                                                        {customer.name}
                                                    </h3>
                                                    <p className="text-xs text-muted-foreground">
                                                        Kunde #{customer.id}
                                                    </p>
                                                </div>
                                            </div>

                                            <Badge variant="outline">
                                                Kunde
                                            </Badge>
                                        </div>

                                        <div className="space-y-3 text-sm">
                                            <div className="flex items-center gap-2 text-muted-foreground">
                                                <Mail className="h-4 w-4 shrink-0" />
                                                <span className="truncate">
                                                    {customer.email}
                                                </span>
                                            </div>

                                            <div className="flex items-center gap-2 text-muted-foreground">
                                                <Phone className="h-4 w-4 shrink-0" />
                                                <span>
                                                    {customer.phone ||
                                                        'Keine Telefonnummer'}
                                                </span>
                                            </div>

                                            <div className="flex items-start gap-2 text-muted-foreground">
                                                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                                                <span className="line-clamp-2">
                                                    {customer.address ||
                                                        'Keine Adresse'}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="mt-5 flex gap-2 border-t pt-4">
                                            {customer.can.view && (
                                                <Button
                                                    asChild
                                                    variant="outline"
                                                    size="sm"
                                                    className="flex-1"
                                                >
                                                    <Link
                                                        href={`/customers/${customer.id}`}
                                                    >
                                                        <Eye className="mr-2 h-4 w-4" />
                                                        Details
                                                    </Link>
                                                </Button>
                                            )}

                                            {customer.can.update && (
                                                <Button
                                                    asChild
                                                    size="sm"
                                                    className="flex-1"
                                                >
                                                    <Link
                                                        href={`/customers/${customer.id}/edit`}
                                                    >
                                                        <Pencil className="mr-2 h-4 w-4" />
                                                        Bearbeiten
                                                    </Link>
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
