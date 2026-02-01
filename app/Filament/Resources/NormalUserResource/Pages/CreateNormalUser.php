<?php

namespace App\Filament\Resources\NormalUserResource\Pages;

use App\Filament\Resources\NormalUserResource;
use Filament\Actions;
use Filament\Resources\Pages\CreateRecord;

class CreateNormalUser extends CreateRecord
{
    protected static string $resource = NormalUserResource::class;
}
