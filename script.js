/* ====================================
   TRAVEL GLOBAL — script.js  (OFFLINE)
   8 Countries × 3 Cities = 24 Cities
   ==================================== */

/* ====================================
   1. TRAVEL DATA — 8 Countries, 3 Cities each
   ==================================== */
var travelData = {

    "France": {
        emoji: "🇫🇷",
        bgClass: "bg-france",
        tagline: "Romance, Art & Culinary Excellence",
        highlights: ["Eiffel Tower", "Fine Cuisine", "Fashion Capital"],
        cities: [
            {
                name: "Paris", bgClass: "bg-paris", emoji: "🗼",
                tag: "City of Light",
                chips: ["Eiffel Tower", "Louvre Museum", "Notre-Dame", "Champs-Élysées"],
                bestTime: "April to June & September to October",
                info: "Paris is the world capital of fashion, art, and romance. Home to the iconic Eiffel Tower, the Louvre Museum, and Notre-Dame Cathedral, Paris attracts millions of visitors every year. Its beautiful boulevards, world-class cuisine, and vibrant culture make it one of the most visited cities on earth. Every arrondissement hides charming cafés, patisseries, and hidden gardens waiting to be discovered."
            },
            {
                name: "Lyon", bgClass: "bg-lyon", emoji: "🍷",
                tag: "Gastronomic Capital",
                chips: ["Vieux-Lyon", "Festival of Lights", "Silk History", "Basilica Fourvière"],
                bestTime: "May to September",
                info: "Lyon is celebrated as the gastronomic capital of the world, where Michelin-starred restaurants sit beside authentic bouchons serving traditional Lyonnaise cuisine. Its UNESCO-listed Old Town features stunning Renaissance architecture and a labyrinth of hidden traboules (passageways). Every December, the spectacular Festival of Lights transforms the entire city into an extraordinary outdoor art gallery."
            },
            {
                name: "Nice", bgClass: "bg-Nice", emoji: "🌊",
                tag: "French Riviera Gem",
                chips: ["Promenade des Anglais", "Vieux-Nice", "Matisse Museum", "300 Sunny Days"],
                bestTime: "May to September",
                info: "Nice is the jewel of the French Riviera with over 300 days of sunshine annually. The famous Promenade des Anglais stretches along a stunning Mediterranean beach while Vieux-Nice's colorful baroque buildings and flower markets burst with life. Both Henri Matisse and Marc Chagall lived here, leaving behind extraordinary museums that continue to inspire visitors from around the world."
            }
        ]
    },

    "Germany": {
        emoji: "🇩🇪",
        bgClass: "bg-germany",
        tagline: "History, Castles & Bold Modern Culture",
        highlights: ["Berlin Wall", "Oktoberfest", "Gothic Cathedrals"],
        cities: [
            {
                name: "Berlin", bgClass: "bg-Berlin", emoji: "🏛️",
                tag: "Capital of Culture",
                chips: ["Brandenburg Gate", "Berlin Wall", "Museum Island", "Vibrant Nightlife"],
                bestTime: "May to September",
                info: "Berlin is Germany's creative and political capital, shaped by the dramatic history of the Cold War and German reunification. The Brandenburg Gate and Berlin Wall Memorial stand as powerful symbols of the city's turbulent past. Berlin's world-class museums, legendary nightlife, thriving street art scene, and dynamic startup culture attract millions of visitors and entrepreneurs from every corner of the globe."
            },
            {
                name: "Munich", bgClass: "bg-Munich", emoji: "🍺",
                tag: "Bavarian Heart",
                chips: ["Oktoberfest", "English Garden", "Nymphenburg Palace", "Marienplatz"],
                bestTime: "September & October for Oktoberfest",
                info: "Munich is the proud capital of Bavaria, masterfully balancing centuries-old traditions with modern sophistication. Oktoberfest — the world's largest beer festival — draws over 6 million visitors every autumn. The magnificent English Garden is one of the world's largest urban parks, even larger than New York's Central Park, and features a famous natural river surfing wave right in the middle of the city."
            },
            {
                name: "Cologne", bgClass: "bg-Cologne", emoji: "⛪",
                tag: "Cathedral City",
                chips: ["Cologne Cathedral", "Rhine River", "Chocolate Museum", "Carnival Festival"],
                bestTime: "February for Carnival, May to September",
                info: "Cologne is dominated by its breathtaking Gothic Cathedral — the Kölner Dom — which took over 600 years to complete and is one of the finest Gothic churches ever constructed. Located on the Rhine River, Cologne is known for its relaxed, open-minded people and vibrant Carnival celebration, one of Europe's biggest and most exuberant festivals, drawing over a million colorful revelers."
            }
        ]
    },

    "Turkey": {
        emoji: "🇹🇷",
        bgClass: "bg-turkey",
        tagline: "East Meets West in Breathtaking Scenery",
        highlights: ["Hagia Sophia", "Hot Air Balloons", "Turkish Cuisine"],
        cities: [
            {
                name: "Istanbul", bgClass: "bg-Istanbul", emoji: "🕌",
                tag: "City on Two Continents",
                chips: ["Hagia Sophia", "Grand Bazaar", "Topkapi Palace", "Bosphorus Cruise"],
                bestTime: "April to May & September to November",
                info: "Istanbul is the only city in the world that spans two continents — Europe and Asia — separated by the legendary Bosphorus Strait. With 2,500 years of history as capital of the Byzantine and Ottoman Empires, it contains breathtaking monuments like the Hagia Sophia (built in 537 AD) and the Grand Bazaar, one of the world's oldest and largest covered markets with over 4,000 shops."
            },
            {
                name: "Cappadocia", bgClass: "bg-Cappadocia", emoji: "🎈",
                tag: "Fairy Chimney Land",
                chips: ["Hot Air Balloons", "Cave Hotels", "Göreme Museum", "Underground Cities"],
                bestTime: "April to June & September to October",
                info: "Cappadocia is a surreal, dreamlike landscape of volcanic rock formations and ancient cave churches carved by early Christians seeking refuge from persecution. Hot air balloon rides over the magical Göreme Valley at sunrise are considered one of travel's most extraordinary experiences anywhere on earth. The region's famous cave hotels allow visitors to sleep inside ancient rock dwellings thousands of years old."
            },
            {
                name: "Antalya", bgClass: "bg-Antalya", emoji: "🏖️",
                tag: "Turkish Riviera",
                chips: ["Crystal Waters", "Kaleiçi Old Town", "Aspendos Theatre", "Düden Falls"],
                bestTime: "April to October",
                info: "Antalya is Turkey's premier Mediterranean resort city, set against the dramatic Taurus Mountains with crystal-clear turquoise waters. The charming Old Town (Kaleiçi) preserves beautifully restored Roman and Ottoman-era architecture within ancient walls. With over 300 days of sunshine a year and some of the Mediterranean's cleanest beaches, Antalya is a year-round paradise for beach lovers and history enthusiasts alike."
            }
        ]
    },

    "Italy": {
        emoji: "🇮🇹",
        bgClass: "bg-italy",
        tagline: "Ancient Ruins, Pasta & Rolling Hills",
        highlights: ["Colosseum", "Venice Canals", "Renaissance Art"],
        cities: [
            {
                name: "Rome", bgClass: "bg-Rome", emoji: "🏛️",
                tag: "The Eternal City",
                chips: ["Colosseum", "Vatican Museums", "Trevi Fountain", "Roman Forum"],
                bestTime: "April to June & September to October",
                info: "Rome is the Eternal City — once the beating heart of an empire stretching from Britain to Mesopotamia. The Colosseum, Pantheon, Roman Forum, and Vatican City are among the most visited and awe-inspiring monuments in the world. Walking through Rome is like walking through 3,000 years of living human history, where ancient ruins stand beside baroque fountains and Renaissance masterpieces at every turn."
            },
            {
                name: "Venice", bgClass: "bg-Venice", emoji: "🚤",
                tag: "City on Water",
                chips: ["Grand Canal", "St. Mark's Basilica", "Rialto Bridge", "Gondola Rides"],
                bestTime: "April to June & September to October",
                info: "Venice is one of the most uniquely beautiful cities ever built — rising from 118 small islands in the Adriatic Lagoon with no cars or roads anywhere. All movement is by boat or on foot across 400 ancient bridges. A gondola ride through narrow canals lined with Renaissance palaces is an experience found nowhere else on earth. St. Mark's Basilica is one of the finest Byzantine churches ever created."
            },
            {
                name: "Florence", bgClass: "bg-Florence", emoji: "🎨",
                tag: "Cradle of Renaissance",
                chips: ["Uffizi Gallery", "Duomo Cathedral", "Michelangelo's David", "Ponte Vecchio"],
                bestTime: "April to June & September to October",
                info: "Florence is the birthplace of the Renaissance — the extraordinary cultural revolution that transformed Western civilization. The Uffizi Gallery houses the world's greatest collection of Renaissance masterpieces by Botticelli, Leonardo da Vinci, Raphael, and Michelangelo. Michelangelo's David and Brunelleschi's magnificent Cathedral dome are among the greatest artistic achievements in all of human history."
            }
        ]
    },

    "Canada": {
        emoji: "🇨🇦",
        bgClass: "bg-canada",
        tagline: "Land of Maple Leaves & Northern Lights",
        highlights: ["Northern Lights", "Rocky Mountains", "Multicultural Cities"],
        cities: [
            {
                name: "Toronto", bgClass: "bg-Toronto", emoji: "🏙️",
                tag: "Multicultural Hub",
                chips: ["CN Tower", "Distillery District", "Royal Ontario Museum", "200+ Nationalities"],
                bestTime: "June to August",
                info: "Toronto is Canada's largest and most multicultural city, home to people from over 200 nationalities making it one of the world's most diverse urban centers. The iconic CN Tower offers breathtaking views stretching to Niagara Falls on clear days. The Distillery District, Kensington Market, and world-class museums make Toronto endlessly fascinating. Vibrant neighborhoods each offer a completely different cultural experience."
            },
            {
                name: "Vancouver", bgClass: "bg-Vancouver", emoji: "🏔️",
                tag: "Pacific Gateway",
                chips: ["Stanley Park", "Granville Island", "Mountains & Ocean", "Gastown"],
                bestTime: "July to September",
                info: "Vancouver is a stunning coastal city nestled between the Pacific Ocean and the Coast Mountains, consistently ranked among the world's most livable cities. Stanley Park — one of North America's largest urban parks — offers cycling trails, beaches, and totem poles against a breathtaking mountain backdrop. Vancouver also boasts one of Canada's most exciting food scenes, with extraordinary seafood and diverse international cuisine."
            },
            {
                name: "Montreal", bgClass: "bg-Montreal", emoji: "🎭",
                tag: "Cultural Capital",
                chips: ["Old Montreal", "Jazz Festival", "Notre-Dame Basilica", "French Culture"],
                bestTime: "May to October",
                info: "Montreal is Canada's bilingual cultural jewel, blending French and English into a unique urban experience found nowhere else in North America. It hosts the world's largest jazz festival and the famous Just for Laughs comedy festival every summer. Old Montreal's cobblestone streets and the stunning Notre-Dame Basilica transport visitors back centuries. The city's vibrant arts, food, and festival scene makes it endlessly captivating."
            }
        ]
    },

    "Greece": {
        emoji: "🇬🇷",
        bgClass: "bg-greece",
        tagline: "Birthplace of Democracy & Stunning Islands",
        highlights: ["Acropolis", "Santorini Sunsets", "Ancient Ruins"],
        cities: [
            {
                name: "Athens", bgClass: "bg-Athens", emoji: "🏛️",
                tag: "Cradle of Democracy",
                chips: ["Acropolis", "Parthenon", "National Museum", "Plaka District"],
                bestTime: "April to June & September to October",
                info: "Athens is one of the world's oldest cities with a recorded history spanning over 3,400 years. As the birthplace of democracy, philosophy, and the Olympic Games, its influence on Western civilization is immeasurable. The Acropolis and Parthenon — perched dramatically above the city — are among the most iconic structures ever built. Modern Athens buzzes with energy in its trendy Monastiraki and Koukaki neighborhoods."
            },
            {
                name: "Santorini", bgClass: "bg-Santorini", emoji: "🌅",
                tag: "Island of Sunsets",
                chips: ["Oia Village", "Caldera Views", "Blue Dome Churches", "Volcanic Beaches"],
                bestTime: "May to October",
                info: "Santorini is arguably the world's most photographed island, famous for its dramatic caldera views, iconic white-washed buildings with brilliant blue domes, and breathtaking sunsets from the village of Oia. Formed by one of history's largest volcanic eruptions, the island's unique crescent shape offers spectacular views at every turn. Its black sand beaches, exceptional wines, and romantic atmosphere make it truly unforgettable."
            },
            {
                name: "Thessaloniki", bgClass: "bg-Thessaloniki", emoji: "🏰",
                tag: "Cultural Capital of North",
                chips: ["White Tower", "Byzantine Churches", "Vibrant Food Scene", "Aristotle Square"],
                bestTime: "April to October",
                info: "Thessaloniki is Greece's second-largest city and its cultural capital, with a rich layered history spanning Greek, Roman, Byzantine, and Ottoman civilizations. The iconic White Tower stands by the sea as the city's symbol. Thessaloniki is considered Greece's culinary capital — food lovers from across the country come specifically to eat here. Its vibrant nightlife, world-class museums, and authentic Greek atmosphere make it essential to visit."
            }
        ]
    },

    "England": {
        emoji: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
        bgClass: "bg-england",
        tagline: "Royal History, Culture & Modern Vibrancy",
        highlights: ["Buckingham Palace", "Big Ben", "Premier League"],
        cities: [
            {
                name: "London", bgClass: "bg-London", emoji: "🎡",
                tag: "Global Metropolis",
                chips: ["Big Ben", "Tower of London", "British Museum", "Buckingham Palace"],
                bestTime: "June to August",
                info: "London is one of the world's most dynamic and diverse cities, where 2,000 years of history meet cutting-edge modernity. Big Ben, the Tower of London, Buckingham Palace, and the British Museum are among the planet's most visited attractions. With over 300 languages spoken and restaurants representing every cuisine on earth, London is a microcosm of the entire world. Its theatre, music, and art scenes set global trends."
            },
            {
                name: "Oxford", bgClass: "bg-Oxford", emoji: "📚",
                tag: "City of Dreaming Spires",
                chips: ["Oxford University", "Bodleian Library", "Christ Church", "River Thames"],
                bestTime: "May to September",
                info: "Oxford is home to the world's oldest English-speaking university, founded in 1096, and its stunning medieval architecture has earned it the nickname 'City of Dreaming Spires.' The University of Oxford has educated 28 British Prime Ministers, 50 Nobel Prize winners, and countless world leaders. The Bodleian Library, Christ Church College, and the Ashmolean Museum make Oxford one of England's most intellectually inspiring cities."
            },
            {
                name: "Bath", bgClass: "bg-Bath", emoji: "🛁",
                tag: "Roman Spa City",
                chips: ["Roman Baths", "Bath Abbey", "Georgian Architecture", "Royal Crescent"],
                bestTime: "April to October",
                info: "Bath is England's only UNESCO World Heritage City, celebrated for its perfectly preserved Roman bathing complex built nearly 2,000 years ago and its magnificent Georgian architecture. The Roman Baths remain one of the best preserved ancient monuments in the world. Bath Abbey, the Royal Crescent, and the Circus showcase some of Britain's finest 18th-century architecture, while the city's thriving arts and food scene makes it a joy to explore."
            }
        ]
    },

    "Netherlands": {
        emoji: "🇳🇱",
        bgClass: "bg-netherlands",
        tagline: "Windmills, Tulips & World-Class Art",
        highlights: ["Anne Frank House", "Tulip Fields", "Van Gogh Museum"],
        cities: [
            {
                name: "Amsterdam", bgClass: "bg-Amsterdam", emoji: "🚲",
                tag: "Venice of the North",
                chips: ["Canal Rings", "Anne Frank House", "Rijksmuseum", "Van Gogh Museum"],
                bestTime: "April to May (Tulip Season) & June to August",
                info: "Amsterdam is one of Europe's most enchanting cities, built on a network of 165 canals crossing 1,281 bridges — earning it the nickname 'Venice of the North.' The Anne Frank House stands as a profound reminder of history, while the Rijksmuseum houses Dutch Golden Age masterpieces by Rembrandt and Vermeer. April brings spectacular tulip fields in the famous Keukenhof Gardens just outside the city."
            },
            {
                name: "Rotterdam", bgClass: "bg-Rotterdam", emoji: "🌉",
                tag: "Architecture Capital",
                chips: ["Cube Houses", "Erasmusbrug Bridge", "Largest Port in Europe", "Modern Architecture"],
                bestTime: "June to September",
                info: "Rotterdam is unlike any other Dutch city — almost completely rebuilt after World War II, it became a bold laboratory for experimental architecture. The famous Cube Houses, the striking Erasmusbrug bridge, and the innovative Markthal (Market Hall) make it one of the world's most architecturally adventurous cities. Rotterdam also hosts Europe's largest port, handling 460 million tonnes of goods annually."
            },
            {
                name: "the-hague", bgClass: "bg-the-hague", emoji: "⚖️",
                tag: "City of Peace & Justice",
                chips: ["International Court", "Mauritshuis Museum", "Peace Palace", "Scheveningen Beach"],
                bestTime: "May to September",
                info: "The Hague is the seat of the Dutch government and home to the International Court of Justice, earning it the reputation as the world's legal capital and 'City of Peace and Justice.' The Mauritshuis museum houses Vermeer's 'Girl with a Pearl Earring' and Rembrandt's 'The Anatomy Lesson.' The beautiful Scheveningen beach is just minutes away from the city center, making The Hague uniquely combining political gravitas with coastal charm."
            }
        ]
    }

};

