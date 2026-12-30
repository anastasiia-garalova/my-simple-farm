import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    Pencil,
    Trash2,
    UserRound,
    Mail,
    Phone,
    MapPin,
    ShoppingBag,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

type Customer = {
    id: number;
    name: string;
    email: string;
    phone: string | null;
    address: string | null;
    can: {
        update: boolean;
        delete: boolean;
    };
};

type CustomerShowPageProps = {
    customer: Customer;
};

export default function CustomerShowPage() {
    const { customer } = usePage<CustomerShowPageProps>().props;

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Customers', href: '/customers' },
        { title: customer.name, href: `/customers/${customer.id}` },
    ];

    const handleDelete = () => {
        if (
            confirm(
                `Möchtest du den Kunden "${customer.name}" wirklich löschen?`,
            )
        ) {
            router.delete(`/customers/${customer.id}`);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Customer - ${customer.name}`} />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                {/* Header */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="space-y-2">
                        <Button
                            variant="ghost"
                            size="sm"
                            asChild
                            className="-ml-3"
                        >
                            <Link href="/customers">
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Zurück zu Kunden
                            </Link>
                        </Button>

                        <h1 className="text-2xl font-bold tracking-tight">
                            Kundendetails
                        </h1>

                        <p className="text-sm text-muted-foreground">
                            Informationen und Kontaktdaten des Kunden.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {customer.can.update && (
                            <Button asChild>
                                <Link href={`/customers/${customer.id}/edit`}>
                                    <Pencil className="mr-2 h-4 w-4" />
                                    Kunde bearbeiten
                                </Link>
                            </Button>
                        )}

                        {customer.can.delete && (
                            <Button
                                variant="destructive"
                                onClick={handleDelete}
                            >
                                <Trash2 className="mr-2 h-4 w-4" />
                                Kunde löschen
                            </Button>
                        )}
                    </div>
                </div>

                {/* Customer profile */}
                <Card>
                    <CardContent className="p-6">
                        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                                <UserRound className="h-8 w-8" />
                            </div>

                            <div className="space-y-1">
                                <h2 className="text-xl font-bold">
                                    {customer.name}
                                </h2>
                                <p className="text-sm text-muted-foreground">
                                    Kundennummer #{customer.id}
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Contact information */}
                <Card>
                    <CardHeader>
                        <CardTitle>Kontaktinformationen</CardTitle>
                        <CardDescription>
                            Persönliche Daten und Kontaktdaten des Kunden.
                        </CardDescription>
                    </CardHeader>

                    <CardContent className="grid gap-6 sm:grid-cols-2">
                        <div className="flex items-start gap-3">
                            <div className="rounded-lg bg-primary/10 p-2 text-primary">
                                <UserRound className="h-5 w-5" />
                            </div>
                            <div className="space-y-1">
                                <p className="text-sm text-muted-foreground">
                                    Name
                                </p>
                                <p className="font-medium">{customer.name}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <div className="rounded-lg bg-primary/10 p-2 text-primary">
                                <Mail className="h-5 w-5" />
                            </div>
                            <div className="space-y-1">
                                <p className="text-sm text-muted-foreground">
                                    E-Mail
                                </p>
                                <p className="font-medium break-all">
                                    {customer.email}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <div className="rounded-lg bg-primary/10 p-2 text-primary">
                                <Phone className="h-5 w-5" />
                            </div>
                            <div className="space-y-1">
                                <p className="text-sm text-muted-foreground">
                                    Telefonnummer
                                </p>
                                <p className="font-medium">
                                    {customer.phone || 'Nicht angegeben'}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <div className="rounded-lg bg-primary/10 p-2 text-primary">
                                <MapPin className="h-5 w-5" />
                            </div>
                            <div className="space-y-1">
                                <p className="text-sm text-muted-foreground">
                                    Adresse
                                </p>
                                <p className="font-medium">
                                    {customer.address || 'Nicht angegeben'}
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Orders */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <ShoppingBag className="h-5 w-5 text-muted-foreground" />
                            <CardTitle>Bestellungen</CardTitle>
                        </div>
                        <CardDescription>
                            Bestellhistorie dieses Kunden.
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <div className="rounded-lg border border-dashed px-4 py-8 text-center">
                            <ShoppingBag className="mx-auto mb-3 h-8 w-8 text-muted-foreground/50" />
                            <p className="text-sm text-muted-foreground">
                                Die Bestellhistorie wird hier angezeigt, sobald
                                die Verknüpfung mit Bestellungen implementiert
                                ist.
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
