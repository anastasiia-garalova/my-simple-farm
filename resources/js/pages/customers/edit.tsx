import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { ArrowLeft, UserRound, Mail, Phone, MapPin, Save } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

type Customer = {
    id: number;
    name: string;
    email: string;
    phone: string | null;
    address: string | null;
};

type CustomerEditPageProps = {
    customer: Customer;
};

type CustomerForm = {
    name: string;
    email: string;
    phone: string;
    address: string;
};

export default function CustomersEditPage() {
    const { customer } = usePage<CustomerEditPageProps>().props;

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Customers', href: '/customers' },
        { title: customer.name, href: `/customers/${customer.id}` },
        {
            title: 'Bearbeiten',
            href: `/customers/${customer.id}/edit`,
        },
    ];

    const { data, setData, patch, processing, errors } = useForm<CustomerForm>({
        name: customer.name,
        email: customer.email,
        phone: customer.phone ?? '',
        address: customer.address ?? '',
    });

    function submit(e: React.FormEvent) {
        e.preventDefault();
        patch(`/customers/${customer.id}`);
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Kunde bearbeiten - ${customer.name}`} />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="space-y-2">
                    <Button variant="ghost" size="sm" asChild className="-ml-3">
                        <Link href={`/customers/${customer.id}`}>
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Zurück zum Kunden
                        </Link>
                    </Button>

                    <h1 className="text-2xl font-bold tracking-tight">
                        Kunde bearbeiten
                    </h1>

                    <p className="text-sm text-muted-foreground">
                        Aktualisiere die Informationen von {customer.name}.
                    </p>
                </div>

                <form onSubmit={submit} className="max-w-3xl space-y-6">
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-2">
                                <UserRound className="h-5 w-5 text-primary" />
                                <CardTitle>Kundeninformationen</CardTitle>
                            </div>
                            <CardDescription>
                                Kundennummer #{customer.id} · Persönliche Daten
                                und Kontaktdaten.
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-5">
                            <div className="space-y-2">
                                <Label htmlFor="name">Name *</Label>
                                <Input
                                    id="name"
                                    value={data.name}
                                    onChange={(e) =>
                                        setData('name', e.target.value)
                                    }
                                    autoComplete="name"
                                    aria-invalid={!!errors.name}
                                />
                                {errors.name && (
                                    <p className="text-sm text-destructive">
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="email">E-Mail *</Label>
                                <div className="relative">
                                    <Mail className="absolute top-3 left-3 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        id="email"
                                        type="email"
                                        className="pl-9"
                                        value={data.email}
                                        onChange={(e) =>
                                            setData('email', e.target.value)
                                        }
                                        autoComplete="email"
                                        aria-invalid={!!errors.email}
                                    />
                                </div>
                                {errors.email && (
                                    <p className="text-sm text-destructive">
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="phone">Telefonnummer</Label>
                                <div className="relative">
                                    <Phone className="absolute top-3 left-3 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        id="phone"
                                        type="tel"
                                        className="pl-9"
                                        value={data.phone}
                                        onChange={(e) =>
                                            setData('phone', e.target.value)
                                        }
                                        autoComplete="tel"
                                        aria-invalid={!!errors.phone}
                                    />
                                </div>
                                {errors.phone && (
                                    <p className="text-sm text-destructive">
                                        {errors.phone}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="address">Adresse</Label>
                                <div className="relative">
                                    <MapPin className="absolute top-3 left-3 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        id="address"
                                        className="pl-9"
                                        value={data.address}
                                        onChange={(e) =>
                                            setData('address', e.target.value)
                                        }
                                        autoComplete="street-address"
                                        aria-invalid={!!errors.address}
                                    />
                                </div>
                                {errors.address && (
                                    <p className="text-sm text-destructive">
                                        {errors.address}
                                    </p>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
                        <Button variant="outline" type="button" asChild>
                            <Link href={`/customers/${customer.id}`}>
                                Abbrechen
                            </Link>
                        </Button>

                        <Button type="submit" disabled={processing}>
                            <Save className="mr-2 h-4 w-4" />
                            {processing
                                ? 'Wird gespeichert...'
                                : 'Änderungen speichern'}
                        </Button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
