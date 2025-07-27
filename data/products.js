export const products = [
	// Anxiety & Sleep Medications
	{
		id: 1,
		name: "Zolpidem 10mg",
		brand: "Stilnoct",
		prices: {
			1: 19.99,
			3: 18.99,
			10: 16.99,
		},
		price: 19.99, // Default price for 1 unit
		originalPrice: null,
		rating: 4.7,
		reviewCount: 156,
		image: "/images/products/Zolpidem10mg.jpg",
		inStock: true,
		maxQuantity: 30,
		stockCount: 45,
		category: "anxiety",
		sku: "ZOL-10MG-10",
		quantityUnit: "10 tabs",
		description:
			"Zolpidem 10mg tabletten voor de behandeling van slapeloosheid. Helpt bij het inslapen.",
		ingredients:
			"Werkzame stof: Zolpidem 10mg per tablet. Hulpstoffen: Lactose, Maïszetmeel, Cellulose.",
		dosage: "Volwassenen: 10mg voor het slapen. Maximaal 1 tablet per dag.",
		warnings:
			"Kan verslavend zijn. Niet combineren met alcohol. Kan duizeligheid veroorzaken.",
		features: [
			"Snel werkend",
			"Effectief tegen slapeloosheid",
			"Medisch goedgekeurd",
			"Discrete verpakking",
		],
	},
	{
		id: 2,
		name: "Diazepam 10mg",
		brand: "Valium",
		prices: {
			1: 19.99,
			3: 18.99,
			10: 16.99,
		},
		price: 19.99,
		originalPrice: null,
		rating: 4.6,
		reviewCount: 178,
		image: "/images/products/Diazepam10mg.jpg",
		inStock: true,
		maxQuantity: 30,
		stockCount: 41,
		category: "anxiety",
		sku: "DIA-10MG-10",
		quantityUnit: "10 tabs",
		description:
			"Diazepam 10mg voor angst, spierspanning en slapeloosheid. Klassiek benzodiazepine.",
		ingredients:
			"Werkzame stof: Diazepam 10mg per tablet. Hulpstoffen: Lactose, Zetmeel, Magnesiumstearaat.",
		dosage:
			"Volwassenen: 2-10mg, 2-4 keer per dag. Dosering afhankelijk van indicatie.",
		warnings:
			"Verslavingsrisico. Vermijd alcohol. Kan concentratieproblemen veroorzaken.",
		features: [
			"Veelzijdig",
			"Spierontspannend",
			"Kalmerend",
			"Bewezen effectief",
		],
	},
	{
		id: 3,
		name: "Lorazepam 2,5mg",
		brand: "Ativan",
		prices: {
			1: 19.99,
			3: 18.99,
			10: 16.99,
		},
		price: 19.99,
		originalPrice: null,
		rating: 4.7,
		reviewCount: 134,
		image: "/images/products/Lorazepam2,5mg.jpg",
		inStock: true,
		maxQuantity: 30,
		stockCount: 36,
		category: "anxiety",
		sku: "LOR-2.5MG-10",
		quantityUnit: "10 tabs",
		description:
			"Lorazepam 2,5mg voor acute angst en paniekaanvallen. Snelle werking binnen 20 minuten.",
		ingredients:
			"Werkzame stof: Lorazepam 2,5mg per tablet. Hulpstoffen: Lactose, Cellulose, Stearinezuur.",
		dosage:
			"Volwassenen: 1-4mg per dag, verdeeld over 2-3 doses. Bij acute angst: 2-4mg.",
		warnings:
			"Kort gebruik aanbevolen. Kan afhankelijkheid veroorzaken. Niet rijden na inname.",
		features: [
			"Snel werkend",
			"Krachtig",
			"Acute angstbehandeling",
			"Medisch erkend",
		],
	},
	{
		id: 4,
		name: "Alprazolam 1mg",
		brand: "Xanax",
		prices: {
			1: 19.99,
			3: 18.99,
			10: 16.99,
		},
		price: 19.99,
		originalPrice: null,
		rating: 4.7,
		reviewCount: 156,
		image: "/images/products/Alprazolam1mg.jpg",
		inStock: true,
		maxQuantity: 30,
		stockCount: 45,
		category: "anxiety",
		sku: "ALP-1MG-15",
		quantityUnit: "15 tabs",
		description:
			"Alprazolam 1mg tabletten voor de behandeling van angststoornissen en paniekaanvallen. Werkzaam binnen 30 minuten.",
		ingredients:
			"Werkzame stof: Alprazolam 1mg per tablet. Hulpstoffen: Lactose, Maïszetmeel, Cellulose.",
		dosage:
			"Volwassenen: 0,25-0,5mg, 3 keer per dag. Maximaal 4mg per dag. Gebruik onder medisch toezicht.",
		warnings:
			"Kan verslavend zijn. Niet combineren met alcohol. Kan duizeligheid veroorzaken.",
		features: [
			"Snel werkend",
			"Effectief tegen angst",
			"Medisch goedgekeurd",
			"Discrete verpakking",
		],
	},
	{
		id: 5,
		name: "Clonazepam 2mg",
		brand: "Rivotril",
		prices: {
			1: 18.99,
			3: 17.99,
			10: 15.99,
		},
		price: 18.99,
		originalPrice: null,
		rating: 4.8,
		reviewCount: 203,
		image: "/images/products/Clonazepam2mg.jpg",
		inStock: true,
		maxQuantity: 30,
		stockCount: 28,
		category: "anxiety",
		sku: "CLO-2MG-10",
		quantityUnit: "10 tabs",
		description:
			"Clonazepam 2mg voor epilepsie en paniekaanvallen. Krachtige anticonvulsieve werking.",
		ingredients:
			"Werkzame stof: Clonazepam 2mg per tablet. Hulpstoffen: Lactose, Maïszetmeel, Povidon.",
		dosage:
			"Volwassenen: 1-2mg per dag, verdeeld over meerdere doses. Maximaal 20mg per dag.",
		warnings:
			"Geleidelijk afbouwen. Niet stoppen zonder medisch advies. Kan geheugenklachten veroorzaken.",
		features: [
			"Anti-epileptisch",
			"Langwerkend",
			"Effectief tegen paniek",
			"Medisch erkend",
		],
	},
	{
		id: 6,
		name: "Bromazepam 6mg",
		brand: "Lexotan",
		prices: {
			1: 19.99,
			3: 18.99,
			10: 16.99,
		},
		price: 19.99,
		originalPrice: null,
		rating: 4.5,
		reviewCount: 89,
		image: "/images/products/Bromazepam6mg.jpg",
		inStock: true,
		maxQuantity: 30,
		stockCount: 32,
		category: "anxiety",
		sku: "BRO-6MG-20",
		quantityUnit: "20 tabs",
		description:
			"Bromazepam 6mg voor de behandeling van angst en spanning. Langwerkend benzodiazepine.",
		ingredients:
			"Werkzame stof: Bromazepam 6mg per tablet. Hulpstoffen: Lactose, Zetmeel, Magnesiumstearaat.",
		dosage: "Volwassenen: 1,5-3mg, 2-3 keer per dag. Maximaal 18mg per dag.",
		warnings:
			"Vermijd alcohol. Kan slaperigheid veroorzaken. Niet geschikt tijdens zwangerschap.",
		features: [
			"Langwerkend",
			"Vermindert angst",
			"Spierontspannend",
			"Klinisch bewezen",
		],
	},
	{
		id: 7,
		name: "Midazolam 15mg",
		brand: "Dormicum",
		prices: {
			1: 21.99,
			3: 20.99,
			10: 18.99,
		},
		price: 21.99,
		originalPrice: null,
		rating: 4.4,
		reviewCount: 67,
		image: "/images/products/Midazolam15mg.jpg",
		inStock: true,
		maxQuantity: 20,
		stockCount: 18,
		category: "sleep",
		sku: "MID-15MG-10",
		quantityUnit: "10 tabs",
		description:
			"Midazolam 15mg voor ernstige slapeloosheid. Krachtig slaapmiddel voor kortdurend gebruik.",
		ingredients:
			"Werkzame stof: Midazolam 15mg per tablet. Hulpstoffen: Lactose, Zetmeel, Povidon.",
		dosage: "Volwassenen: 7,5-15mg voor het slapen. Maximaal 15mg per dag.",
		warnings:
			"Alleen voor kortdurend gebruik. Kan geheugenverlies veroorzaken. Niet combineren met alcohol.",
		features: [
			"Zeer effectief",
			"Snel inslapen",
			"Medische kwaliteit",
			"Korte werkingsduur",
		],
	},
	{
		id: 8,
		name: "Zopiclon 7,5mg",
		brand: "Imovane",
		prices: {
			1: 19.99,
			3: 18.99,
			10: 16.99,
		},
		price: 19.99,
		originalPrice: null,
		rating: 4.6,
		reviewCount: 145,
		image: "/images/products/Zopiclon7,5mg.jpg",
		inStock: true,
		maxQuantity: 30,
		stockCount: 52,
		category: "sleep",
		sku: "ZOP-7.5MG-10",
		quantityUnit: "10 tabs",
		description:
			"Zopiclon 7,5mg voor slapeloosheid. Helpt bij inslapen en doorslapen zonder kater-effect.",
		ingredients:
			"Werkzame stof: Zopiclon 7,5mg per tablet. Hulpstoffen: Lactose, Cellulose, Magnesiumstearaat.",
		dosage: "Volwassenen: 7,5mg voor het slapen. Maximaal 1 tablet per dag.",
		warnings:
			"Kortdurend gebruik (2-4 weken). Kan gewenning veroorzaken. Niet rijden na inname.",
		features: [
			"Goede slaapkwaliteit",
			"Geen kater-effect",
			"Snel werkend",
			"Bewezen effectief",
		],
	},
	{
		id: 9,
		name: "Temazepam 20mg",
		brand: "Normison",
		prices: {
			1: 26.99,
			3: 25.99,
			10: 23.99,
		},
		price: 26.99,
		originalPrice: null,
		rating: 4.7,
		reviewCount: 145,
		image: "/images/products/Temazepam20mg.jpg",
		inStock: true,
		maxQuantity: 30,
		stockCount: 52,
		category: "sleep",
		sku: "TEM-20MG-10",
		quantityUnit: "10 caps",
		description:
			"Temazepam 20mg voor slapeloosheid. Helpt bij inslapen en doorslapen zonder kater-effect.",
		ingredients:
			"Werkzame stof: Temazepam 20mg per capsule. Hulpstoffen: Lactose, Gelatine, Titaandioxide.",
		dosage: "Volwassenen: 10-20mg voor het slapen. Maximaal 30mg per dag.",
		warnings:
			"Kortdurend gebruik (2-4 weken). Kan gewenning veroorzaken. Niet rijden na inname.",
		features: [
			"Goede slaapkwaliteit",
			"Geen kater-effect",
			"Snel werkend",
			"Bewezen effectief",
		],
	},
	{
		id: 10,
		name: "Oxazepam 10mg",
		brand: "Seresta",
		prices: {
			1: 25.99,
			3: 24.99,
			10: 22.99,
		},
		price: 25.99,
		originalPrice: null,
		rating: 4.5,
		reviewCount: 112,
		image: "/images/products/Oxazepam10mg.jpg",
		inStock: true,
		maxQuantity: 50,
		stockCount: 100,
		category: "anxiety",
		sku: "OXA-10MG-10",
		quantityUnit: "10 tabs",
		description:
			"Oxazepam 10mg voor milde angst en spanning. Veilig benzodiazepine met minder bijwerkingen.",
		ingredients:
			"Werkzame stof: Oxazepam 10mg per tablet. Hulpstoffen: Lactose, Zetmeel, Magnesiumstearaat.",
		dosage: "Volwassenen: 10-30mg per dag, verdeeld over 3-4 doses.",
		warnings:
			"Minder verslavend dan andere benzodiazepines. Kan slaperigheid veroorzaken.",
		features: [
			"Milde werking",
			"Minder bijwerkingen",
			"Dagelijks gebruik",
			"Veilig profiel",
		],
	},
	{
		id: 11,
		name: "Oxazepam 50mg",
		brand: "Seresta",
		prices: {
			1: 29.99,
			3: 28.99,
			10: 26.99,
		},
		price: 29.99,
		originalPrice: null,
		rating: 4.6,
		reviewCount: 98,
		image: "/images/products/Oxazepam50mg.jpg",
		inStock: true,
		maxQuantity: 30,
		stockCount: 43,
		category: "anxiety",
		sku: "OXA-50MG-10",
		quantityUnit: "10 tabs",
		description:
			"Oxazepam 50mg voor ernstige angst en alcoholontwenning. Hogere sterkte voor zwaardere gevallen.",
		ingredients:
			"Werkzame stof: Oxazepam 50mg per tablet. Hulpstoffen: Lactose, Zetmeel, Magnesiumstearaat.",
		dosage: "Volwassenen: 15-30mg, 3-4 keer per dag. Maximaal 120mg per dag.",
		warnings:
			"Alleen onder medisch toezicht. Geleidelijk afbouwen. Niet geschikt voor langdurig gebruik.",
		features: [
			"Hoge sterkte",
			"Alcoholontwenning",
			"Medisch toezicht",
			"Effectief",
		],
	},
	{
		id: 12,
		name: "Ritalin 10mg",
		brand: "Novartis",
		prices: {
			1: 24.99,
			3: 23.99,
			10: 21.99,
		},
		price: 24.99,
		originalPrice: null,
		rating: 4.7,
		reviewCount: 189,
		image: "/images/products/Ritalin10mg.jpg",
		inStock: true,
		maxQuantity: 30,
		stockCount: 67,
		category: "adhd",
		sku: "RIT-10MG-10",
		quantityUnit: "10 tabs",
		description:
			"Ritalin 10mg methylfenidaat voor ADHD. Verbetert concentratie en vermindert hyperactiviteit.",
		ingredients:
			"Werkzame stof: Methylfenidaat 10mg per tablet. Hulpstoffen: Lactose, Zetmeel, Magnesiumstearaat.",
		dosage:
			"Volwassenen: 10-20mg, 2-3 keer per dag. Kinderen: volgens medisch voorschrift.",
		warnings:
			"Gecontroleerde stof. Kan eetlust verminderen. Groeicontrole bij kinderen nodig.",
		features: [
			"ADHD behandeling",
			"Verbetert focus",
			"Origineel merk",
			"Medisch erkend",
		],
	},
	{
		id: 13,
		name: "Tentin 5mg",
		brand: "Generic",
		prices: {
			1: 21.99,
			3: 20.99,
			10: 18.99,
		},
		price: 21.99,
		originalPrice: null,
		rating: 4.3,
		reviewCount: 87,
		image: "/images/products/Tentin5mg.jpg",
		inStock: true,
		maxQuantity: 30,
		stockCount: 45,
		category: "pain",
		sku: "TEN-5MG-10",
		quantityUnit: "10 tabs",
		description:
			"Tentin 5mg voor neuropathische pijn en epilepsie. Effectief tegen zenuwpijn en tintelingen.",
		ingredients:
			"Werkzame stof: Gabapentine 5mg per capsule. Hulpstoffen: Lactose, Zetmeel, Magnesiumstearaat.",
		dosage:
			"Volwassenen: 5-10mg, 3 keer per dag. Geleidelijk opbouwen tot effectieve dosis.",
		warnings:
			"Geleidelijk opbouwen en afbouwen. Kan duizeligheid veroorzaken. Medische begeleiding.",
		features: [
			"Neuropathische pijn",
			"Anti-epileptisch",
			"Geleidelijk opbouwen",
			"Effectief",
		],
	},
	{
		id: 14,
		name: "Ozempic 1mg",
		brand: "Novo Nordisk",
		prices: {
			1: 199.99,
			3: 189.99,
			10: 169.99,
		},
		price: 199.99,
		originalPrice: null,
		rating: 4.8,
		reviewCount: 234,
		image: "/images/products/Ozempic1mg.jpg",
		inStock: true,
		maxQuantity: 1,
		stockCount: 12,
		category: "weight-management",
		sku: "OZE-1MG-1",
		quantityUnit: "1 pen",
		description:
			"Ozempic 1mg semaglutide voor diabetes type 2 en gewichtsverlies. Wekelijkse injectie.",
		ingredients:
			"Werkzame stof: Semaglutide 1mg per injectiepen. Hulpstoffen: Natriumfosfaat, Propyleenglycol.",
		dosage:
			"Volwassenen: 0,25mg wekelijks gedurende 4 weken, dan 0,5mg, eventueel verhogen tot 1mg.",
		warnings:
			"Injectie medicatie. Koelkast bewaren. Medische begeleiding verplicht. Kan misselijkheid veroorzaken.",
		features: [
			"Wekelijkse injectie",
			"Gewichtsverlies",
			"Diabetes behandeling",
			"Medische begeleiding",
		],
	},
	{
		id: 15,
		name: "Pregabalin 300mg",
		brand: "Lyrica",
		prices: {
			1: 19.99,
			3: 18.99,
			10: 16.99,
		},
		price: 19.99,
		originalPrice: null,
		rating: 4.6,
		reviewCount: 156,
		image: "/images/products/Pregabalin300mg.jpg",
		inStock: true,
		maxQuantity: 30,
		stockCount: 34,
		category: "pain",
		sku: "PRE-300MG-15",
		quantityUnit: "15 tabs",
		description:
			"Pregabalin 300mg voor neuropathische pijn en gegeneraliseerde angststoornis. Effectief tegen zenuwpijn.",
		ingredients:
			"Werkzame stof: Pregabalin 300mg per capsule. Hulpstoffen: Lactose, Zetmeel, Magnesiumstearaat.",
		dosage:
			"Volwassenen: 150mg, 2 keer per dag. Kan verhoogd worden tot 300mg, 2 keer per dag.",
		warnings:
			"Kan duizeligheid veroorzaken. Geleidelijk afbouwen. Niet rijden bij aanvang behandeling.",
		features: [
			"Neuropathische pijn",
			"Angststoornis",
			"Effectief",
			"Medische kwaliteit",
		],
	},
	{
		id: 16,
		name: "Tramadol 50mg",
		brand: "Tramal",
		prices: {
			1: 21.99,
			3: 20.99,
			10: 18.99,
		},
		price: 21.99,
		originalPrice: null,
		rating: 4.5,
		reviewCount: 234,
		image: "/images/products/Tramadol50mg.jpg",
		inStock: true,
		maxQuantity: 20,
		stockCount: 78,
		category: "pain",
		sku: "TRA-50MG-10",
		quantityUnit: "10 tabs",
		description:
			"Tramadol 50mg voor matige tot ernstige pijn. Opioïde pijnstiller met minder verslavingsrisico.",
		ingredients:
			"Werkzame stof: Tramadol 50mg per capsule. Hulpstoffen: Lactose, Cellulose, Magnesiumstearaat.",
		dosage: "Volwassenen: 50-100mg, elke 4-6 uur. Maximaal 400mg per dag.",
		warnings:
			"Opioïde pijnstiller. Kan verslavend zijn. Niet combineren met alcohol. Medisch toezicht.",
		features: [
			"Matige tot ernstige pijn",
			"Minder verslavend",
			"Effectieve pijnstilling",
			"Medisch toezicht",
		],
	},
	{
		id: 17,
		name: "Tramadol 100mg",
		brand: "Tramal",
		prices: {
			1: 22.99,
			3: 21.99,
			10: 19.99,
		},
		price: 22.99,
		originalPrice: null,
		rating: 4.6,
		reviewCount: 189,
		image: "/images/products/Tramadol100mg.jpg",
		inStock: true,
		maxQuantity: 20,
		stockCount: 56,
		category: "pain",
		sku: "TRA-100MG-10",
		quantityUnit: "10 tabs",
		description:
			"Tramadol 100mg retard tabletten voor langdurige pijnbestrijding. Langzame afgifte voor 12 uur.",
		ingredients:
			"Werkzame stof: Tramadol 100mg per retard tablet. Hulpstoffen: Hypromellose, Ethylcellulose.",
		dosage: "Volwassenen: 100mg, 2 keer per dag. Maximaal 400mg per dag.",
		warnings:
			"Retard formulering. Niet breken of kauwen. Langdurige pijnbestrijding. Medisch toezicht.",
		features: [
			"Retard formulering",
			"12 uur werking",
			"Langdurige pijn",
			"Niet breken",
		],
	},
	{
		id: 18,
		name: "Tramadol 200mg",
		brand: "Tramal",
		prices: {
			1: 24.99,
			3: 23.99,
			10: 21.99,
		},
		price: 24.99,
		originalPrice: null,
		rating: 4.4,
		reviewCount: 123,
		image: "/images/products/Tramadol200mg.jpg",
		inStock: true,
		maxQuantity: 20,
		stockCount: 34,
		category: "pain",
		sku: "TRA-200MG-10",
		quantityUnit: "10 tabs",
		description:
			"Tramadol 200mg retard voor ernstige chronische pijn. Hoogste dosering voor 24 uur pijnbestrijding.",
		ingredients:
			"Werkzame stof: Tramadol 200mg per retard tablet. Hulpstoffen: Hypromellose, Ethylcellulose.",
		dosage: "Volwassenen: 200mg, 1-2 keer per dag. Maximaal 400mg per dag.",
		warnings:
			"Hoge dosering. Alleen voor chronische pijn. Intensief medisch toezicht. Niet breken.",
		features: [
			"Hoogste dosering",
			"24 uur werking",
			"Chronische pijn",
			"Medisch toezicht",
		],
	},
	{
		id: 19,
		name: "Azitromycine 500mg",
		brand: "Zithromax",
		prices: {
			1: 29.99,
			3: 28.99,
			10: 26.99,
		},
		price: 29.99,
		originalPrice: null,
		rating: 4.8,
		reviewCount: 234,
		image: "/images/products/Azitromycine500mg.jpg",
		inStock: true,
		maxQuantity: 6,
		stockCount: 78,
		category: "antibiotics",
		sku: "AZI-500MG-3",
		quantityUnit: "3 tabs",
		description:
			"Azitromycine 500mg breed-spectrum antibioticum voor bacteriële infecties. Effectief tegen luchtweginfecties.",
		ingredients:
			"Werkzame stof: Azitromycine 500mg per tablet. Hulpstoffen: Lactose, Cellulose, Magnesiumstearaat.",
		dosage:
			"Volwassenen: 500mg op dag 1, daarna 250mg gedurende 4 dagen. Of 500mg gedurende 3 dagen.",
		warnings:
			"Volledige kuur afmaken. Kan maagklachten veroorzaken. Niet gebruiken bij penicilline-allergie.",
		features: ["Breed spectrum", "Korte kuur", "Effectief", "Goed verdragen"],
	},
	{
		id: 20,
		name: "Quetiapine 50mg",
		brand: "Seroquel",
		prices: {
			1: 18.99,
			3: 17.99,
			10: 15.99,
		},
		price: 18.99,
		originalPrice: null,
		rating: 4.4,
		reviewCount: 89,
		image: "/images/products/Quetiapine50mg.jpg",
		inStock: true,
		maxQuantity: 30,
		stockCount: 43,
		category: "antidepressants",
		sku: "QUE-50MG-10",
		quantityUnit: "10 tabs",
		description:
			"Quetiapine 50mg atypisch antipsychoticum voor bipolaire stoornis en schizofrenie. Lage dosering.",
		ingredients:
			"Werkzame stof: Quetiapine 50mg per tablet. Hulpstoffen: Lactose, Cellulose, Povidon.",
		dosage:
			"Volwassenen: 25-50mg, 2 keer per dag. Geleidelijk opbouwen onder medisch toezicht.",
		warnings:
			"Antipsychoticum. Kan slaperigheid veroorzaken. Medische begeleiding verplicht.",
		features: [
			"Atypisch antipsychoticum",
			"Lage dosering",
			"Bipolaire stoornis",
			"Medisch toezicht",
		],
	},
	{
		id: 21,
		name: "Quetiapine 100mg",
		brand: "Seroquel",
		prices: {
			1: 19.99,
			3: 18.99,
			10: 16.99,
		},
		price: 19.99,
		originalPrice: null,
		rating: 4.5,
		reviewCount: 76,
		image: "/images/products/Quetiapine100mg.jpg",
		inStock: true,
		maxQuantity: 30,
		stockCount: 38,
		category: "antidepressants",
		sku: "QUE-100MG-10",
		quantityUnit: "10 tabs",
		description:
			"Quetiapine 100mg standaard dosering voor bipolaire stoornis en depressieve episodes.",
		ingredients:
			"Werkzame stof: Quetiapine 100mg per tablet. Hulpstoffen: Lactose, Cellulose, Povidon.",
		dosage:
			"Volwassenen: 100mg, 2 keer per dag. Dosering afhankelijk van indicatie en respons.",
		warnings:
			"Standaard dosering. Regelmatige controles nodig. Kan metabole effecten hebben.",
		features: [
			"Standaard dosering",
			"Bipolaire behandeling",
			"Depressieve episodes",
			"Regelmatige controle",
		],
	},
	{
		id: 22,
		name: "Quetiapine 200mg",
		brand: "Seroquel",
		prices: {
			1: 21.99,
			3: 20.99,
			10: 18.99,
		},
		price: 21.99,
		originalPrice: null,
		rating: 4.6,
		reviewCount: 65,
		image: "/images/products/Quetiapine200mg.jpg",
		inStock: true,
		maxQuantity: 30,
		stockCount: 29,
		category: "antidepressants",
		sku: "QUE-200MG-10",
		quantityUnit: "10 tabs",
		description:
			"Quetiapine 200mg hogere dosering voor ernstige psychotische symptomen en bipolaire manie.",
		ingredients:
			"Werkzame stof: Quetiapine 200mg per tablet. Hulpstoffen: Lactose, Cellulose, Povidon.",
		dosage:
			"Volwassenen: 200mg, 2 keer per dag. Maximaal 800mg per dag onder medisch toezicht.",
		warnings:
			"Hoge dosering. Intensieve medische begeleiding. Regelmatige bloedcontroles nodig.",
		features: [
			"Hoge dosering",
			"Ernstige symptomen",
			"Medische begeleiding",
			"Bloedcontroles",
		],
	},
	{
		id: 23,
		name: "Mirtazapine 15mg",
		brand: "Remeron",
		prices: {
			1: 18.99,
			3: 17.99,
			10: 15.99,
		},
		price: 18.99,
		originalPrice: null,
		rating: 4.6,
		reviewCount: 134,
		image: "/images/products/Mirtazapine15mg.jpg",
		inStock: true,
		maxQuantity: 30,
		stockCount: 67,
		category: "antidepressants",
		sku: "MIR-15MG-10",
		quantityUnit: "10 tabs",
		description:
			"Mirtazapine 15mg tetracyclisch antidepressivum. Helpt bij depressie en verbetert slaap en eetlust.",
		ingredients:
			"Werkzame stof: Mirtazapine 15mg per tablet. Hulpstoffen: Lactose, Zetmeel, Povidon.",
		dosage:
			"Volwassenen: 15mg per dag voor het slapen. Kan verhoogd worden tot 45mg.",
		warnings:
			"Kan gewichtstoename veroorzaken. Slaperigheid mogelijk. Geleidelijk afbouwen.",
		features: [
			"Verbetert slaap",
			"Stimuleert eetlust",
			"Snel werkend",
			"Voor het slapen",
		],
	},
	{
		id: 24,
		name: "Mirtazapine 30mg",
		brand: "Remeron",
		prices: {
			1: 19.99,
			3: 18.99,
			10: 16.99,
		},
		price: 19.99,
		originalPrice: null,
		rating: 4.7,
		reviewCount: 112,
		image: "/images/products/Mirtazapine30mg.jpg",
		inStock: true,
		maxQuantity: 30,
		stockCount: 54,
		category: "antidepressants",
		sku: "MIR-30MG-10",
		quantityUnit: "10 tabs",
		description:
			"Mirtazapine 30mg hogere dosering voor ernstige depressie. Effectief bij behandelingsresistente gevallen.",
		ingredients:
			"Werkzame stof: Mirtazapine 30mg per tablet. Hulpstoffen: Lactose, Zetmeel, Povidon.",
		dosage:
			"Volwassenen: 30mg per dag voor het slapen. Kan verhoogd worden tot 45mg.",
		warnings:
			"Hogere dosering. Meer kans op bijwerkingen. Medische begeleiding aanbevolen.",
		features: [
			"Hogere sterkte",
			"Voor zware depressie",
			"Verbetert slaap",
			"Medische begeleiding",
		],
	},
];