/* ====================================
   2. BLOG DATA
   ==================================== */
var blogData = [
    {
        icon: "fa-sun",
        bgClass: "bg-france",
        color: "#1a237e",
        tag: "France",
        tagColor: "#1a237e",
        title: "Paris on a Budget: The Complete 2026 Guide",
        desc: "Explore the City of Light without breaking the bank. Our insider tips cover free museums, budget eats, and hidden gems.",
        date: "April 20, 2026",
        readTime: "6 min read",
        content: [
            { heading: null, text: "Paris is often seen as an expensive destination, but with the right knowledge, you can experience the magic of the City of Light on a surprisingly modest budget. The key is knowing which attractions offer free entry, where locals actually eat, and how to avoid the tourist traps." },
            { heading: "Free Museum Days", text: "Most of Paris's world-class museums — including the Louvre, Musée d'Orsay, and Centre Pompidou — offer free entry on the first Sunday of every month. Plan your Paris trip around this date and you can save over €60 in admission fees alone. The Arc de Triomphe rooftop is free for EU citizens under 26." },
            { heading: "Eat Like a Local", text: "Avoid restaurants directly on the Champs-Élysées. Instead, head to the 11th, 18th, or 20th arrondissements where locals eat. A prix-fixe lunch menu (entrée + plat + dessert) at a neighborhood bistro typically costs €14–18 — a fraction of tourist area prices. The best croissants in Paris are often at small boulangeries away from major attractions." },
            { heading: "Free Iconic Experiences", text: "Watching the Eiffel Tower's nightly light show from Trocadéro plaza is completely free. The Palais Royal gardens, Luxembourg Gardens, and Canal Saint-Martin neighborhood walks cost nothing. The Montmartre district with Sacré-Cœur provides stunning city views without any admission charge." }
        ]
    },
    {
        icon: "fa-church",
        bgClass: "bg-germany",
        color: "#1b1b1b",
        tag: "Germany",
        tagColor: "#b71c1c",
        title: "Berlin for First-Time Visitors: Complete Guide",
        desc: "A city shaped by history and reinvented by creativity. Your guide to Berlin's landmarks, food, and art scene.",
        date: "April 15, 2026",
        readTime: "7 min read",
        content: [
            { heading: null, text: "Berlin is unlike any other European capital. Shaped by extraordinary historical events — World War II, the Cold War, the Berlin Wall, and reunification — it carries its complex past openly while embracing one of the most dynamic, creative, and tolerant cultures on earth." },
            { heading: "Must-See History", text: "The Brandenburg Gate is Berlin's most iconic symbol, and the Memorial to the Murdered Jews of Europe nearby is an essential, deeply moving experience. The Berlin Wall Memorial on Bernauer Strasse preserves a complete section of the original wall with its guard towers and death strip, offering the most authentic understanding of how the city was divided." },
            { heading: "World-Class Museums", text: "Museum Island — a UNESCO World Heritage Site — houses five extraordinary museums including the Pergamon Museum with its ancient Babylonian Ishtar Gate and the Neues Museum with its famous bust of Nefertiti. Budget a full day here. The Jewish Museum Berlin, designed by Daniel Libeskind, is architecturally and emotionally one of the most powerful museum experiences in the world." },
            { heading: "The Food & Coffee Scene", text: "Berlin's food scene reflects its multicultural character. Döner kebab (invented in Berlin) is the ultimate street food. Markthalle Neun in Kreuzberg hosts incredible food markets. For coffee, the Mitte and Prenzlauer Berg neighborhoods have some of Europe's best specialty coffee shops." }
        ]
    },
    {
        icon: "fa-building-columns",
        bgClass: "bg-greece",
        color: "#0d47a1",
        tag: "Greece",
        tagColor: "#0d47a1",
        title: "Athens & Santorini: The Perfect Greek Itinerary",
        desc: "Ancient ruins by day, stunning sunsets by evening. Plan the perfect Greek adventure with our expert guide.",
        date: "April 10, 2026",
        readTime: "8 min read",
        content: [
            { heading: null, text: "Greece offers one of travel's most rewarding contrasts: the intellectual weight of Athens, one of history's most consequential cities, combined with the pure sensory joy of Santorini, possibly the most beautiful island on earth. Together, they create an unforgettable travel experience." },
            { heading: "Athens: Days 1–3", text: "Spend your first morning at the Acropolis early (before 10am to beat the crowds). The Parthenon, even after 2,500 years, remains one of humanity's greatest architectural achievements. The new Acropolis Museum nearby is world-class and air-conditioned — perfect for the afternoon. Explore the Plaka neighborhood for dinner, weaving through streets little changed since antiquity." },
            { heading: "Getting to Santorini", text: "Ferries from Athens's Piraeus port to Santorini take 5–8 hours (budget option) or you can fly in 45 minutes from Athens airport. Book ferries well in advance in summer. On Santorini, Oia is the most famous village for sunsets but gets extremely crowded — consider Imerovigli or Firostefani for equally spectacular views with fewer tourists." },
            { heading: "Santorini's Hidden Side", text: "Beyond the famous Oia sunset, explore the ancient ruins of Akrotiri — a Minoan Bronze Age city preserved under volcanic ash, often called the 'Greek Pompeii.' The black sand beach at Perissa and the red beach near Akrotiri are dramatic and unlike any beach in the world. Local Assyrtiko wine, unique to Santorini's volcanic soil, is extraordinary." }
        ]
    },
    {
        icon: "fa-crown",
        bgClass: "bg-england",
        color: "#1a237e",
        tag: "England",
        tagColor: "#37474f",
        title: "London in 4 Days: Royal History to Modern Culture",
        desc: "From Buckingham Palace to Shoreditch street art, experience everything London has to offer in four incredible days.",
        date: "April 5, 2026",
        readTime: "7 min read",
        content: [
            { heading: null, text: "London is one of the world's most layer-rich cities, where 2,000 years of history coexist with cutting-edge contemporary culture. Four days gives you enough time to experience its iconic landmarks while also discovering the neighborhoods that make London genuinely extraordinary." },
            { heading: "Day 1: Royal London", text: "Start at Buckingham Palace for the Changing of the Guard (check schedule in advance). Walk through St. James's Park to Westminster, where Big Ben and the Houses of Parliament define the London skyline. Westminster Abbey — where 17 monarchs are buried and every English/British coronation since 1066 has taken place — is essential. End the day walking across Tower Bridge at dusk." },
            { heading: "Day 2: World-Class Free Museums", text: "The British Museum, National Gallery, Tate Modern, Natural History Museum, and Victoria & Albert Museum are all completely free and among the finest museums on earth. The British Museum alone could fill three days. The Tate Modern's permanent collection is one of the world's great modern art experiences, housed in a spectacular converted power station." },
            { heading: "Day 3: Neighborhoods & Street Life", text: "Explore Notting Hill's colorful Portobello Road market on Saturday. Borough Market near London Bridge is a food lover's paradise. Brick Lane in Shoreditch offers the world's best bagels alongside extraordinary street art. Camden Market is unlike anywhere else — chaotic, creative, and completely unique to London." }
        ]
    },
    {
        icon: "fa-bicycle",
        bgClass: "bg-netherlands",
        color: "#0d47a1",
        tag: "Netherlands",
        tagColor: "#0d47a1",
        title: "Amsterdam: Canals, Culture & Tulips Guide",
        desc: "Discover why Amsterdam is one of Europe's most enchanting cities — from its Golden Age art to its world-famous tulip fields.",
        date: "March 28, 2026",
        readTime: "6 min read",
        content: [
            { heading: null, text: "Amsterdam is a city of contradictions that somehow works perfectly: it's intimate yet cosmopolitan, historic yet progressive, compact yet endlessly explorable. With 165 canals, 1,281 bridges, and more bicycles than people, it's one of the world's most livable and visitable cities." },
            { heading: "The Canal Ring (UNESCO)", text: "Amsterdam's 17th-century canal ring is a UNESCO World Heritage Site and the best way to understand the city is to walk or cycle its towpaths. The four main canals — Singel, Herengracht, Keizersgracht, and Prinsengracht — are lined with narrow merchant houses that lean at slight angles (intentionally built that way to allow goods to be hoisted up). Taking a canal boat tour at dusk is magical." },
            { heading: "Tulip Season (April–May)", text: "The Keukenhof Gardens 30 minutes from Amsterdam bloom with 7 million tulips every spring. It's one of the world's largest flower exhibitions and arguably the most colorful spectacle on earth. Beyond Keukenhof, cycling through the bulb fields of the Bollenstreek region between Leiden and Haarlem is an unforgettable experience — seas of red, yellow, and purple stretching to the horizon." },
            { heading: "Must-Visit Museums", text: "The Rijksmuseum houses Rembrandt's 'Night Watch' and Vermeer's 'The Milkmaid' — two of the Dutch Golden Age's greatest masterpieces. The Van Gogh Museum next door holds the world's largest collection of Van Gogh's work. The Anne Frank House requires booking months in advance but is one of travel's most important and moving experiences." }
        ]
    },
    {
        icon: "fa-mosque",
        bgClass: "bg-turkey",
        color: "#b71c1c",
        tag: "Turkey",
        tagColor: "#b71c1c",
        title: "Hot Air Balloons in Cappadocia: Everything You Need to Know",
        desc: "Floating over fairy chimneys at sunrise is one of travel's greatest experiences. Here's your complete planning guide.",
        date: "March 22, 2026",
        readTime: "5 min read",
        content: [
            { heading: null, text: "Watching dozens of colorful hot air balloons drift silently over Cappadocia's extraordinary landscape of 'fairy chimneys' and ancient cave dwellings at sunrise is widely considered one of the most magical experiences available to travelers anywhere on earth. Here is everything you need to know to make it happen." },
            { heading: "When to Fly", text: "Balloon flights operate year-round in Cappadocia, but the best conditions are April–June and September–October when weather is stable and the light is soft. Winter flights can be cancelled frequently due to wind. Flights always depart before sunrise (typically 5:00–5:30am) and last 60–90 minutes. Book at least 2–3 weeks in advance in peak season — they sell out fast." },
            { heading: "Choosing a Company", text: "Choose a licensed operator carefully. Royal Balloon and Butterfly Balloons are consistently the highest-rated companies with strong safety records. Expect to pay €150–220 per person for a quality flight. Be cautious of unusually cheap offers — balloon safety standards vary significantly between operators. A champagne breakfast upon landing is traditional." },
            { heading: "What to Expect", text: "You'll be collected from your hotel before dawn and driven to the launch site. Baskets typically carry 8–20 passengers. The sunrise over the Göreme Valley — with dozens of balloons floating above the rock formations as the sky turns pink and gold — is simply breathtaking. Bring a charged camera but be present in the moment. It passes quickly and stays with you forever." }
        ]
    }
];

