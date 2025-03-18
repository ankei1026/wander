const destinationsData = [
    {
        typesOfAttraction: "Nature",
        name: "Enchanted River & Underwater Cave System (HERCUS)",
        municipality: "Hinatuan",
        image: "/assets/images/Enchanted-River.jpg",
        image_scource: 'https://www.taraletsanywhere.com/wp-content/uploads/2022/11/enchanted-river.jpg',
        latitude: 8.4588191,
        longitude: 126.3547751,
        Reviews: "4.6 (1, 696)"
    },
    {
        typesOfAttraction: "Nature",
        name: "Lodestone Shores Resort",
        municipality: "Hinatuan",
        image: "/assets/images/Lodestone.jpg",
        image_source: 'https://phshirt.com/surigao-del-sur/hinatuan/lodgestone-shores-resort-hinatuan/',
        latitude: 8.4682,
        longitude: 126.3813,
        Reviews: "4.6 (41)"
    },
    {
        typesOfAttraction: "Nature",
        name: "Rock Island Resort",
        municipality: "Hinatuan",
        image: "/assets/images/Rock Island Resort.jpg",
        image_source: "https://www.facebook.com/photo/?fbid=730203215816746&set=a.489741343196269",
        latitude: 8.4541486,
        longitude: 126.3668125,
        Reviews: "4.1 (187)"
    },
    {
        typesOfAttraction: "Nature",
        name: "Turtle Island/Vanishing Island",
        municipality: "Barobo",
        image:'assets/images/Turtle IslandVanishing Island.jpg',
        image_source:'https://www.facebook.com/photo/?fbid=831462447535255&set=pb.100063633473038.-2207520000',
        latitude: 8.5,
        longitude: 126.12,
        Reviews: "4.9 (45)"
    },
    {
        typesOfAttraction: "Nature",
        name: "Britania Group of Islets",
        municipality: "San Agustin",
        image:'assets/images/Britania Group of Islets.jpg',
        image_source:'https://ph.pinterest.com/pin/331155378861674257/',
        latitude: 8.6871593,
        longitude: 126.1963176,
        Reviews: "4.7 (173)"
    },
    {
        typesOfAttraction: "Nature",
        name: "Japanese Rock Formation",
        municipality: "Cagwait",
        image:'assets/images/Japanese Rock Formationjpg.jpg',
        image_source:'https://www.google.com/search?q=Japanese+Rock+Formation+cagwait&rlz=1C1KNTJ_enPH1033PH1033&oq=Japanese+Rock+Formation+cagwait&gs_lcrp=EgZjaHJvbWUyBggAEEUYOTIGCAEQRRhAMgYIAhAjGCcyBwgDEAAY7wUyCggEEAAYgAQYogQyCggFEAAYgAQYogQyCggGEAAYgAQYogQyCggHEAAYgAQYogTSAQg5OTUyajBqOagCALACAQ&sourceid=chrome&ie=UTF-8#lpg=cid:CgIgAQ%3D%3D,ik:CAoSF0NJSE0wb2dLRUlDQWdJQ3B5Y0hsMlFF',
        latitude: 8.9108,
        longitude: 126.2954,
        Reviews:"4.0 (22)"
    },
    {
        typesOfAttraction: "Nature",
        name: "Villa Azarcon",
        image:'assets/images/Villa Azarcon.jpg',
        image_source:'https://www.facebook.com/photo/?fbid=324661826124378&set=a.324661786124382',
        municipality: "Tago",
        latitude:  8.9719515,
        longitude: 126.1049391,
        Reviews:"3.8 (26)"
    },
    {
        typesOfAttraction: "Nature",
        name: "Green Falls",
        image:'assets/images/Green Falls.jpg',
        image_source:'https://www.facebook.com/photo/?fbid=3791990414224648&set=pb.100063629988364.-2207520000',
        municipality: "Tago",
        latitude: 9.0192,
        longitude: 126.2333,
        Reviews: "4.7 (3)"

    },
    {
        typesOfAttraction: "Nature",
        name: "Lubcon Falls",
        image:'assets/images/Lubcon Falls.jpg',
        image_source:'https://www.facebook.com/photo.php?fbid=1154737574565758&id=114983288541197&set=a.159361540770038&locale=et_EE',
        municipality: "Cortes",
        latitude: 9.1940,
        longitude: 126.1700,
        Reviews: "4.3 (7)"
    },
    {
        typesOfAttraction: "Nature",
        name: "Laswitan Lagoon",
        municipality: "Cortes",
        image:'assets/images/Laswitan Lagoon.jpg',
        image_source:'https://steemit.com/appics/@jemmanuel/appics-v1-appics-im-94245',
        latitude:  9.3121047,
        longitude: 126.1917220,
        Reviews: "4.4 (255)"
    },
    {
        typesOfAttraction: "Nature",
        name: "Magkawas Falls & Green Paradise",
        municipality: "Lanuza",
        image:'assets/images/Magkawas Falls & Green Paradise.jpg',
        image_source:'https://www.google.com/search?q=Magkawas+Falls+%26+Green+Paradise&rlz=1C1KNTJ_enPH1033PH1033&oq=Magkawas+Falls+%26+Green+Paradise&gs_lcrp=EgZjaHJvbWUqBggAEEUYOzIGCAAQRRg7MgYIARBFGEAyCggCEAAYgAQYogQyCggDEAAYgAQYogQyCggEEAAYgAQYogQyBwgFEAAY7wUyBwgGEAAY7wXSAQc0MjNqMGo0qAIAsAIA&sourceid=chrome&ie=UTF-8&lqi=Ch9NYWdrYXdhcyBGYWxscyAmIEdyZWVuIFBhcmFkaXNlWiEiH21hZ2thd2FzIGZhbGxzICYgZ3JlZW4gcGFyYWRpc2WSARJ0b3VyaXN0X2F0dHJhY3Rpb26qAW0QASojIh9tYWdrYXdhcyBmYWxscyAmIGdyZWVuIHBhcmFkaXNlKAAyHxABIhul7ZUsszbp-i-V3vsfM4fHQmzCtKnTXF5VD8IyIxACIh9tYWdrYXdhcyBmYWxscyAmIGdyZWVuIHBhcmFkaXNl#rlimm=11882150448413651432&lpg=cid:CgIgAQ%3D%3D,ik:CAoSFkNJSE0wb2dLRUlDQWdJRGpoYlhDT1E%3D',
        latitude: 9.2336,
        longitude: 126.0604,
        Reviews: "4.0 (2)"
    },
    {
        typesOfAttraction: "Nature",
        name: "Lanuza Marine Park & Sanctuary",
        municipality: "Lanuza",
        image:'assets/images/Lanuza Marine Park & Sanctuary.JPG',
        image_source:'https://brunoandhancock.blogspot.com/2014/07/sanctuary-cafe-national-road-lanuza.html',
        latitude: 9.2333,
        longitude: 126.0667,
        Reviews: "5.0(2)"
    },
    {
        typesOfAttraction: "Nature",
        name: "Lantaw sa Agsam",
        municipality: "Lanuza",
        image:'assets/images/Lantaw sa Agsam.jpg',
        image_source:'https://www.facebook.com/photo.php?fbid=559554320400118&set=pb.100090366638102.-2207520000&type=3&locale=tl_PH',
        latitude: 9.2336,
        longitude: 126.0604,
        Reviews: "4.7 (15)"
    },
    {
        typesOfAttraction: "Nature",
        name: "Libtong Cove",
        municipality: "Cantilan",
        image:'assets/images/LIBTONG COVE.jpg',
        image_source:'https://libtongcoveinsurigaodelsur.wordpress.com/2017/10/05/the-splendid-libtong-cove-in-cantilan-surigao-del-sur/',
        latitude: 9.4,
        longitude: 125.95,
        Reviews: "None"
        // Unchange
    },
    {
        typesOfAttraction: "Nature",
        name: "Magroyong Inadjasan Tagbalogo Falls",
        municipality: "San Miguel",
        image:'assets/images/Magroyong Inadjasan Tagbalogo Falls.jpg',
        image_source:'https://www.facebook.com/tourism.san.miguel.sds/posts/tagbalogo-falls-of-sitio-inadan-brgy-magroyong-san-miguel-sds-potentialtouristat/118741940509926/',
        latitude: 8.95,
        longitude: 126.25,
        Reviews: "None"
        // Unchange

    },
    {
        typesOfAttraction: "Nature",
        name: "Bagyang Malag-ay Falls",
        municipality: "San Miguel",
        image:'assets/images/Bagyang Malag-ay Falls.jpg',
        image_source:'https://www.facebook.com/p/Brg-Bagyang-San-Miguel-Surigao-del-sur-100063958068382/',
        latitude: 8.96,
        longitude: 126.26,
        Reviews: "None"
        // Unchange

    },
    {
        typesOfAttraction: "Nature",
        name: "Bulhoon Mandaguhong Falls",
        municipality: "San Miguel",
        image:'assets/images/Bulhoon Mandaguhong Falls.jpg',
        image_source:'https://www.google.com/search?q=Bulhoon+Mandaguhong+Falls&rlz=1C1KNTJ_enPH1033PH1033&oq=Bulhoon+Mandaguhong+Falls&gs_lcrp=EgZjaHJvbWUyBggAEEUYOTIKCAEQABiABBiiBDIKCAIQABiABBiiBDIHCAMQABjvBTIKCAQQABiABBiiBDIKCAUQABiiBBiJBdIBBzkwM2owajSoAgCwAgA&sourceid=chrome&ie=UTF-8&lqi=ChlCdWxob29uIE1hbmRhZ3Vob25nIEZhbGxzSJ6385iTu4CACFolEAAQARACGAEYAiIZYnVsaG9vbiBtYW5kYWd1aG9uZyBmYWxsc5IBEnRvdXJpc3RfYXR0cmFjdGlvbg#rlimm=2848920829812494626&lpg=cid:CgIgAQ%3D%3D,ik:CAoSLEFGMVFpcFB6QTVEQ0dTa3RIbWZjRjJId01pVkdvUkdvWXpKOFQzeEdXM0I4',
        latitude: 8.97,
        longitude: 126.27,
        Reviews: "5.0 (4)"
        // Unchange
    },
    {
        typesOfAttraction: "Nature",
        name: "Bao-bao Falls",
        municipality: "Lianga",
        image:'assets/images/Bao-bao Falls.jpg',
        image_source:'https://www.facebook.com/lakwatserongengineer/posts/the-majestic-baobao-fallsbao-bao-falls-is-clear-cold-waterfalls-coming-from-the-/2914932068724907/',
        latitude: 8.6853489,
        longitude: 126.1247148,
        Reviews: "4.5 (140)"
    },
    {
        typesOfAttraction: "Nature",
        name: "Calangat Ginha Wall & River",
        municipality: "San Miguel",
        image:'assets/images/',
        image_source:'',
        latitude: 8.99,
        longitude: 126.29,
        Reviews: "None"
        // Unchange
    },

    {
        typesOfAttraction: "Nature",
        name: " WATER DAMSAGBAYAN",
        municipality: "SAN MIGUEL SDS",
        image:'assets/images/',
        image_source:'',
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
        image:'assets/images/MARIHATAG TREE PARK.jpg',
        image_source:'https://www.google.com/search?sca_esv=be767dfdc0ef2ce8&rlz=1C1KNTJ_enPH1033PH1033&sxsrf=AHTn8zocf0CeX8BWKarE7YGSA2j0EOuDsQ:1742122424278&q=marihatag+tree+park&source=lnms&fbs=ABzOT_A-D3gqhGpKey3m541in_a4-t4URWrERi6HETKASIyzIMTUyF1MxicjFdT2NGGCgRbTReh9nv_FWI6Q6qnIEvAbeVwOMU1-gNa5JePA_qNDjrAvCq2bAeJin60-Qh_WS1BpieINX_0Tp40FQ73Pei79AoKt3bzovIAT7FU3svJGScc3vM_Jxm7RwFkgXvzyKC8hrK6dTKoveetKnWFVJ08cuVp0Of3e2FQ5OT53oc1CC039lWI&sa=X&ved=2ahUKEwjhkoTit46MAxV7h68BHU0kKV0Q0pQJegQIFBAB&biw=1600&bih=811&dpr=1#lpg=cid:CgIgAQ%3D%3D,ik:CAoSF0NJSE0wb2dLRUlDQWdJQzRpcC1YcFFF',
        latitude: 8.7830831,
        longitude: 126.3024727,
        Reviews: "4.1 (84)"
    },
    {
        typesOfAttraction: "Nature",
        name: "PANUGMAKAN FALLS",
        municipality: "SAN AGUSTIN",
        image:'assets/images/PANUGMAKAN FALLS.jpg',
        image_source:'https://lgusanagustin.com/other-tourism-destinations/',
        latitude: 8.2036,
        longitude: 126.4694,
        Reviews: "None"
        // Unchange
    },
    {
        typesOfAttraction: "Nature",
        name: "SUA",
        municipality: "BAROBO",
        image:'assets/images/',
        image_source:'',
        latitude: 8.1453,
        longitude: 126.3392,
        Reviews: "None"
        // Unchange
    },
    {
        typesOfAttraction: "Nature",
        name: "LIBUACAN FALLS",
        municipality: "TAGBINA",
        image:'assets/images/LIBUACAN FALLS.jpg',
        image_source:'https://www.tripadvisor.com.ph/Attraction_Review-g9727869-d9721772-Reviews-Libuacan_Cold_Spring-Tagbina_Surigao_del_Sur_Province_Mindanao.html#/media/9721772/?albumid=-160&type=ALL_INCLUDING_RESTRICTED&category=-160',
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
        image:'assets/images/',
        image_source:'',
        latitude: 8.1453,
        longitude: 126.3392,
        Reviews: "None"
        // Unchnage
    },
    {
        typesOfAttraction: "Industrial Tourism",
        name: "AMPARITAS INTEGRATED NATURE PARK",
        municipality: "HINATUAN",
        image:'assets/images/AMPARITAS INTEGRATED NATURE PARK.jpg',
        image_source:'https://www.google.com/search?q=AMPARITAS+INTEGRATED+NATURE+PARK&rlz=1C1KNTJ_enPH1033PH1033&oq=AMPARITAS+INTEGRATED+NATURE+PARK&gs_lcrp=EgZjaHJvbWUqBggAEEUYOzIGCAAQRRg7MgYIARBFGEAyCggCEAAYogQYiQUyCggDEAAYgAQYogQyCggEEAAYgAQYogQyCggFEAAYgAQYogTSAQgyMjc0ajBqOagCALACAQ&sourceid=chrome&ie=UTF-8#lpg=cid:CgIgAQ%3D%3D,ik:CAoSK0FGMVFpcE9tS3lacDc1YXVXN240RzRuSHFJSV8yRUdJQ3dzQVFRV1lvSzg%3D',
        latitude: 8.3837,
        longitude: 126.3715,
        Reviews: "4.8 (23)"
    },
    {
        typesOfAttraction: "Industrial Tourism",
        name: "ALAMEDA FARM",
        municipality: "SAN AGUSTIN",
        image:'assets/images/ALAMEDA FARM.jpg',
        image_source:'https://www.facebook.com/photo/?fbid=1074876501097498&set=a.729099155675236',
        latitude:  8.7235704,
        longitude: 126.1850542,
        Reviews: "4.3 (262)"
    },
    {
        typesOfAttraction: "Industrial Tourism",
        name: "RP Botanical Garden",
        municipality: "Tagbina",
        image:'assets/images/RP Botanical Garden.jpg',
        image_source:'https://www.facebook.com/photo/?fbid=328024465967463&set=pcb.328024675967442',
        latitude: 8.4578,
        longitude: 126.1578,
        Reviews: "4.6 (26)"
    },

    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Landong Bay",
        municipality: "Hinatuan",
        image:'assets/images/',
        image_source:'',
        latitude: 8.383715,
        longitude: 126.371475,
        Reviews: "None"
        // Unchange
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Harip Ocean Side Beach",
        municipality: "Hinatuan",
        image:'assets/images/Harip Ocean Side Beach.jpg',
        image_source:'https://www.facebook.com/photo.php?fbid=507462671399340&set=pb.100064068343021.-2207520000&type=3',
        latitude: 8.383715,
        longitude: 126.371475,
        Reviews: "4.5 (125)"
        // Unchange
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Baculin Amazing Sand Bar",
        image:'assets/images/Baculin Amazing Sand Bar.jpg',
        image_source:'https://www.facebook.com/photo/?fbid=677133794569597&set=pcb.677133921236251&locale=it_IT',
        municipality: "Hinatuan",
        latitude: 8.3837,
        longitude: 126.3715,
        Reviews: "4.4 (114)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Davince Hidden Paradise",
        municipality: "Hinatuan",
        image:'assets/images/Davince Hidden Paradise.jpg',
        image_source:'https://www.facebook.com/DAVINCEHP/photos',
        latitude: 8.3837,
        longitude: 126.3715,
        Reviews: "4.5 (97)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Mamaon Sunview Beach",
        municipality: "Hinatuan",
        image:'assets/images/Mamaon Sunview Beach.jpg',
        image_source:'https://www.facebook.com/photo.php?fbid=631862708963195&set=pb.100064184135621.-2207520000&type=3',
        latitude: 8.383715,
        longitude: 126.371475,
        Reviews: "4.6 (10)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Sibadan Fish Cage",
        municipality: "Hinatuan",
        image:'assets/images/Sibadan Fish Cage.jpg',
        image_source:'https://www.google.com/search?sca_esv=ed9d3596700ef35f&rlz=1C1KNTJ_enPH1033PH1033&sxsrf=AHTn8zopmeG8fIiVLeijXnrvjmmQeuiG1g:1742124629687&q=Sibadan+Fish+Cage&source=lnms&fbs=ABzOT_DnPN66xNYYiVBYF80MNa9-WXlx6-Gn4F9E0LjJnsdErY6d3lM7N6bLR2WFHEj4oQND2qRHXXgQLuA5kjF0nzjT8d5RFgWYyaERAJXU_bo6-kXaF10LYrKfHQnTSxD9xCyZFRxsx8oK90gLqMMgfHtiELiSH5SsMQSuY8V24ypramNVW11uLyLi7egslFFktA_qb7Z1zpE4ohET2EomlhmQzjbm1wFCLyxdsL6Z_FKCZF-x69s&sa=X&ved=2ahUKEwiZx9P9v46MAxUus1YBHf3_GbMQ0pQJegQIFBAB&biw=1600&bih=811&dpr=1#lpg=cid:CgIgAQ%3D%3D,ik:CAoSLEFGMVFpcE1nMHZoemJvY1puMXdic2lkN2VvY09LQTFJUEU1VW9UX2I2R2w4',
        latitude: 8.3837,
        longitude: 126.3715,
        Reviews: "4.4 (243)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Hinatuan Adventure Park",
        municipality: "Hinatuan",
        image:'assets/images/Hinatuan adventure park .jpg',
        image_source:'https://www.tripadvisor.com.ph/Attraction_Review-g2223522-d24144519-Reviews-Hinatuan_Adventure_Park-Hinatuan_Surigao_del_Sur_Province_Mindanao.html#/media/24144519/618120268:p/?albumid=-160&type=0&category=-160',
        latitude: 8.3837,
        longitude: 126.3715,
        Reviews: "4.8 (36)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Bogac Cold Spring & Bito Lagoon",
        municipality: "Barobo",
        image: '/assets/images/bogac.jpg',
        image_source: 'https://x.com/thechrisbacolod/status/1278250888755175429/photo/3',
        latitude: 8.5344202,
        longitude: 126.1234567,
        Reviews: "4.4 (753)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "3A’s Resort",
        municipality: "Barobo",
        image: '/assets/images/3as resort .jpg',
        image_source: 'http://facebook.com/profile.php?id=100064120390715',
        latitude: 8.5500,
        longitude: 126.2000,
        Reviews: "4.3 (7)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Don Chenlie Beach Resort",
        municipality: "Barobo",
        image:'/assets/images/Don Chenlie Beach Resort.jpg',
        image_source:'https://www.facebook.com/photo.php?fbid=133630829606478&set=pb.100088786856498.-2207520000&type=3',
        latitude: 8.5352778,
        longitude: 126.1213889,
        Reviews: "3.9 (42)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Panaraga Beach",
        municipality: "Barobo",
        image:'/assets/images/panaraga beach.jpg',
        image_source:'https://www.facebook.com/PanaragaBeachGamut/',
        latitude:  8.5487008,
        longitude: 126.2375271,
        Reviews: "4.5 (80)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Cagwait Cove",
        municipality: "Cagwait",
        image:'assets/images/CagwaitWhiteBeach.jpg',
        image_source:'https://en.wikipedia.org/wiki/Cagwait#/media/File:Cagwait_White_Beach.jpg',
        latitude: 8.881,
        longitude: 126.29,
        Reviews: "4.5 (66)"
        // Unchange
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "SeaPark Fishpen & Resort ",
        municipality: "Cagwait",
        image:'assets/images/SeaPark Fishpen & Resort .jpg',
        image_source:'https://www.google.com/search?q=Seapark+Resort&rlz=1C1KNTJ_enPH1033PH1033&oq=Seapark+Resort&gs_lcrp=EgZjaHJvbWUyBggAEEUYOTIGCAEQIxgnMgcIAhAAGIAEMggIAxAAGBYYHjIICAQQABgWGB4yCggFEAAYChgWGB4yBggGEEUYPDIGCAcQRRg80gEHMjk0ajBqNKgCALACAA&sourceid=chrome&ie=UTF-8#lpg=cid:CgIgAQ%3D%3D,ik:CAoSLEFGMVFpcE4yeHpjUmY5N3loWURLQkRuemwtTUV4MnBHVTc5cVVyVEVVcE5r',
        latitude: 8.9108,
        longitude: 126.2954,
        Reviews: "4.6 (7)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Lizvil Beach Resort",
        municipality: "Cagwait",
        image:'assets/images/Lizvil Beach Resort.jpg',
        image_source:'https://www.facebook.com/photo?fbid=903721041759548&set=pcb.903721781759474',
        latitude: 8.9108,
        longitude: 126.2954,
        Reviews: "4.2 (18)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Eliza's Lodging House",
        municipality: "Cagwait",
        image:'assets/images/Elizas Lodging House.jpg',
        image_source:'https://www.facebook.com/eliza.lodginghouse/photos/pb.100064051929941.-2207520000/1021219727896422/?type=3',
        latitude:8.9108,
        longitude: 126.2954,
        Reviews: "3.0 (1)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "CocoCay Beach Resort",
        municipality: "Tago",
        image:'assets/images/CocoCay Beach Resort.jpg',
        image_source:'https://www.facebook.com/photo.php?fbid=1092244426278289&set=pb.100064782259557.-2207520000&type=3',
        latitude: 8.9678,
        longitude: 126.2817,
        Reviews: "4.9 (8)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Lanuza Surfing Paradise",
        municipality: "Lanuza",
        image:'assets/images/Lanuza Surfing Paradise.webp',
        image_source:'https://www.google.com/search?sca_esv=c4814c8ed9710a8a&rlz=1C1KNTJ_enPH1033PH1033&sxsrf=AHTn8zqiIWpn6mLDUHvVFf7zRI9k3xhsyQ:1742126474640&q=lanuza+surigao+del+sur+Lanuza+Surfing+Paradise&uds=ABqPDvztZD_Nu18FR6tNPw2cK_RR9Vr91xAgBlmI-XBXTHfZbMz_LL2Lyj8BsO_nFnT9lpmstIuuBB_qNPUJbk-Q2vza-U6Ur1NsG9r93dgEs3kwqUfzqsiK6ng2tWXw7mLQq10uY4-1sbro2uN47pALUACZ7UeoK8lZmSy54-S5vsdDWXkgTbg&udm=2&sa=X&ved=2ahUKEwjp2rLtxo6MAxW9dfUHHTdDBsQQxKsJegQIDRAB&ictx=0&biw=1600&bih=811&dpr=1#vhid=oTDjlHC6uAuLFM&vssid=mosaic',
        latitude: 9.2333,
        longitude: 126.0667,
        Reviews: "4.2 (19)"
    },
    // {
    //     typesOfAttraction: "Sports and Recreational Facilities",
    //     name: "Bayod sa Badjang Surfing Paradise",
    //     municipality: "Lanuza",
    //     latitude: 9.7578,
    //     longitude: 126.0528,
    //     Reviews: "4.3 (4)"

    // },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Calmares Beach",
        municipality: "Lanuza",
        image:'assets/images/Calmares Beach.jpg',
        image_source:'https://www.facebook.com/photo.php?fbid=448235247321591&set=pb.100064053574866.-2207520000&type=3',
        latitude: 9.2336,
        longitude:126.0604,
        Reviews: "4.7 (3)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Beatriz Resort",
        municipality: "Lanuza",
        image:'assets/images/',
        image_source:'',
        latitude: 9.233,
        longitude: 126.083,
        Reviews: "None"
        // Unchange
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Zarraga Beach",
        municipality: "Lanuza",
        image:'assets/images/',
        image_source:'',
        latitude: 9.233,
        longitude: 126.083,
        Reviews: "None"
        // Unchange
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Jackie & Cris Beach",
        municipality: "Lanuza",
        image:'assets/images/Jackie and Cris Beach.jpg',
        image_source:'https://www.facebook.com/photo/?fbid=2614346648752184&set=a.127220997464774',
        latitude: 9.233,
        longitude: 126.083,
        Reviews: "None"
        // Unchange
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Eya-Castillo Resort",
        municipality: "Lanuza",
        image:'assets/images/',
        image_source:'',
        latitude: 9.233,
        longitude: 126.083,
        Reviews: "5.0 (1)"
        // Unchange
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Simple Sandy Shore",
        municipality: "Lanuza",
        image:'assets/images/',
        image_source:'',
        latitude: 9.233,
        longitude: 126.083,
        Reviews: "None"
        // Unchange
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Tata's Viewdeck",
        municipality: "Lanuza",
        image:'assets/images/Tatas Viewdeck.jpg',
        image_source:'https://www.facebook.com/search/top/?q=Tata%27s%20Viewdeck',
        latitude: 9.2333,
        longitude: 126.0667,
        Reviews: "4.5"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Punta Leaf Resort",
        municipality: "Lanuza",
        image:'assets/images/',
        image_source:'',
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
        image:'assets/images/La Vecchia Spiaggia Glamping (2).jpg',
        image_source:'https://www.google.com/search?sca_esv=9219933314578648&sxsrf=AHTn8zpwxWzyi1OHU9wW7UR-Sjo7NS94Pw:1739199012822&q=la+vecchia+spiaggia+photos&source=lnms&fbs=ABzOT_BF2BQKolEz0Jz2KKb_4ZjDZ8R99aiy1vHXPUvKlMD_owXJuSJp1BvNBFRzUG6jPnTvNFFUoeYFdMiaSwCqPxU8-nbkpCjsY02OW7tYeKaWx-ZdzXzKRzsYkctmPeLChdvXwirDachgFd9lfsuTfEJrPWI7RYbuX61FBB__0SPres_rXCAsnPP5hs2mtd7tdrJcpNn7-NdOBlm_PgIWp6XvL2WKXYs6KXyBMyCm13GinEvIEGE&sa=X&ved=2ahUKEwjqhumarbmLAxWClFYBHQMJGF8Q0pQJegQIExAB&biw=396&bih=786&dpr=2.73#ebo=0',
        latitude: 9.2667,
        longitude: 125.9667,
        Reviews: "4.7 (27)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Agila White Beach Resort",
        municipality: "Cantilan",
        image: '/assets/images/Agila White Beach Resort.jpg',
        image_source: 'https://www.google.com/search?gs_ssp=eJzj4tVP1zc0zElLSqk0y64yYLRSNagwNjYwTrE0NjQ0NE5NNksxtzKosEhMM7U0TzO0TDM0SjJLNfCSSEzPzElUKM_ILElVSEpNTM5QKEotzi8qAQCdBBha&q=agila+white+beach+resort&oq=&gs_lcrp=EgZjaHJvbWUqGwgAEC4YJxivARjHARi6Ahi7AhjqAhiMBBiOBTIbCAAQLhgnGK8BGMcBGLoCGLsCGOoCGIwEGI4FMgwIARAjGCcY6gIYjAQyDAgCECMYJxjqAhiMBDIMCAMQIxgnGOoCGIwEMgwIBBAjGCcY6gIYjAQyDAgFECMYJxjqAhiMBDIMCAYQIxgnGOoCGIwEMgwIBxAjGCcY6gIYjAQyEggIEC4YJxjHARjqAhjRAxiMBDIMCAkQIxgnGOoCGIwEMgwIChAjGCcY6gIYjAQyDAgLECMYJxjqAhiMBDIMCAwQIxgnGOoCGIwEMgwIDRAjGCcY6gIYjAQyDAgOECMYJxjqAhiMBNIBBi0xajBqOagCD7ACAQ&client=ms-android-huawei-rev1&sourceid=chrome-mobile&ie=UTF-8#ebo=0 ',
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
        image:'assets/images/April Rose Lodging House.jpg',
        image_source: 'https://www.google.com/search?sca_esv=aa4709d8f74669be&sxsrf=AHTn8zoPbtnCSDO6QP56CsqbECOUhdv7rg:1739203136905&q=april+rose+lodging+house+cantilan&uds=ABqPDvwHIZ6C9tEbHErCIQOGtZp0BZ_o31aDzkCzmSh1vXdlwjJnS4hi0GGeD-ZTjhzzpm6prXSOe2YlUWE57Ne2DdIc1EoDfMnL5X4h58DAb16ZPL4lp2XKB__3hh74mfUeyWITiZNSfXaaNu4mYDeH2wPihIwB_C0mwJok1gvbp2UkQ0UPFhKGfSIHmY9cXGVzUQmppF0engwuVgaJOunjIEc2iy8d2tg81QTD6klffjf_0c5YgQQcjf1Qr_vuT6a-E5F-Dt5iCAwAytm9AtcGFBVL2qpfMiSnREvPsDeutjcfu-OFwlqYVbfW9Fv4v2EIdBu7TMWWcnXUeYLFiprDAAr-H7vcsRMBg2lV4m5U6motxXidTdIodk54jhBD71dt5nrMY0M3&si=APYL9bspescNnT_dJc-tbSluK8caWV1-R1h6e4G3A0_Z9C3rNm-Yd1sFi4PU4xv7Aem1ytKIxYM0Gm7lowuMnEI61JLHLw7pXxE3sVCf2M4RR9lp_1hp6pc63bD_u4OK_oH6f3vN7ru8&sa=X&ved=2ahUKEwjGlqvJvLmLAxVek1YBHXgROBAQk8gLegQIGBAB&ictx=1&biw=396&bih=730&dpr=2.73#ebo=0',
        latitude: 9.336,
        longitude: 125.977,
        Reviews: "4.3 (4)"
        // Unchange
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Buyayo Beach Resort",
        municipality: "Cantilan",
        image:'assets/images/Buyayo Beach Resort.jpg',
        image_source:'https://www.google.com/search?sca_esv=aa4709d8f74669be&sxsrf=AHTn8zrvVZCql_zigsRYkjd3DTq4gpRR9w:1739206763139&q=buyayao+beach+resort+cantilan+surigao+del+sur&source=lnms&fbs=ABzOT_DnPN66xNYYiVBYF80MNa9-sQi9rm73-sjQ_mHDoWVwrqH_WiEf0n1GV4y1E_REuGJIjoVxUNvkpx0-XLVTK5FFO2e5HAMxyfy6g5CjFjyh-9pwCHqx-meCXVwT5RQeYKyl874laeBmoBWzZACElpNE6q39b_XZZWz8LMkdQuof_IQI04Z3uznTdD5OURq_NjYjVwmGJgMRj5qu9aaIbasfAm4zny2OxY4UEQesyKrzsQusBGg&sa=X&ved=2ahUKEwiI-7qKyrmLAxWFsVYBHcMzAhoQ0pQJegQIEBAB&biw=396&bih=730&dpr=2.73#ebo=0',
        latitude: 9.3348914,
        longitude: 125.9757016,
        Reviews: "4.6 (11)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Gacub Beach Resort",
        municipality: "Cantilan",
        image:'assets/images/Gacub Beach Resort.jpg',
        image_source:'https://lh3.googleusercontent.com/p/AF1QipNt52kaRepPWTYqYV54FMMlinht6ZsDoksEZrU=s1460-w792-h1460 ',
        latitude:  9.3752,
        longitude: 125.9738,
        Reviews: "4.3 (12)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "Cedrick Beach Resort",
        municipality: "Cantilan",
        image:'assets/images/Cedrick Beach Resort.jpeg',
        image_source:'https://images.app.goo.gl/hGqZJcvBvvwkPzxq7 ',
        latitude: 9.3414,
        longitude: 125.9728,
        Reviews: "5.0 (1)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "IMMACULATE BEACH RESORT",
        municipality: "Cantilan",
        image:'assets/images/Immaculate Beach Resort.jpeg',
        image_source:'https://www.google.com/search?gs_ssp=eJzj4tVP1zc0zElLSqk0y64yYLRSNagwNjYwTrE0NjQ0NE5NNksxtzKosEhMM7U0TzO0TDM0SjJLNfCSSEzPzElUKM_ILElVSEpNTM5QKEotzi8qAQCdBBha&q=agila+white+beach+resort&oq=&gs_lcrp=EgZjaHJvbWUqGwgAEC4YJxivARjHARi6Ahi7AhjqAhiMBBiOBTIbCAAQLhgnGK8BGMcBGLoCGLsCGOoCGIwEGI4FMgwIARAjGCcY6gIYjAQyDAgCECMYJxjqAhiMBDIMCAMQIxgnGOoCGIwEMgwIBBAjGCcY6gIYjAQyDAgFECMYJxjqAhiMBDIMCAYQIxgnGOoCGIwEMgwIBxAjGCcY6gIYjAQyEggIEC4YJxjHARjqAhjRAxiMBDIMCAkQIxgnGOoCGIwEMgwIChAjGCcY6gIYjAQyDAgLECMYJxjqAhiMBDIMCAwQIxgnGOoCGIwEMgwIDRAjGCcY6gIYjAQyDAgOECMYJxjqAhiMBNIBBi0xajBqOagCD7ACAQ&client=ms-android-huawei-rev1&sourceid=chrome-mobile&ie=UTF-8#ebo=0 ',
        latitude: 9.2828234,
        longitude: 125.9421877,
        Reviews: "3.9 (24)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "ININJAKAN BEACH CLUB RESORT",
        municipality: "Cantilan",
        image:'assets/images/Ininjakan Beach Resort.jpeg',
        image_source:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7ZeGVdBigdVxDgZS323kmp3wFMFIx4dpySSfuBf69ja3z2K0YpkFrzHLR&s=10 ',
        latitude: 9.3356,
        longitude: 125.9769,
        Reviews: "4.3 (15)"
    },
    // {
    //     typesOfAttraction: "Sports and Recreational Facilities",
    //     name: "JUANA-IRENIA BEACH RESORT",
    //     municipality: "Cantilan",
    //     latitude: 8.885,
    //     longitude: 126.695,
    //     Reviews: "None"
    //     // Unchange
    // },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "MAHAYAHAY BEACH",
        municipality: "Cantilan",
        image:'/assets/images/Mahayahay Beach.jpeg',
        image_source:'https://www.google.com/search?sca_esv=9219933314578648&q=Mahayahay+Beach-+Cantilan&source=lnms&fbs=ABzOT_CpGl4iTifXrR0wiRhoFvN4v7wuSRqVqrHJFGFa8L3BEycyXdOOTssBahpSDGLeDSFTG9Hya7k3zlg5sQun61GTqpBlGcXp4_n1p94iz9tUWs6c3e58SWac59n6ezQrBFa_sbPdtKperDTQ38IVOT0UPpU-JljkhIYhNoOq9MwgqnV8z4fPcDYuNsN4EVShLqF9Wt58S1g0bnf59UZtdz52VL-gkxBF6j3lyf3Xc8SxIDGo7bc&sa=X&ved=2ahUKEwjX18jsuLmLAxXpr1YBHXSnLQsQ0pQJegQIIRAB&biw=424&bih=784&dpr=2.55#ebo=0 ',
        latitude: 9.3757478,
        longitude: 125.9784054,
        Reviews: "4.4 (16)"
    },
    // {
    //     typesOfAttraction: "Sports and Recreational Facilities",
    //     name: "MC TABIN'S BEACH RESORT",
    //     municipality: "Cantilan",
    //     latitude: 8.895,
    //     longitude: 126.705,
    //     Reviews: "None"
    //     // Unchange
    // },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "SAN PEDRO COUNTRY FARM RESORT & EVENT CENTER, INC.",
        municipality: "Cantilan",
        image:'/assets/images/San Pedro Country Farm Resort and Event Center Inc.jpeg',
        image_source: 'https//www.google.com/search?sca_esv=aa4709d8f74669be&q=san+pedro+country+farm&udm=2&fbs=ABzOT_BF2BQKolEz0Jz2KKb_4ZjDZ8R99aiy1vHXPUvKlMD_owXJuSJp1BvNBFRzUG6jPnRll_oK9AwN1BDA7MTyTS5JfpPuqtQiJ8NGRyLTvOAs1hoTS7WE93rheOMF4U1VADGnCqxh83YCaYhe64CpD0iiFmH67SaCKxDCqbTdRzhjrA-Ubk_7pjwakvxnXzEK9Gnslb7s73iNdONFHoHhGyhx3yT5yrHTkukn1aRsAd3cpghiMp4&sa=X&ved=2ahUKEwjkpuqqu7mLAxWYr1YBHY82HJUQtKgLegQIDhAB&biw=424&bih=784&dpr=2.55#vhid=-c8n9djSx2vAgM&vssid=mosaic ',
        latitude: 9.3356,
        longitude: 125.9769,
        Reviews: "4.5 (171)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "NESTED BEACH RESORT",
        municipality: "Cantilan",
        image: '/assets/images/Mested Beach Resort.jpg',
        image_source: 'https://www.google.com/search?q=mested+beach+resort+durango+palace+cantilan+photos&sourceid=chrome-mobile&ie=UTF-8&si=APYL9bscZpjn3_6X199NmFjPBARRV0xSGKg4D2BCi30CgM2FO92S_LbeKQgkiO1i36s5cfYMkNbPlL7xAHqhSidJ09g4euEGE0S-op38k_M0u_kTeJC5iH4ng5p6yDH7XtP4kP2-YJAlEmmeiDGsBZFbzqY9KxtcJk6BO8MaA5ofSXYOolIjIqc%3D&ictx=1&ved=2ahUKEwi19Yfsu7mLAxX0k1YBHRo6NNMQzaYNegQINRAr#ebo=0&lpg=cid:CgIgAQ%3D%3D ',
        latitude: 9.3333,
        longitude: 125.9833,
        Reviews: "4.2 (171)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "SUNRISE BEACH RESORT",
        municipality: "Cantilan",
        image:'assets/images/',
        latitude: 9.3333,
        longitude: 125.9833,
        Reviews: "5.0 (1)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "VITAMIN SEA BEACH & COTTAGES",
        municipality: "Cantilan",
        image: '/assets/images/Vitamin Sea and Resort.jpeg',
        image_source: 'https://www.google.com/search?sca_esv=aa4709d8f74669be&q=vitamin+sea+beach+and+resort+cantilan&udm=2&fbs=ABzOT_CpGl4iTifXrR0wiRhoFvN4v7wuSRqVqrHJFGFa8L3BEycyXdOOTssBahpSDGLeDSH_eeYPl2TM6KokgRh3ayn3INj54Bg4RnW6H6tiGayL2_75Pe6F-B6VqGC4Eq-aGzcfldf5X09hsx-60neZP8vbtEZk0CmE_QutuQphOz8yNd2N8WEB6oZtieKDUOHRS4sKazAliEVaQAqAgcXw67RW2d2Cov8ZEbDFPJ9w0m3y36oxh_M&sa=X&ved=2ahUKEwijsY-tvLmLAxUvslYBHecZM94QtKgLegQIDhAB&biw=424&bih=784&dpr=2.55#vhid=NgpxWBqeP0pjhM&vssid=mosaic ',
        latitude: 9.2828234,
        longitude: 125.9421877,
        Reviews: "3.8 (12)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "ROCKGEM TREASURE ISLAND RESORT",
        municipality: "Cantilan",
        image: '/assets/images/RockGem Treasure Islad Resort.jpeg',
        image_source: ' https://www.google.com/search?q=rockgem+treasure+island+resort+cantilan&udm=2&cs=1&hl=en&sa=X&biw=424&bih=784&dpr=2.55&ved=2ahUKEwiWzInIvbmLAxVlp1YBHTgrBfsQgowBegQIBRAA#vhid=lwJM8Sh-I7HRPM&vssid=mosaic',
        latitude: 9.3333,
        longitude: 125.9833,
        Reviews: "3.4 (116)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "OASIS BEACHVIEW RESORT & RESTAURANT",
        municipality: "Carrascal",
        image:'assets/images/OASIS BEACHVIEW RESORT & RESTAURANT.jpg',
        image_source:'https://www.google.com/search?sca_esv=c4814c8ed9710a8a&rlz=1C1KNTJ_enPH1033PH1033&sxsrf=AHTn8zrtf7FSy-ys8_3VEuKNFr7YZF1DQg:1742127752254&q=oasis+beachview+resort+%26+restaurant+carrascal&source=lnms&fbs=ABzOT_A1aq79iS84nP6J0j1icOz8_dxrem0swqgkca69MSb_aLPdQCqWlFNMW86NO6Oj0AYlUasbwXQT7Q62pQdSKNjIKLHIK6XKDRPvzjAnp5wVMmzQJ16PiFHB2ihNlaXzf4Efbiow7JefbRItLytFdUhueUTXcAF5gQ8bChk4XKkW-yojQ2dOz27p2E9uT7fTe8fhXlN53V7oa9IMTZfZuc3oponYmA0YgNEfpKMGTkJXrqFbke4&sa=X&ved=2ahUKEwjB783Oy46MAxV8m68BHfzAD9UQ0pQJegQICRAB&biw=1600&bih=811&dpr=1#lpg=cid:CgIgAQ%3D%3D,ik:CAoSLEFGMVFpcE1pSXozM1RjSVB5ME9KX3NjZlNxWGtfaUJiQjZPZlhEaTlONk5o',
        latitude: 9.3690,
        longitude: 125.9480,
        Reviews: "3.8 (38)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "LCA GARDEN RESORT",
        municipality: "Carrascal",
        image:'assets/images/LCA GARDEN RESORT.jpg',
        image_source:'https://www.facebook.com/1600623143486420/photos/pb.100064717190685.-2207520000/1996356417246422/?type=3',
        latitude: 9.3688403,
        longitude: 125.9495398,
        Reviews: "3.4 (29)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "MONKEY BAY BEACH RESORT",
        municipality: "Lingig",
        image:'assets/images/MONKEY BAY BEACH RESORT.jpg',
        image_source:'https://www.facebook.com/photo/?fbid=207703265343578&set=a.114323128014926',
        latitude: 8.0383384,
        longitude: 126.4122956,
        Reviews: "4.4 (27)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: " BEACH RESORTTAGPUPURAN BLUEWATERS",
        municipality: "Lingig",
        image:'assets/images/BEACH RESORTTAGPUPURAN BLUEWATERS.jpg',
        image_source:'https://www.google.com/search?q=beach+resort+tagpupuran+blue+waters+lingig+surigao+del+sur&rlz=1C1KNTJ_enPH1033PH1033&oq=BEACH+RESORTTAGPUPURAN+BLUEWATERS+lingig&gs_lcrp=EgZjaHJvbWUqCQgBECEYChigATIGCAAQRRg5MgkIARAhGAoYoAEyCQgCECEYChigATIJCAMQIRgKGKABMgcIBBAhGI8C0gEJMTEwODZqMGo0qAIAsAIA&sourceid=chrome&ie=UTF-8#lpg=cid:CgIgAQ%3D%3D,ik:CAoSLEFGMVFpcE9HRk00STdUaGZJU0g4bjRBMHRhRnotN1VEaG1nMU5LdnIzek9f',
        latitude: 8.1346,
        longitude: 126.4053,
        Reviews: "4.2 (50)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "PUNTA CANA BEACH RESORT",
        municipality: "Lingig",
        image:'assets/images/PUNTA CANA BEACH RESORT.jpg',
        image_source:'https://www.google.com/search?q=punta+cana+beach+resort+lingig+surigao+del+sur&rlz=1C1KNTJ_enPH1033PH1033&oq=PUNTA+CANA+BEACH+RESORT+lingig&gs_lcrp=EgZjaHJvbWUqCAgCEAAYFhgeMgYIABBFGDkyCAgBEAAYFhgeMggIAhAAGBYYHjINCAMQABiGAxiABBiKBTINCAQQABiGAxiABBiKBTINCAUQABiGAxiABBiKBTINCAYQABiGAxiABBiKBTIKCAcQABiiBBiJBTIHCAgQABjvBTIKCAkQABiABBiiBNIBCTEwNTg5ajBqOagCALACAA&sourceid=chrome&ie=UTF-8#lpg=cid:CgIgAQ%3D%3D,ik:CAoSFkNJSE0wb2dLRUlDQWdJRER3NFRKWGc%3D',
        latitude:  7.9863024,
        longitude: 26.4409852,
        Reviews: "4.4 (5,088)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "BAUGO",
        municipality: "Lianga",
        image:'assets/images/BAUGO.jpg',
        image_source:'https://www.google.com/search?q=baugo+lianga+surigao+del+sur&rlz=1C1KNTJ_enPH1033PH1033&oq=BAUGO+lianga&gs_lcrp=EgZjaHJvbWUqBwgAEAAYgAQyBwgAEAAYgAQyBggBEEUYOTIICAIQABgWGB4yDQgDEAAYhgMYgAQYigUyCggEEAAYgAQYogQyCggFEAAYgAQYogTSAQg1MjY3ajBqOagCALACAA&sourceid=chrome&ie=UTF-8#lpg=cid:CgIgAQ%3D%3D,ik:CAoSLEFGMVFpcE9hTjdYcWlTLWhzdFpPWklid0FHaTlnZWliV1hRM3BTTERwa25i',
        latitude:  8.6053259,
        longitude: 126.0881416,
        Reviews: "4.8 (20)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "GEROMES",
        municipality: "Lianga",
        image:'assets/images/GEROMES.jpg',
        image_source:'https://www.facebook.com/photo.php?fbid=991261463041491&set=pb.100064729387406.-2207520000&type=3',
        latitude:  8.5993849,
        longitude: 126.0995157,
        Reviews: "3.8 (24)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "BIG TIMES",
        municipality: "Lianga",
        image:'assets/images/BIG TIMES.jpg',
        image_source:'https://www.google.com/search?gs_ssp=eJzj4tVP1zc0TKvMyTY3KSgxYLRSNagwNkpLSTNINTM2MzEwNDJJsjKoSDQ1TzI3sDA3NTQwNbFITPYSS8pMVyjJzE0tVkhKTUzOUChKLc4vKgEAYBsXKg&q=big+times+beach+resort&rlz=1C1KNTJ_enPH1033PH1033&oq=BIG+TIMES&gs_lcrp=EgZjaHJvbWUqEggBEC4YFBivARjHARiHAhiABDIGCAAQRRg5MhIIARAuGBQYrwEYxwEYhwIYgAQyBwgCEAAYgAQyDAgDEAAYFBiHAhiABDIHCAQQABiABDIHCAUQABiABDIMCAYQLhgKGNQCGIAEMgwIBxAuGAoY1AIYgAQyDQgIEC4YrwEYxwEYgATSAQgyODc4ajBqNKgCALACAA&sourceid=chrome&ie=UTF-8#lpg=cid:CgIgAQ%3D%3D,ik:CAoSFkNJSE0wb2dLRUlDQWdJRE1nYnUwRlE%3D',
        latitude: 8.6330257,
        longitude: 126.0934926,
        Reviews: "3.9 (180)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "GRAN OLA",
        municipality: "Lianga",
        image:'assets/images/Gran Ola Surf Camp Inc..jpg',
        image_source:'https://www.facebook.com/photo/?fbid=891507106325569&set=a.416514110491540',
        latitude:  8.6333,
        longitude: 126.0833,
        Reviews: "4.0 (101)"
    },
    // {
    //     typesOfAttraction: "Sports and Recreational Facilities",
    //     name: "GY'S BEACH RESORT",
    //     municipality: "Lianga",
    //     latitude: 8.97,
    //     longitude: 126.78,
    //     Reviews: "None"
    //     // Unchange
    // },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "SIMPLICIO BEACH RESORT",
        municipality: "LIANGA",
        image:'assets/images/SIMPLICIO BEACH RESORT.jpg',
        image_source:'https://www.facebook.com/105542108488681/photos/pb.100071050013815.-2207520000/170687858640772/?type=3',
        latitude: 8.6333,
        longitude: 126.1000,
        Reviews: "4.5 (10)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "OCEAN POINT BEACH RESORT",
        municipality: "LIANGA",
        image:'assets/images/OCEAN POINT BEACH RESORT.jpg',
        image_source:'https://www.facebook.com/photo/?fbid=480227380462424&set=a.480227343795761',
        latitude: 8.6333,
        longitude: 126.0833,
        Reviews: "4.3 (57)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "SEA HOI BEACH RESORT",
        municipality: "LIANGA",
        image:'assets/images/SEA HOI BEACH RESORT.jpg',
        image_source:'https://www.facebook.com/photo?fbid=481590567309487&set=pb.100063756437624.-2207520000',
        latitude: 8.6333,
        longitude: 126.1000,
        Reviews: "4.0 (10)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "VILLA GREATA BEACH RESORT",
        municipality: "LIANGA",
        image:'assets/images/VILLA GREATA BEACH RESORT.jpg',
        image_source:'https://www.facebook.com/photo/?fbid=507467538194842&set=pb.100067947999258.-2207520000',
        latitude: 8.6333,
        longitude: 126.1000,
        Reviews: "2.6 (14)"
    },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "ARMAND'S BLUE SKY BEACH RESORT",
        municipality: "LIANGA",
        image:'assets/images/ARMANDS BLUE SKY BEACH RESORT.jpg',
        image_source:'https://www.facebook.com/photo/?fbid=449317427222673&set=a.449317393889343',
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
        image:'assets/images/QUENCEES BEACH RESORT.jpg',
        image_source:'https://www.google.com/search?q=QUENCEES+BEACH+RESORT&rlz=1C1KNTJ_enPH1033PH1033&oq=QUENCEES+BEACH+RESORT&gs_lcrp=EgZjaHJvbWUyBggAEEUYOTIHCAEQIRigATIHCAIQIRigATIHCAMQIRigATIHCAQQIRiPAjIHCAUQIRiPAtIBCDM2MTZqMGo0qAIAsAIA&sourceid=chrome&ie=UTF-8#lpg=cid:CgIgAQ%3D%3D,ik:CAoSLEFGMVFpcE9ZYVktZElqUHNzSkVCaUpyNnBHVi1ia2w5UjdDUTg5ZG95ZFlw',
        latitude: 8.6330,
        longitude: 126.0935,
        Reviews: "4.0 (1)"
    },
    // {
    //     typesOfAttraction: "Sports and Recreational Facilities",
    //     name: "JUNMERL BEACH RESORT",
    //     municipality: "LIANGA",
    //     latitude: 9.01,
    //     longitude: 126.82,
    //     Reviews: "None"
    //     // Unchange
    // },
    // {
    //     typesOfAttraction: "Sports and Recreational Facilities",
    //     name: "ELDAO BEACH RESORT",
    //     municipality: "LIANGA",
    //     latitude: 9.015,
    //     longitude: 126.825,
    //     Reviews: "None"
    //     // Unchange
    // },
    // {
    //     typesOfAttraction: "Sports and Recreational Facilities",
    //     name: "HITOMA BEACH RESORT",
    //     municipality: "CORTES",
    //     latitude: 9.09,
    //     longitude: 126.9,
    //     Reviews: "None"
    //     // Unchange
    // },
    {
        typesOfAttraction: "Sports and Recreational Facilities",
        name: "CRESTITA BEACH RESORT",
        municipality: "CORTES",
        image:'assets/images/CRESTITA BEACH RESORT.jpg',
        image_source:'https://www.google.com/search?q=CRESTITA+BEACH+RESORT+cortes&rlz=1C1KNTJ_enPH1033PH1033&oq=CRESTITA+BEACH+RESORT+cortes&gs_lcrp=EgZjaHJvbWUyBggAEEUYOTIKCAEQABiABBiiBDIKCAIQABiABBiiBDIKCAMQABiABBiiBDIKCAQQABiABBiiBDIKCAUQABiABBiiBNIBCDc4MzdqMGo5qAIAsAIA&sourceid=chrome&ie=UTF-8#lpg=cid:CgIgAQ%3D%3D,ik:CAoSLEFGMVFpcE5Eck1yUmU1SGtCQTlTSDk5c19lOGRqLVkzY2VrZS1OS3I4VVpX',
        latitude: 9.2333,
        longitude: 126.1500,
        Reviews: "5,0 (7)"
    },
    // {
    //     typesOfAttraction: "Health and Wellness",
    //     name: "SILOP COLD SPRING",
    //     municipality: "LANUZA",
    //     latitude: 9.757131,
    //     longitude: 125.513763,
    //     Reviews: "4.5 (2)"
    // },
    {
        typesOfAttraction: "Health and Wellness",
        name: "MALINAWA COOL SPRING",
        municipality: "CANTILAN",
        image:'assets/images/MALINAWA COOL SPRING.jpg',
        image_source:'https://www.google.com/search?sca_esv=f981d700d01e44ab&rlz=1C1KNTJ_enPH1033PH1033&sxsrf=AHTn8zrScqDretPCEGU1zCXOQ1E5O0IfJQ:1742129829957&q=MALINAWA+COOL+SPRING&udm=2&fbs=ABzOT_CWdhQLP1FcmU5B0fn3xuWpA-dk4wpBWOGsoR7DG5zJBv10Kbgy3ptSBM6mMfaz8zD9rbDafxurA2LWQsFsMg4xc-R99YCciaAykui4eSZSK34D874EvwdT2UKCWtB1eFr716uxNbRtUnKubxukFXYGHuU2QMY96PMP3nveI3Icq8-7WN0dKNgdSpKKJ9BA0ucximyvrIpK8jrSglnABUE5LBvxJA&sa=X&sqi=2&ved=2ahUKEwi48Kqt046MAxWMsVYBHduxDSoQtKgLegQIDBAB&biw=1600&bih=811&dpr=1#vhid=vM6ZSYDXgJMkwM&vssid=mosaic',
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
        image:'assets/images/KUBO KAFE.jpg',
        image_source:'https://www.facebook.com/photo.php?fbid=1022541256561868&set=pb.100064180084132.-2207520000&type=3',
        latitude: 8.4500,
        longitude: 126.1667,
        Reviews: "4.4 (7)"

    },
    {
        typesOfAttraction: "Customs and Tradition",
        name: "JC2 FOOD HOUSE",
        municipality: "CARRASCAL",
        image:'assets/images/JC2 FOOD HOUSE.jpg',
        image_source:'https://www.google.com/search?q=jc2+food+house+carrascal+surigao+del+sur&sca_esv=f981d700d01e44ab&rlz=1C1KNTJ_enPH1033PH1033&sxsrf=AHTn8zqeDqh3-HixYO1WpmXCwRG8QJtVFQ%3A1742130157063&ei=7cvWZ6-8A_aB1e8P5_byqAo&oq=jc2+food+house+CARRA&gs_lp=Egxnd3Mtd2l6LXNlcnAiFGpjMiBmb29kIGhvdXNlIENBUlJBKgIIAjIFECEYoAEyBRAhGKABMgUQIRigATIFECEYoAFIgDZQRFicJXAGeACQAQCYAcEBoAGnEqoBBDAuMTW4AQHIAQD4AQGYAhGgAqQOwgILEAAYgAQYsAMYogTCAggQABiwAxjvBcICCxAAGLADGKIEGIkFwgIEECEYFZgDAIgGAZAGBZIHBDYuMTGgB-46&sclient=gws-wiz-serp#lpg=cid:CgIgAQ%3D%3D,ik:CAoSLEFGMVFpcE9QNTZpeFJOejRBTXR5T2lVWXhnVDN0WGhnNzQ2dnRrbXFlOGpn',
        latitude: 9.3688403,
        longitude: 125.9495398,
        Reviews: "4.4 (65)"
    },
];

export { destinationsData };
