// The game list, used by both the hub page and tools/*.mjs. Keep the part between the braces valid JSON.
window.TEKTON_GAMES = {
  "hubPort": 4400,
  "webHub": "https://filip-kocho.github.io/tekton-games/",
  "games": [
    {
      "id": "chronotechnia",
      "title": "Chronotechnia",
      "tagline": "Temporal strategy on a rotating timeline",
      "repo": "https://github.com/filip-kocho/chronotechnia",
      "folder": "chronotechnia",
      "root": "dist",
      "entry": "/",
      "web": "https://filip-kocho.github.io/chronotechnia/",
      "port": 4401,
      "build": "vite",
      "icon": "hub/icons/chronotechnia.svg",
      "accent": "#e0a63a",
      "players": "2–4 players",
      "genre": "Worker placement · Engine building",
      "motto": "History is not written. It is forged.",
      "story": [
        "When the Great Clock beneath the city cracked, time itself began to slip. Mornings arrived twice, centuries folded into afternoons, and whole inventions vanished before anyone had dreamt of them.",
        "The greatest minds of every age — explorers, engineers, scientists, architects — were pulled through the fracture into a single workshop at the end of time. Their task: turn the three great rings of history, send their apprentices along the timeline, and rebuild the future gear by gear before the fractures swallow it whole."
      ],
      "about": "Turn the three concentric timeline rings and your own geared lab wheels to line up the right actions. Send Explorers, Engineers, Scientists, Architects and Chronomancers on journeys through Alpha, Beta, Gamma and Delta, carry your projects to implementation, and keep Temporal Fractures under control.",
      "highlights": [
        "Three rotating timeline rings that change every turn",
        "Personal lab with geared wheels you rotate and pay for",
        "240 unique cards, five worker types and Temporal Fractures",
        "Play against friends or AI bots, with a privacy screen between turns"
      ],
      "shots": [
        { "src": "hub/shots/chronotechnia-2.jpg", "caption": "The timeline rings and Marco Polo's lab wheels" },
        { "src": "hub/shots/chronotechnia-1.jpg", "caption": "The workshop at the end of time" }
      ]
    },
    {
      "id": "quantum-flux",
      "title": "Quantum Flux",
      "tagline": "Collapse quantum dice and reshape reality",
      "repo": "https://github.com/filip-kocho/Quantum-Flux",
      "folder": "Quantum-Flux",
      "root": ".",
      "entry": "/",
      "web": "https://filip-kocho.github.io/Quantum-Flux/",
      "port": 4402,
      "icon": "hub/icons/quantum-flux.svg",
      "accent": "#5ad1ff",
      "players": "2–4 players",
      "genre": "Dice building · Area control",
      "motto": "Control uncertainty. Shape the collapse.",
      "story": [
        "In the distant future, humanity stopped observing reality and began to write it. Deep in orbit hang the Quantum Reactors — humming engines that hold a thousand possible worlds in superposition, waiting for someone brave enough to choose one.",
        "You are a reactor engineer. Every roll of your quantum dice is a universe that might be; every collapse decides which one survives. Push harder and the field blooms in red and gold — push too hard and Instability tears your reactor apart, while Decoherence slowly dims the whole field. Only one engineer will be remembered as the Master of the Quantum Flux."
      ],
      "about": "Roll custom quantum dice, build superpositions, then collapse them onto the shared Quantum Field. Each collapse scores Quantum Potential, recolours the field and expands your vectors. Build an engine from States, Protocols, Circuits and Stabilizers, and manage Instability before the Decoherence track ends the game.",
      "highlights": [
        "Custom quantum dice with unique action faces",
        "A living hex field whose colours change with every collapse",
        "Four interlocking card types for engine building",
        "Risk vs. reward: Instability for you, Decoherence for everyone"
      ],
      "shots": [
        { "src": "hub/shots/quantum-flux-2.jpg", "caption": "The Quantum Field, your cards and the Collapse Pool" },
        { "src": "hub/shots/quantum-flux-1.jpg", "caption": "Enter the reactor" }
      ]
    },
    {
      "id": "rogue-miners",
      "title": "Rogue Miners",
      "tagline": "Mine by day, steal and sabotage by night",
      "repo": "https://github.com/filip-kocho/Rogue-Miners",
      "folder": "Rogue-Miners",
      "root": ".",
      "entry": "/RogueMiners.html",
      "web": "https://filip-kocho.github.io/Rogue-Miners/RogueMiners.html",
      "port": 4403,
      "icon": "hub/icons/rogue-miners.svg",
      "accent": "#f08a3c",
      "players": "2–4 players",
      "genre": "Worker placement · Deck building",
      "motto": "Honest work by day. Honest-ish work by night.",
      "story": [
        "Beneath the five shifting suns of the old mountain lie veins of gems so bright they glow through the rock. Rival mining guilds came for honest work: dig by Sunrise, trade at Noon, sign the Bank's contracts by Sunset.",
        "But when the moon climbs over the peaks, the tunnels change. Lanterns go dark, thieves slip out of the Den, and bandit crews whisper offers in the Tavern. A clever guild master can grow rich either way — as long as the evidence never points back home."
      ],
      "about": "Roll your miners and assign them across the five shifts of the day — Sunrise, Morning, Noon, Afternoon and Sunset — to mine gems, fulfil Bank contracts, recruit Bandits, trade at the Market and plan at the Tavern. At night, play thief cards to steal, sabotage and guard, while keeping your reputation clean enough to win.",
      "highlights": [
        "Day and night phases with very different rules",
        "Worker placement across five daily shifts",
        "Deck and engine building with Bandit and Thief guilds",
        "Reputation system: every theft leaves evidence"
      ],
      "shots": [
        { "src": "hub/shots/rogue-miners-2.jpg", "caption": "Planning the five shifts of the day" },
        { "src": "hub/shots/rogue-miners-1.jpg", "caption": "Choose your rival guilds" }
      ]
    },
    {
      "id": "the-mirrors",
      "title": "The Mirrors",
      "tagline": "Gothic castle quest to restore the Kaleidoscope",
      "repo": "https://github.com/filip-kocho/The-Mirrors",
      "folder": "The-Mirrors",
      "root": "out",
      "entry": "/",
      "web": "https://filip-kocho.github.io/The-Mirrors/",
      "port": 4404,
      "build": "next-export",
      "icon": "hub/icons/the-mirrors.svg",
      "accent": "#b48cff",
      "players": "2–5 players",
      "genre": "Semi-cooperative adventure",
      "motto": "Restore the glass. Imprison the wizard. Become the hero.",
      "story": [
        "It began as a dare at the Drunken Pony: spend one night in the abandoned manor on the hill. Beneath its great Hall the adventurers found a shattered kaleidoscope — and the faint, smiling reflection of Occuldor, wizard of mirrors and illusions, who had been sealed inside it long ago.",
        "Thirty-five fragments lie scattered through the castle's rooms. White Mirrors reveal what is hidden; Black Mirrors bring curses and draw Occuldor near. Together the heroes must restore the prison before he steps free — but only the most heroic survivor will be sung about in the taverns."
      ],
      "about": "Explore 35 connected castle rooms, place pairs of White and Black Mirrors, lure Occuldor away and collide the mirrors to win Sigils. Restore the Kaleidoscope fragment by fragment, learn Spells, gather Companions and Relics, and complete secret goals. Everyone must work together — but only one hero wins.",
      "highlights": [
        "35 castle rooms, portals and hidden discoveries",
        "155 cards: Mirrors, Items, Spells, Companions and Secrets",
        "Cooperate to win, compete to be the hero",
        "Bot players, save and resume"
      ],
      "shots": [
        { "src": "hub/shots/the-mirrors-2.jpg", "caption": "The Mirror Castle and the broken Kaleidoscope" },
        { "src": "hub/shots/the-mirrors-1.jpg", "caption": "Gather the party at the Drunken Pony" }
      ]
    },
    {
      "id": "tides-of-ruin",
      "title": "Tides of Ruin",
      "tagline": "Island worker placement against the rising sea",
      "repo": "https://github.com/filip-kocho/Tides-of-Ruin",
      "folder": "Tides-of-Ruin",
      "root": ".",
      "entry": "/",
      "web": "https://filip-kocho.github.io/Tides-of-Ruin/",
      "port": 4405,
      "icon": "hub/icons/tides-of-ruin.svg",
      "accent": "#3fb6a8",
      "players": "2–4 players",
      "genre": "Worker placement · Changing board",
      "motto": "Build boldly. The sea is patient.",
      "story": [
        "The old island has woken up cranky. Every season the ocean climbs a little higher up the shore, and every season the mountain sheds another rockslide onto the villages below. The elders say the island is tired of being lived on.",
        "Still, the villagers build — forest lodges of amber, pearl markets by the water, crystal halls high on the slopes. Each building becomes a place where neighbours can work, and each one might be gone by morning. The family whose legacy survives the floods will be remembered when the tides finally win."
      ],
      "about": "Build structures on Forest, Ocean, Mountain and Shore. Every building becomes a new worker-placement space — when rivals use yours, you earn an ownership bonus. At the end of each round floods and rockslides reshape the island, destroy buildings and open new land. Upgrade, complete contracts and earn the most Renown.",
      "highlights": [
        "A circular island that changes every round",
        "Your buildings become action spaces for everyone",
        "Predict floods and rockslides to protect your legacy",
        "Building upgrades, contracts and legendary structures"
      ],
      "shots": [
        { "src": "hub/shots/tides-of-ruin-2.jpg", "caption": "The island board with Forest, Mountain, Shore and Ocean" },
        { "src": "hub/shots/tides-of-ruin-1.jpg", "caption": "Set up the island" }
      ]
    },
    {
      "id": "hesperia",
      "title": "Hesperia",
      "tagline": "Explore unknown lands for golden apples",
      "repo": "https://github.com/filip-kocho/Hesperia",
      "folder": "Hesperia",
      "root": ".",
      "entry": "/",
      "web": "https://filip-kocho.github.io/Hesperia/",
      "port": 4406,
      "icon": "hub/icons/hesperia.svg",
      "accent": "#e8b93a",
      "players": "2–6 players",
      "genre": "Tile laying · Exploration",
      "motto": "Beyond the last map lies the Garden.",
      "story": [
        "The old sea charts end at a ring of fog, and beyond it, the sailors say, lies the Garden of the Hesperides, where trees bear apples of pure gold. For a hundred years no one who sailed past the fog came back to prove them wrong.",
        "Now the King has issued a decree. Explorer companies are to cross into the Unknown World, chart every coast and forest, raise camps and harbours, and bring the golden apples home. The one who returns with the greatest glory will have their name painted on the edge of every map, right where the old world used to end."
      ],
      "about": "Draw land tiles and rotate them to grow the map of the Unknown World. Move your explorers over land and your ships over sea, gather fish, wood, stone and metal, and build camps, markets, harbours and wonders. Follow royal decrees, survive events, find treasures and collect golden apples from the island at the centre. Season by season, year by year, race for prestige: the most wins, and every extra apple is worth more than the last.",
      "highlights": [
        "A new hex-tile world every game, laid as you explore",
        "Explorers on land, ships at sea",
        "Decrees, events, treasures and skills: 140 cards",
        "Golden apples score more the more you collect"
      ],
      "shots": [
        { "src": "hub/shots/hesperia-2.jpg", "caption": "The Unknown World takes shape" },
        { "src": "hub/shots/hesperia-1.jpg", "caption": "Prepare the expedition" }
      ]
    },
    {
      "id": "sephturica",
      "title": "Sephturica",
      "tagline": "Claim the Thrones of the Seven Nexuses",
      "repo": "https://github.com/filip-kocho/Sephturica",
      "folder": "Sephturica",
      "root": ".",
      "entry": "/",
      "web": "https://filip-kocho.github.io/Sephturica/",
      "port": 4407,
      "icon": "hub/icons/sephturica.svg",
      "accent": "#dc7dff",
      "players": "2–4 players",
      "genre": "Bag building · Area control",
      "motto": "Seven thrones. One light to claim.",
      "story": [
        "At the heart of Sephturica stands a spire of violet light, and around it lie seven Realms, each with a Nexus at its centre. While the Nexuses slept, the Realms lived in peace. Then, in a single night, all seven awoke, and seven empty thrones began to call.",
        "Seven Heroes heard them. Each raises a Tower of living hexes, stone upon stone, and whispers to The Primal for beasts older than the mountains: hounds of cinder, gryphons of dawn, a kraken pale as the moon. But the Tower gives its greatest power only to those who dare to sacrifice what they have built, and the light of the spire remembers every price that was paid."
      ],
      "about": "Choose a Hero and draw hex tiles from your bag. Build them into your 3-2-1 Nexus Tower, where each tile acts at once, then march armies, place Spies and rent Monsters from The Primal. Sacrifice tiles in an Ascension Rite to open the Conclave and buy stronger ones. Win battles for Sigils, or hold enough Nexuses until your next turn, to take the throne.",
      "highlights": [
        "Seven Heroes, each with their own die, ability and signature hexes",
        "A 3D map of seven Realms, with armies, Spies and Monsters",
        "Build your Tower, then choose what to sacrifice",
        "Play against friends or the computer, in three game lengths"
      ],
      "shots": [
        {
          "src": "hub/shots/sephturica-2.jpg",
          "caption": "The seven Realms and their Nexuses"
        },
        {
          "src": "hub/shots/sephturica-1.jpg",
          "caption": "The Heroes look toward the spire"
        }
      ]
    },
    {
      "id": "cardice",
      "title": "Cardice",
      "tagline": "Command the Ages of Power",
      "repo": "https://github.com/filip-kocho/cardice",
      "folder": "cardice",
      "root": ".",
      "entry": "/",
      "web": "https://filip-kocho.github.io/cardice/",
      "port": 4408,
      "icon": "hub/icons/cardice.svg",
      "accent": "#ff9d5c",
      "players": "1–2 players",
      "genre": "Dice · Card strategy",
      "motto": "Who will command the Ages of Power?",
      "story": [
        "Before kingdoms, before magic, before the rise of civilization, there was the Cardice: an ancient crystalline mystery whose power shaped the world. From its energy emerged four fundamental powers: Strength, Knowledge, Creation and Unity.",
        "As civilizations flourished, these powers evolved. New alliances gave birth to Machines, Beasts and Alchemists, and when the three fundamental forces were united, the Warlords emerged, seeking dominion over all that had been created. Now, across three Ages, eight powers compete to shape the destiny of the world, and history remembers those who shape it."
      ],
      "about": "Roll red, blue and yellow dice and spend them to recruit cards from a shared market and summon them to your side. The dice you summon a card with decide how long it stays, so every roll is a choice between power now and time later. Place dice to attack, defend, cast spells and build. After three Ages of eight rounds, the player with the most Glory wins.",
      "highlights": [
        "Eight powers, from Workers and Knights to Beasts and Warlords",
        "Dice are your currency, your weapons and your time",
        "Illustrated cards that grow stronger across three Ages",
        "Play the computer, or a friend on the same screen"
      ],
      "shots": [
        {
          "src": "hub/shots/cardice-2.jpg",
          "caption": "The market, the dice and both players' boards"
        },
        {
          "src": "hub/shots/cardice-1.jpg",
          "caption": "Eight powers around the Cardice"
        }
      ]
    }
  ]
};