/* ====================================
   3. HELPER: Country color gradients for detail pages
   ==================================== */
var countryGradients = {
    "France":      "linear-gradient(135deg, #1a237e, #5c6bc0, #e8a0a0)",
    "Germany":     "linear-gradient(135deg, #1b1b1b, #757575, #c62828)",
    "Turkey":      "linear-gradient(135deg, #b71c1c, #e53935, #ff8f00)",
    "Italy":       "linear-gradient(135deg, #1b5e20, #43a047, #ffffff, #e53935)",
    "Canada":      "linear-gradient(135deg, #0f3460, #e94560, #c62828)",
    "Greece":      "linear-gradient(135deg, #0d47a1, #1976d2, #42a5f5)",
    "England":     "linear-gradient(135deg, #1a237e, #37474f, #546e7a)",
    "Netherlands": "linear-gradient(135deg, #e53935, #ffffff, #1565c0)"
};

var cityBgClasses = ["bg-city-1","bg-city-2","bg-city-3","bg-city-4","bg-city-5","bg-city-6","bg-city-7","bg-city-8","bg-city-9"];

/* ====================================
   4. SEARCH FUNCTIONS
   ==================================== */
var searchList = [];
Object.keys(travelData).forEach(function(country) {
    searchList.push(country);
    travelData[country].cities.forEach(function(c){ searchList.push(c.name); });
});
var countryList = Object.keys(travelData);

