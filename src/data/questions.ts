import { QuizQuestion } from '../types/quiz';
import earthDayNightVideo from '../assets/earth-day-night.mp4';
import earthGlobeVideo from '../assets/earth-globe-rotation.mp4';

export const EARTH_SPACE_VIDEOS = [
  {
    id: 'terminator',
    label: 'Day & Night Horizon',
    description: 'Sunlit limb & city lights across Earth',
    videoUrl: earthDayNightVideo,
    fallbackUrl:
      'https://videos.pexels.com/video-files/1851190/1851190-sd_960_540_25fps.mp4',
  },
  {
    id: 'globe',
    label: 'Full Rotating Globe',
    description: 'Planet Earth spinning between day & night',
    videoUrl: earthGlobeVideo,
    fallbackUrl:
      'https://videos.pexels.com/video-files/854225/854225-sd_640_360_30fps.mp4',
  },
];

export const GEOGRAPHY_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    type: 'multiple-choice',
    category: 'Planetary Geography',
    domain: 'Planet Earth & Maps',
    coordinates: '0.0° N, 0.0° E • Orbital View',
    question:
      'In our cover video from space, a glowing curve separates the sunlit day side of Earth from the dark night side. What do geographers call this boundary—and why does it sweep across the globe?',
    options: [
      'The Terminator — because Earth rotates from west to east on its axis',
      'The Equator — because Earth orbits around the Moon every 24 hours',
      'The Prime Meridian — because the Sun revolves around Earth',
      'The Tropics — because Earth’s magnetic poles flip every night',
    ],
    correctIndex: 0,
    funFactTag: 'Day & Night Science',
    explanation:
      'The moving twilight line between day and night is called the Terminator! Because Earth spins from west to east once every ~24 hours, eastern nations like Japan see sunrise hours before Europe or the Americas.',
    diagramId: 'terminator',
  },
  {
    id: 2,
    type: 'multiple-choice',
    category: 'Climate & Seasons',
    domain: 'Climate & Biomes',
    coordinates: '23.5° N / 23.5° S • Axial Tilt',
    question:
      'Earth’s axis is tilted at about 23.5°. When the Northern Hemisphere is tilted toward the Sun in late June, what season is beginning in Australia?',
    options: [
      'Summer',
      'Winter',
      'Spring',
      'Monsoon Season',
    ],
    correctIndex: 1,
    funFactTag: 'Opposite Hemispheres',
    explanation:
      'Seasons are always opposite in the Northern and Southern Hemispheres! While students in Europe or North America enjoy sunny June beaches, Australians are in winter—and they celebrate December holidays in warm summer weather.',
    diagramId: 'tilt',
  },
  {
    id: 3,
    type: 'true-false',
    category: 'Map Skills & Hemispheres',
    domain: 'Planet Earth & Maps',
    coordinates: '0.0° N, 20.0° E • Global Grid',
    question:
      'True or False: Africa is the ONLY continent on Earth that stretches into all four hemispheres (Northern, Southern, Eastern, and Western).',
    options: [
      'True — Both the Equator and the Prime Meridian pass through Africa',
      'False — South America and Asia also cover all four hemispheres',
    ],
    correctIndex: 0,
    funFactTag: 'Four-Hemisphere Champion',
    explanation:
      'True! The Equator (0° latitude) runs horizontally across central Africa, while the Prime Meridian (0° longitude) cuts vertically through West Africa—placing parts of the continent in every single hemisphere.',
    diagramId: 'hemispheres',
  },
  {
    id: 4,
    type: 'multiple-choice',
    category: 'Oceans & Hydrosphere',
    domain: 'Oceans & Rivers',
    coordinates: '11.3° N, 142.2° E • Western Pacific',
    question:
      'Deep in the western Pacific Ocean lies the Challenger Deep—the deepest known point on Earth’s seabed at nearly 11,000 meters below sea level. Which giant underwater trench contains it?',
    options: [
      'Puerto Rico Trench',
      'Mariana Trench',
      'Java Trench',
      'Mid-Atlantic Ridge',
    ],
    correctIndex: 1,
    funFactTag: 'Deeper Than Everest',
    explanation:
      'The Mariana Trench reaches roughly 10,935 meters (35,876 ft) down! If you placed Mount Everest (8,849 m) upside down on the ocean floor there, its peak would still be more than 2 kilometers underwater.',
    diagramId: 'trench',
  },
  {
    id: 5,
    type: 'multiple-choice',
    category: 'Landforms & Tectonics',
    domain: 'Landforms & Tectonics',
    coordinates: '27.9° N, 86.9° E • High Asia',
    question:
      'The snow-capped Himalayas—home to Mount Everest—are still rising by a few millimeters every year! Which colossal tectonic event created this mountain range?',
    options: [
      'The Indian Plate colliding into the Eurasian Plate',
      'Two plates pulling apart beneath the Atlantic Ocean',
      'A single super-volcano erupting beneath the Tibetan Plateau',
      'Massive Ice Age glaciers carving flat plains upward',
    ],
    correctIndex: 0,
    funFactTag: 'Moving Continents',
    explanation:
      'Around 50 million years ago, the fast-drifting Indian Plate crashed into the Eurasian Plate. Because neither continental plate easily sinks, the Earth’s crust buckled skyward—and the slow collision is still happening today.',
    photoUrl:
      'https://images.pexels.com/photos/32261668/pexels-photo-32261668.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    photoAlt: 'Snow-covered Himalayan mountain peaks under a bright sky',
    photoCredit: 'Himalayan Range • Field Photo',
  },
  {
    id: 6,
    type: 'multiple-choice',
    category: 'Natural Hazards',
    domain: 'Landforms & Tectonics',
    coordinates: '35.3° N, 138.7° E • Pacific Rim',
    question:
      'About 75% of Earth’s active volcanoes and 90% of all earthquakes take place along a massive 40,000-kilometer horseshoe belt around the Pacific Ocean. What is this zone called?',
    options: [
      'The Alpine-Himalayan Belt',
      'The Pacific Ring of Fire',
      'The Great Rift Valley',
      'The Mid-Ocean Trench',
    ],
    correctIndex: 1,
    funFactTag: 'Subduction Zone Power',
    explanation:
      'The Pacific Ring of Fire curves from New Zealand through Indonesia, Japan, Alaska, and down the western Americas. It is powered by oceanic tectonic plates diving (subducting) underneath neighboring plates.',
    photoUrl:
      'https://images.pexels.com/photos/11617688/pexels-photo-11617688.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    photoAlt: 'Volcanic eruption glowing at night with lava and smoke',
    photoCredit: 'Active Volcano • Pacific Rim',
  },
  {
    id: 7,
    type: 'multiple-choice',
    category: 'Weather & Climate',
    domain: 'Climate & Biomes',
    coordinates: '47.5° N, 120.5° W • Mountain Barrier',
    question:
      'Why is the sheltered inland side of a tall coastal mountain range often dry or desert-like, while the ocean-facing slope is green and rainy?',
    options: [
      'Ocean waves splash water directly over the mountain peaks',
      'Moist air rises, cools, and drops rain before crossing the crest—a "Rain Shadow"',
      'Desert rocks pull moisture underground before clouds form',
      'The Sun only heats one side of every mountain chain',
    ],
    correctIndex: 1,
    funFactTag: 'The Rain Shadow Effect',
    explanation:
      'As wet ocean air climbs a mountain (windward side), it cools and releases rain or snow. By the time the air sinks down the far side (leeward side), it is warm and dry—creating "Rain Shadow" deserts like the Atacama or Mojave!',
    diagramId: 'rainshadow',
  },
  {
    id: 8,
    type: 'multiple-choice',
    category: 'Rivers & Freshwater',
    domain: 'Oceans & Rivers',
    coordinates: '3.1° S, 60.0° W • South America',
    question:
      'Which South American river carries more water than the next seven largest rivers on Earth combined—delivering roughly 20% of all river freshwater entering our oceans?',
    options: [
      'The Orinoco River',
      'The Paraná River',
      'The Amazon River',
      'The Rio Grande',
    ],
    correctIndex: 2,
    funFactTag: 'Freshwater Giant',
    explanation:
      'While the Nile and the Amazon famously compete for longest river, the Amazon is the undisputed giant of water volume—releasing over 200,000 cubic meters of freshwater into the Atlantic Ocean every second!',
    photoUrl:
      'https://images.pexels.com/photos/38814719/pexels-photo-38814719.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    photoAlt: 'Aerial view of a winding river flowing through dense tropical rainforest',
    photoCredit: 'Tropical River Basin • Aerial View',
  },
  {
    id: 9,
    type: 'multiple-choice',
    category: 'Oceans & Ecosystems',
    domain: 'Oceans & Rivers',
    coordinates: '18.3° S, 147.7° E • Coral Sea',
    question:
      'Stretching over 2,300 kilometers and clearly visible from space, the Great Barrier Reef is the largest coral reef system on Earth. Off the coast of which country does it grow?',
    options: [
      'Brazil',
      'Indonesia',
      'Australia',
      'Madagascar',
    ],
    correctIndex: 2,
    funFactTag: 'Built by Tiny Animals',
    explanation:
      'Located off Queensland in northeastern Australia, the Great Barrier Reef isn’t made of stone—it was constructed over thousands of years by billions of tiny living organisms called coral polyps!',
    photoUrl:
      'https://images.pexels.com/photos/26447294/pexels-photo-26447294.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    photoAlt: 'Aerial photograph of turquoise ocean waves over a heart-shaped coral reef',
    photoCredit: 'Coral Sea Formation • Aerial View',
  },
  {
    id: 10,
    type: 'multiple-choice',
    category: 'World Landforms',
    domain: 'Landforms & Tectonics',
    coordinates: '32.6° S, 70.0° W • Western Spine',
    question:
      'Stretching roughly 7,000 kilometers through seven countries along the western coast of South America, what is the longest continental mountain range in the world?',
    options: [
      'The Rocky Mountains',
      'The Andes',
      'The Alps',
      'The Ural Mountains',
    ],
    correctIndex: 1,
    funFactTag: '7,000-km Mountain Spine',
    explanation:
      'The Andes run from Venezuela all the way to the southern tip of Chile and Argentina. Their tallest peak, Mount Aconcagua (6,961 m), is the highest mountain anywhere outside of Asia.',
    diagramId: 'mountainchain',
  },
  {
    id: 11,
    type: 'true-false',
    category: 'Biomes & Deserts',
    domain: 'Climate & Biomes',
    coordinates: '23.4° N, 25.6° E • Arid Zones',
    question:
      'True or False: The Sahara in North Africa is Earth’s largest HOT desert—but by scientific definition, Antarctica is actually the largest desert on the planet overall.',
    options: [
      'True — A desert is defined by extremely low precipitation, not heat',
      'False — Deserts must have golden sand dunes and temperatures over 40°C',
    ],
    correctIndex: 0,
    funFactTag: 'Ice Desert Surprise',
    explanation:
      'True! Geographers define a desert as any region receiving less than ~250 mm (10 inches) of rain or snow per year. Antarctica’s frozen interior receives very little snowfall, making it Earth’s largest cold desert!',
    photoUrl:
      'https://images.pexels.com/photos/30710172/pexels-photo-30710172.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    photoAlt: 'Sunlit golden sand dunes in the Sahara Desert casting shadows',
    photoCredit: 'Sahara Dunes • North Africa',
  },
  {
    id: 12,
    type: 'multiple-choice',
    category: 'Time Zones & Longitude',
    domain: 'Planet Earth & Maps',
    coordinates: '0.0° N, 180.0° E • Pacific Ocean',
    question:
      'Because Earth spins 360° in 24 hours, every 15° of longitude shifts local time by about one hour. What happens when a flight crosses the International Date Line (near 180°) heading EAST from Asia toward North America?',
    options: [
      'Passengers skip ahead one calendar day (e.g., Tuesday jumps to Wednesday)',
      'Passengers repeat a calendar day—going back one day (e.g., Tuesday becomes Monday)',
      'Clocks automatically move forward by exactly 12 minutes',
      'Nothing changes until crossing the Equator',
    ],
    correctIndex: 1,
    funFactTag: 'Time Travel Flight',
    explanation:
      'Crossing the International Date Line eastward subtracts one calendar day! That means a flight leaving Tokyo on Tuesday morning can arrive in Los Angeles on Monday evening—before it even left on the calendar.',
    diagramId: 'dateline',
  },
  {
    id: 13,
    type: 'multiple-choice',
    category: 'Ocean Currents',
    domain: 'Oceans & Rivers',
    coordinates: '51.5° N, 0.1° W • North Atlantic',
    question:
      'London (51° N) lies at almost the same northern latitude as freezing Labrador in Canada—yet London rarely stays frozen all winter. Which warm ocean current keeps Western Europe’s climate mild?',
    options: [
      'The Humboldt Current',
      'The Gulf Stream / North Atlantic Drift',
      'The Antarctic Circumpolar Current',
      'The Kuroshio Current',
    ],
    correctIndex: 1,
    funFactTag: 'Ocean Heat Conveyor',
    explanation:
      'The Gulf Stream carries sun-warmed water from the Gulf of Mexico northeast across the Atlantic Ocean, warming westerly winds blowing over Ireland, Britain, and even coastal Norway!',
    diagramId: 'oceanconveyor',
  },
  {
    id: 14,
    type: 'multiple-choice',
    category: 'World Regions & Cities',
    domain: 'World Regions & Culture',
    coordinates: '41.0° N, 29.0° E • Bosphorus Strait',
    question:
      'Istanbul is famous as a transcontinental city spanning BOTH Europe and Asia, divided down the middle by the narrow Bosphorus Strait. Which country is Istanbul located in?',
    options: [
      'Greece',
      'Egypt',
      'Türkiye (Turkey)',
      'Georgia',
    ],
    correctIndex: 2,
    funFactTag: 'Two-Continent Commute',
    explanation:
      'Türkiye bridges Southeastern Europe and Western Asia! Every morning in Istanbul, thousands of commuters ride ferries or underwater rail tunnels from Asia to Europe in under 20 minutes.',
    diagramId: 'strait',
  },
  {
    id: 15,
    type: 'multiple-choice',
    category: 'Unique Water Bodies',
    domain: 'Oceans & Rivers',
    coordinates: '31.5° N, 35.5° E • Jordan Rift Valley',
    question:
      'At more than 430 meters below sea level, the shores of the Dead Sea form the lowest land elevation on Earth. Why can swimmers effortlessly float on their backs without life jackets?',
    options: [
      'Warm underwater geysers constantly push swimmers upward',
      'Its water is nearly 10 times saltier than the ocean, making it super dense',
      'Gentle magnetic minerals lift objects above the surface',
      'It is the only freshwater lake with zero wind waves',
    ],
    correctIndex: 1,
    funFactTag: 'Super-Salty Buoyancy',
    explanation:
      'Rivers flow into the Dead Sea, but no river flows out! Intense desert evaporation leaves behind huge concentrations of salt and minerals (~34% salinity), making the water so dense that human bodies naturally bob at the top.',
    diagramId: 'salinity',
  },
  {
    id: 16,
    type: 'multiple-choice',
    category: 'Polar Atmosphere',
    domain: 'Climate & Biomes',
    coordinates: '69.6° N, 18.9° E • Arctic Circle',
    question:
      'Travelers near the Arctic Circle in Norway, Iceland, or northern Canada often witness the glowing Northern Lights (Aurora Borealis). What creates these shimmering curtains of light?',
    options: [
      'Moonlight bouncing off giant ocean icebergs',
      'Charged solar particles hitting Earth’s magnetic field and upper-atmosphere gases',
      'Subsurface volcanoes reflecting red and green glow onto snowclouds',
      'Freezing ocean currents evaporating into glowing mist',
    ],
    correctIndex: 1,
    funFactTag: 'Cosmic Light Show',
    explanation:
      'Earth’s magnetic field guides streams of charged solar wind particles toward the North and South Poles. When those particles collide with oxygen and nitrogen ~100 km above Earth, the gases glow in green, pink, and violet!',
    photoUrl:
      'https://images.pexels.com/photos/15487406/pexels-photo-15487406.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    photoAlt: 'Glowing green Aurora Borealis dancing over a snowy polar mountain peak',
    photoCredit: 'Aurora Borealis • Arctic Circle',
  },
  {
    id: 17,
    type: 'multiple-choice',
    category: 'World Biomes',
    domain: 'Climate & Biomes',
    coordinates: '62.0° N, 129.7° E • High Northern Latitudes',
    question:
      'Stretching in a vast belt across Canada, Alaska, Scandinavia, and Siberia just south of the treeless Arctic Tundra, which evergreen forest of pine, spruce, and fir is the world’s largest land biome?',
    options: [
      'The Tropical Savanna',
      'The Taiga (Boreal Forest)',
      'The Mediterranean Chaparral',
      'The Temperate Grassland',
    ],
    correctIndex: 1,
    funFactTag: 'Earth’s Green Belt',
    explanation:
      'Covering roughly 17% of all land on Earth, the Taiga (or Boreal Forest) has cone-shaped evergreen trees whose waxy needles shed heavy snow and survive sub-zero winters.',
    diagramId: 'biomes',
  },
  {
    id: 18,
    type: 'multiple-choice',
    category: 'Countries & Archipelagos',
    domain: 'World Regions & Culture',
    coordinates: '2.5° S, 118.0° E • Maritime Southeast Asia',
    question:
      'An archipelago is a chain or cluster of islands. Spanning over 17,000 islands between the Indian and Pacific Oceans, which nation is the world’s largest island country?',
    options: [
      'Japan',
      'The Philippines',
      'Indonesia',
      'New Zealand',
    ],
    correctIndex: 2,
    funFactTag: '17,000+ Islands',
    explanation:
      'Indonesia stretches more than 5,000 km from west to east—wider than the continental United States! Home to over 275 million people, it also sits along the Ring of Fire with more active volcanoes than any other country.',
    diagramId: 'archipelago',
  },
  {
    id: 19,
    type: 'multiple-choice',
    category: 'Polar Regions & Treaties',
    domain: 'World Regions & Culture',
    coordinates: '90.0° S, 0.0° E • South Pole',
    question:
      'Antarctica holds roughly 90% of Earth’s ice and 70% of its freshwater—yet has no permanent cities or native citizens. Which country owns Antarctica?',
    options: [
      'Norway',
      'Australia',
      'No single country—the 1959 Antarctic Treaty preserves it for peaceful science',
      'Argentina',
    ],
    correctIndex: 2,
    funFactTag: 'Continent of Science',
    explanation:
      'Under the 1959 Antarctic Treaty (now backed by more than 55 countries), military bases and mining are banned—making Antarctica a giant peaceful science reserve where researchers from many nations work side by side.',
    photoUrl:
      'https://images.pexels.com/photos/31308027/pexels-photo-31308027.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    photoAlt: 'Towering Antarctic iceberg floating in calm polar waters',
    photoCredit: 'Antarctic Peninsula • Polar Waters',
  },
  {
    id: 20,
    type: 'multiple-choice',
    category: 'Cartography & Map Skills',
    domain: 'Planet Earth & Maps',
    coordinates: 'Scale 1 : 500,000 • Field Navigation',
    question:
      'You are planning a hike using a map with a scale of 1 : 500,000 (where 1 cm on the map equals 5 km on the ground). Two mountain camps sit 6 cm apart on your map. How far apart are they in real life?',
    options: [
      '11 km',
      '30 km',
      '50 km',
      '300 km',
    ],
    correctIndex: 1,
    funFactTag: 'Master Cartographer Math',
    explanation:
      'Map scale math in action: 6 cm × 5 km per cm = 30 km! Cartographers use ratio scales like 1 : 500,000 so hikers, pilots, and explorers can turn tiny map distances into exact real-world kilometers.',
    diagramId: 'mapscale',
  },
];
