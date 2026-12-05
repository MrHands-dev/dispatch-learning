window.CARDS = window.CARDS || [];
window.CARDS.push(
{
  id: "s-magnetron",
  subject: "science",
  themes: ["military"],
  title: "The Box That Won the Radar War",
  hook: "A copper block the size of a fist gave the Allies eyes in the dark.",
  body: "Early radar used long radio waves, which needed huge antennas. In February 1940, physicists John Randall and Harry Boot at the University of Birmingham built the cavity magnetron. In a copper block drilled with holes, electrons spiralling in a magnetic field set the cavities resonating like whistles, pouring out powerful microwaves just centimetres long. Short waves meant small antennas, so radar could now fit in aircraft and ships and spot something as small as a submarine's periscope.",
  fact: "In September 1940 the Tizard Mission carried a magnetron to the United States to share it with American scientists.",
  deeper: [
    "Britain was fighting for survival and could not mass-produce the device fast enough. In exchange for American industrial muscle, the Tizard Mission handed over its best secrets. The US set up the MIT Radiation Laboratory, which developed dozens of radar systems.",
    "Centimetric radar in patrol aircraft helped turn the Battle of the Atlantic against German U-boats in 1943. Night fighters and bombers used it to find targets, and ships used it to aim guns.",
    "After the war, Raytheon engineer Percy Spencer noticed a chocolate bar melting in his pocket while working near a magnetron. The result was the microwave oven, and almost every kitchen now has a magnetron in it."
  ],
  year: 1940,
  era: "20th century",
  region: "Europe",
  wiki: ["Cavity magnetron", "Tizard Mission"],
  related: ["s-chain-home"],
  quiz: [
    { type: "mcq", q: "Which British mission took the magnetron to the US in 1940?", answer: "The Tizard Mission", options: ["The Manhattan Project", "Operation Paperclip", "The Lend-Lease Mission"] },
    { type: "short", q: "Which kitchen appliance grew out of magnetron research?", answer: "Microwave oven", accept: ["microwave", "microwaves", "the microwave"] },
    { type: "tf", q: "The magnetron let radar sets become small enough to fit in aircraft.", answer: true, explain: "Its short wavelengths allowed compact antennas." }
  ]
},
{
  id: "s-chain-home",
  subject: "science",
  themes: ["military"],
  title: "Echoes That Saved Britain",
  hook: "In 1940, a line of tall masts let Britain see the Luftwaffe coming.",
  body: "Radar sends out radio waves and listens for echoes. Because radio travels at the speed of light, the time an echo takes to return tells you how far away the object is. In 1935 Robert Watson-Watt and Arnold Wilkins showed that a BBC transmitter's signal bounced off a bomber. By 1939 Britain had a chain of radar stations, Chain Home, along its coast, able to detect aircraft well over 100 km away.",
  fact: "Chain Home's transmitter masts were about 110 metres tall.",
  deeper: [
    "Radar alone was not enough. Britain linked radar stations, observers and fighter airfields through the Dowding system. Filter rooms combined reports, and plotters moved markers on big map tables so commanders could see the battle in near real time.",
    "This meant RAF fighters did not need to waste fuel on standing patrols. They could take off when raids were detected and meet them at the right height and place. It was a huge advantage during the Battle of Britain in 1940.",
    "German leaders underestimated how important the radar network was, and attacked the stations only briefly. Integrated air defence, combining sensors, communication and response, is still the basis of modern systems."
  ],
  year: 1935,
  era: "20th century",
  region: "Europe",
  wiki: ["Chain Home", "Robert Watson-Watt", "Dowding system"],
  related: ["s-magnetron", "s-doppler"],
  quiz: [
    { type: "mcq", q: "What does a radar measure to work out how far away an object is?", answer: "How long the echo takes to return", options: ["How loud the engine is", "The object's temperature", "How bright the object is"] },
    { type: "short", q: "Which Scottish scientist led Britain's early radar work?", answer: "Robert Watson-Watt", accept: ["watson-watt", "watson watt", "robert watson watt"] },
    { type: "tf", q: "Radar works by detecting sound waves reflected from aircraft.", answer: false, explain: "Radar uses radio waves, which travel at the speed of light." }
  ]
},
{
  id: "s-sonar",
  subject: "science",
  themes: ["military"],
  title: "Seeing With Sound",
  hook: "Light dies within metres underwater, but sound can travel for kilometres.",
  body: "Radio waves and light are quickly absorbed by seawater, so you cannot use radar to find a submarine. Sound is different: it travels about 1,500 metres per second in seawater, more than four times faster than in air, and over great distances. Active sonar sends out a 'ping' and times the echo, like radar. Passive sonar just listens for the noises a submarine makes. The quieter submarine and the better listener usually win.",
  fact: "Britain's First World War-era name for sonar was ASDIC.",
  deeper: [
    "The French physicist Paul Langevin developed underwater sound transmitters using quartz crystals around 1917, prompted by the threat of U-boats and the sinking of the Titanic. Sonar was ready for wide use by the Second World War.",
    "Active sonar has a weakness: the ping announces your position to everyone listening. That is why submarines mostly rely on passive sonar and on staying quiet. Designers obsess over propeller shapes and engine mountings to reduce noise.",
    "Temperature, salt and pressure change the speed of sound in the sea, bending sound waves and creating 'shadow zones' where a submarine can hide. Knowing the ocean is as important as knowing the equipment."
  ],
  year: 1917,
  era: "20th century",
  region: "Global",
  wiki: ["Sonar", "Underwater acoustics", "Paul Langevin"],
  related: ["s-doppler"],
  quiz: [
    { type: "mcq", q: "Roughly how fast does sound travel in seawater?", answer: "About 1,500 metres per second", options: ["About 340 metres per second", "About 15,000 metres per second", "About 300,000 km per second"] },
    { type: "short", q: "What was the British WWI-era name for sonar?", answer: "ASDIC", accept: ["asdic"] },
    { type: "tf", q: "Sound travels faster in seawater than in air.", answer: true, explain: "About 1,500 m/s in seawater against about 340 m/s in air." }
  ]
},
{
  id: "s-gps-relativity",
  subject: "science",
  themes: ["military", "space"],
  title: "Einstein in Your Phone",
  hook: "Without Einstein's relativity, GPS would drift by kilometres every day.",
  body: "GPS satellites carry atomic clocks and broadcast the exact time. Your receiver measures how long signals from several satellites take to arrive and works out where you are. But the clocks are affected by relativity. Moving fast makes them tick slower, by about 7 microseconds a day. Being higher up in weaker gravity makes them tick faster, by about 45. The net result is that they run about 38 microseconds a day fast, so engineers adjust them before launch.",
  fact: "Left uncorrected, the relativity effect would make GPS positions drift by roughly 10 km a day.",
  deeper: [
    "Radio signals travel at the speed of light, about 30 cm in a billionth of a second. So a timing error of just 38 microseconds equals more than 11 km of distance. Precision timing is everything.",
    "A receiver needs signals from at least four satellites: three to fix its position in space, and a fourth to correct the error in its own cheaper clock.",
    "GPS was built by the US military. The first satellite launched in 1978, and the system became fully operational in 1995. It guides missiles and troops, but also planes, phones, farming and financial networks, which use it as a time standard."
  ],
  year: 1978,
  era: "20th century",
  region: "Space",
  wiki: ["Global Positioning System", "Error analysis for the Global Positioning System", "Gravitational time dilation"],
  related: ["s-doppler", "s-escape-velocity"],
  quiz: [
    { type: "mcq", q: "About how much do GPS satellite clocks gain per day because of relativity?", answer: "About 38 microseconds", options: ["About 38 seconds", "About 38 minutes", "They don't change at all"] },
    { type: "short", q: "What is the minimum number of satellites a receiver needs for a 3D position plus time?", answer: "Four", accept: ["4"] },
    { type: "tf", q: "Clocks on GPS satellites run slower overall than clocks on the ground.", answer: false, explain: "Overall they run faster, because the gravity effect outweighs the speed effect." }
  ]
},
{
  id: "s-v2-to-apollo",
  subject: "science",
  themes: ["military", "space"],
  title: "From London to the Moon",
  hook: "The rocket that took humans to the Moon descends from a weapon aimed at London.",
  body: "Germany's V-2, first fired in combat in September 1944, was the world's first long-range guided ballistic missile. It rose about 80 km high and fell at several times the speed of sound, so there was no warning and no defence. In a test in June 1944, one V-2 climbed to about 176 km, the first human-made object to reach space. After the war its chief engineer, Wernher von Braun, went to the US and led the team that built the Saturn V.",
  fact: "More people died building V-2s, as forced labourers in underground factories, than were killed by them in attacks.",
  deeper: [
    "The V-2 burned alcohol with liquid oxygen, using turbopumps to feed the engine and graphite vanes to steer. Those ideas fed into every early ballistic missile and space launcher.",
    "Production took place at Mittelwerk, a tunnel complex in central Germany, using prisoners from the Mittelbau-Dora concentration camp. Thousands died from starvation, disease and executions.",
    "Under Operation Paperclip, the US brought von Braun and many colleagues to America. The Soviet Union took other engineers and V-2 hardware. Both superpowers' missile and space programmes, and the space race itself, were built on that inheritance."
  ],
  year: 1944,
  era: "20th century",
  region: "Europe",
  wiki: ["V-2 rocket", "Wernher von Braun", "Operation Paperclip"],
  related: ["s-rocket-equation", "s-escape-velocity"],
  quiz: [
    { type: "mcq", q: "Under which programme did Wernher von Braun move to the US?", answer: "Operation Paperclip", options: ["Operation Overlord", "Project Mercury", "The Marshall Plan"] },
    { type: "short", q: "Which giant rocket did von Braun's team build for Apollo?", answer: "Saturn V", accept: ["saturn 5", "saturn five", "the saturn v"] },
    { type: "tf", q: "More people died building the V-2 than were killed by it in attacks.", answer: true, explain: "Thousands of forced labourers died in its underground factories." }
  ]
},
{
  id: "s-rocket-equation",
  subject: "science",
  themes: ["space"],
  title: "The Tyranny of the Rocket Equation",
  hook: "Why is a rocket almost all fuel? Blame a logarithm.",
  body: "In 1903 the Russian schoolteacher Konstantin Tsiolkovsky published the equation that governs every rocket. The speed a rocket can gain depends on its exhaust speed and on the logarithm of its starting mass divided by its final mass. Because of that logarithm, adding fuel gives diminishing returns: extra fuel must also lift itself. To reach orbit, around 85 to 90 percent of a typical rocket's launch mass is propellant. Only a few percent is the payload.",
  fact: "Rockets drop empty stages so that the remaining fuel doesn't have to push dead weight.",
  deeper: [
    "The equation is written Δv = vₑ ln(m₀/m_f). Δv is the change in velocity, vₑ the exhaust velocity, m₀ the full mass and m_f the empty mass. Reaching low Earth orbit needs a Δv of about 9 to 10 km per second, once losses to gravity and air drag are included.",
    "There are only two ways to do better: faster exhaust, from better engines or propellants, or a lighter structure. Staging cheats the equation by throwing away tanks and engines once their job is done.",
    "Tsiolkovsky also imagined space stations, airlocks and space elevators. His motto was that Earth is the cradle of humanity, but one cannot stay in the cradle forever."
  ],
  year: 1903,
  era: "20th century",
  region: "Europe",
  wiki: ["Tsiolkovsky rocket equation", "Konstantin Tsiolkovsky", "Multistage rocket"],
  related: ["s-escape-velocity", "s-v2-to-apollo", "s-ion-thruster"],
  quiz: [
    { type: "mcq", q: "Why do rockets drop stages on the way up?", answer: "To shed dead weight so the remaining fuel goes further", options: ["To slow down for re-entry", "To make the rocket aerodynamic", "To avoid breaking speed limits in the atmosphere"] },
    { type: "short", q: "Which Russian schoolteacher published the rocket equation in 1903?", answer: "Tsiolkovsky", accept: ["konstantin tsiolkovsky", "tsiolkovskii", "tsiolkovskiy"] },
    { type: "tf", q: "Doubling a rocket's fuel doubles the final speed it can reach.", answer: false, explain: "The relationship is logarithmic, so returns diminish." }
  ]
},
{
  id: "s-escape-velocity",
  subject: "science",
  themes: ["space"],
  title: "Falling and Always Missing",
  hook: "An orbit is just falling around the Earth so fast you keep missing it.",
  body: "Isaac Newton imagined a cannon on a very tall mountain. Fire a ball slowly and it lands nearby. Fire faster and it lands further away. Fire at about 7.8 km per second, near Earth's surface, and the ground curves away as fast as the ball falls: it is in orbit. Fire at about 11.2 km per second and it never comes back. That is escape velocity. Astronauts float because they are falling with their spacecraft, not because there is no gravity.",
  fact: "At the International Space Station's height, gravity is still about 90 percent as strong as on the ground.",
  deeper: [
    "Escape velocity does not depend on the mass of the object being launched, only on the mass and size of the planet or moon. It is about 2.4 km per second on the Moon, which is why lunar modules could be so small.",
    "In practice, rockets don't need to reach escape velocity at ground level. They climb out of the thick atmosphere first, then accelerate. Engines can keep firing, so a rocket is not like a cannonball.",
    "Black holes are places where escape velocity exceeds the speed of light. Nothing, not even light, can get out."
  ],
  year: null,
  era: "Timeless",
  region: "Global",
  wiki: ["Escape velocity", "Newton's cannonball", "Orbit"],
  related: ["s-rocket-equation", "s-gravity-assist"],
  quiz: [
    { type: "mcq", q: "What is Earth's escape velocity, approximately?", answer: "11.2 km per second", options: ["1.1 km per second", "3.4 km per second", "112 km per second"] },
    { type: "short", q: "Whose thought experiment with a mountain-top cannon explained orbits?", answer: "Isaac Newton", accept: ["newton"] },
    { type: "tf", q: "Astronauts on the ISS float because there is no gravity at that height.", answer: false, explain: "Gravity is about 90% as strong there; they float because they are in free fall." }
  ]
},
{
  id: "s-kessler",
  subject: "science",
  themes: ["space", "military"],
  title: "The Orbital Chain Reaction",
  hook: "One collision in space could start a cascade that locks us out of orbit.",
  body: "In 1978 NASA scientist Donald Kessler warned of a danger. Objects in low orbit travel at around 7 to 8 km per second. At those speeds, even a paint fleck can damage a spacecraft, and a collision between two satellites makes thousands of fragments. Each fragment can hit something else and make more. If the density of debris passes a tipping point, collisions could cascade, filling key orbits with shrapnel for decades. This is the Kessler syndrome.",
  fact: "In 2009 a working Iridium satellite and a dead Russian satellite, Kosmos 2251, collided by accident.",
  deeper: [
    "In 2007 China destroyed one of its own weather satellites with a missile, creating one of the largest debris clouds ever recorded, with thousands of trackable pieces. Russia's 2021 anti-satellite test forced the International Space Station's crew to shelter.",
    "Space agencies track tens of thousands of objects larger than about 10 cm, but there are many more smaller pieces. The ISS regularly fires its thrusters to dodge debris.",
    "Solutions include designing satellites to burn up quickly at the end of their life, moving old satellites to graveyard orbits, and experimental missions to capture debris with nets or harpoons."
  ],
  year: 1978,
  era: "20th century",
  region: "Space",
  wiki: ["Kessler syndrome", "Space debris", "2007 Chinese anti-satellite missile test"],
  related: ["s-escape-velocity"],
  quiz: [
    { type: "mcq", q: "Which 2007 event created one of the largest debris clouds ever?", answer: "A Chinese anti-satellite missile test", options: ["The Space Shuttle Columbia breakup", "A solar storm", "The deorbit of Mir"] },
    { type: "short", q: "Which NASA scientist described the debris cascade in 1978?", answer: "Donald Kessler", accept: ["kessler", "don kessler"] },
    { type: "tf", q: "Debris in low orbit travels at around 7 to 8 km per second.", answer: true, explain: "That speed is why even tiny fragments are dangerous." }
  ]
},
{
  id: "s-gravity-assist",
  subject: "science",
  themes: ["space"],
  title: "Stealing Speed From Planets",
  hook: "Spacecraft reach the outer planets by borrowing a tiny bit of a planet's momentum.",
  body: "A gravity assist, or slingshot, sends a spacecraft close past a planet. Relative to the planet, the craft swings round and leaves at the same speed it arrived. But the planet is moving around the Sun, so relative to the Sun the spacecraft can come out much faster, or slower, with a new direction. The planet loses an immeasurably tiny amount of orbital speed in return. No fuel needed.",
  fact: "Both Voyager probes used gravity assists, and Voyager 2 flew past Jupiter, Saturn, Uranus and Neptune.",
  deeper: [
    "In the 1960s, NASA engineer Gary Flandro noticed that the outer planets would line up in the late 1970s in a way that happens only about once every 175 years. A spacecraft could hop from one to the next. That 'Grand Tour' became the Voyager missions, launched in 1977.",
    "Gravity assists can also slow a craft down. Missions to Mercury fly past Earth and Venus several times to shed speed, because falling towards the Sun makes a craft speed up.",
    "Energy is still conserved: the spacecraft's gain is the planet's loss. Since a planet is trillions of times more massive, its orbit barely changes."
  ],
  year: 1977,
  era: "20th century",
  region: "Space",
  wiki: ["Gravity assist", "Voyager program", "Planetary Grand Tour"],
  related: ["s-escape-velocity"],
  quiz: [
    { type: "mcq", q: "Where does the extra speed in a gravity assist come from?", answer: "The planet's motion around the Sun", options: ["The planet's magnetic field", "The planet's atmosphere", "The spacecraft's hidden fuel reserve"] },
    { type: "short", q: "Which pair of probes used a rare planetary alignment for a 'Grand Tour'?", answer: "Voyager", accept: ["voyagers", "voyager probes", "voyager 1 and 2", "voyager 2"] },
    { type: "tf", q: "A gravity assist breaks the law of conservation of energy.", answer: false, explain: "The spacecraft gains energy and the planet loses the same amount." }
  ]
},
{
  id: "s-heat-shield",
  subject: "science",
  themes: ["space", "military"],
  title: "Why Capsules Are Blunt",
  hook: "To survive coming home from space, you want the least streamlined shape possible.",
  body: "A spacecraft returning from orbit carries enormous kinetic energy that must be turned into heat. Most of the heating isn't friction. The craft compresses the air in front of it so violently that a shock wave forms and the trapped air becomes glowing hot. In 1951 NACA engineer H. Julian Allen realised that a blunt shape pushes that shock wave out in front, so much of the heat goes into the air instead of the vehicle. Sharp, sleek shapes burn up.",
  fact: "Apollo capsules re-entered at around 11 km per second, and their heat shields faced temperatures of around 2,700 degrees Celsius.",
  deeper: [
    "Many heat shields are ablative: they slowly char and burn away, carrying heat with them as material leaves the surface. Apollo used a resin in a honeycomb structure. The Space Shuttle instead used reusable silica tiles that shed heat so quickly you could hold one by its edge moments after it came out of an oven.",
    "Allen's blunt-body idea was first needed for nuclear warheads on ballistic missiles, which also have to survive re-entry. Military and space technology grew up together.",
    "During re-entry, the ionised air around a capsule blocks radio signals, causing the famous communications blackout."
  ],
  year: 1951,
  era: "20th century",
  region: "Americas",
  wiki: ["Atmospheric entry", "Heat shield", "H. Julian Allen"],
  related: ["s-escape-velocity"],
  quiz: [
    { type: "mcq", q: "What mainly heats a capsule during re-entry?", answer: "Compression of the air in front of it", options: ["Its own engines", "Sunlight in the upper atmosphere", "Electrical sparks from lightning"] },
    { type: "short", q: "What type of heat shield chars and burns away to carry heat off?", answer: "Ablative", accept: ["ablative shield", "ablative heat shield"] },
    { type: "tf", q: "Blunt shapes survive re-entry better than sharp needle shapes.", answer: true, explain: "A blunt body pushes the hot shock wave away from its surface." }
  ]
},
{
  id: "s-chain-reaction",
  subject: "science",
  themes: ["military"],
  title: "One Neutron Becomes a Billion",
  hook: "The atomic bomb rests on one idea: a reaction that feeds itself.",
  body: "When a uranium-235 or plutonium-239 nucleus absorbs a neutron, it can split, releasing energy and two or three more neutrons. If, on average, at least one of those goes on to split another nucleus, the reaction sustains itself. That needs enough material packed closely enough: a critical mass. In a reactor, the chain is carefully controlled. In a bomb, it multiplies through many generations in about a millionth of a second, releasing a vast amount of energy.",
  fact: "On 2 December 1942, under a sports stadium in Chicago, Enrico Fermi's team ran the first self-sustaining nuclear chain reaction.",
  deeper: [
    "The Manhattan Project took fission from laboratory curiosity to weapon in under three years. The hardest part was producing material: separating rare uranium-235 from ordinary uranium, and breeding plutonium in reactors.",
    "Two bomb designs emerged. The gun type fired one sub-critical piece of uranium into another; it was used on Hiroshima. Plutonium needed a harder method, implosion, where explosives squeeze a sphere to supercritical density. That design was tested at Trinity in New Mexico on 16 July 1945 and used on Nagasaki.",
    "The same physics powers nuclear reactors, which generate around a tenth of the world's electricity."
  ],
  year: 1942,
  era: "20th century",
  region: "Americas",
  wiki: ["Nuclear chain reaction", "Chicago Pile-1", "Critical mass"],
  related: ["s-haber"],
  quiz: [
    { type: "mcq", q: "Where did the first self-sustaining nuclear chain reaction take place?", answer: "Chicago", options: ["Los Alamos", "Berlin", "Cambridge"] },
    { type: "short", q: "What is the minimum amount of fissile material for a self-sustaining chain reaction called?", answer: "Critical mass", accept: ["the critical mass"] },
    { type: "tf", q: "The Trinity test device used plutonium.", answer: true, explain: "It tested the plutonium implosion design." }
  ]
},
{
  id: "s-haber",
  subject: "science",
  themes: ["military"],
  title: "Bread From Air, Bombs From Air",
  hook: "One chemical reaction feeds billions of people and fuelled a world war.",
  body: "Plants need nitrogen, and the air is almost 80 percent nitrogen, but it is locked in a molecule that is very hard to break. In 1909 German chemist Fritz Haber found a way to combine nitrogen from the air with hydrogen to make ammonia, using high pressure, heat and a catalyst. Carl Bosch scaled it up for industry by 1913. Ammonia makes fertiliser. It also makes nitrates, the raw material for explosives.",
  fact: "Fertiliser made by the Haber–Bosch process is estimated to support food for around half the world's people.",
  deeper: [
    "Before Haber, the main source of nitrates was mined saltpetre from Chile. In the First World War the British naval blockade cut Germany off from it. Without the Haber–Bosch process, Germany would have run short of explosives early in the war.",
    "Haber also led Germany's chemical weapons programme, overseeing the first large chlorine gas attack at Ypres in 1915. He received the Nobel Prize in Chemistry in 1918, a deeply controversial choice.",
    "Today the process uses around 1 to 2 percent of the world's energy, mostly natural gas for hydrogen. Making 'green' ammonia from renewable hydrogen is a major challenge for cutting emissions."
  ],
  year: 1909,
  era: "20th century",
  region: "Europe",
  wiki: ["Haber process", "Fritz Haber"],
  related: ["s-gunpowder", "s-chain-reaction"],
  quiz: [
    { type: "mcq", q: "What does the Haber process make?", answer: "Ammonia", options: ["Chlorine", "Nitroglycerin", "Penicillin"] },
    { type: "short", q: "Which gas did Fritz Haber help weaponise in the First World War?", answer: "Chlorine", accept: ["chlorine gas"] },
    { type: "tf", q: "Before the Haber process, Germany got most of its nitrates from coal mines in the Ruhr.", answer: false, explain: "The main source was mined saltpetre from Chile, which the blockade cut off." }
  ]
},
{
  id: "s-penicillin",
  subject: "science",
  themes: ["military"],
  title: "The Mould That Saved an Army",
  hook: "A contaminated dish and a mouldy melon changed battlefield medicine forever.",
  body: "In 1928 Alexander Fleming noticed that mould on a bacteria dish in his London lab had killed the bacteria around it. He named the substance penicillin, but couldn't purify enough to use. In 1940 Howard Florey and Ernst Chain at Oxford showed it could cure infections in mice and then people. The problem was quantity. With Britain under attack, production moved to the United States, where deep tanks of fermenting mould produced it on an industrial scale.",
  fact: "A high-yielding strain of the mould was found on a cantaloupe melon from a market in Peoria, Illinois.",
  deeper: [
    "In earlier wars, infected wounds killed huge numbers of soldiers. Penicillin could cure blood poisoning, gangrene-risk infections and pneumonia that had often been fatal.",
    "American drug companies and the War Production Board organised mass manufacture. Millions of doses were ready for the D-Day landings in June 1944.",
    "Fleming, Florey and Chain shared the Nobel Prize in 1945. In his Nobel lecture, Fleming warned that misusing penicillin could breed resistant bacteria. Antibiotic resistance is now one of the biggest threats in medicine."
  ],
  year: 1928,
  era: "20th century",
  region: "Europe",
  wiki: ["Penicillin", "Alexander Fleming", "Howard Florey"],
  related: ["s-triage"],
  quiz: [
    { type: "mcq", q: "Who discovered penicillin in 1928?", answer: "Alexander Fleming", options: ["Louis Pasteur", "Howard Florey", "Joseph Lister"] },
    { type: "short", q: "A high-yield penicillin mould was found on which fruit?", answer: "Cantaloupe", accept: ["melon", "a cantaloupe", "cantaloupe melon", "rockmelon"] },
    { type: "tf", q: "Penicillin was widely available to soldiers in the First World War.", answer: false, explain: "Mass production only began during the Second World War." }
  ]
},
{
  id: "s-stealth",
  subject: "science",
  themes: ["military"],
  title: "The Plane Shaped Like a Diamond",
  hook: "The first stealth jet looked strange because its designers could only calculate flat surfaces.",
  body: "Radar sees an aircraft when radio waves bounce back to the receiver. Rounded surfaces scatter some energy back from almost any angle. Lockheed's F-117 Nighthawk, first flown in 1981, was built from flat, angled panels that bounced radar away in a few narrow directions, like a mirror, so very little came back. Radar-absorbent coatings soaked up much of the rest. The result was a radar reflection many times smaller than a normal aircraft's.",
  fact: "The maths came partly from a 1962 paper by Soviet physicist Pyotr Ufimtsev, which Lockheed engineers found in translation.",
  deeper: [
    "In the 1970s computers were too weak to model radar reflections from curved surfaces. Breaking the shape into flat facets made the calculations possible. Engineers nicknamed an early design the 'Hopeless Diamond' because it seemed too unstable to fly. Computer-controlled flight systems solved that.",
    "Later stealth aircraft like the B-2 bomber and F-22 use smooth curves, made possible by more powerful computers.",
    "Stealth is not invisibility. It shrinks detection range, buying time and surprise. In 1999 an F-117 was shot down over Serbia, partly because it flew predictable routes and long-wavelength radar could still glimpse it."
  ],
  year: 1981,
  era: "20th century",
  region: "Americas",
  wiki: ["Lockheed F-117 Nighthawk", "Stealth technology", "Radar cross section"],
  related: ["s-chain-home"],
  quiz: [
    { type: "mcq", q: "Why did the F-117 have flat, angled panels?", answer: "To reflect radar away from the receiver", options: ["To carry more fuel", "To fly faster than sound", "To make it easier to paint"] },
    { type: "short", q: "Which Soviet physicist's equations helped Lockheed design stealth shapes?", answer: "Pyotr Ufimtsev", accept: ["ufimtsev", "petr ufimtsev"] },
    { type: "tf", q: "Stealth aircraft are completely invisible to radar.", answer: false, explain: "Stealth reduces detection range but doesn't make aircraft invisible." }
  ]
},
{
  id: "s-one-time-pad",
  subject: "science",
  themes: ["spies"],
  title: "The Only Unbreakable Code",
  hook: "There is a cipher that is mathematically impossible to crack, if you follow the rules exactly.",
  body: "A one-time pad combines each letter of a message with a letter from a key of truly random letters. If the key is as long as the message, truly random, kept secret and never used again, the ciphertext gives away nothing at all. Any message of the same length is equally possible. Spies carried pads of random numbers, often tiny booklets, and destroyed each page after use. The weak point is never the maths; it is people.",
  fact: "Claude Shannon proved mathematically in the 1940s that a properly used one-time pad has perfect secrecy.",
  deeper: [
    "The idea took shape around 1917, when Gilbert Vernam built a teleprinter that combined messages with a key tape. Army officer Joseph Mauborgne realised that a truly random, never-reused key made it unbreakable.",
    "During the Second World War, Soviet code clerks under pressure reused some pad pages. The American Venona project exploited the reuse to read parts of thousands of messages, exposing spies inside the Manhattan Project.",
    "The Moscow–Washington hotline set up after the Cuban Missile Crisis used one-time tapes. The pad's weakness is practical: you must safely deliver as much secret key as you will ever send, which is why modern systems use public-key methods instead."
  ],
  year: 1917,
  era: "20th century",
  region: "Global",
  wiki: ["One-time pad", "Venona project", "Claude Shannon"],
  related: ["s-enigma-flaw", "s-steganography"],
  quiz: [
    { type: "mcq", q: "Which rule must a one-time pad key follow to be unbreakable?", answer: "Random, as long as the message, never reused", options: ["Short and easy to remember", "Changed once a year", "Based on a well-known book"] },
    { type: "short", q: "Who proved mathematically that the one-time pad has perfect secrecy?", answer: "Claude Shannon", accept: ["shannon"] },
    { type: "tf", q: "Reused one-time pad pages helped US codebreakers read Soviet messages.", answer: true, explain: "The Venona project exploited the reuse." }
  ]
},
{
  id: "s-enigma-flaw",
  subject: "science",
  themes: ["spies", "military"],
  title: "The Letter That Couldn't Be Itself",
  hook: "Enigma had about 158 million million million settings and one tiny design flaw.",
  body: "The German Enigma machine scrambled each letter through rotating wheels, then a reflector sent the signal back through the wheels another way. The rotors stepped with every keypress, so the same letter encrypted differently each time. But the reflector meant a letter could never be encrypted as itself. Codebreakers used this with 'cribs', words they guessed were in a message, like weather reports. Any position where a crib letter matched the ciphertext letter could be ruled out.",
  fact: "Enigma's daily settings changed every day, so the codebreakers had to solve them again each morning.",
  deeper: [
    "Operators also made mistakes, such as repeating message keys or sending predictable phrases. Polish mathematicians exploited the key repetition in the 1930s. At Bletchley Park, Alan Turing and Gordon Welchman designed the Bombe, an electromechanical machine that tested thousands of rotor settings against a crib.",
    "The flaw shows a general rule of security: any pattern that limits randomness is a foothold. Modern ciphers are designed so the output looks completely random.",
    "The German navy used a four-rotor Enigma from 1942, which caused a long blackout in reading U-boat messages until captured material and new Bombes broke back in."
  ],
  year: 1940,
  era: "20th century",
  region: "Europe",
  wiki: ["Enigma machine", "Cryptanalysis of the Enigma", "Bombe"],
  related: ["s-one-time-pad"],
  quiz: [
    { type: "mcq", q: "What was Enigma's built-in weakness?", answer: "A letter never encrypted as itself", options: ["It only had ten rotor settings", "It printed messages in plain text", "It couldn't encrypt numbers"] },
    { type: "short", q: "What did codebreakers call a guessed piece of plaintext?", answer: "Crib", accept: ["a crib", "cribs"] },
    { type: "tf", q: "Enigma's settings changed only once a year.", answer: false, explain: "Key settings changed daily." }
  ]
},
{
  id: "s-jet-engine",
  subject: "science",
  themes: ["military"],
  title: "Suck, Squeeze, Bang, Blow",
  hook: "Two engineers in rival countries invented the jet engine at almost the same time.",
  body: "A jet engine sucks air in, squeezes it with a spinning compressor, mixes it with fuel and burns it, then blasts the hot gas out through a turbine and a nozzle. The turbine takes some energy from the exhaust to spin the compressor. The rest pushes the aircraft forward: Newton's third law. Britain's Frank Whittle patented a turbojet in 1930. Germany's Hans von Ohain built one independently, and in August 1939 the Heinkel He 178 made the first jet-powered flight.",
  fact: "The first operational jet fighter, Germany's Messerschmitt Me 262, entered service in 1944.",
  deeper: [
    "Piston engines driving propellers struggled above about 700 km/h, because propeller tips approach the speed of sound and lose efficiency. Jets broke that barrier, and also worked better at high altitude.",
    "Whittle struggled for years to get funding. Britain's first jet, the Gloster E.28/39, flew in 1941, and the Gloster Meteor entered service in 1944, just after the Me 262.",
    "Modern airliners use turbofans, where a big front fan pushes much of the air around the core. They are quieter and far more fuel-efficient than early turbojets."
  ],
  year: 1939,
  era: "20th century",
  region: "Europe",
  wiki: ["Jet engine", "Frank Whittle", "Heinkel He 178"],
  related: ["s-sidewinder"],
  quiz: [
    { type: "mcq", q: "Which aircraft made the first jet-powered flight, in 1939?", answer: "Heinkel He 178", options: ["Gloster Meteor", "Messerschmitt Me 262", "Bell X-1"] },
    { type: "short", q: "Which British engineer patented a turbojet in 1930?", answer: "Frank Whittle", accept: ["whittle"] },
    { type: "tf", q: "In a jet engine, the turbine drives the compressor.", answer: true, explain: "The turbine extracts energy from the exhaust to spin the compressor." }
  ]
},
{
  id: "s-gunpowder",
  subject: "science",
  themes: ["military", "empires"],
  title: "An Elixir That Exploded",
  hook: "Gunpowder was discovered by alchemists looking for the secret of eternal life.",
  body: "Chinese alchemists in the 9th century, experimenting with mixtures for an elixir of immortality, combined saltpetre, sulfur and charcoal and got a fierce, fast flame. The secret is saltpetre, potassium nitrate, which supplies oxygen. Normal fires must pull oxygen from the air, but gunpowder carries its own, so it burns explosively even when packed tight. China used it in fire arrows, bombs and 'fire lances' before true guns appeared. The knowledge spread west along trade and war routes.",
  fact: "Classic black powder is roughly 75 percent saltpetre, 15 percent charcoal and 10 percent sulfur.",
  deeper: [
    "Gunpowder is a 'low explosive': it burns very rapidly rather than detonating, producing hot gas that pushes a bullet or shell. That's ideal for guns, because a detonation would burst the barrel.",
    "By the 1300s, gunpowder weapons had reached the Islamic world and Europe. Cannon helped Ottomans take Constantinople and transformed castle design, while handguns slowly ended the age of armoured knights.",
    "Getting enough saltpetre was a strategic problem for centuries. States dug it from caves and manure heaps and fought over sources in India. In the 1800s chemists found far more powerful explosives, like nitroglycerin."
  ],
  year: 850,
  era: "Medieval",
  region: "Asia",
  wiki: ["Gunpowder", "History of gunpowder", "Fire lance"],
  related: ["s-haber", "s-trebuchet"],
  quiz: [
    { type: "mcq", q: "Which gunpowder ingredient supplies the oxygen?", answer: "Saltpetre", options: ["Charcoal", "Sulfur", "Iron filings"] },
    { type: "short", q: "In which country was gunpowder invented?", answer: "China", accept: ["ancient china"] },
    { type: "tf", q: "Gunpowder can burn without air because saltpetre supplies its oxygen.", answer: true, explain: "That built-in oxidiser is what makes it burn explosively when packed tight." }
  ]
},
{
  id: "s-chronometer",
  subject: "science",
  themes: ["empires"],
  title: "A Clock That Found Longitude",
  hook: "For centuries, ships couldn't tell how far east or west they were. A carpenter fixed it.",
  body: "Sailors could find latitude from the height of the Sun or stars. Longitude was the killer problem. The Earth turns 15 degrees an hour, so if you know the time at your home port and your local noon, the difference tells you your longitude. That needs a clock that keeps accurate time on a rolling, damp ship for months. Clockmaker John Harrison, a self-taught carpenter, spent decades building one. His H4 watch, tested in 1761, lost only seconds on a voyage to Jamaica.",
  fact: "In 1714 the British Parliament offered a prize of up to £20,000 for a practical way to find longitude at sea.",
  deeper: [
    "The prize followed disasters like the wreck of a British fleet off the Isles of Scilly in 1707, when navigators misjudged their position and well over a thousand sailors drowned.",
    "Astronomers favoured another method, the 'lunar distance', using the Moon's position against the stars. The Board of Longitude was slow to accept Harrison's clock, and he received most of his reward only after the king intervened.",
    "Chronometers made navigation reliable. Captain James Cook took a copy of H4 on his second Pacific voyage. Accurate charts, safer voyages and faster trade helped Britain build a global maritime empire."
  ],
  year: 1761,
  era: "Early Modern",
  region: "Europe",
  wiki: ["Marine chronometer", "John Harrison", "Longitude rewards"],
  related: ["s-gps-relativity"],
  quiz: [
    { type: "mcq", q: "How many degrees does the Earth turn in one hour?", answer: "15", options: ["1", "24", "60"] },
    { type: "short", q: "Which self-taught clockmaker built the H4 sea watch?", answer: "John Harrison", accept: ["harrison"] },
    { type: "tf", q: "Harrison's H4 was tested on a voyage to Jamaica.", answer: true, explain: "On the 1761 voyage it lost only a few seconds." }
  ]
},
{
  id: "s-damascus-steel",
  subject: "science",
  themes: ["military", "empires"],
  title: "The Lost Secret of Damascus Steel",
  hook: "Legendary blades with watery patterns were made with a technique nobody could reproduce for centuries.",
  body: "Damascus blades, famous across the medieval Middle East, had swirling patterns like flowing water and a reputation for being both hard and tough. They were forged from wootz, a crucible steel made in India and Sri Lanka by melting iron with carbon-rich material in sealed clay pots. Careful forging at the right temperatures lined up bands of hard carbide particles, creating the pattern. By the 1700s, production had declined and the method was lost.",
  fact: "A 2006 study reported carbon nanotubes inside the steel of a 17th-century Damascus sabre.",
  deeper: [
    "Researchers think trace impurities in particular Indian ores, such as vanadium, were essential for forming the carbide bands. When those ore sources ran out or trade routes changed, smiths could no longer get the same results.",
    "Steel's properties depend on carbon content and heat treatment. Too little carbon and it is soft; too much and it is brittle. Damascus blades combined a hard edge with a body that would not shatter.",
    "Modern 'Damascus' knives are usually pattern-welded, made by folding and welding layers of different steels. They look similar, but the original crucible technique is a different process."
  ],
  year: null,
  era: "Medieval",
  region: "Middle East",
  wiki: ["Damascus steel", "Wootz steel", "Crucible steel"],
  related: ["s-gunpowder"],
  quiz: [
    { type: "mcq", q: "Where did the steel for Damascus blades originally come from?", answer: "India and Sri Lanka", options: ["Spain", "Scandinavia", "Japan"] },
    { type: "short", q: "What is the name of the Indian crucible steel used for Damascus blades?", answer: "Wootz", accept: ["wootz steel"] },
    { type: "tf", q: "Damascus blades were mostly made from iron ore mined near Damascus.", answer: false, explain: "They were forged from wootz steel imported from South Asia." }
  ]
},
{
  id: "s-doppler",
  subject: "science",
  themes: ["military", "space"],
  title: "The Siren Trick That Tracks Satellites",
  hook: "The change in a passing siren's pitch led to the first satellite navigation system.",
  body: "When a sound source moves towards you, its waves bunch up and the pitch rises; moving away, they stretch out and the pitch falls. Christian Doppler described the effect in 1842. It works for radio and light too. Doppler radar measures speed, from police speed guns to weather radar and fighter jets picking out moving targets from ground clutter. Astronomers use the shift of starlight to measure how fast galaxies are moving away.",
  fact: "In 1957 two physicists tracked Sputnik by measuring the Doppler shift of its beeps, and worked out its orbit.",
  deeper: [
    "At the Johns Hopkins Applied Physics Laboratory, William Guier and George Weiffenbach realised that if you could find a satellite's orbit from the ground, you could reverse the maths: a known satellite could tell you where you were.",
    "That idea became Transit, a US Navy system that let submarines fix their position for aiming missiles. It was the forerunner of GPS.",
    "In 1845 the Dutch scientist Buys Ballot tested Doppler's theory by putting trumpeters on a moving train while musicians on the platform listened to the pitch change."
  ],
  year: 1842,
  era: "19th century",
  region: "Europe",
  wiki: ["Doppler effect", "Transit (satellite)", "Doppler radar"],
  related: ["s-gps-relativity", "s-chain-home"],
  quiz: [
    { type: "mcq", q: "How did scientists work out Sputnik's orbit in 1957?", answer: "By measuring the Doppler shift of its radio signal", options: ["By photographing it with telescopes", "By asking Soviet scientists", "By radar echoes from the Moon"] },
    { type: "short", q: "In what year did Christian Doppler describe the effect?", answer: "1842", accept: [] },
    { type: "tf", q: "An approaching siren sounds lower pitched than a departing one.", answer: false, explain: "Approaching sounds are higher pitched; departing ones lower." }
  ]
},
{
  id: "s-trebuchet",
  subject: "science",
  themes: ["military", "empires"],
  title: "Gravity as a Weapon",
  hook: "The medieval trebuchet turned a falling weight into a castle-wrecking machine.",
  body: "A counterweight trebuchet is a giant lever. A heavy box of stones or earth sits on the short arm; the projectile sits in a sling on the long arm. When the weight drops, its potential energy swings the long arm up at high speed, and the sling adds even more speed before releasing. Counterweight trebuchets spread across the Mediterranean and Middle East from the 12th century and could hurl heavy stones far enough to smash walls from beyond arrow range.",
  fact: "In 1304 Edward I of England had a giant trebuchet called Warwolf built at the siege of Stirling Castle.",
  deeper: [
    "Earlier traction trebuchets were powered by teams of people pulling ropes. The counterweight design was more consistent: the same weight falling the same distance gives the same throw, so crews could adjust and hit the same spot repeatedly.",
    "The physics is a lesson in energy conversion: potential energy into the kinetic energy of the projectile. The sling works like a longer arm, increasing the release speed.",
    "According to chroniclers, Stirling's garrison tried to surrender before Warwolf was finished, but Edward made them wait until he had tested it. Gunpowder artillery replaced trebuchets during the 1400s."
  ],
  year: 1304,
  era: "Medieval",
  region: "Europe",
  wiki: ["Trebuchet", "Warwolf"],
  related: ["s-gunpowder"],
  quiz: [
    { type: "mcq", q: "What powers a counterweight trebuchet?", answer: "A falling heavy weight", options: ["Twisted ropes", "Gunpowder", "Steam pressure"] },
    { type: "short", q: "What was Edward I's giant trebuchet at Stirling called?", answer: "Warwolf", accept: ["war wolf", "loup de guerre"] },
    { type: "tf", q: "A counterweight trebuchet turns potential energy into kinetic energy.", answer: true, explain: "The falling weight's stored energy becomes the speed of the projectile." }
  ]
},
{
  id: "s-night-vision",
  subject: "science",
  themes: ["military", "spies"],
  title: "Why Night Vision Is Green",
  hook: "Night-vision goggles don't see in the dark; they multiply the light that's already there.",
  body: "Image-intensifier goggles collect faint light from stars, the Moon or the sky's glow. Incoming photons hit a photocathode, which releases electrons. Those are multiplied thousands of times in a microchannel plate, a disc riddled with tiny tubes, then hit a phosphor screen that glows. The screen is green because the human eye can tell apart more shades of green than of any other colour, so you see more detail. In total darkness, they show nothing.",
  fact: "Thermal cameras work differently: they detect infrared heat given off by warm objects, so they can see in complete darkness.",
  deeper: [
    "Early night-vision devices of the Second World War needed an infrared lamp to light the scene, which an enemy with the same equipment could spot. Passive 'starlight scopes' used in Vietnam needed no lamp at all.",
    "Thermal imaging can see people hidden in shadows, smoke or light foliage, because their bodies are warmer than the background. It cannot see through glass, which blocks long-wave infrared.",
    "Modern systems often fuse both: intensified light for detail and thermal for spotting warm targets. Newer goggles use white phosphor, which many users find more natural."
  ],
  year: null,
  era: "20th century",
  region: "Global",
  wiki: ["Night-vision device", "Image intensifier", "Thermography"],
  related: ["s-sidewinder"],
  quiz: [
    { type: "mcq", q: "Why are night-vision images usually green?", answer: "Our eyes can tell apart more shades of green", options: ["Green light travels further at night", "The batteries glow green", "It hides the user from the enemy"] },
    { type: "short", q: "What kind of camera detects heat rather than amplifying light?", answer: "Thermal", accept: ["thermal camera", "thermal imaging", "infrared", "thermal imager", "infrared camera"] },
    { type: "tf", q: "Image-intensifier goggles work in total darkness with no light at all.", answer: false, explain: "They amplify existing light; with none, they show nothing." }
  ]
},
{
  id: "s-sidewinder",
  subject: "science",
  themes: ["military"],
  title: "The Missile That Hunts Heat",
  hook: "A missile named after a desert rattlesnake finds its target by feeling its warmth.",
  body: "Everything warm gives off infrared radiation, and a jet engine's exhaust is very hot. A heat-seeking missile has an infrared sensor in its nose that locks onto the hottest spot in view and steers towards it. The American AIM-9 Sidewinder, developed at China Lake in California in the early 1950s, was cheap, simple and deadly. It needs no radar signal from the launching aircraft, so a pilot can fire and turn away.",
  fact: "Pilots fire flares, burning far hotter than an engine, to decoy heat-seeking missiles away.",
  deeper: [
    "The Sidewinder was designed by William McLean, a physicist at the Naval Ordnance Test Station, partly in his spare time. Its name comes from the rattlesnake, which senses prey by its body heat.",
    "Early versions could only lock onto the hot tailpipe from behind. Later seekers became sensitive enough to see the warm skin of an aircraft from the front, and smart enough to ignore many flares.",
    "Shoulder-fired missiles use the same principle, which is why airliners in some conflict zones carry infrared countermeasures and military helicopters often release flares when taking off and landing."
  ],
  year: 1953,
  era: "20th century",
  region: "Americas",
  wiki: ["AIM-9 Sidewinder", "Infrared homing", "Flare (countermeasure)"],
  related: ["s-night-vision", "s-jet-engine"],
  quiz: [
    { type: "mcq", q: "What do pilots release to decoy heat-seeking missiles?", answer: "Flares", options: ["Chaff made of foil", "Smoke bombs", "Parachutes"] },
    { type: "short", q: "What is the name of the famous US heat-seeking missile developed at China Lake?", answer: "Sidewinder", accept: ["aim-9", "aim 9", "aim-9 sidewinder"] },
    { type: "tf", q: "Heat-seeking missiles home in on radio signals from their target.", answer: false, explain: "They home in on infrared radiation, meaning heat." }
  ]
},
{
  id: "s-triage",
  subject: "science",
  themes: ["military"],
  title: "Treat the Worst First",
  hook: "Napoleon's chief surgeon invented the idea that decides who gets help first in every emergency room.",
  body: "In the 1790s, wounded soldiers often lay on the battlefield until the fighting ended, and officers were treated before ordinary soldiers. French surgeon Dominique-Jean Larrey changed both. He created 'flying ambulances', light, fast horse-drawn carriages with trained crews that collected the wounded during battle. And he sorted casualties by how badly they were hurt and how urgently they needed care, not by rank or even nationality. That sorting is called triage.",
  fact: "Triage comes from the French word trier, meaning 'to sort'.",
  deeper: [
    "Larrey served in Napoleon's campaigns from Egypt to Russia. Napoleon called him the most virtuous man he had ever known. Speed mattered: Larrey operated close to the front, often amputating quickly to prevent infection and gangrene.",
    "Modern emergency medicine still uses triage categories, often colour-coded, to decide who is treated immediately, who can wait, and who cannot be saved with the resources available.",
    "Military medicine has kept pushing civilian medicine forward. The 'golden hour' idea, that rapid treatment after severe injury saves lives, and modern tourniquet use both owe a lot to battlefield experience."
  ],
  year: null,
  era: "Early Modern",
  region: "Europe",
  wiki: ["Triage", "Dominique Jean Larrey"],
  related: ["s-penicillin"],
  quiz: [
    { type: "mcq", q: "Who pioneered battlefield triage and 'flying ambulances'?", answer: "Dominique-Jean Larrey", options: ["Florence Nightingale", "Joseph Lister", "Louis Pasteur"] },
    { type: "short", q: "Whose armies did Larrey serve as a surgeon?", answer: "Napoleon", accept: ["napoleon bonaparte", "bonaparte", "napoleon's"] },
    { type: "tf", q: "Larrey treated wounded soldiers in order of rank, officers first.", answer: false, explain: "He sorted patients by the severity of their wounds, regardless of rank." }
  ]
},
{
  id: "s-dna-profiling",
  subject: "science",
  themes: ["spies"],
  title: "The Barcode in Your Blood",
  hook: "In 1984 a scientist looking at an X-ray film realised he could identify almost anyone from their DNA.",
  body: "At the University of Leicester, geneticist Alec Jeffreys was studying repeated stretches of DNA. On 10 September 1984 he saw that the pattern of these repeats differed from person to person, like a barcode, while family members shared parts of it. He called it DNA fingerprinting. Within a few years it was solving crimes, settling paternity and immigration cases, and identifying remains. It could also prove people innocent.",
  fact: "The first murder conviction using DNA, of Colin Pitchfork in 1988, came after DNA had already cleared an innocent suspect.",
  deeper: [
    "Police investigating two murders in Leicestershire asked Jeffreys for help. His test showed that their prime suspect, who had confessed, was not the killer. Police then took blood samples from thousands of local men. Pitchfork got a friend to give a sample in his place, and was caught when the friend was overheard talking about it.",
    "Modern DNA profiling looks at short tandem repeats (STRs) and can work from tiny samples, such as skin cells left on a surface. Databases let police compare profiles from crime scenes.",
    "The technology has freed hundreds of wrongly convicted people. It also raises privacy concerns, especially as relatives can be traced through family DNA testing sites."
  ],
  year: 1984,
  era: "20th century",
  region: "Europe",
  wiki: ["DNA profiling", "Alec Jeffreys", "Colin Pitchfork"],
  related: ["s-steganography"],
  quiz: [
    { type: "mcq", q: "Who discovered DNA fingerprinting in 1984?", answer: "Alec Jeffreys", options: ["Francis Crick", "Rosalind Franklin", "James Watson"] },
    { type: "short", q: "At which English city's university did he make the discovery?", answer: "Leicester", accept: ["university of leicester"] },
    { type: "tf", q: "DNA evidence has been used to prove people innocent as well as guilty.", answer: true, explain: "Its very first case cleared an innocent suspect." }
  ]
},
{
  id: "s-frequency-hopping",
  subject: "science",
  themes: ["spies", "military"],
  title: "The Film Star's Secret Patent",
  hook: "A Hollywood actress co-invented a jam-proof radio idea now used in wireless tech.",
  body: "In 1942, film star Hedy Lamarr and composer George Antheil patented a 'secret communication system'. Radio-guided torpedoes could be jammed by an enemy blasting noise on their frequency. Their idea: the transmitter and receiver hop between many frequencies in the same secret, synchronised order, so a jammer cannot follow. Antheil suggested synchronising them like player-piano rolls, and their design used 88 frequencies, the number of keys on a piano.",
  fact: "Bluetooth uses frequency hopping, changing channel many times a second.",
  deeper: [
    "Lamarr had picked up knowledge of weapons technology at dinners hosted by her first husband, an Austrian arms dealer. She fled to Hollywood in 1937 and wanted to help the Allied war effort.",
    "The US Navy did not adopt the idea in the war, partly because the mechanism seemed impractical. Frequency hopping later appeared in military radios, and spread-spectrum techniques became important in modern wireless communications.",
    "Lamarr received recognition late in life, including a Pioneer Award from the Electronic Frontier Foundation in 1997, and she was inducted into the US National Inventors Hall of Fame in 2014."
  ],
  year: 1942,
  era: "20th century",
  region: "Americas",
  wiki: ["Frequency-hopping spread spectrum", "Hedy Lamarr"],
  related: ["s-one-time-pad"],
  quiz: [
    { type: "mcq", q: "What were Lamarr and Antheil trying to protect from jamming?", answer: "Radio-guided torpedoes", options: ["Telephone lines", "Radar stations", "Television broadcasts"] },
    { type: "short", q: "Which Hollywood actress co-invented frequency hopping?", answer: "Hedy Lamarr", accept: ["lamarr"] },
    { type: "tf", q: "The US Navy used their system widely in the Second World War.", answer: false, explain: "The Navy did not adopt it during the war." }
  ]
},
{
  id: "s-steganography",
  subject: "science",
  themes: ["spies"],
  title: "Hiding a Message in Plain Sight",
  hook: "The best secret message is one nobody knows exists.",
  body: "Cryptography scrambles a message so it can't be read. Steganography hides the fact that there is a message at all. In ancient Greece, according to Herodotus, a man shaved a slave's head, tattooed a message on his scalp and waited for the hair to grow back. Spies have used invisible inks made from milk, lemon juice and secret chemicals. In the Second World War, German agents shrank whole pages onto microdots the size of a full stop.",
  fact: "Today, data can be hidden inside the tiny colour variations of a digital photo without visibly changing it.",
  deeper: [
    "Invisible inks work in different ways. Some, like lemon juice, darken when heated. Others react only with a specific chemical developer, which is safer because a random heat test won't reveal them.",
    "Microdots were made with special cameras that reduced a document in stages. The dot could be glued over a full stop in an innocent-looking letter and read with a microscope.",
    "Steganography and cryptography are often combined: encrypt the message, then hide it. That way, even if someone finds the hidden data, they still can't read it."
  ],
  year: null,
  era: "Timeless",
  region: "Global",
  wiki: ["Steganography", "Microdot", "Invisible ink"],
  related: ["s-one-time-pad"],
  quiz: [
    { type: "mcq", q: "What is steganography?", answer: "Hiding the existence of a message", options: ["Scrambling a message so it can't be read", "Sending messages by radio", "Breaking enemy codes"] },
    { type: "short", q: "What is a document shrunk to the size of a full stop called?", answer: "Microdot", accept: ["a microdot", "micro dot"] },
    { type: "tf", q: "Steganography scrambles a message so it can't be read.", answer: false, explain: "That's cryptography. Steganography hides that a message exists." }
  ]
},
{
  id: "s-webb",
  subject: "science",
  themes: ["space"],
  title: "A Golden Eye a Million Miles Out",
  hook: "The James Webb Space Telescope sees the universe's first galaxies by looking for heat.",
  body: "Launched on Christmas Day 2021 from Kourou in French Guiana, the James Webb Space Telescope orbits the Sun near a point called L2, about 1.5 million km from Earth. Its main mirror is 6.5 metres across, made of 18 hexagonal segments of beryllium coated in a thin layer of gold, which reflects infrared light superbly. A sunshield the size of a tennis court keeps it extremely cold, so its own heat doesn't drown out faint signals.",
  fact: "Light from the most distant galaxies has been stretched by the expansion of the universe into infrared, which is why Webb looks in infrared.",
  deeper: [
    "The mirror was too big to launch in one piece, so it folded up like origami and unfolded in space. Hundreds of deployment steps had to work perfectly, with no way to send a repair crew so far away.",
    "At L2, Earth, the Sun and the Moon all sit in roughly the same direction, so the sunshield can block all three at once. The coldest instrument is chilled further by a cryocooler.",
    "Webb has spotted galaxies from a few hundred million years after the Big Bang, analysed the atmospheres of planets around other stars, and given stunning new views of nebulae and star birth."
  ],
  year: 2021,
  era: "Modern",
  region: "Space",
  wiki: ["James Webb Space Telescope", "Lagrange point"],
  related: ["s-ion-thruster"],
  quiz: [
    { type: "mcq", q: "Roughly how far from Earth does the Webb telescope operate?", answer: "About 1.5 million km", options: ["About 400 km", "About 36,000 km", "About 150 million km"] },
    { type: "short", q: "Which metal coats Webb's mirror segments?", answer: "Gold", accept: [] },
    { type: "tf", q: "Webb mainly observes in ultraviolet light.", answer: false, explain: "Webb is an infrared telescope." }
  ]
},
{
  id: "s-ion-thruster",
  subject: "science",
  themes: ["space"],
  title: "The Gentlest, Toughest Engine",
  hook: "An engine that pushes with the weight of a sheet of paper can outrun big chemical rockets.",
  body: "An ion thruster strips electrons from atoms of a gas, usually xenon, and uses electric fields to fire the charged ions out of the back at tens of kilometres per second, far faster than any chemical rocket exhaust. The push is tiny, but it can run for months or years using very little propellant. Over time, that adds up to huge changes in speed. Ion engines can't launch from Earth; they shine once already in space.",
  fact: "NASA's Dawn spacecraft used ion engines to orbit two different worlds: the asteroid Vesta and the dwarf planet Ceres.",
  deeper: [
    "Remember the rocket equation: final speed depends on exhaust speed. Ion engines have extremely high exhaust speed, so they wring much more velocity out of each kilogram of propellant.",
    "NASA's Deep Space 1, launched in 1998, proved ion propulsion on a deep-space mission. Electric power usually comes from solar panels, so thrust drops as a craft moves farther from the Sun.",
    "Many communications satellites now use electric propulsion to hold or raise their orbits, saving mass that can go to more payload."
  ],
  year: 1998,
  era: "20th century",
  region: "Space",
  wiki: ["Ion thruster", "Dawn (spacecraft)", "Deep Space 1"],
  related: ["s-rocket-equation"],
  quiz: [
    { type: "mcq", q: "What does an ion thruster accelerate to produce thrust?", answer: "Electrically charged atoms", options: ["Burning kerosene", "Compressed air", "Steam"] },
    { type: "short", q: "Which gas do ion thrusters most commonly use?", answer: "Xenon", accept: [] },
    { type: "tf", q: "Ion thrusters can run for months or years on little propellant.", answer: true, explain: "Their tiny thrust adds up over long burns." }
  ]
}
);