function showSuggestions(val) {
    var box = document.getElementById('suggestion-box');
    if (!val) { box.style.display='none'; return; }
    var filtered = searchList.filter(function(i){ return i.toLowerCase().includes(val.toLowerCase()); }).slice(0,6);
    if (!filtered.length) { box.style.display='none'; return; }
    box.innerHTML = filtered.map(function(item){
        var icon = countryList.includes(item) ? 'fa-globe' : 'fa-city';
        return '<div onclick="selectSuggestion(\''+item+'\')"><i class="fa-solid '+icon+'"></i>'+item+'</div>';
    }).join('');
    box.style.display = 'block';
}

function selectSuggestion(val) {
    document.getElementById('fly-to').value = val;
    document.getElementById('suggestion-box').style.display = 'none';
    searchFlight();
}

function searchFlight() {
    var input = document.getElementById('fly-to').value.trim().toLowerCase();
    document.getElementById('suggestion-box').style.display = 'none';
    if (!input) return;
    var country = Object.keys(travelData).find(function(k){ return k.toLowerCase()===input; });
    if (country) { showCities(country); return; }
    var fc=null, fCity=null;
    Object.keys(travelData).forEach(function(c){
        travelData[c].cities.forEach(function(ci){ if(ci.name.toLowerCase()===input){ fc=c; fCity=ci.name; } });
    });
    if (fc) { showCityDetail(fc, fCity); return; }
    showToast('Try: France, Berlin, Istanbul, Athens, London...','error');
}

