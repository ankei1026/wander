<?php

namespace App\Filament\Resources\NormalUserResource\Pages;

use App\Filament\Resources\NormalUserResource;
use Filament\Actions;
use Filament\Resources\Pages\ListRecords;

class ListNormalUsers extends ListRecords
{
    protected static string $resource = NormalUserResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Actions\CreateAction::make(),
        ];
    }
}
