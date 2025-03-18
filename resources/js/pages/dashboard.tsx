import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

// Mock data for user statistics
const stats = [
    { title: 'Total Users', count: 1243 },
    { title: 'Local Visitors', count: 842 },
    { title: 'Foreign Visitors', count: 401 },
];

// Mock data for tourist destinations
const destinations = [
    { name: 'White Beach', visits: 320 },
    { name: 'Hidden Paradise', visits: 270 },
    { name: 'Crystal Cove', visits: 220 },
    { name: 'Sunset Bay', visits: 180 },
    { name: 'Waterfall Haven', visits: 150 },
];

export default function Dashboard() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                <div className="grid gap-6 md:grid-cols-3">
                    {stats.map((stat, index) => (
                        <Card key={index} className="bg-white shadow-md dark:bg-gray-800">
                            <CardHeader>
                                <CardTitle className="text-xl font-semibold text-gray-700 dark:text-gray-300">
                                    {stat.title}
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-3xl font-bold text-primary">{stat.count}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
                <div className="border rounded-xl shadow-md p-6 bg-white dark:bg-gray-800">
                    <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">
                        Most Wanted Tourist Destinations
                    </h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={destinations}>
                            <XAxis dataKey="name" stroke="#8884d8" />
                            <YAxis />
                            <Tooltip cursor={{ fill: 'rgba(136, 132, 216, 0.2)' }} />
                            <Bar dataKey="visits" fill="#8884d8" barSize={50} radius={[10, 10, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </AppLayout>
    );
}
