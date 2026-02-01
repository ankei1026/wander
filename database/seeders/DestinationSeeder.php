<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Destination;

class DestinationSeeder extends Seeder
{

    public function run(): void
    {
        Destination::create([
            'types_of_attraction' => 'Nature',
            'name' => 'Lodestone Shores Resort',
            'municipality' => 'Hinatuan',
            'image' => '/assets/images/Lodestone.jpg',
            'description' => 'A serene seaside retreat in Hinatuan, Lodestone Shores Resort is perfect for travelers seeking both relaxation and adventure. This beachfront getaway offers stunning views of the Pacific Ocean, with soft sand and gentle waves creating a peaceful atmosphere. Whether you\'re lounging by the shore or enjoying the ocean breeze, the resort provides an escape from the hustle and bustle of city life.',
            'image_source' => 'https://phshirt.com/surigao-del-sur/hinatuan/lodgestone-shores-resort-hinatuan/',
            'latitude' => 8.4682,
            'longitude' => 126.3813,
            'reviews' => '4.6 (41)',
        ]);

        Destination::create([
            'types_of_attraction' => 'Nature',
            'name' => 'Rock Island Resort',
            'municipality' => 'Hinatuan',
            'image' => '/assets/images/Rock Island Resort.jpg',
            'description' => 'A hidden paradise off the coast of Hinatuan, Rock Island Resort offers a unique island getaway with dramatic rock formations and breathtaking ocean views. Surrounded by turquoise waters, this resort is an excellent choice for those looking to immerse themselves in nature. The island’s rugged beauty provides a stunning backdrop for photography and sightseeing.',
            'image_source' => 'https://www.facebook.com/photo/?fbid=730203215816746&set=a.489741343196269',
            'latitude' => 8.4541486,
            'longitude' => 126.3668125,
            'reviews' => '4.1 (187)',
        ]);

        Destination::create([
            'types_of_attraction' => 'Nature',
            'name' => 'Turtle Island/Vanishing Island',
            'municipality' => 'Barobo',
            'image' => '/assets/images/Turtle IslandVanishing Island.jpg',
            'description' => 'A hidden gem in Barobo, Turtle Island (also known as Vanishing Island) is a beautiful sandbar that appears and disappears with the tide. During low tide, visitors can walk on the soft white sand, surrounded by clear, shallow waters. It is a perfect place for beachgoers looking for a peaceful retreat, with breathtaking views of the sea stretching as far as the eye can see.',
            'image_source' => 'https://www.facebook.com/photo/?fbid=831462447535255&set=pb.100063633473038.-2207520000',
            'latitude' => 8.55,
            'longitude' => 126.13,
            'reviews' => '4.9 (45)',
        ]);

        Destination::create([
            'types_of_attraction' => 'Nature',
            'name' => 'Britania Group of Islets',
            'municipality' => 'San Agustin',
            'image' => '/assets/images/Britania Group of Islets.jpg',
            'description' => 'The Britania Group of Islets is a must-visit for island-hopping enthusiasts. This cluster of 24 picturesque islets boasts powdery white sand, turquoise waters, and breathtaking scenery. Each islet has its own unique charm, some covered in lush greenery, while others are made up of stunning rock formations.',
            'image_source' => 'https://ph.pinterest.com/pin/331155378861674257/',
            'latitude' => 8.6871593,
            'longitude' => 126.1963176,
            'reviews' => '4.7 (173)',
        ]);

        Destination::create([
            'types_of_attraction' => 'Sports and Recreational Facilities',
            'name' => 'Hinatuan Adventure Park',
            'municipality' => 'Hinatuan',
            'image' => '/assets/images/Hinatuan adventure park .jpg',
            'description' => 'Hinatuan Adventure Park is the ultimate destination for thrill-seekers and nature lovers. This park features exciting outdoor activities such as zip-lining, obstacle courses, and trekking trails through scenic landscapes.',
            'image_source' => 'https://www.tripadvisor.com.ph/Attraction_Review-g2223522-d24144519-Reviews-Hinatuan_Adventure_Park-Hinatuan_Surigao_del_Sur_Province_Mindanao.html#/media/24144519/618120268:p/?albumid=-160&type=0&category=-160',
            'latitude' => 8.3742,
            'longitude' => 126.335,
            'reviews' => '4.8 (36)',
        ]);

        Destination::create([
            'types_of_attraction' => 'Sports and Recreational Facilities',
            'name' => 'Bogac Cold Spring & Bito Lagoon',
            'municipality' => 'Barobo',
            'image' => '/assets/images/bogac.jpg',
            'description' => 'Bogac Cold Spring is a natural freshwater spring in Barobo, offering cool, crystal-clear waters surrounded by lush greenery. The spring provides a refreshing escape from the tropical heat, making it a popular swimming spot for locals and tourists alike. The area is well-maintained, with cottages and picnic areas available for visitors who want to relax by the water.',
            'image_source' => 'https://x.com/thechrisbacolod/status/1278250888755175429/photo/3',
            'latitude' => 8.5344202,
            'longitude' => 126.1234567,
            'reviews' => '4.4 (753)',
        ]);

        Destination::create([
            'types_of_attraction' => 'Sports and Recreational Facilities',
            'name' => '3A’s Resort',
            'municipality' => 'Barobo',
            'image' => '/assets/images/3as resort .jpg',
            'description' => 'Located in the heart of Barobo, 3A’s Resort is a family-friendly destination featuring comfortable accommodations, swimming pools, and recreational facilities. This resort is ideal for those looking to enjoy a relaxing stay while exploring the nearby attractions of Surigao del Sur.',
            'image_source' => 'http://facebook.com/profile.php?id=100064120390715',
            'latitude' => 8.55,
            'longitude' => 126.2,
            'reviews' => '4.3 (7)',
        ]);

        Destination::create([
            'types_of_attraction' => 'Sports and Recreational Facilities',
            'name' => 'Don Chenlie Beach Resort',
            'municipality' => 'Barobo',
            'image' => '/assets/images/Don Chenlie Beach Resort.jpg',
            'description' => 'A hidden coastal gem, Don Chenlie Beach Resort boasts powdery white sand and clear turquoise waters, perfect for beach lovers. The resort provides cozy cottages and open spaces for guests who want to enjoy a peaceful seaside escape.',
            'image_source' => 'https://www.facebook.com/photo.php?fbid=133630829606478&set=pb.100088786856498.-2207520000&type=3',
            'latitude' => 8.5352778,
            'longitude' => 126.1213889,
            'reviews' => '3.9 (42)',
        ]);

        Destination::create([
            'types_of_attraction' => 'Sports and Recreational Facilities',
            'name' => 'Panaraga Beach',
            'municipality' => 'Barobo',
            'image' => '/assets/images/Panaraga Beach.jpg',
            'description' => 'Panaraga Beach is known for its picturesque shoreline, lined with coconut trees and soft white sand. This tranquil beach is perfect for sunbathing, picnicking, and beachcombing. The shallow waters and gentle waves make it safe for swimming, even for kids.',
            'image_source' => 'https://www.facebook.com/PanaragaBeachGamut/',
            'latitude' => 8.5487008,
            'longitude' => 126.2375271,
            'reviews' => '4.5 (80)',
        ]);

        Destination::create([
            'types_of_attraction' => 'Industrial Tourism',
            'name' => 'AMPARITAS INTEGRATED NATURE PARK',
            'municipality' => 'HINATUAN',
            'image' => '/assets/images/Amparitas.jpg',
            'description' => 'Amparitas Integrated Nature Park is a sanctuary for both wildlife and nature lovers, located in Hinatuan. This eco-park is home to diverse flora and fauna, offering visitors a chance to experience the beauty of Surigao del Sur’s natural environment. The park features lush forests, freshwater streams, and open spaces perfect for picnics and relaxation.',
            'image_source' => 'https://visithinatuan.com/tourist-assistance-center/',
            'latitude' => 8.383715,
            'longitude' => 126.371475,
            'reviews' => '4.8 (23)',
        ]);

        Destination::create([
            'types_of_attraction' => 'Industrial Tourism',
            'name' => 'ALAMEDA FARM',
            'municipality' => 'SAN AGUSTIN',
            'image' => '/assets/images/ALAMEDA FARM.jpg',
            'description' => 'Nestled in the serene landscapes of San Agustin, Alameda Farm is a charming agricultural retreat that showcases the rural beauty of Surigao del Sur. This farm is known for its fresh produce, lush gardens, and farm-to-table dining experience. Visitors can enjoy a guided tour of the farm, learning about organic farming practices while tasting locally grown fruits and vegetables.',
            'image_source' => 'https://www.facebook.com/photo/?fbid=1074876501097498&set=a.729099155675236',
            'latitude' => 8.7235704,
            'longitude' => 126.1850542,
            'reviews' => '4.3 (262)',
        ]);

        Destination::create([
            'types_of_attraction' => 'Industrial Tourism',
            'name' => 'RP Botanical Garden',
            'municipality' => 'Tagbina',
            'image' => '/assets/images/RP Botanical Garden.jpg',
            'description' => 'A paradise for plant lovers, RP Botanical Garden in Tagbina is a beautifully landscaped garden featuring a wide variety of native and exotic plants. This garden serves as both a conservation area and a relaxation spot, attracting visitors who appreciate horticulture and scenic beauty.',
            'image_source' => 'https://www.facebook.com/photo/?fbid=328024465967463&set=pcb.328024675967442',
            'latitude' => 8.4578,
            'longitude' => 126.1578,
            'reviews' => '4.6 (26)',
        ]);

        Destination::create([
            'types_of_attraction' => 'Customs and Tradition',
            'name' => 'KUBO KAFÉ',
            'municipality' => 'TAGBINA',
            'image' => '/assets/images/KUBO KAFE.jpg',
            'description' => 'For a cozy and relaxing dining experience, Kubo Kafé in Tagbina is a must-visit. This charming café offers a mix of local and international dishes, served in a rustic nipa hut-style setting. The café is known for its warm ambiance, friendly service, and delicious food. Whether you\'re stopping by for a quick coffee or a full meal, Kubo Kafé provides a delightful dining experience in the heart of Tagbina.',
            'image_source' => 'https://www.facebook.com/photo.php?fbid=1022541256561868&set=pb.100064180084132.-2207520000&type=3',
            'latitude' => 8.45,
            'longitude' => 126.1667,
            'reviews' => '4.4 (7)',
        ]);

        Destination::create([
            'types_of_attraction' => 'Health and Wellness',
            'name' => 'MALINAWA COOL SPRING',
            'municipality' => 'CANTILAN',
            'image' => '/assets/images/malinawa-cool-spring.jpg',
            'description' => 'A refreshing natural attraction, Malinawa Cool Spring is a popular destination for those looking to beat the heat. The cool, crystal-clear waters provide a rejuvenating experience, perfect for hot summer days.
Surrounded by lush greenery, the spring offers a peaceful ambiance where visitors can relax and enjoy the beauty of nature. Whether you\'re swimming or simply dipping your feet in the water, Malinawa Cool Spring is a great place to unwind.
',
            'image_source' => 'https://www.tripadvisor.com.ph/Attraction_Review-g2223504-d6354265-Reviews-Malinawa_Cool_Spring-Cantilan_Surigao_del_Sur_Province_Mindanao.html',
            'latitude' => 9.336,
            'longitude' => 125.9774,
            'reviews' => '3.5 (3)',
        ]);
    }
}
