// Travelnest Itinerary Database
const itineraries = {
    '1000-2000': {
        destination: 'Udupi',
        weather: '29°C / Sunny',
        stay: 'No stay (Day trip / budget limitation)',
        bargain: null,
        days: {
            1: [
                { name: 'Malpe Beach', desc: 'A pristine sandy beach known for its golden sand, sea walk, and recreational water sports.', icon: 'beach_access', gps: '13.3489° N, 74.6974° E', x: 20, y: 70 },
                { name: 'Udupi Sri Krishna Matha', desc: 'A historic temple dedicated to Lord Krishna, famous for its Kanakana Kindi window and divine ambiance.', icon: 'temple_hindu', gps: '13.3408° N, 74.7421° E', x: 40, y: 55 },
                { name: 'Koodlutheertha Falls (Hebri)', desc: 'A stunning waterfall deep in the Western Ghats, cascading down 126 feet into a calm pool.', icon: 'waterfall_chart', gps: '13.5273° N, 75.0744° E', x: 65, y: 30 },
                { name: 'Agumbe Sunset Point', desc: 'Famous for spectacular sunset views over the Arabian Sea and misty forest horizons.', icon: 'wb_twilight', gps: '13.5028° N, 75.0945° E', x: 85, y: 45 }
            ]
        }
    },
    '2000-3000': {
        destination: 'Chikmagaluru',
        weather: '22°C / Pleasant',
        stay: 'Budget Homestay or Dorms near Town (₹800 - ₹1200 / night)',
        bargain: 'Ask the homestay owner for home-cooked meals package to save food expenses!',
        days: {
            1: [
                { name: 'Kalasa Tea Estate', desc: 'Beautiful rolling tea gardens with panoramic viewpoints. Perfect for photography and tasting local tea.', icon: 'eco', gps: '13.2289° N, 75.3622° E', x: 25, y: 65 },
                { name: 'Kudremukh Trek', desc: 'A gorgeous trek through shola grasslands and forests leading to a horse-face shaped mountain peak.', icon: 'hiking', gps: '13.1287° N, 75.2711° E', x: 75, y: 35 }
            ],
            2: [
                { name: 'Rani Jhari Viewpoint', desc: 'An edge-of-the-world cliff viewpoint providing scenic visuals of Western Ghats ridge lines.', icon: 'landscape', gps: '13.1554° N, 75.3401° E', x: 15, y: 45 },
                { name: 'Kodige Falls', desc: 'A peaceful, hidden waterfall surrounded by dense foliage, ideal for a light splash.', icon: 'water', gps: '13.1812° N, 75.3789° E', x: 35, y: 60 },
                { name: 'Soormane Falls', desc: 'A charming cascade near Kalasa that runs into a shallow natural swimming pool.', icon: 'waves', gps: '13.2455° N, 75.4021° E', x: 55, y: 35 },
                { name: 'Hanging Bridge (Kalasa)', desc: 'A suspension bridge built across the Bhadra River, connecting quaint rural settlements.', icon: 'straighten', gps: '13.2280° N, 75.3688° E', x: 75, y: 55 },
                { name: 'Horanadu Temple', desc: 'The holy temple of Sri Annapoorneshwari. Devotees are offered free traditional temple meals here. (End of Trip)', icon: 'temple_hindu', gps: '13.2750° N, 75.3421° E', x: 90, y: 30 }
            ]
        }
    },
    '3000-4000': {
        destination: 'Gokarna',
        weather: '27°C / Windy',
        stay: 'Budget Guesthouses/Shacks near Kudle Beach (₹1000 - ₹1500 / night)',
        bargain: 'You can get stays for a cheaper price near the Kudle Beach for around ₹1000 if you bargain well with the local shack owners.',
        days: {
            1: [
                { name: 'Honnavara Backwater Ride', desc: 'Relaxing boat cruise through mangrove channels of the Sharavathi River.', icon: 'sailing', gps: '14.2798° N, 74.4322° E', x: 15, y: 70 },
                { name: 'Mirjan Fort', desc: 'A historical fortress constructed from laterite stones, covered in green moss during monsoon.', icon: 'castle', gps: '14.4842° N, 74.4172° E', x: 40, y: 40 },
                { name: 'Honnavara Eco Beach', desc: 'A clean, eco-friendly beach featuring a walking track and beautiful wooden pavilions.', icon: 'waves', gps: '14.2691° N, 74.4114° E', x: 65, y: 75 },
                { name: 'Kudle Beach Sunset', desc: 'A serene crescent-shaped sandy beach, ideal to watch sunsets and chill at beach shacks.', icon: 'wb_twilight', gps: '14.5192° N, 74.3164° E', x: 85, y: 45 }
            ],
            2: [
                { name: 'Om Beach Sunrise Point', desc: 'Beautiful rocky coastline forming the sacred Om symbol, amazing for early morning calm.', icon: 'wb_sunny', gps: '14.5174° N, 74.3218° E', x: 15, y: 55 },
                { name: 'Mahabaleshwara Temple', desc: 'Ancient Dravidian temple holding the sacred Atmalinga of Lord Shiva.', icon: 'temple_hindu', gps: '14.5422° N, 74.3188° E', x: 35, y: 35 },
                { name: 'Gokarna Main Beach', desc: 'A long, open beach perfect for swimming and coastal walking.', icon: 'beach_access', gps: '14.5510° N, 74.3142° E', x: 55, y: 25 },
                { name: 'Paradise Beach', desc: 'A secluded beach reachable by a forest cliff trek or a quick boat ride.', icon: 'landscape', gps: '14.5098° N, 74.3374° E', x: 75, y: 65 },
                { name: 'Yana Caves', desc: 'Massive, sharp black karst rock formations standing tall in a dense jungle. (End of Trip)', icon: 'terrain', gps: '14.5910° N, 74.5614° E', x: 90, y: 45 }
            ]
        }
    },
    '4000-5000': {
        destination: 'Coorg',
        weather: '21°C / Misty',
        stay: 'Affordable Homestays or Backpacker Hostels (₹1000 - ₹1500 / night)',
        bargain: 'Buses connect most tourist places in Coorg; taking local KSRTC buses instead of cabs will save you significant travel costs.',
        days: {
            1: [
                { name: 'Madikeri Fort', desc: 'Historical 17th-century fort containing a palace, church museum, and giant brick walls.', icon: 'castle', gps: '12.4214° N, 75.7397° E', x: 20, y: 60 },
                { name: 'Abbey Falls', desc: 'A stunning waterfall rushing through coffee plantations, visible from a hanging bridge.', icon: 'water', gps: '12.4578° N, 75.7214° E', x: 50, y: 40 },
                { name: 'Raja\'s Seat', desc: 'A royal seasonal garden overlooking valleys, historic sunset spot for Coorg Kings.', icon: 'wb_twilight', gps: '12.4147° N, 75.7364° E', x: 80, y: 70 }
            ],
            2: [
                { name: 'Golden Temple (Bylakuppe)', desc: 'Beautiful Tibetan settlement hosting spectacular golden Buddha shrines and Monks prayer hall.', icon: 'church', gps: '12.4340° N, 75.9675° E', x: 20, y: 40 },
                { name: 'Dubare Elephant Camp', desc: 'Forest camp along Kaveri river where you can watch elephants bathe and learn about their care.', icon: 'pets', gps: '12.3712° N, 75.9011° E', x: 55, y: 65 },
                { name: 'Cauvery Nisargadhama', desc: 'A beautiful forest island park accessible via a rope suspension bridge.', icon: 'forest', gps: '12.4320° N, 75.9405° E', x: 85, y: 45 }
            ]
        }
    },
    '5000-7000': {
        destination: 'Goa',
        weather: '29°C / Sunny',
        stay: 'Beachfront Hostels or Backpacker Stays (₹800 - ₹1200 / bed/night)',
        bargain: 'Renting a scooter (scooty) for ₹350 - ₹500/day is the absolute best way to travel around Goa within budget.',
        days: {
            1: [
                { name: 'Nagarmadic Waterfalls', desc: 'A beautiful, clean, freshwater jungle waterfall located on the Karnataka-Goa border.', icon: 'waterfall_chart', gps: '14.9922° N, 74.2214° E', x: 25, y: 75 },
                { name: 'Betalbatim Beach Sunset', desc: 'A pristine South Goa beach, popular for peaceful pine trees and dolphin spotting.', icon: 'wb_twilight', gps: '15.2855° N, 73.9100° E', x: 75, y: 45 }
            ],
            2: [
                { name: 'Cabo de Rama Fort', desc: 'Ruins of a clifftop fortress overlooking the deep blue sea. The view here is unmatched.', icon: 'castle', gps: '15.0889° N, 73.9214° E', x: 20, y: 75 },
                { name: 'Palolem Beach', desc: 'Scenic crescent beach with calm waters. Great for kayaking and cafes.', icon: 'beach_access', gps: '15.0112° N, 74.0244° E', x: 45, y: 60 },
                { name: 'Betul Fort', desc: 'Quiet historical outpost offering panoramic estuary views where river meets the sea.', icon: 'terrain', gps: '15.1488° N, 73.9511° E', x: 65, y: 40 },
                { name: 'Baga Beach Nightlife', desc: 'Transition to North Goa. Explore the bustling nightlife, street markets, and music shacks.', icon: 'nightlight', gps: '15.5562° N, 73.7516° E', x: 85, y: 25 }
            ],
            3: [
                { name: 'Candolim Beach', desc: 'A soft, sandy beach in North Goa, ideal for relaxed sunbathing and water sports.', icon: 'waves', gps: '15.5188° N, 73.7614° E', x: 25, y: 55 },
                { name: 'Reis Magos Fort', desc: 'A heritage fort standing on the banks of Mandovi river, loaded with cannon displays.', icon: 'castle', gps: '15.4984° N, 73.8089° E', x: 55, y: 40 },
                { name: 'Dudhsagar Waterfalls', desc: 'Spectacular multi-tiered falls that look like milk cascading down the mountain. (End of Trip)', icon: 'water', gps: '15.3185° N, 74.3134° E', x: 85, y: 65 }
            ]
        }
    }
};