/* ====================================
   5. HOME PAGE
   ==================================== */
function showHome() {
    window.scrollTo(0,0);
    var html = `
    <div class="hero">
      <div class="hero-content">
        <p class="hero-tagline">✈ Discover The World</p>
        <h1>TRAVEL</h1>
        <div class="hero-line"></div>
        <p>WHERE DO YOU WANT TO GO?</p>
        <div class="search-box">
          <i class="fa-solid fa-magnifying-glass search-icon"></i>
          <input type="text" id="fly-to" placeholder="Search country or city (e.g. France, Athens...)"
            onkeyup="showSuggestions(this.value)"
            onkeypress="if(event.key==='Enter')searchFlight()"
            autocomplete="off">
          <div id="suggestion-box"></div>
          <button class="btn-search" onclick="searchFlight()">SEARCH <i class="fa-solid fa-paper-plane"></i></button>
        </div>
      </div>
    </div>

    <h2 class="section-title">POPULAR <span>COUNTRIES</span></h2>
    <p class="section-subtitle">CLICK ON A COUNTRY TO EXPLORE ITS FAMOUS CITIES</p>
    <div class="grid-container">`;

    Object.keys(travelData).forEach(function(country) {
        var d = travelData[country];
        html += `
        <div class="card">
          <div class="card-bg ${d.bgClass}">
            <div class="card-shape shape-1"></div>
            <div class="card-shape shape-2"></div>
            <div class="card-shape shape-3"></div>
          </div>
          <div class="card-icon">${d.emoji}</div>
          <div class="card-overlay">
            <h3>${country}</h3>
            <p>${d.tagline}</p>
            <button class="card-btn" onclick="showCities('${country}')">Explore Cities <i class="fa-solid fa-arrow-right"></i></button>
          </div>
        </div>`;
    });

    html += '</div>';
    document.getElementById('main-content').innerHTML = html;
}

