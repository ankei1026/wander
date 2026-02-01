<?php

namespace App\Filament\Resources\NormalUserResource\Pages;

use App\Filament\Resources\NormalUserResource;
use Filament\Actions;
use Filament\Resources\Pages\EditRecord;

class EditNormalUser extends EditRecord
{
    protected static string $resource = NormalUserResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Actions\DeleteAction::make(),
        ];
    }
}
