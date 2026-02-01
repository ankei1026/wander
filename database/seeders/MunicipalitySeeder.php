<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Municipality;

class MunicipalitySeeder extends Seeder
{
    public function run(): void
    {
        $municipalities = [
            ['municipality' => "Hinatuan", 'latitude' => 8.3669, 'longitude' => 126.3360],
            ['municipality' => "Tandag", 'latitude' => 9.0783, 'longitude' => 126.1986],
            ['municipality' => "Bislig", 'latitude' => 8.2167, 'longitude' => 126.3167],
            ['municipality' => "Lianga", 'latitude' => 8.6333, 'longitude' => 126.0833],
            ['municipality' => "San Agustin", 'latitude' => 8.7333, 'longitude' => 126.2167],
            ['municipality' => "Marihatag", 'latitude' => 8.8000, 'longitude' => 126.3000],
            ['municipality' => "Tagbina", 'latitude' => 8.4500, 'longitude' => 126.1667],
            ['municipality' => "Barobo", 'latitude' => 8.5333, 'longitude' => 126.1167],
            ['municipality' => "Lingig", 'latitude' => 8.0333, 'longitude' => 126.4167],
            ['municipality' => "Cagwait", 'latitude' => 8.9167, 'longitude' => 126.3000],
            ['municipality' => "Bayabas", 'latitude' => 8.9667, 'longitude' => 126.2833],
            ['municipality' => "Tago", 'latitude' => 9.0167, 'longitude' => 126.2333],
            ['municipality' => "San Miguel", 'latitude' => 9.0000, 'longitude' => 126.0833],
            ['municipality' => "Cantilan", 'latitude' => 9.3333, 'longitude' => 125.9833],
            ['municipality' => "Carmen", 'latitude' => 9.2333, 'longitude' => 126.0167],
            ['municipality' => "Madrid", 'latitude' => 9.2667, 'longitude' => 125.9667],
            ['municipality' => "Carrascal", 'latitude' => 9.3667, 'longitude' => 125.9500],
            ['municipality' => "Lanuza", 'latitude' => 9.2333, 'longitude' => 126.0667],
            ['municipality' => "Cortes", 'latitude' => 9.2833, 'longitude' => 126.1833],
        ];

        foreach ($municipalities as $data) {
            Municipality::create($data);
        }
    }
}