/* ====================================
   6. CITIES PAGE
   ==================================== */
function showCities(countryName) {
    window.scrollTo(0,0);
    var d = travelData[countryName];
    var html = `
    <div class="detail-hero-banner" style="background:${countryGradients[countryName]}; min-height:260px;">
      <div class="detail-hero-text">
        <p class="detail-breadcrumb" onclick="showHome()">← Home / Countries</p>
        <h2>${d.emoji} ${countryName.toUpperCase()}</h2>
        <p>${d.tagline}</p>
      </div>
    </div>
    <h2 class="section-title">CITIES IN <span>${countryName.toUpperCase()}</span></h2>
    <p class="section-subtitle">SELECT A CITY TO EXPLORE</p>
    <div class="grid-container">`;

    d.cities.forEach(function(city, i) {
        html += `
        <div class="card">
          <div class="card-bg ${city.bgClass || cityBgClasses[i%9]}">
            <div class="card-shape shape-1"></div>
            <div class="card-shape shape-2"></div>
          </div>
          <div class="card-icon">${city.emoji}</div>
          <div class="card-overlay">
            <h3>${city.name}</h3>
            <p>${city.tag}</p>
            <button class="card-btn" onclick="showCityDetail('${countryName}','${city.name}')">Explore City <i class="fa-solid fa-arrow-right"></i></button>
          </div>
        </div>`;
    });

    html += `</div>
    <div style="text-align:center;padding:0 0 50px;">
      <button class="btn-navy" onclick="showHome()"><i class="fa-solid fa-arrow-left"></i> All Countries</button>
    </div>`;
    document.getElementById('main-content').innerHTML = html;
}

