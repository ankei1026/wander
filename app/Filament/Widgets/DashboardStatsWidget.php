<?php

namespace App\Filament\Widgets;

use Filament\Widgets\StatsOverviewWidget as BaseWidget;
use Filament\Widgets\StatsOverviewWidget\Card;
use App\Models\User;
use App\Models\Destination;
use App\Models\Municipality;

class DashboardStatsWidget extends BaseWidget
{
    protected function getCards(): array
    {
        return [
            Card::make('Total Users', User::count()),
            Card::make('Total Destinations', Destination::count()),
            Card::make('Total Municipalities', Municipality::count()),
        ];
    }
}
