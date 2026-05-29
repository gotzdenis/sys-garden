const plantsDatabase = [
{
        name: "Tomate",
        category: "stark",
        varieties: ["Cocktail", "Fleisch", "Roma", "San Marzano", "Black Cherry", "Harzfeuer"],

        goodNeighbors: ["Basilikum", "Salat", "Knoblauch", "Karotte"],
        badNeighbors: ["Kartoffeln", "Fenchel"],

        sowing: "Februar-April",
        plantOut: "Mai",

        sunlight: "Vollsonne",
        water: "hoch",
        harvest: "Juli-Oktober",

        care: [
        "ausgeizen",
        "anbinden",
        "gleichmäßig gießen"
    ],

        warnings: [
        "Braunfäule",
        "Blattläuse",
        "Weiße Fliege"
    ],

        tasks: [
        "Tomaten ausgeizen",
        "Tomaten anbinden",
        "Tomaten kontrollieren"
    ]
},
{
        name: "Gurke",
        category: "stark",
        varieties: ["Schlangengurke", "Snackgurke", "Einlegegurke"],

        goodNeighbors: ["Dill", "Buschbohne", "Salat"],
        badNeighbors: ["Kartoffeln"],

        sowing: "April",
        plantOut: "Mai",

        sunlight: "Sonne bis Halbschatten",
        water: "sehr hoch",
        harvest: "Juli-September",

        care: [
        "hochbinden",
        "gleichmäßig feucht halten"
    ],

        warnings: [
        "Mehltau",
        "Spinnmilben"
    ],

        tasks: [
        "Gurken hochbinden",
        "Gurken feucht halten"
    ]
},
{
    name: "Paprika",
    category: "stark",

    varieties: [
        "Blockpaprika",
        "Spitzpaprika",
        "Snackpaprika"
    ],

    goodNeighbors: [
        "Karotte",
        "Salat",
        "Basilikum"
    ],

    badNeighbors: [],

    sowing: "Februar-März",
    plantOut: "Mai",

    sunlight: "Vollsonne",
    water: "mittel-hoch",
    harvest: "Juli-Oktober",

    care: [
        "anbinden",
        "regelmäßig düngen",
        "gleichmäßig gießen"
    ],

    warnings: [
        "Blattläuse",
        "Kälteempfindlich"
    ],

    tasks: [
        "Paprika kontrollieren",
        "Paprika düngen",
        "Paprika anbinden"
    ]
},
{
    name: "Chili",
    category: "stark",

    varieties: [
        "Jalapeño",
        "Habanero",
        "Cayenne"
    ],

    goodNeighbors: [
        "Basilikum",
        "Salat"
    ],

    badNeighbors: [],

    sowing: "Februar-März",
    plantOut: "Mai",

    sunlight: "Vollsonne",
    water: "mittel",
    harvest: "Juli-Oktober",

    care: [
        "leicht düngen",
        "warm halten"
    ],

    warnings: [
        "Staunässe vermeiden",
        "Kälteempfindlich"
    ],

    tasks: [
        "Chili kontrollieren",
        "Chili düngen"
    ]
},
    {
        name: "Aubergine",
        category: "stark",
        varieties: ["Black Beauty"],
        goodNeighbors: ["Buschbohne"],
        badNeighbors: [],
        sowing: "Februar-März",
        plantOut: "Mai"
    },
    {
        name: "Zucchini",
        category: "stark",
        varieties: ["Green", "Yellow"],
        goodNeighbors: ["Mais", "Buschbohne"],
        badNeighbors: ["Kartoffeln"],
        sowing: "April",
        plantOut: "Mai"
    },
    {
        name: "Kürbis",
        category: "stark",
        varieties: ["Hokkaido", "Butternut"],
        goodNeighbors: ["Mais", "Stangenbohne"],
        badNeighbors: ["Kartoffeln"],
        sowing: "April",
        plantOut: "Mai"
    },
    {
        name: "Kartoffeln",
        category: "stark",
        varieties: ["Annabelle", "Linda", "Sieglinde"],
        goodNeighbors: ["Buschbohne", "Spinat", "Kohl"],
        badNeighbors: ["Tomate", "Kürbis"],
        sowing: "April-Mai",
        plantOut: "direkt setzen"
    },
    {
        name: "Brokkoli",
        category: "stark",
        varieties: ["Calabrese"],
        goodNeighbors: ["Sellerie", "Salat"],
        badNeighbors: ["Tomate"],
        sowing: "Februar-April",
        plantOut: "April-Mai"
    },
    {
        name: "Blumenkohl",
        category: "stark",
        varieties: ["Snowball"],
        goodNeighbors: ["Sellerie", "Salat"],
        badNeighbors: ["Tomate"],
        sowing: "Februar-April",
        plantOut: "April-Mai"
    },
    {
        name: "Rosenkohl",
        category: "stark",
        varieties: ["Groninger"],
        goodNeighbors: ["Spinat", "Sellerie"],
        badNeighbors: ["Tomate"],
        sowing: "März-April",
        plantOut: "Mai-Juni"
    },
    {
        name: "Weißkohl",
        category: "stark",
        varieties: ["Brunswick"],
        goodNeighbors: ["Sellerie"],
        badNeighbors: [],
        sowing: "März",
        plantOut: "Mai"
    },
    {
        name: "Rotkohl",
        category: "stark",
        varieties: ["Rodynda"],
        goodNeighbors: ["Sellerie"],
        badNeighbors: [],
        sowing: "März",
        plantOut: "Mai"
    },
    {
        name: "Wirsing",
        category: "stark",
        varieties: ["Wirsing"],
        goodNeighbors: ["Sellerie"],
        badNeighbors: [],
        sowing: "März",
        plantOut: "Mai"
    },
    {
        name: "Grünkohl",
        category: "stark",
        varieties: ["Halbhoher"],
        goodNeighbors: ["Spinat"],
        badNeighbors: [],
        sowing: "Mai-Juni",
        plantOut: "Juni-Juli"
    },
    {
        name: "Kohlrabi",
        category: "mittel",
        varieties: ["Superschmelz"],
        goodNeighbors: ["Salat"],
        badNeighbors: [],
        sowing: "März-Juli",
        plantOut: "April-August"
    },
    {
        name: "Mangold",
        category: "mittel",
        varieties: ["Bright Lights"],
        goodNeighbors: ["Buschbohne", "Salat"],
        badNeighbors: [],
        sowing: "April-Juli",
        plantOut: "direkt"
    },
    {
        name: "Spinat",
        category: "schwach",
        varieties: ["Matador"],
        goodNeighbors: ["Kartoffeln", "Erdbeere"],
        badNeighbors: [],
        sowing: "März-September",
        plantOut: "direkt"
    },
    {
        name: "Salat",
        category: "schwach",
        varieties: ["Kopf", "Lollo", "Eisberg", "Römersalat"],
        goodNeighbors: ["Karotte", "Radieschen", "Zwiebel"],
        badNeighbors: ["Petersilie"],
        sowing: "März-August",
        plantOut: "April-September"
    },
    {
        name: "Rucola",
        category: "schwach",
        varieties: ["Standard"],
        goodNeighbors: ["Salat"],
        badNeighbors: [],
        sowing: "März-September",
        plantOut: "direkt"
    },
    {
        name: "Feldsalat",
        category: "schwach",
        varieties: ["Standard"],
        goodNeighbors: ["Kohl"],
        badNeighbors: [],
        sowing: "Juli-September",
        plantOut: "direkt"
    },
    {
        name: "Karotte",
        category: "schwach",
        varieties: ["Nantaise", "Purple Haze"],
        goodNeighbors: ["Zwiebel", "Salat"],
        badNeighbors: ["Dill"],
        sowing: "März-Juli",
        plantOut: "direkt"
    },
    {
        name: "Pastinake",
        category: "schwach",
        varieties: ["White Gem"],
        goodNeighbors: ["Zwiebel"],
        badNeighbors: [],
        sowing: "März-Mai",
        plantOut: "direkt"
    },
    {
        name: "Rote Bete",
        category: "mittel",
        varieties: ["Ägyptische Plattrunde"],
        goodNeighbors: ["Kohlrabi"],
        badNeighbors: [],
        sowing: "April-Juli",
        plantOut: "direkt"
    },
    {
        name: "Radieschen",
        category: "schwach",
        varieties: ["Sora"],
        goodNeighbors: ["Salat"],
        badNeighbors: [],
        sowing: "März-September",
        plantOut: "direkt"
    },
    {
        name: "Rettich",
        category: "mittel",
        varieties: ["Ostergruß"],
        goodNeighbors: ["Salat"],
        badNeighbors: [],
        sowing: "April-August",
        plantOut: "direkt"
    },
    {
        name: "Zwiebel",
        category: "mittel",
        varieties: ["Stuttgarter"],
        goodNeighbors: ["Karotte"],
        badNeighbors: ["Buschbohne"],
        sowing: "März-April",
        plantOut: "direkt"
    },
    {
        name: "Frühlingszwiebel",
        category: "mittel",
        varieties: ["White Lisbon"],
        goodNeighbors: ["Karotte"],
        badNeighbors: [],
        sowing: "März-August",
        plantOut: "direkt"
    },
    {
        name: "Knoblauch",
        category: "mittel",
        varieties: ["Lautrec"],
        goodNeighbors: ["Tomate", "Erdbeere"],
        badNeighbors: [],
        sowing: "Oktober",
        plantOut: "direkt"
    },
    {
        name: "Porree",
        category: "mittel",
        varieties: ["Blaugrüner"],
        goodNeighbors: ["Karotte"],
        badNeighbors: [],
        sowing: "Februar-April",
        plantOut: "Mai"
    },
    {
        name: "Sellerie",
        category: "stark",
        varieties: ["Knolle", "Stange"],
        goodNeighbors: ["Kohl"],
        badNeighbors: [],
        sowing: "Februar-März",
        plantOut: "Mai"
    },
    {
        name: "Fenchel",
        category: "mittel",
        varieties: ["Zefa"],
        goodNeighbors: [],
        badNeighbors: ["Tomate"],
        sowing: "April-Juli",
        plantOut: "direkt"
    },
    {
        name: "Erbse",
        category: "schwach",
        varieties: ["Markerbse", "Zuckererbse"],
        goodNeighbors: ["Karotte"],
        badNeighbors: ["Zwiebel"],
        sowing: "März-Mai",
        plantOut: "direkt"
    },
    {
        name: "Buschbohne",
        category: "mittel",
        varieties: ["Saxa"],
        goodNeighbors: ["Mais", "Gurke"],
        badNeighbors: ["Zwiebel"],
        sowing: "Mai-Juli",
        plantOut: "direkt"
    },
    {
        name: "Stangenbohne",
        category: "mittel",
        varieties: ["Neckarkönigin"],
        goodNeighbors: ["Mais"],
        badNeighbors: ["Zwiebel"],
        sowing: "Mai-Juni",
        plantOut: "direkt"
    },
    {
        name: "Mais",
        category: "stark",
        varieties: ["Golden Bantam"],
        goodNeighbors: ["Bohnen", "Kürbis"],
        badNeighbors: [],
        sowing: "April-Mai",
        plantOut: "Mai"
    }
,
{
    name: "Basilikum",
    category: "schwach",

    varieties: [
        "Genovese",
        "Thai",
        "Zitronenbasilikum"
    ],

    goodNeighbors: [
        "Tomate",
        "Paprika"
    ],

    badNeighbors: [],

    sowing: "März-Mai",
    plantOut: "Mai",

    sunlight: "Sonne bis Halbschatten",
    water: "mittel",
    harvest: "Juni-September",

    care: [
        "regelmäßig ernten",
        "Blüten entfernen"
    ],

    warnings: [
        "Kälteempfindlich"
    ],

    tasks: [
        "Basilikum ernten",
        "Basilikum zurückschneiden"
    ]
},
{
    name: "Salat",
    category: "schwach",

    varieties: [
        "Kopf",
        "Lollo",
        "Eisberg",
        "Römersalat"
    ],

    goodNeighbors: [
        "Karotte",
        "Radieschen",
        "Zwiebel"
    ],

    badNeighbors: [
        "Petersilie"
    ],

    sowing: "März-August",
    plantOut: "April-September",

    sunlight: "Halbschatten bis Sonne",
    water: "mittel",
    harvest: "Mai-Oktober",

    care: [
        "gleichmäßig feucht halten"
    ],

    warnings: [
        "Schnecken"
    ],

    tasks: [
        "Salat kontrollieren",
        "Salat gießen"
    ]
},
    {
        name: "Schnittlauch",
        category: "schwach",
        varieties: ["Standard"],
        goodNeighbors: ["Karotte"],
        badNeighbors: [],
        sowing: "März",
        plantOut: "Frühjahr"
    },
    {
        name: "Dill",
        category: "schwach",
        varieties: ["Standard"],
        goodNeighbors: ["Gurke"],
        badNeighbors: ["Karotte"],
        sowing: "April-Juli",
        plantOut: "direkt"
    },
    {
        name: "Thymian",
        category: "schwach",
        varieties: ["Standard"],
        goodNeighbors: [],
        badNeighbors: [],
        sowing: "März",
        plantOut: "Mai"
    },
    {
        name: "Rosmarin",
        category: "schwach",
        varieties: ["Standard"],
        goodNeighbors: [],
        badNeighbors: [],
        sowing: "März",
        plantOut: "Mai"
    },
    {
        name: "Oregano",
        category: "schwach",
        varieties: ["Standard"],
        goodNeighbors: [],
        badNeighbors: [],
        sowing: "März",
        plantOut: "Mai"
    },
    {
        name: "Majoran",
        category: "schwach",
        varieties: ["Standard"],
        goodNeighbors: [],
        badNeighbors: [],
        sowing: "März-April",
        plantOut: "Mai"
    },
    {
        name: "Minze",
        category: "schwach",
        varieties: ["Pfefferminze", "Apfelminze"],
        goodNeighbors: [],
        badNeighbors: [],
        sowing: "Frühjahr",
        plantOut: "Frühjahr"
    },
    {
        name: "Zitronenmelisse",
        category: "schwach",
        varieties: ["Standard"],
        goodNeighbors: [],
        badNeighbors: [],
        sowing: "Frühjahr",
        plantOut: "Frühjahr"
    },
    {
        name: "Salbei",
        category: "schwach",
        varieties: ["Standard"],
        goodNeighbors: [],
        badNeighbors: [],
        sowing: "März",
        plantOut: "Mai"
    },
    {
        name: "Lavendel",
        category: "schwach",
        varieties: ["Standard"],
        goodNeighbors: [],
        badNeighbors: [],
        sowing: "Frühjahr",
        plantOut: "Mai"
    },
    {
        name: "Koriander",
        category: "schwach",
        varieties: ["Standard"],
        goodNeighbors: [],
        badNeighbors: [],
        sowing: "April-Juli",
        plantOut: "direkt"
    },

    {
        name: "Erdbeere",
        category: "mittel",
        varieties: ["Senga Sengana", "Ostara", "Mieze Schindler"],
        goodNeighbors: ["Knoblauch", "Spinat"],
        badNeighbors: ["Kohl"],
        sowing: "Jungpflanzen",
        plantOut: "Frühjahr"
    },
    {
        name: "Blaubeere",
        category: "schwach",
        varieties: ["Bluecrop"],
        goodNeighbors: [],
        badNeighbors: [],
        sowing: "-",
        plantOut: "Frühjahr"
    },
    {
        name: "Himbeere",
        category: "mittel",
        varieties: ["Autumn Bliss"],
        goodNeighbors: [],
        badNeighbors: [],
        sowing: "-",
        plantOut: "Frühjahr"
    },
    {
        name: "Brombeere",
        category: "mittel",
        varieties: ["Navaho"],
        goodNeighbors: [],
        badNeighbors: [],
        sowing: "-",
        plantOut: "Frühjahr"
    },
    {
        name: "Johannisbeere",
        category: "mittel",
        varieties: ["Rovada"],
        goodNeighbors: [],
        badNeighbors: [],
        sowing: "-",
        plantOut: "Frühjahr"
    },
    {
        name: "Stachelbeere",
        category: "mittel",
        varieties: ["Invicta"],
        goodNeighbors: [],
        badNeighbors: [],
        sowing: "-",
        plantOut: "Frühjahr"
    },
    {
        name: "Weintraube",
        category: "mittel",
        varieties: ["Muscat Bleu"],
        goodNeighbors: [],
        badNeighbors: [],
        sowing: "-",
        plantOut: "Frühjahr"
    },
    {
        name: "Kiwi",
        category: "mittel",
        varieties: ["Hayward"],
        goodNeighbors: [],
        badNeighbors: [],
        sowing: "-",
        plantOut: "Frühjahr"
    },
    {
        name: "Physalis",
        category: "stark",
        varieties: ["Andenbeere"],
        goodNeighbors: ["Salat"],
        badNeighbors: ["Kartoffeln"],
        sowing: "Februar-April",
        plantOut: "Mai"
    },
    {
        name: "Melone",
        category: "stark",
        varieties: ["Charentais"],
        goodNeighbors: ["Mais"],
        badNeighbors: [],
        sowing: "April",
        plantOut: "Mai"
    },
    {
        name: "Wassermelone",
        category: "stark",
        varieties: ["Sugar Baby"],
        goodNeighbors: ["Mais"],
        badNeighbors: [],
        sowing: "April",
        plantOut: "Mai"
    },

    {
        name: "Cannabis",
        category: "stark",
        varieties: ["Purple", "Auto", "Photo"],
        goodNeighbors: [],
        badNeighbors: [],
        sowing: "März-April",
        plantOut: "Mai"
    }
];