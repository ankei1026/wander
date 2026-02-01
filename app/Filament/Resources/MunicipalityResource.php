<?php

namespace App\Filament\Resources;

use App\Filament\Resources\MunicipalityResource\Pages;
use App\Filament\Resources\MunicipalityResource\RelationManagers;
use App\Models\Municipality;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;
use Dotswan\MapPicker\Fields\Map;

class MunicipalityResource extends Resource
{
    protected static ?string $model = Municipality::class;

    protected static ?string $navigationIcon = 'heroicon-o-building-office';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\TextInput::make('municipality')
                    ->required(),

                Forms\Components\TextInput::make('latitude')
                    ->numeric()
                    ->required()
                    ->disabled(),

                Forms\Components\TextInput::make('longitude')
                    ->numeric()
                    ->required()
                    ->disabled(),

                Map::make('location')
                    ->label('Location')
                    ->columnSpanFull()
                    ->required()
                    // Centered to Surigao del Sur, Philippines (approximate coordinates: 8.4762, 126.1486)
                    ->defaultLocation(latitude: 8.4762, longitude: 126.1486)
                    ->draggable(true)
                    ->clickable(true) // click to set marker and get lat/lng
                    ->zoom(8)
                    ->minZoom(0)
                    ->maxZoom(28)
                    ->tilesUrl("https://tile.openstreetmap.de/{z}/{x}/{y}.png")
                    ->detectRetina(true)

                    // Marker Configuration
                    ->showMarker(true) // No marker initially
                    ->markerColor("#3b82f6")
                    ->markerHtml('<div class="custom-marker">...</div>')
                    ->markerIconUrl('/assets/squat-marker-cyan.svg')
                    ->markerIconSize([36, 36])
                    ->markerIconClassName('my-marker-class')
                    ->markerIconAnchor([18, 36])

                    // Controls
                    ->showFullscreenControl(true)
                    ->showZoomControl(true)

                    // Location Features
                    // ->liveLocation(true, true, 5000)
                    // ->showMyLocationButton(true)
                    // ->boundaries(true, 49.5, -11, 61, 2) // Example for British Isles
                    // ->rangeSelectField('distance')

                    // GeoMan Integration
                    ->geoMan(true)
                    ->geoManEditable(true)
                    ->geoManPosition('topleft')
                    ->drawCircleMarker(true)
                    ->rotateMode(true)
                    ->drawMarker(true)
                    ->snappable(true, 20)

                    // Extra Customization
                    ->extraStyles([
                        'min-height: 50vh',
                        'border-radius: 0.5rem',
                    ])
                    ->extraControl(['customControl' => true])
                    ->extraTileControl(['customTileOption' => 'value'])

                    // State Management
                    ->afterStateUpdated(function (\Filament\Forms\Set $set, ?array $state): void {
                        // Only set lat/lng if both are present (user clicked the map)
                        if (isset($state['lat']) && isset($state['lng'])) {
                            $set('latitude', $state['lat']);
                            $set('longitude', $state['lng']);
                        }
                        $set('geojson', isset($state['geojson']) ? json_encode($state['geojson']) : null);
                    })
                    ->afterStateHydrated(function ($state, $record, \Filament\Forms\Set $set): void {
                        if ($record && $record->latitude && $record->longitude) {
                            $set('location', [
                                'lat' => $record->latitude,
                                'lng' => $record->longitude,
                                'geojson' => json_decode(strip_tags($record->description))
                            ]);
                        } else {
                            $set('location', null);
                        }
                    }),

                Forms\Components\FileUpload::make('image')
                    ->label('Image')
                    ->image()
                    ->directory('image')
                    ->required(),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('municipality')->sortable()->searchable(),
                Tables\Columns\TextColumn::make('latitude'),
                Tables\Columns\TextColumn::make('longitude')
            ])
            ->filters([
                //
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                ]),
            ]);
    }

    public static function getRelations(): array
    {
        return [
            //
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListMunicipalities::route('/'),
            'create' => Pages\CreateMunicipality::route('/create'),
            'edit' => Pages\EditMunicipality::route('/{record}/edit'),
        ];
    }
}
