<?php

namespace App\Filament\Resources;

use App\Filament\Resources\DestinationResource\Pages;
use App\Models\Destination;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Dotswan\MapPicker\Fields\Map;

class DestinationResource extends Resource
{
    protected static ?string $model = Destination::class;
    protected static ?string $navigationIcon = 'heroicon-o-map';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Select::make('types_of_attraction')
                    ->label('Type of Attraction')
                    ->options([
                        'Nature' => 'Nature',
                        'Sport and Recreational Facilities' => 'Sport and Recreational Facilities',
                        'Industrial Tourism' => 'Industrial Tourism',
                        'Health and Wellness' => 'Health and Wellness',
                        'Custom and Tradition' => 'Custom and Tradition',
                        // Add more options as needed
                    ])
                    ->required(),

                Forms\Components\TextInput::make('name')
                    ->required(),

                Forms\Components\Select::make('municipality')
                    ->label('Municipality')
                    ->options([
                        'Hinatuan' => 'Hinatuan',
                        'Tandag' => 'Tandag',
                        'Bislig' => 'Bislig',
                        'Lianga' => 'Lianga',
                        'San Augustin' => 'San Augustin',
                        'Marihatag' => 'Marihatag',
                        'Tagbina' => 'Tagbina',
                        'Barobo' => 'Barobo',
                        'Lingig' => 'Lingig',
                        'Cagwait' => 'Cagwait',
                        'Bayabas' => 'Bayabas',
                        'Tago' => 'Tago',
                        'San Miguel' => 'San Miguel',
                        'Cantilan' => 'Cantilan',
                        'Carmen' => 'Carmen',
                        'Madrid' => 'Madrid',
                        'Carrascal' => 'Carrascal',
                        'Lanuza' => 'Lanuza',
                        'Cortes' => 'Cortes',
                        // Add more options as needed
                    ])
                    ->required(),

                Forms\Components\TextInput::make('reviews')
                    ->label('Reviews')
                    ->nullable(),

                Forms\Components\TextInput::make('description')
                    ->label('Description')
                    ->required(),

                Forms\Components\TextInput::make('image_source')
                    ->label('Image Source URL')
                    ->required(),

                Forms\Components\TextInput::make('latitude')
                    ->numeric()
                    ->required(),


                Forms\Components\TextInput::make('longitude')
                    ->numeric()
                    ->required(),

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
                        'min-height: 74vh',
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
                    ->label('Upload Image')
                    ->image()
                    ->directory('image')
                    ->imageResizeMode('cover')
                    ->imageResizeTargetWidth(1200)
                    ->imageResizeTargetHeight(800)
                    ->imageCropAspectRatio('16:9')
                    ->visibility('public') // This ensures files are publicly accessible
                    ->storeFileNamesIn('original_image_name') // Store original filename
                    ->required(), // Made required, but you might want to make it nullable if image_source can be used instead
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('types_of_attraction')->sortable()->searchable(),
                Tables\Columns\TextColumn::make('name')->sortable()->searchable(),
                Tables\Columns\TextColumn::make('municipality')->sortable()->searchable(),
                Tables\Columns\TextColumn::make('latitude'),
                Tables\Columns\TextColumn::make('longitude'),
                Tables\Columns\TextColumn::make('reviews')->label('Rating'),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('types_of_attraction')
                    ->label('Type of Attraction')
                    ->options(fn() => Destination::query()
                        ->distinct()
                        ->pluck('types_of_attraction', 'types_of_attraction')
                        ->toArray()),
            ])
            ->actions([
                Tables\Actions\ViewAction::make(),
                Tables\Actions\EditAction::make(),
                Tables\Actions\DeleteAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                ]),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListDestinations::route('/'),
            'create' => Pages\CreateDestination::route('/create'),
            'edit' => Pages\EditDestination::route('/{record}/edit'),
        ];
    }
}
