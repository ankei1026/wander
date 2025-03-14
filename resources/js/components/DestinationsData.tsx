const destinationsData = [
    {
        typesOfAttraction: "Nature",
        name: "Enchanted River & Underwater Cave System (HERCUS)",
        municipality: "Hinatuan",
        image: "/assets/images/Enchanted-River.jpg",
        latitude: 8.4588191,
        longitude: 126.3547751,
        Reviews: "4.6 (1, 696)"
    },
    {
        typesOfAttraction: "Nature",
        name: "Lodestone Shores Resort",
        municipality: "Hinatuan",
        image: "/assets/images/Lodestone.jpg",
        latitude: 8.4682,
        longitude: 126.3813,
        Reviews: "4.6 (41)"
    },
    {
        typesOfAttraction: "Nature",
        name: "Rock Island Resort",
        municipality: "Hinatuan",
        latitude: 8.4541486,
        longitude: 126.3668125,
        Reviews: "4.1 (187)"
    },
    {
        typesOfAttraction: "Nature",
        name: "Turtle Island/Vanishing Island",
        municipality: "Barobo",
        latitude: 8.5,
        longitude: 126.12,
        Reviews: "4.9 (45)"
    },
    {
        typesOfAttraction: "Nature",
        name: "Britania Group of Islets",
        municipality: "San Agustin",
        latitude: 8.6871593,
        longitude: 126.1963176,
        Reviews: "4.7 (173)"
    },
    {
        typesOfAttraction: "Nature",
        name: "Japanese Rock Formation",
        municipality: "Cagwait",
        latitude: 8.9108,
        longitude: 126.2954,
        Reviews:"4.0 (22)"
    },
    {
        typesOfAttraction: "Nature",
        name: "Villa Azarcon",
        municipality: "Tago",
        latitude:  8.9719515,
        longitude: 126.1049391,
        Reviews:"3.8 (26)"
    },
    {
        typesOfAttraction: "Nature",
        name: "Green Falls",
        municipality: "Tago",
        latitude: 9.0192,
        longitude: 126.2333,
        Reviews: "4.7 (3)"

    },
    {
        typesOfAttraction: "Nature",
        name: "Lubcon Falls",
        municipality: "Cortes",
        latitude: 9.1940,
        longitude: 126.1700,
        Reviews: "4.3 (7)"
    },
    {
        typesOfAttraction: "Nature",
        name: "Laswitan Lagoon",
        municipality: "Cortes",
        latitude:  9.3121047,
        longitude: 126.1917220,
        Reviews: "4.4 (255)"
    },
    {
        typesOfAttraction: "Nature",
        name: "Magkawas Falls & Green Paradise",
        municipality: "Lanuza",
        latitude: 9.2336,
        longitude: 126.0604,
        Reviews: "4.0 (2)"
    },
    {
        typesOfAttraction: "Nature",
        name: "Lanuza Marine Park & Sanctuary",
        municipality: "Lanuza",
        latitude: 9.2333,
        longitude: 126.0667,
        Reviews: "5.0(2)"
    },
    {
        typesOfAttraction: "Nature",
        name: "Lantaw sa Agsam",
        municipality: "Lanuza",
        latitude: 9.2336,
        longitude: 126.0604,
        Reviews: "4.7 (15)"
    },
    {
        typesOfAttraction: "Nature",
        name: "Flores Cove",
        municipality: "Cantilan",
        latitude: 9.4,
        longitude: 125.95,
        Reviews: "None"
        // Unchange
    },
    {
        typesOfAttraction: "Nature",
        name: "Magroyong Inadjasan Tagbalogo Falls",
        municipality: "San Miguel",
        latitude: 8.95,
        longitude: 126.25,
        Reviews: "None"
        // Unchange

    },
    {
        typesOfAttraction: "Nature",
        name: "Bagyang Malag-ay Falls",
        municipality: "San Miguel",
        latitude: 8.96,
        longitude: 126.26,
        Reviews: "None"
        // Unchange

    },
    {
        typesOfAttraction: "Nature",
        name: "Bulhoon Mandaguhong Falls",
        municipality: "San Miguel",
        latitude: 8.97,
        longitude: 126.27,
        Reviews: "5.0 (4)"
        // Unchange
    },
    {
        typesOfAttraction: "Nature",
        name: "Bao-bao Falls",
        municipality: "Lianga",
        latitude: 8.6853489,
        longitude: 126.1247148,
        Reviews: "4.5 (140)"
    },
    {
        typesOfAttraction: "Nature",
        name: "Calangat Ginha Wall & River",
        municipality: "San Miguel",
        latitude: 8.99,
        longitude: 126.29,
        Reviews: "None"
        // Unchange
    },

    {
        typesOfAttraction: "Nature",
        name: " WATER DAMSAGBAYAN",
        municipality: "SAN MIGUEL SDS",
        latitude: 8.3876,
        longitude: 126.3586,
        Reviews: "None"
        // Unchange

    },
    // {
    //     typesOfAttraction: "Nature",
    //     name: "TINA GREEN LAGOON",
    //     municipality: "SAN MIGUEL SDS",
    //     latitude: 8.635,
    //     longitude: 126.445,
    // },
    // {
    //   typesOfAttraction: "Nature",
    //   name: "UMALAG SEA OF FOG",
    //   municipality: "SAN MIGUEL SDS",
    //   latitude: null,
    //   longitude: null
    // },
    // {
    //     typesOfAttraction: "Nature",
    //     name: "HUBASON ADVENTURE TRAIL",
    //     municipality: "CARMEN",
    //     latitude: 8.7894,
    //     longitude: 126.5447,
    // },
    // {
    //   typesOfAttraction: "Nature",
    //   name: "LIBAS SU SUD HOT & COLD SPRING",
    //   municipality: "SAN MIGUEL SDS",
    //   latitude: null,
    //   longitude: null
    // },
    {
        typesOfAttraction: "Nature",
        name: "MARIHATAG TREE PARK",
        municipality: "MARIHATAG",
        latitude: 8.7830831,
        longitude: 126.3024727,
        Reviews: "4.1 (84)"
    },
    {
        typesOfAttraction: "Nature",
        name: "PANUGMAKAN FALLS",
        municipality: "SAN AGUSTIN",
        latitude: 8.2036,
        longitude: 126.4694,
        Reviews: "None"
        // Unchange
    },
    {
        typesOfAttraction: "Nature",
        name: "SUA",
        municipality: "BAROBO",
        latitude: 8.1453,
        longitude: 126.3392,
        Reviews: "None"
        // Unchange
    },
    {
        typesOfAttraction: "Nature",
        name: "LIBUACAN FALLS",
        municipality: "TAGBINA",
        latitude: 8.4574,
        longitude: 126.1591,
        Reviews: "4.3 (163)"
    },
    // {
    //   typesOfAttraction: "Nature",
    //   name: "HOLM FALLS",
    //   municipality: "TAGBINA",
    //   latitude: null,
    //   "longitude": null
    // },
    {
        typesOfAttraction: "Nature",
        name: "DAP-DAP",
        municipality: "BAROBO",
        latitude: 8.1453,
        longitude: 126.3392,
        Reviews: "None"
        // Unchnage
    },
    {
        typesOfAttraction: "Industrial Tourism",
        name: "AMPARITAS INTEGRATED NATURE PARK",
        municipality: "HINATUAN",
        latitude: 8.3837,
        longitude: 126.3715,
        Reviews: "4.8 (23)"
    },
    {
        typesOfAttraction: "Industrial Tourism",
        name: "ALAMEDA FARM",
        municipality: "SAN AGUSTIN",
        latitude:  8.7235704,
        longitude: 126.1850542,
        Reviews: "4.3 (262)"
    },
    {
        typesOfAttraction: "Industrial Tourism",
        name: "RP Botanical Garden",
        municipality: "Tagbina",
        latitude: 8.4578,
        longitude: 126.1578,
        Reviews: "4.6 (26)"
    },

    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Landong Bay",
        municipality: "Hinatuan",
        latitude: 8.383715,
        longitude: 126.371475,
        Reviews: "None"
        // Unchange
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Harip Ocean Side Beach",
        municipality: "Hinatuan",
        latitude: 8.383715,
        longitude: 126.371475,
        Reviews: "4.5 (125)"
        // Unchange
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Baculin Amazing Sand Bar",
        municipality: "Hinatuan",
        latitude: 8.3837,
        longitude: 126.3715,
        Reviews: "4.4 (114)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Davince Hidden Paradise",
        municipality: "Hinatuan",
        latitude: 8.3837,
        longitude: 126.3715,
        Reviews: "4.5 (97)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Mamaon Sunview Beach",
        municipality: "Hinatuan",
        latitude: 8.383715,
        longitude: 126.371475,
        Reviews: "4.6 (10)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Sibadan Fish Cage",
        municipality: "Hinatuan",
        latitude: 8.3837,
        longitude: 126.3715,
        Reviews: "4.4 (243)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Hinatuan Adventure Park",
        municipality: "Hinatuan",
        latitude: 8.3837,
        longitude: 126.3715,
        Reviews: "4.8 (36)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Bogac Cold Spring & Bito Lagoon",
        municipality: "Barobo",
        latitude: 8.5344202,
        longitude: 126.1234567,
        Reviews: "4.4 (753)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "3A’s Resort",
        municipality: "Barobo",
        latitude: 8.5500,
        longitude: 126.2000,
        Reviews: "4.3 (7)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Licanto Beach Resort",
        municipality: "Barobo",
        latitude: 8.5576117,
        longitude: 126.1193121,
        Reviews: "3.7 (85)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Panaraga Beach",
        municipality: "Barobo",
        latitude:  8.5487008,
        longitude: 126.2375271,
        Reviews: "4.5 (80)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Cagwait Cove",
        municipality: "Cagwait",
        latitude: 8.881,
        longitude: 126.29,
        Reviews: "4.5 (66)"
        // Unchange
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Seapark Resort",
        municipality: "Cagwait",
        latitude: 8.9108,
        longitude: 126.2954,
        Reviews: "4.6 (7)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Lizvil Beach Resort",
        municipality: "Cagwait",
        latitude: 8.9108,
        longitude: 126.2954,
        Reviews: "4.2 (18)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Eliza's Lodging House",
        municipality: "Cagwait",
        latitude:8.9108,
        longitude: 126.2954,
        Reviews: "3.0 (1)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "CocoCay Beach Resort",
        municipality: "Tago",
        latitude: 8.9678,
        longitude: 126.2817,
        Reviews: "4.9 (8)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Lanuza Surfing Paradise",
        municipality: "Lanuza",
        latitude: 9.2333,
        longitude: 126.0667,
        Reviews: "4.2 (19)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Bayod sa Badjang Surfing Paradise",
        municipality: "Lanuza",
        latitude: 9.7578,
        longitude: 126.0528,
        Reviews: "4.3 (4)"

    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Calmares Beach",
        municipality: "Lanuza",
        latitude: 9.2336,
        longitude:126.0604,
        Reviews: "4.7 (3)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Beatriz Resort",
        municipality: "Lanuza",
        latitude: 9.233,
        longitude: 126.083,
        Reviews: "None"
        // Unchange
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Zarraga Beach",
        municipality: "Lanuza",
        latitude: 9.233,
        longitude: 126.083,
        Reviews: "None"
        // Unchange
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Jackie & Cris Beach",
        municipality: "Lanuza",
        latitude: 9.233,
        longitude: 126.083,
        Reviews: "None"
        // Unchange
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Eya-Castillo Resort",
        municipality: "Lanuza",
        latitude: 9.233,
        longitude: 126.083,
        Reviews: "5.0 (1)"
        // Unchange
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Simple Sandy Shore",
        municipality: "Lanuza",
        latitude: 9.233,
        longitude: 126.083,
        Reviews: "None"
        // Unchange
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Tata's Viewdeck",
        municipality: "Lanuza",
        latitude: 9.2333,
        longitude: 126.0667,
        Reviews: "4.5"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Punta Leaf Resort",
        municipality: "Lanuza",
        latitude: 9.2333,
        longitude: 126.0667,
        Reviews: "4.0 (5)"

    },
    // {
    //     typesOfAttraction: "Sports and Recreational Facilities",
    //     name: "Eduardo Ronquillo Beach Resort",
    //     municipality: "Lanuza",
    //     latitude: 9.233,
    //     longitude: 126.083,
    // },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "La Vecchia Spiaggia Glamping",
        municipality: "Cantilan",
        latitude: 9.2667,
        longitude: 125.9667,
        Reviews: "4.7 (27)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Agila White Beach Resort",
        municipality: "Cantilan",
        latitude: 9.3356,
        longitude: 125.9769,
        Reviews: "4.4 (51)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Antonio's Beach Resort",
        municipality: "Cantilan",
        latitude: 9.336,
        longitude: 125.977,
        Reviews: "None"
        // Unchange
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "APRIL ROSE LODGING HOUSE",
        municipality: "Cantilan",
        latitude: 9.336,
        longitude: 125.977,
        Reviews: "4.3 (4)"
        // Unchange
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Buyayo Beach Resort",
        municipality: "Cantilan",
        latitude: 9.3348914,
        longitude: 125.9757016,
        Reviews: "4.6 (11)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Gacub Beach Resort",
        municipality: "Cantilan",
        latitude:  9.3752,
        longitude: 125.9738,
        Reviews: "4.3 (12)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Cedrick Beach Resort",
        municipality: "Cantilan",
        latitude: 9.3414,
        longitude: 125.9728,
        Reviews: "5.0 (1)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "IMMACULATE BEACH RESORT",
        municipality: "Cantilan",
        latitude: 9.2828234,
        longitude: 125.9421877,
        Reviews: "3.9 (24)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "ININJAKAN BEACH CLUB RESORT",
        municipality: "Cantilan",
        latitude: 9.3356,
        longitude: 125.9769,
        Reviews: "4.3 (15)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "JUANA-IRENIA BEACH RESORT",
        municipality: "Cantilan",
        latitude: 8.885,
        longitude: 126.695,
        Reviews: "None"
        // Unchange
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "MAHAYAHAY BEACH",
        municipality: "Cantilan",
        latitude:  9.3757478,
        longitude: 125.9784054,
        Reviews: "4.4 (16)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "MC TABIN'S BEACH RESORT",
        municipality: "Cantilan",
        latitude: 8.895,
        longitude: 126.705,
        Reviews: "None"
        // Unchange
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "SAN PEDRO COUNTRY FARM RESORT & EVENT CENTER, INC.",
        municipality: "Cantilan",
        latitude: 9.3356,
        longitude: 125.9769,
        Reviews: "4.5 (171)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "NESTED BEACH RESORT",
        municipality: "Cantilan",
        latitude: 9.3333,
        longitude: 125.9833,
        Reviews: "4.2 (171)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "SUNRISE BEACH RESORT",
        municipality: "Cantilan",
        latitude: 9.3333,
        longitude: 125.9833,
        Reviews: "5.0 (1)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "VITAMIN SEA BEACH & COTTAGES",
        municipality: "Cantilan",
        latitude: 9.2828234,
        longitude: 125.9421877,
        Reviews: "3.8 (12)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "ROCKGEM TREASURE ISLAND RESORT",
        municipality: "Cantilan",
        latitude: 9.3333,
        longitude: 125.9833,
        Reviews: "3.4 (116)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "OASIS BEACHVIEW RESORT & RESTAURANT",
        municipality: "Carrascal",
        latitude: 9.3690,
        longitude: 125.9480,
        Reviews: "3.8 (38)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "LCA GARDEN RESORT",
        municipality: "Carrascal",
        latitude: 9.3688403,
        longitude: 125.9495398,
        Reviews: "3.4 (29)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "MONKEY BAY BEACH RESORT",
        municipality: "Lingig",
        latitude: 8.0383384,
        longitude: 126.4122956,
        Reviews: "4.4 (27)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: " BEACH RESORTTAGPUPURAN BLUEWATERS",
        municipality: "Lingig",
        latitude: 8.1346,
        longitude: 126.4053,
        Reviews: "4.2 (50)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "PUNTA CANA BEACH RESORT",
        municipality: "Lingig",
        latitude:  7.9863024,
        longitude: 26.4409852,
        Reviews: "4.4 (5,088)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "BAUGO",
        municipality: "Lianga",
        latitude:  8.6053259,
        longitude: 126.0881416,
        Reviews: "4.8 (20)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "GEROMES",
        municipality: "Lianga",
        latitude:  8.5993849,
        longitude: 126.0995157,
        Reviews: "3.8 (24)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "BIG TIMES",
        municipality: "Lianga",
        latitude: 8.6330257,
        longitude: 126.0934926,
        Reviews: "3.9 (180)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "GRAN OLA",
        municipality: "Lianga",
        latitude:  8.6333,
        longitude: 126.0833,
        Reviews: "4.0 (101)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "GY'S BEACH RESORT",
        municipality: "Lianga",
        latitude: 8.97,
        longitude: 126.78,
        Reviews: "None"
        // Unchange
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "SIMPLICIO BEACH RESORT",
        municipality: "LIANGA",
        latitude: 8.6333,
        longitude: 126.1000,
        Reviews: "4.5 (10)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "OCEAN POINT BEACH RESORT",
        municipality: "LIANGA",
        latitude: 8.6333,
        longitude: 126.0833,
        Reviews: "4.3 (57)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "SEA HOI BEACH RESORT",
        municipality: "LIANGA",
        latitude: 8.6333,
        longitude: 126.1000,
        Reviews: "4.0 (10)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "VILLA GREATA BEACH RESORT",
        municipality: "LIANGA",
        latitude: 8.6333,
        longitude: 126.1000,
        Reviews: "2.6 (14)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "ARMAND'S BLUE SKY BEACH RESORT",
        municipality: "LIANGA",
        latitude: 8.6330,
        longitude: 126.0935,
        Reviews: "4.0 (7)"
    },
    // {
    //     typesOfAttraction: "Sports and Recreational Facilities",
    //     name: "MARIA'S BEACH RESORT",
    //     municipality: "LIANGA",
    //     latitude: 9.0,
    //     longitude: "None"
    // },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "QUENCEES BEACH RESORT",
        municipality: "LIANGA",
        latitude: 8.6330,
        longitude: 126.0935,
        Reviews: "4.0 (1)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "JUNMERL BEACH RESORT",
        municipality: "LIANGA",
        latitude: 9.01,
        longitude: 126.82,
        Reviews: "None"
        // Unchange
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "ELDAO BEACH RESORT",
        municipality: "LIANGA",
        latitude: 9.015,
        longitude: 126.825,
        Reviews: "None"
        // Unchange
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "HITOMA BEACH RESORT",
        municipality: "CORTES",
        latitude: 9.09,
        longitude: 126.9,
        Reviews: "None"
        // Unchange
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "CRESTITA BEACH RESORT",
        municipality: "CORTES",
        latitude: 9.2333,
        longitude: 126.1500,
        Reviews: "5,0 (7)"
    },
    {
        typesOfAttraction: "Health and Wellness",
        name: "SILOP COLD SPRING",
        municipality: "LANUZA",
        latitude: 9.757131,
        longitude: 125.513763,
        Reviews: "4.5 (2)"
    },
    {
        typesOfAttraction: "Health and Wellness",
        name: "MALINAWA COOL SPRING",
        municipality: "CANTILAN",
        latitude: 9.3360,
        longitude: 125.9774,
        Reviews: "3.5 (3)"

    },

    // {
    //     typesOfAttraction: "Health and Wellness",
    //     name: "SIAGAO DAMAGAN SPRING",
    //     municipality: "SAN MIGUEL SDS",
    //     latitude: 9.155,
    //     longitude: 126.965,
    // },
    // {
    //     typesOfAttraction: "Health and Wellness",
    //     name: "CASTILLO HOT AND COLD SPRING",
    //     municipality: "SAN MIGUEL SDS",
    //     latitude: 9.16,
    //     longitude: 126.97,
    // },
    {
        typesOfAttraction: "Customs and Tradition",
        name: "KUBO KAFÉ",
        municipality: "TAGBINA",
        latitude: 8.4500,
        longitude: 126.1667,
        Reviews: "4.4 (7)"

    },
    {
        typesOfAttraction: "Customs and Tradition",
        name: "JC2 FOOD HOUSE",
        municipality: "CARRASCAL",
        latitude: 9.3688403,
        longitude: 125.9495398,
        Reviews: "4.4 (65)"
    },
];

export { destinationsData };