// Helper functions to get products by category
export const getProductsByCategory = (category) => {
	return products.filter((product) => product.category === category);
};

export const getProductById = (id) => {
	return products.find((product) => product.id === Number.parseInt(id));
};

export const getFeaturedProducts = (limit = 8) => {
	return products
		.filter((product) => product.rating >= 4.5)
		.sort((a, b) => b.reviewCount - a.reviewCount)
		.slice(0, limit);
};

export const searchProducts = (query) => {
	const searchTerm = query.toLowerCase();
	return products.filter(
		(product) =>
			product.name.toLowerCase().includes(searchTerm) ||
			product.brand.toLowerCase().includes(searchTerm) ||
			product.description.toLowerCase().includes(searchTerm)
	);
};

// Get price based on quantity
export const getProductPrice = (product, quantity) => {
	if (product.prices) {
		if (quantity >= 10) return product.prices[10];
		if (quantity >= 3) return product.prices[3];
		return product.prices[1];
	}
	return product.price;
};

export const categories = [
	{
		id: "anxiety",
		name: "Angst & Slaap",
		count: products.filter((p) => p.category === "anxiety").length,
	},
	{
		id: "sleep",
		name: "Slaapmiddelen",
		count: products.filter((p) => p.category === "sleep").length,
	},
	{
		id: "pain",
		name: "Pijnbestrijding",
		count: products.filter((p) => p.category === "pain").length,
	},
	{
		id: "antidepressants",
		name: "Antidepressiva",
		count: products.filter((p) => p.category === "antidepressants").length,
	},
	{
		id: "adhd",
		name: "ADHD",
		count: products.filter((p) => p.category === "adhd").length,
	},
	{
		id: "antibiotics",
		name: "Antibiotica",
		count: products.filter((p) => p.category === "antibiotics").length,
	},
	{
		id: "weight-management",
		name: "Gewichtsbeheersing",
		count: products.filter((p) => p.category === "weight-management").length,
	},
];