/* ====================================
   7. CITY DETAIL PAGE
   ==================================== */
function showCityDetail(countryName, cityName) {
    window.scrollTo(0,0);
    var city = travelData[countryName].cities.find(function(c){ return c.name===cityName; });
    var bg   = city.bgClass || 'bg-city-1';

    var chipsHTML = (city.chips||[]).map(function(c){
        return '<span class="chip">📍 '+c+'</span>';
    }).join('');

    document.getElementById('main-content').innerHTML = `
    <div class="detail-hero-banner ${bg}" style="min-height:300px;">
      <div class="card-shape shape-1"></div>
      <div class="card-shape shape-2"></div>
      <div class="detail-hero-text">
        <p class="detail-breadcrumb" onclick="showCities('${countryName}')">← ${countryName} / Cities</p>
        <h2>${city.emoji} ${cityName.toUpperCase()}</h2>
        <p>${city.tag}</p>
      </div>
    </div>
    <div class="detail-body">
      <div class="detail-main">
        <div class="detail-label">ABOUT THIS CITY</div>
        <p class="detail-info">${city.info}</p>
        <div class="detail-highlights-title">TOP HIGHLIGHTS</div>
        <div class="detail-chips">${chipsHTML}</div>
        <div class="detail-buttons" style="margin-top:28px;">
          <a href="https://www.skyscanner.com/flights-to/${cityName.toLowerCase().replace(/\s/g,'-')}" target="_blank" class="btn-gold">
            <i class="fa-solid fa-plane-departure"></i> Book Flight (Skyscanner)
          </a>
          <a href="https://www.booking.com/searchresults.html?ss=${encodeURIComponent(cityName)}" target="_blank" class="btn-teal">
            <i class="fa-solid fa-hotel"></i> Find Hotels
          </a>
          <button class="btn-navy" onclick="showCities('${countryName}')">
            <i class="fa-solid fa-arrow-left"></i> Back to ${countryName}
          </button>
        </div>
      </div>
      <div class="detail-sidebar">
        <div class="sidebar-block">
          <div class="sidebar-label">Country</div>
          <div class="sidebar-value">${travelData[countryName].emoji} ${countryName}</div>
        </div>
        <div class="sidebar-block">
          <div class="sidebar-label">Known For</div>
          <div class="sidebar-value">${city.tag}</div>
        </div>
        <div class="sidebar-block">
          <div class="sidebar-label">Best Time to Visit</div>
          <div class="sidebar-value">${city.bestTime}</div>
        </div>
        <div class="sidebar-block">
          <div class="sidebar-label">Book Your Trip</div>
          <div class="sidebar-value">
            <a href="https://www.skyscanner.com" target="_blank" style="color:#F4A824;font-weight:700;text-decoration:none;">
              <i class="fa-solid fa-external-link"></i> Skyscanner →
            </a><br><br>
            <a href="https://www.booking.com" target="_blank" style="color:#80cbc4;font-weight:700;text-decoration:none;">
              <i class="fa-solid fa-external-link"></i> Booking.com →
            </a>
          </div>
        </div>
      </div>
    </div>`;
}

/* ====================================
   8. DESTINATIONS PAGE
   ==================================== */
function showDestinationsPage() {
    window.scrollTo(0,0);
    var html = `
    <div class="destinations-banner">
      <h1>ALL DESTINATIONS</h1>
      <p>EXPLORE 8 COUNTRIES & 24 ICONIC CITIES</p>
    </div>
    <h2 class="section-title">CHOOSE YOUR <span>DESTINATION</span></h2>
    <p class="section-subtitle">BROWSE ALL COUNTRIES AND CLICK ANY CITY TO EXPLORE</p>`;

    Object.keys(travelData).forEach(function(country) {
        var d = travelData[country];
        var cityBtns = d.cities.map(function(city){
            return `<button class="dest-city-btn" onclick="showCityDetail('${country}','${city.name}')">
                      <i class="fa-solid fa-city"></i>${city.emoji} ${city.name}
                    </button>`;
        }).join('');
        html += `
        <div class="dest-country-block">
          <div class="dest-country-header">
            <div>
              <h3>${d.emoji} ${country}</h3>
              <p>${d.tagline}</p>
            </div>
            <button class="btn-teal" onclick="showCities('${country}')">View Cities <i class="fa-solid fa-arrow-right"></i></button>
          </div>
          <div class="dest-cities-row">${cityBtns}</div>
        </div>`;
    });

    document.getElementById('main-content').innerHTML = html;
}

/* ====================================
   9. BLOGS PAGE
   ==================================== */
function showBlogs() {
    window.scrollTo(0,0);
    var html = `
    <h2 class="section-title">TRAVEL <span>BLOGS</span></h2>
    <p class="section-subtitle">TIPS, GUIDES & STORIES — CLICK TO READ FULL ARTICLE</p>
    <div class="blogs-grid">`;

    blogData.forEach(function(blog, index) {
        html += `
        <div class="blog-card" onclick="showBlogDetail(${index})">
          <div class="blog-card-img ${blog.bgClass}">
            <div class="blog-img-shapes"></div>
            <i class="fa-solid ${blog.icon}"></i>
          </div>
          <div class="blog-card-body">
            <p class="blog-tag" style="color:${blog.tagColor||'#0E7C7B'}">
              <i class="fa-solid fa-tag"></i> ${blog.tag}
            </p>
            <h3>${blog.title}</h3>
            <p>${blog.desc}</p>
            <button class="blog-read-btn">READ FULL ARTICLE <i class="fa-solid fa-arrow-right"></i></button>
          </div>
        </div>`;
    });

    html += '</div>';
    document.getElementById('main-content').innerHTML = html;
}

/* ====================================
   10. BLOG DETAIL PAGE
   ==================================== */
