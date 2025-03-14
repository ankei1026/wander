'use client';

import { TrendingUp } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, XAxis } from 'recharts';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
const chartData = [
    { year: '2019', local: 155792, foreign: 930 },
    { year: '2020', local: 16037, foreign: 0 },
    { year: '2021', local: 77120, foreign: 0 },
    { year: '2022', local: 110319, foreign: 0 },
    { year: '2023', local: 161209, foreign: 460 },
];

const chartConfig = {
    local: {
        label: 'Local/Domestic',
        color: 'rgba(220, 220, 220, 1)',
    },
    foreign: {
        label: 'Foreign',
        color: 'rgba(151, 187, 205, 1)',
    },
} satisfies ChartConfig;

export function ComparativeChart() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Surigao del Sur Tourist Arrivals</CardTitle>
                <CardDescription>2019 - 2023</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig}>
                    <BarChart accessibilityLayer data={chartData}>
                        <CartesianGrid vertical={false} />
                        <XAxis dataKey="year" tickLine={false} tickMargin={10} axisLine={false} tickFormatter={(value) => value.slice(0, 4)} />
                        <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dashed" />} />
                        <Bar dataKey="local" fill="rgba(151, 187, 205, 1)" radius={4} />
                        <Bar dataKey="foreign" fill="rgba(220, 220, 220, 1)" radius={4} />
                    </BarChart>
                </ChartContainer>
            </CardContent>
            <CardFooter className="flex-col items-start gap-2 text-sm">
                <div className="flex gap-2 leading-none font-medium">
                    Year 2023 has the highest number of tourists with the count of 161,209 for local,
                    and 2019 for foreign with the count of 930{' '}
                    <TrendingUp className="h-4 w-4" />
                </div>
                <div className="text-muted-foreground leading-none">Showing total visitors for the 2019-2023</div>
            </CardFooter>
        </Card>
    );
}

export default ComparativeChart;
