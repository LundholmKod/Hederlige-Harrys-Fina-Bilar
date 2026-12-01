// Gemensam array med tio bilar.
// Varje bil innehåller grundinformation, specifikationer,
// beskrivning, utrustning och bilder.

const cars = [
    {
    id: 1,
    imageUrl: "images/MercedesGLS-1.jpg",
    type: "Mercedes GLS",
    year: 2022,
    price: 899000,
    mileage: 4500,
    fuel: "Diesel",
    transmission: "Automat",
    horsepower: 330,
    drivetrain: "Fyrhjulsdrift",
    color: "Vit",
    seats: 7,
    bodyType: "SUV",
    description: "En exklusiv och rymlig SUV med hög komfort, modern teknik och gott om plats för hela familjen. Passar utmärkt för både vardagskörning och längre resor.",
    equipment: [
        "Panoramatak",
        "Backkamera",
        "Adaptiv farthållare",
        "Navigation",
        "Skinnklädsel",
        "Parkeringssensorer"
    ],
    images: [
        "images/MercedesGLS-1.jpg",
        "images/MercedesGLS-2.jpg",
        "images/MercedesGLS-3.jpg",
        "images/MercedesGLS-4.jpg",
        "images/MercedesGLS-5.jpg"
    ]
},
    {
        id: 2,
        imageUrl:"images/BMW320-1.jpg",
        type: "BMW 320",
        year: 2021,
        price: 269000,
        mileage: 6500,
        fuel: "Bensin",
        transmission: "Automat",
        horsepower: 184,
        drivetrain: "Bakhjulsdrift",
        color: "Svart",
        seats: 5,
        bodyType: "Sedan",
        description: "En sportig och elegant sedan som kombinerar körglädje med hög komfort. Ett utmärkt val för både pendling och längre resor.",
        equipment: [
            "Navigation",
            "LED-strålkastare",
            "Apple CarPlay",
            "Parkeringssensorer",
            "Sätesvärme",
            "Farthållare"
        ],
        
    images: [
        "images/BMW320-1.jpg",
        "images/BMW320-2.jpg",
        "images/BMW320-3.jpg",
        "images/BMW320-4.jpg",
        "images/BMW320-5.jpg"
    ]
        
    },
    {
        id: 3,
        imageUrl: "images/AudiA4-1.jpg",
        type: "Audi A4",
        year: 2020,
        price: 249000,
        mileage: 7800,
        fuel: "Diesel",
        transmission: "Automat",
        horsepower: 190,
        drivetrain: "Fyrhjulsdrift",
        color: "Grå",
        seats: 5,
        bodyType: "Kombi",
        description: "En stilren och praktisk bil med hög kvalitetskänsla, bekväm interiör och goda köregenskaper. Passar både familjer och pendlare.",
        equipment: [
            "Digital instrumentpanel",
            "Navigation",
            "LED-strålkastare",
            "Sätesvärme",
            "Parkeringssensorer",
            "Bluetooth"
        ],
    images: [
        "images/AudiA4-1.jpg",
        "images/AudiA4-2.jpg",
        "images/AudiA4-3.jpg",
        "images/AudiA4-4.jpg",
        "images/AudiA4-5.jpg"
    ]
    },
    {
        id: 4,
       imageUrl: "images/MercedesEklass-1.jpg",
        type: "Mercedes E-klass",
        year: 2021,
        price: 329000,
        mileage: 6200,
        fuel: "Diesel",
        transmission: "Automat",
        horsepower: 194,
        drivetrain: "Bakhjulsdrift",
        color: "Silver",
        seats: 5,
        bodyType: "Kombi",
        description: "En elegant premiumbil med hög komfort, rymlig interiör och modern teknik. Utmärkt för långa resor och bekväm vardagskörning.",
        equipment: [
            "Navigation",
            "Backkamera",
            "Skinnklädsel",
            "LED-strålkastare",
            "Adaptiv farthållare",
            "Sätesvärme"
        ],
    images: [
        "images/MercedesEklass-1.jpg",
        "images/MercedesEklass-2.jpg",
        "images/MercedesEklass-3.jpg",
        "images/MercedesEklass-4.jpg",
        "images/MercedesEklass-5.jpg"
      ]
        
    },
    {
        id: 5,
       imageUrl: "images/VolvoV60-1.jpg",
        type: "Volvo V60",
        year: 2020,
        price: 239000,
        mileage: 8500,
        fuel: "Diesel",
        transmission: "Automat",
        horsepower: 190,
        drivetrain: "Framhjulsdrift",
        color: "Blå",
        seats: 5,
        bodyType: "Kombi",
        description: "En säker och praktisk familjebil med skandinavisk design, rymligt bagageutrymme och bekväma säten.",
        equipment: [
            "Adaptiv farthållare",
            "Navigation",
            "Backkamera",
            "Sätesvärme",
            "Apple CarPlay",
            "Parkeringssensorer"
        ],
    images: [
        "images/VolvoV60-1.jpg",
        "images/VolvoV60-2.jpg",
        "images/VolvoV60-3.jpg",
        "images/VolvoV60-4.jpg",
        "images/VolvoV60-5.jpg"
   ]
        
    },
    {
        id: 6,
        imageUrl: "images/BMWX5-1.jpg",
        type: "BMW X5",
        year: 2022,
        price: 499000,
        mileage: 5900,
        fuel: "Diesel",
        transmission: "Automat",
        horsepower: 286,
        drivetrain: "Fyrhjulsdrift",
        color: "Svart",
        seats: 5,
        bodyType: "SUV",
        description: "En kraftfull premium-SUV som kombinerar sportiga köregenskaper med hög komfort och praktiska funktioner.",
        equipment: [
            "Panoramatak",
            "Backkamera",
            "Navigation",
            "Skinnklädsel",
            "Digital instrumentpanel",
            "Elektriska säten"
        ],
        images: [
    "images/BMWX5-1.jpg",
    "images/BMWX5-2.jpg",
    "images/BMWX5-3.jpg",
    "images/BMWX5-4.jpg",
    "images/BMWX5-5.jpg"
]
    },
    {
        id: 7,
        imageUrl: "images/AudiQ5-1.jpg",
        type: "Audi Q5",
        year: 2021,
        price: 359000,
        mileage: 6700,
        fuel: "Diesel",
        transmission: "Automat",
        horsepower: 204,
        drivetrain: "Fyrhjulsdrift",
        color: "Grå",
        seats: 5,
        bodyType: "SUV",
        description: "En modern och mångsidig SUV med hög komfort, elegant design och goda köregenskaper året runt.",
        equipment: [
            "Digital instrumentpanel",
            "Backkamera",
            "Navigation",
            "LED-strålkastare",
            "Sätesvärme",
            "Elektrisk baklucka"
        ],
        images: [
    "images/AudiQ5-1.jpg",
    "images/AudiQ5-2.jpg",
    "images/AudiQ5-3.jpg",
    "images/AudiQ5-4.jpg",
    "images/AudiQ5-5.jpg"
]
    },
    {
        id: 8,
        imageUrl: "images/PorscheCayenne-1.jpg",
        type: "Porsche Cayenne",
        year: 2022,
        price: 699000,
        mileage: 4200,
        fuel: "Bensin",
        transmission: "Automat",
        horsepower: 340,
        drivetrain: "Fyrhjulsdrift",
        color: "Blå",
        seats: 5,
        bodyType: "SUV",
        description: "En exklusiv SUV som kombinerar sportbilens prestanda med familjebilens komfort och praktiska egenskaper.",
        equipment: [
            "Panoramatak",
            "Sportstolar",
            "Navigation",
            "Backkamera",
            "Skinnklädsel",
            "Elektriska säten"
        ],
        images: [
    "images/PorscheCayenne-1.jpg",
    "images/PorscheCayenne-2.jpg",
    "images/PorscheCayenne-3.jpg",
    "images/PorscheCayenne-4.jpg",
    "images/PorscheCayenne-5.jpg"
]
    },
    {
        id: 9,
        imageUrl: "images/Porsche911-1.jpg",
        type: "Porsche 911",
        year: 2026,
        price: 1750000,
        mileage: 3200,
        fuel: "Bensin",
        transmission: "Automat",
        horsepower: 385,
        drivetrain: "Bakhjulsdrift",
        color: "Röd",
        seats: 4,
        bodyType: "Coupé",
        description: "En ikonisk sportbil med tidlös design, imponerande prestanda och fantastisk körglädje.",
        equipment: [
            "Sportstolar",
            "Sportläge",
            "Navigation",
            "LED-strålkastare",
            "Skinnklädsel",
            "Parkeringssensorer"
        ],
        images: [
    "images/Porsche911-1.jpg",
    "images/Porsche911-2.jpg",
    "images/Porsche911-3.jpg",
    "images/Porsche911-4.jpg",
    "images/Porsche911-5.jpg"
]
    },
    {
        id: 10,
        imageUrl: "images/VolvoXC90-1.jpg",
        type: "Volvo XC90",
        year: 2027,
        price: 934800,
        mileage: 5800,
        fuel: "Diesel",
        transmission: "Automat",
        horsepower: 235,
        drivetrain: "Fyrhjulsdrift",
        color: "Grön",
        seats: 7,
        bodyType: "SUV",
        description: "En rymlig och säker premium-SUV med sju sittplatser, skandinavisk design och hög komfort för hela familjen.",
        equipment: [
            "Panoramatak",
            "Adaptiv farthållare",
            "360-graderskamera",
            "Navigation",
            "Skinnklädsel",
            "Elektrisk baklucka"
        ],
        images: [
    "images/VolvoXC90-1.jpg",
    "images/VolvoXC90-2.jpg",
    "images/VolvoXC90-3.jpg",
    "images/VolvoXC90-4.jpg",
    "images/VolvoXC90-5.jpg"
]
    }
];