function showBlogDetail(index) {
    window.scrollTo(0,0);
    var blog = blogData[index];

    var bodyHTML = blog.content.map(function(section){
        var out = '';
        if (section.heading) out += '<h3>'+section.heading+'</h3>';
        out += '<p>'+section.text+'</p>';
        return out;
    }).join('');

    document.getElementById('main-content').innerHTML = `
    <div class="blog-detail">
      <div class="blog-detail-header ${blog.bgClass}">
        <div class="blog-img-shapes"></div>
        <i class="fa-solid ${blog.icon}"></i>
      </div>
      <p class="blog-tag" style="color:${blog.tagColor||'#0E7C7B'}; margin-bottom:12px;">
        <i class="fa-solid fa-tag"></i> ${blog.tag}
      </p>
      <h1>${blog.title}</h1>
      <div class="blog-meta">
        <span><i class="fa-solid fa-calendar"></i> ${blog.date}</span>
        <span><i class="fa-solid fa-clock"></i> ${blog.readTime}</span>
        <span style="color:var(--gold);">Travel Global</span>
      </div>
      ${bodyHTML}
      <div style="margin-top:36px; display:flex; gap:12px; flex-wrap:wrap;">
        <button class="btn-navy" onclick="showBlogs()"><i class="fa-solid fa-arrow-left"></i> All Blogs</button>
        <button class="btn-teal" onclick="showHome()"><i class="fa-solid fa-house"></i> Home</button>
      </div>
    </div>`;
}

/* ====================================
   11. ABOUT PAGE
   ==================================== */
function showAbout() {
    window.scrollTo(0,0);
    document.getElementById('main-content').innerHTML = `
    <div class="about-hero">
      <div>
        <h1>ABOUT TRAVEL GLOBAL</h1>
        <p>BS Computer Science Project | University of Gujrat</p>
      </div>
    </div>
    <div class="about-body">
      <p>Travel Global is a university project built by BS Computer Science students at the University of Gujrat. Our goal is to showcase 8 iconic countries and 24 famous cities from around the world through a beautiful, fully offline interactive web experience.</p>
      <p>This project demonstrates modern web development using HTML, CSS, and JavaScript — including dynamic content, interactive navigation, search functionality, responsive design, and a complete offline-first architecture that works without any internet connection.</p>
      <p>We hope this inspires you to explore the world!</p>
      <div class="about-stats">
        <div class="stat-box">
          <div class="stat-num"><span>8</span></div>
          <p>Countries Covered</p>
        </div>
        <div class="stat-box">
          <div class="stat-num"><span>24</span></div>
          <p>Famous Cities</p>
        </div>
        <div class="stat-box">
          <div class="stat-num"><span>6</span></div>
          <p>Travel Blogs</p>
        </div>
        <div class="stat-box">
          <div class="stat-num">UOG</div>
          <p>University of Gujrat</p>
        </div>
      </div>
    </div>`;
}

/* ====================================
   12. CONTACT
   ==================================== */
function scrollToContact() {
    document.getElementById('footer-section').scrollIntoView({ behavior:'smooth' });
}

/* ====================================
   13. LOGIN MODAL
   ==================================== */
function openLogin()  { document.getElementById('login-modal').style.display='flex'; document.body.style.overflow='hidden'; }
function closeLogin() { document.getElementById('login-modal').style.display='none'; document.body.style.overflow=''; }

document.addEventListener('click', function(e){
    if (e.target === document.getElementById('login-modal')) closeLogin();
});

function switchTab(tab) {
    ['login','register'].forEach(function(t){
        document.getElementById('tab-'+t).classList.remove('active');
        document.getElementById('form-'+t).style.display = 'none';
    });
    document.getElementById('tab-'+tab).classList.add('active');
    document.getElementById('form-'+tab).style.display = 'block';
}

function togglePassword(id, el) {
    var inp = document.getElementById(id);
    if (inp.type==='password') { inp.type='text';     el.classList.replace('fa-eye','fa-eye-slash'); }
    else                       { inp.type='password'; el.classList.replace('fa-eye-slash','fa-eye'); }
}

function handleLogin() {
    var email = document.getElementById('login-email').value.trim();
    var pass  = document.getElementById('login-pass').value.trim();
    if (!email||!pass)           { showToast('Please fill all fields!','error'); return; }
    if (!email.includes('@'))    { showToast('Invalid email address!','error'); return; }
    if (pass.length<6)           { showToast('Password too short! (min 6)','error'); return; }
    closeLogin();
    showToast('Welcome back! Login successful ✓','success');
    document.querySelector('.btn-login').innerHTML = '<i class="fa-solid fa-user-check"></i> '+email.split('@')[0];
}

function handleRegister() {
    var name  = document.getElementById('reg-name').value.trim();
    var email = document.getElementById('reg-email').value.trim();
    var pass  = document.getElementById('reg-pass').value.trim();
    var pass2 = document.getElementById('reg-pass2').value.trim();
    if (!name||!email||!pass||!pass2) { showToast('Please fill all fields!','error'); return; }
    if (!email.includes('@'))          { showToast('Invalid email address!','error'); return; }
    if (pass.length<6)                 { showToast('Password too short! (min 6)','error'); return; }
    if (pass!==pass2)                  { showToast('Passwords do not match!','error'); return; }
    closeLogin();
    showToast('Account created! Welcome, '+name.split(' ')[0]+' ✓','success');
    document.querySelector('.btn-login').innerHTML = '<i class="fa-solid fa-user-check"></i> '+name.split(' ')[0];
}

function showForgot() { showToast('Password reset email sent! ✓','success'); }

/* ====================================
   14. TOAST
   ==================================== */
function showToast(msg, type) {
    var t = document.getElementById('toast');
    t.innerHTML = (type==='success'?'✓ ':'✗ ') + msg;
    t.className = 'toast '+type;
    t.style.display = 'flex';
    setTimeout(function(){ t.style.display='none'; }, 3200);
}

/* ====================================
   15. START
   ==================================== */
showHome();