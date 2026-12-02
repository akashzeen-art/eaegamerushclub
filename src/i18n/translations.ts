export type Lang = "en" | "es" | "fr" | "ar";

export const LANGUAGES: { code: Lang; label: string; short: string; dir: "ltr" | "rtl" }[] = [
  { code: "en", label: "English", short: "EN", dir: "ltr" },
  { code: "es", label: "Español", short: "ES", dir: "ltr" },
  { code: "fr", label: "Français", short: "FR", dir: "ltr" },
  { code: "ar", label: "العربية", short: "AR", dir: "rtl" },
];

type Dictionary = Record<string, string>;

/** Keys are the English source strings; missing keys fall back to English. */
const es: Dictionary = {
  // Hero slides (updated after game removal)
  "Rescue the day, one hero at a time.": "Salva el día, un héroe a la vez.",
  "Jump into Hero Rescue and save the day in high-speed action.": "Lánzate a Rescate del héroe y salva el día con acción a toda velocidad.",
  "Smash everything in your path.": "Arrasa con todo lo que se cruce en tu camino.",
  "Take on the monsters and smash your way to the top in Monster Destroyer.": "Enfrenta a los monstruos y abre camino hasta la cima en Destructor de monstruos.",
  "Blast through the stars and clear the sector.": "Atraviesa las estrellas y limpia el sector.",
  "Blast through the stars in Space Shooter — pure arcade fun, one more run.": "Atraviesa las estrellas en Tirador espacial: pura diversión arcade, una partida más.",
  // Navigation & UI
  Home: "Inicio",
  Action: "Acción",
  Arcade: "Arcade",
  Adventure: "Aventura",
  Reel: "Destacados",
  "All Games": "Todos los juegos",
  "Your rush.": "Tu rush.",
  "Scroll to Explore": "Desliza para explorar",
  "← Back": "← Volver",
  Back: "Volver",
  "Close game": "Cerrar juego",
  "Next →": "Siguiente →",
  "▶ All Games": "▶ Todos los juegos",
  "▶ Play": "▶ Jugar",
  "Scroll for next →": "Desliza para continuar →",
  "Previous slide": "Diapositiva anterior",
  "Next slide": "Siguiente diapositiva",
  "Go to slide {n}": "Ir a la diapositiva {n}",
  Close: "Cerrar",
  "Open menu": "Abrir menú",
  "Close menu": "Cerrar menú",
  Language: "Idioma",
  "Play {name}": "Jugar {name}",

  // Buttons
  "Play Now": "Jugar ahora",
  "Browse Action": "Ver acción",
  "Arcade Next": "Siguiente: Arcade",
  "Game Deck": "Mazo de juegos",
  "View All Games": "Ver todos los juegos",
  "Play Food Fight": "Jugar Guerra de comida",
  "Back to Top": "Volver arriba",

  // Section labels
  Welcome: "Bienvenida",
  Power: "Poder",
  "Team-Up": "En equipo",
  Hero: "Héroe",
  Pilot: "Piloto",
  Chaos: "Caos",
  Speed: "Velocidad",
  Spy: "Espía",
  Martial: "Artes marciales",
  Quest: "Misión",
  "Fairy Tale": "Cuento de hadas",
  Catalog: "Catálogo",
  Featured: "Destacado",
  "Project Insights": "Sobre el proyecto",

  // Section titles
  "Welcome to {brand}": "Bienvenido a {brand}",
  "Player Picks": "Favoritos de los jugadores",
  "Behind Game Rush": "Detrás de Game Rush",

  // Section copy
  "Stream {count}+ HTML5 games instantly in {brand} — heroes, arcade blasts, adventures, and more. Pick a title and press play.":
    "Juega al instante a más de {count} juegos HTML5 en {brand}: héroes, arcade explosivo, aventuras y mucho más. Elige un título y pulsa jugar.",
  "Kid sidekick. Full-size danger.": "Pequeño ayudante. Peligro a lo grande.",
  "Suit up for Henry Danger: Who's Your Enemy — high-speed hero chaos in Game Rush.":
    "Ponte el traje en «Henry Danger: ¿Quién es tu enemigo?», caos heroico a toda velocidad en Game Rush.",
  "When rage meets responsibility.": "Cuando la furia se une a la responsabilidad.",
  "Unleash the Hulk and smash through Chitauri waves in this explosive action hit.":
    "Desata a Hulk y aplasta oleadas de Chitauri en este explosivo éxito de acción.",
  "Cowabunga combat in the concrete jungle.": "Combate cowabunga en la jungla de asfalto.",
  "Pick your turtle and clear the streets in Teenage Mutant Ninja Turtles: City Showdown.":
    "Elige tu tortuga y limpia las calles en Tortugas Ninja: Duelo en la ciudad.",
  "Dash hard. Save the day.": "Corre a tope. Salva el día.",
  "Jump into Avenger Hydra Dash for high-speed hero action straight from the Game Rush library.":
    "Lánzate a Vengador: Carrera Hydra para vivir acción heroica a toda velocidad, directamente desde la biblioteca de Game Rush.",
  "Jump to lightspeed and blast the empire.": "Salta a la velocidad de la luz y destroza al imperio.",
  "Classic Star Wars Arcade energy — lasers, speed, and that one-more-try loop.":
    "La energía clásica de Star Wars Arcade: láseres, velocidad y ese «una partida más».",
  "Lock S-foils in attack position.": "Bloquea los alerones S en posición de ataque.",
  "Take the stick and weave through enemy fire in X-Wing Fighter.":
    "Toma los mandos y esquiva el fuego enemigo en Caza X-Wing.",
  "Wile E. energy. Road Runner pace.": "Energía de Wile E. Ritmo de Correcaminos.",
  "Dash and detonate through Looney Tunes: Acme Rocket Dash.":
    "Corre y haz explotar todo en Looney Tunes: Carrera del cohete Acme.",
  "Carts, chaos, and cartoon velocity.": "Carritos, caos y velocidad de dibujos animados.",
  "Blast the track in DisneyNOW Cart Blaster — pure arcade fun.":
    "Arrasa en la pista con DisneyNOW: Carritos explosivos, pura diversión arcade.",
  "What’s the sitch? Saving the day.": "¿Qué pasa? Salvando el día.",
  "Stealth, gadgets, and globe-trotting ops in Kim Possible: Mission Improbable.":
    "Sigilo, artilugios y misiones por todo el mundo en Kim Possible: Misión improbable.",
  "Skadoosh your way to legend status.": "¡Skadoosh! Conviértete en leyenda.",
  "Train and combo with Kung Fu Panda: Paw'Some Panda.":
    "Entrena y encadena combos en Kung Fu Panda: Panda asombroso.",
  "Royal adventures in Avalor.": "Aventuras reales en Avalor.",
  "Explore Elena of Avalor: Adventures in Avalor — story-led play for curious explorers.":
    "Explora Elena de Avalor: Aventuras en Avalor, un juego con historia para exploradores curiosos.",
  "Forest magic and friendly quests.": "Magia del bosque y misiones amistosas.",
  "Wander fairy-tale trails in Goldie & Bear: Fairy Tale Forest Adventures.":
    "Recorre senderos de cuento en Goldie y Osito: Aventuras en el bosque de cuento.",
  "Hand-picked drops from the catalog.": "Selección especial del catálogo.",
  "Start with Food Fight or jump into any featured title.":
    "Empieza con Guerra de comida o lánzate a cualquier título destacado.",
  "Crafted with code. Tuned for joy.": "Hecho con código. Afinado para divertir.",
  "Scroll-snap storytelling, magnetic UI, and parallax motion across the Game Rush experience.":
    "Narrativa con desplazamiento por secciones, interfaz magnética y movimiento parallax en toda la experiencia Game Rush.",

  // Modals
  "<h2>Action</h2><p>Hero missions and combat games ready to launch inside <strong>Game Rush</strong>.</p>":
    "<h2>Acción</h2><p>Misiones de héroes y juegos de combate listos para jugar en <strong>Game Rush</strong>.</p>",
  "<h2>Arcade</h2><p>Quick sessions and sticky score chases — classic arcade energy, modern HTML5 play.</p>":
    "<h2>Arcade</h2><p>Partidas rápidas y récords adictivos: energía arcade clásica con juego HTML5 moderno.</p>",
  "<h2>Adventure</h2><p>Story-led quests and character worlds for players who love the journey.</p>":
    "<h2>Aventura</h2><p>Misiones con historia y mundos de personajes para quienes aman el viaje.</p>",
  "The Game Rush Experience": "La experiencia Game Rush",
  "<h2>The Game Rush Experience</h2><p>An immersive gaming showcase with parallax motion and instant play.</p>":
    "<h2>La experiencia Game Rush</h2><p>Un escaparate de juegos inmersivo con movimiento parallax y juego instantáneo.</p>",
  "Crafting Playful Motion": "Creando movimiento divertido",
  "<h2>Crafting Playful Motion</h2><p>React + Vite + GSAP, with scroll-snapping, parallax layers, and iframe embeds for instant play.</p>":
    "<h2>Creando movimiento divertido</h2><p>React + Vite + GSAP, con desplazamiento por secciones, capas parallax e iframes para jugar al instante.</p>",
  "Stay Connected": "Mantente conectado",
  "<h2>Stay Connected</h2><p>Built for the New Games Theme project as <strong>Game Rush</strong>.</p>":
    "<h2>Mantente conectado</h2><p>Creado para el proyecto New Games Theme como <strong>Game Rush</strong>.</p>",

  // All Games overlay
  "✕ Close": "✕ Cerrar",
  "Close all games": "Cerrar todos los juegos",
  "Scroll {title} left": "Desplazar {title} a la izquierda",
  "Scroll {title} right": "Desplazar {title} a la derecha",
  "Hot Picks": "Lo más jugado",
  "Fresh Drop": "Novedades",
  "Crowd Favorites": "Favoritos del público",
  "Quick Play": "Partida rápida",
  "Daily Mix": "Mezcla diaria",
  "Arcade Box": "Caja arcade",
  "Puzzle Pack": "Pack de puzles",
  "Action Lane": "Carril de acción",
  "Chill Zone": "Zona relax",
  "Top Rated": "Mejor valorados",
  "New Wave": "Nueva ola",
  "Bonus Round": "Ronda extra",
  "Party Mode": "Modo fiesta",
  "Skill Test": "Prueba de habilidad",
  "Endless Fun": "Diversión sin fin",
  "Pro League": "Liga pro",
  "Night Ops": "Operaciones nocturnas",
  "Weekend Hits": "Éxitos del fin de semana",
  "Hidden Gems": "Joyas ocultas",
  "Final Lap": "Última vuelta",
  "Extra Lives": "Vidas extra",
  "Champion Set": "Set de campeones",
  "Vertical Hits": "Éxitos verticales",
  "Tall Tales": "Historias épicas",
  "Side Quest": "Misión secundaria",
  "Pocket Arena": "Arena de bolsillo",
  "Story Mode": "Modo historia",
  "Hero Stack": "Pila de héroes",
  "Quest Line": "Línea de misiones",
  "Action Rush": "Fiebre de acción",
  "Arcade Heat": "Calor arcade",
  "Adventure Lane": "Ruta de aventura",
  "Power Plays": "Jugadas de poder",
  "Speed Run": "Carrera veloz",
  "Boss Arena": "Arena de jefes",
  "Final Wave": "Oleada final",

  // Premium catalog & recommendations
  Premium: "Premium",
  "Premium Games": "Juegos Premium",
  "Open Premium Games": "Abrir juegos Premium",
  "Close premium games": "Cerrar juegos Premium",
  "Close catalog": "Cerrar catálogo",
  "Copyright. All rights reserved.": "Copyright. Todos los derechos reservados.",
  "Premium Picks": "Selección Premium",
  "Premium Hits": "Éxitos Premium",
  "Studio Favorites": "Favoritos del estudio",
  "Premium Classics": "Clásicos Premium",
  "Premium Rush": "Fiebre Premium",
  "Elite Play": "Juego de élite",
  "Premium Mix": "Mezcla Premium",
  "Because you played": "Porque jugaste",
  "Similar games you might like": "Juegos similares que te pueden gustar",
  "Close recommendations": "Cerrar recomendaciones",
  "Not now": "Ahora no",

  // Featured reel & game deck
  "Featured Reel": "Carrete destacado",
  "Pick Your Next Match": "Elige tu próxima partida",
  "Scroll the Arena": "Recorre la arena",
  "Hover to peel layers · click a card to play":
    "Pasa el cursor para ver las capas · haz clic en una tarjeta para jugar",
  "Tap a card to play": "Toca una tarjeta para jugar",
  "▶ Click to play": "▶ Haz clic para jugar",
  "Action Hero": "Héroe de acción",
  "Arcade Blitz": "Arcade relámpago",
  "Adventure Quest": "Búsqueda de aventura",
  "Casual Play": "Juego casual",
  "HTML5 Game": "Juego HTML5",
};

const fr: Dictionary = {
  // Hero slides (updated after game removal)
  "Rescue the day, one hero at a time.": "Sauvez la journée, un héros à la fois.",
  "Jump into Hero Rescue and save the day in high-speed action.": "Plongez dans Sauvetage du héros et sauvez la journée en pleine action à toute vitesse.",
  "Smash everything in your path.": "Écrasez tout sur votre passage.",
  "Take on the monsters and smash your way to the top in Monster Destroyer.": "Affrontez les monstres et grimpez au sommet dans Destructeur de monstres.",
  "Blast through the stars and clear the sector.": "Traversez les étoiles et nettoyez le secteur.",
  "Blast through the stars in Space Shooter — pure arcade fun, one more run.": "Traversez les étoiles dans Tireur spatial : du pur plaisir arcade, encore une partie.",
  Home: "Accueil",
  Action: "Action",
  Arcade: "Arcade",
  Adventure: "Aventure",
  Reel: "Sélection",
  "All Games": "Tous les jeux",
  "Your rush.": "Ton rush.",
  "Scroll to Explore": "Faites défiler pour explorer",
  "← Back": "← Retour",
  Back: "Retour",
  "Close game": "Fermer le jeu",
  "Next →": "Suivant →",
  "▶ All Games": "▶ Tous les jeux",
  "▶ Play": "▶ Jouer",
  "Scroll for next →": "Défilez pour la suite →",
  "Previous slide": "Diapositive précédente",
  "Next slide": "Diapositive suivante",
  "Go to slide {n}": "Aller à la diapositive {n}",
  Close: "Fermer",
  "Open menu": "Ouvrir le menu",
  "Close menu": "Fermer le menu",
  Language: "Langue",
  "Play {name}": "Jouer à {name}",

  "Play Now": "Jouer maintenant",
  "Browse Action": "Voir l'action",
  "Arcade Next": "Arcade ensuite",
  "Game Deck": "Deck de jeux",
  "View All Games": "Voir tous les jeux",
  "Play Food Fight": "Jouer à Bataille de nourriture",
  "Back to Top": "Retour en haut",

  Welcome: "Bienvenue",
  Power: "Puissance",
  "Team-Up": "En équipe",
  Hero: "Héros",
  Pilot: "Pilote",
  Chaos: "Chaos",
  Speed: "Vitesse",
  Spy: "Espion",
  Martial: "Arts martiaux",
  Quest: "Quête",
  "Fairy Tale": "Conte de fées",
  Catalog: "Catalogue",
  Featured: "À la une",
  "Project Insights": "Coulisses du projet",

  "Welcome to {brand}": "Bienvenue sur {brand}",
  "Player Picks": "Choix des joueurs",
  "Behind Game Rush": "Les coulisses de Game Rush",

  "Stream {count}+ HTML5 games instantly in {brand} — heroes, arcade blasts, adventures, and more. Pick a title and press play.":
    "Lancez instantanément plus de {count} jeux HTML5 sur {brand} : héros, arcade explosive, aventures et bien plus. Choisissez un titre et appuyez sur jouer.",
  "Kid sidekick. Full-size danger.": "Petit acolyte. Danger grandeur nature.",
  "Suit up for Henry Danger: Who's Your Enemy — high-speed hero chaos in Game Rush.":
    "Enfilez votre costume pour Henry Danger : Qui est ton ennemi ? — un chaos héroïque à toute vitesse sur Game Rush.",
  "When rage meets responsibility.": "Quand la rage rencontre la responsabilité.",
  "Unleash the Hulk and smash through Chitauri waves in this explosive action hit.":
    "Libérez Hulk et pulvérisez les vagues de Chitauri dans ce hit d'action explosif.",
  "Cowabunga combat in the concrete jungle.": "Combats cowabunga dans la jungle urbaine.",
  "Pick your turtle and clear the streets in Teenage Mutant Ninja Turtles: City Showdown.":
    "Choisissez votre tortue et nettoyez les rues dans Tortues Ninja : Affrontement en ville.",
  "Dash hard. Save the day.": "Foncez. Sauvez la situation.",
  "Jump into Avenger Hydra Dash for high-speed hero action straight from the Game Rush library.":
    "Plongez dans Avenger : Course Hydra pour de l'action héroïque à grande vitesse, tout droit sortie de la bibliothèque Game Rush.",
  "Jump to lightspeed and blast the empire.": "Passez en vitesse lumière et pulvérisez l'Empire.",
  "Classic Star Wars Arcade energy — lasers, speed, and that one-more-try loop.":
    "L'énergie classique de Star Wars Arcade — lasers, vitesse et l'envie d'« encore une partie ».",
  "Lock S-foils in attack position.": "Verrouillez les S-foils en position d'attaque.",
  "Take the stick and weave through enemy fire in X-Wing Fighter.":
    "Prenez les commandes et esquivez les tirs ennemis dans Chasseur X-Wing.",
  "Wile E. energy. Road Runner pace.": "L'énergie de Vil Coyote. La vitesse de Bip Bip.",
  "Dash and detonate through Looney Tunes: Acme Rocket Dash.":
    "Foncez et faites tout exploser dans Looney Tunes : La course de la fusée Acme.",
  "Carts, chaos, and cartoon velocity.": "Chariots, chaos et vitesse de dessin animé.",
  "Blast the track in DisneyNOW Cart Blaster — pure arcade fun.":
    "Enflammez la piste dans DisneyNOW : Chariots explosifs — du pur plaisir arcade.",
  "What’s the sitch? Saving the day.": "Quoi de neuf ? Sauver la situation.",
  "Stealth, gadgets, and globe-trotting ops in Kim Possible: Mission Improbable.":
    "Discrétion, gadgets et missions autour du monde dans Kim Possible : Mission improbable.",
  "Skadoosh your way to legend status.": "Skadoosh ! Devenez une légende.",
  "Train and combo with Kung Fu Panda: Paw'Some Panda.":
    "Entraînez-vous et enchaînez les combos dans Kung Fu Panda : Panda génial.",
  "Royal adventures in Avalor.": "Aventures royales à Avalor.",
  "Explore Elena of Avalor: Adventures in Avalor — story-led play for curious explorers.":
    "Explorez Elena d'Avalor : Aventures à Avalor — un jeu narratif pour les explorateurs curieux.",
  "Forest magic and friendly quests.": "Magie de la forêt et quêtes amicales.",
  "Wander fairy-tale trails in Goldie & Bear: Fairy Tale Forest Adventures.":
    "Parcourez des sentiers de conte de fées dans Goldie et Ours : Aventures dans la forêt des contes.",
  "Hand-picked drops from the catalog.": "Une sélection triée sur le volet du catalogue.",
  "Start with Food Fight or jump into any featured title.":
    "Commencez par Bataille de nourriture ou lancez n'importe quel titre à la une.",
  "Crafted with code. Tuned for joy.": "Façonné avec du code. Réglé pour le plaisir.",
  "Scroll-snap storytelling, magnetic UI, and parallax motion across the Game Rush experience.":
    "Narration par défilement, interface magnétique et effets de parallaxe dans toute l'expérience Game Rush.",

  "<h2>Action</h2><p>Hero missions and combat games ready to launch inside <strong>Game Rush</strong>.</p>":
    "<h2>Action</h2><p>Missions de héros et jeux de combat prêts à être lancés sur <strong>Game Rush</strong>.</p>",
  "<h2>Arcade</h2><p>Quick sessions and sticky score chases — classic arcade energy, modern HTML5 play.</p>":
    "<h2>Arcade</h2><p>Sessions rapides et chasse aux scores addictive — l'énergie arcade classique, le jeu HTML5 moderne.</p>",
  "<h2>Adventure</h2><p>Story-led quests and character worlds for players who love the journey.</p>":
    "<h2>Aventure</h2><p>Quêtes narratives et univers de personnages pour les joueurs qui aiment le voyage.</p>",
  "The Game Rush Experience": "L'expérience Game Rush",
  "<h2>The Game Rush Experience</h2><p>An immersive gaming showcase with parallax motion and instant play.</p>":
    "<h2>L'expérience Game Rush</h2><p>Une vitrine de jeux immersive avec effets de parallaxe et jeu instantané.</p>",
  "Crafting Playful Motion": "Créer du mouvement ludique",
  "<h2>Crafting Playful Motion</h2><p>React + Vite + GSAP, with scroll-snapping, parallax layers, and iframe embeds for instant play.</p>":
    "<h2>Créer du mouvement ludique</h2><p>React + Vite + GSAP, avec défilement magnétique, couches de parallaxe et iframes pour jouer instantanément.</p>",
  "Stay Connected": "Restez connecté",
  "<h2>Stay Connected</h2><p>Built for the New Games Theme project as <strong>Game Rush</strong>.</p>":
    "<h2>Restez connecté</h2><p>Conçu pour le projet New Games Theme sous le nom <strong>Game Rush</strong>.</p>",

  "✕ Close": "✕ Fermer",
  "Close all games": "Fermer tous les jeux",
  "Scroll {title} left": "Faire défiler {title} vers la gauche",
  "Scroll {title} right": "Faire défiler {title} vers la droite",
  "Hot Picks": "Incontournables",
  "Fresh Drop": "Nouveautés",
  "Crowd Favorites": "Préférés du public",
  "Quick Play": "Partie rapide",
  "Daily Mix": "Mix du jour",
  "Arcade Box": "Boîte arcade",
  "Puzzle Pack": "Pack de puzzles",
  "Action Lane": "Voie de l'action",
  "Chill Zone": "Zone détente",
  "Top Rated": "Les mieux notés",
  "New Wave": "Nouvelle vague",
  "Bonus Round": "Manche bonus",
  "Party Mode": "Mode fête",
  "Skill Test": "Test d'habileté",
  "Endless Fun": "Plaisir sans fin",
  "Pro League": "Ligue pro",
  "Night Ops": "Opérations de nuit",
  "Weekend Hits": "Hits du week-end",
  "Hidden Gems": "Pépites cachées",
  "Final Lap": "Dernier tour",
  "Extra Lives": "Vies supplémentaires",
  "Champion Set": "Sélection des champions",
  "Vertical Hits": "Hits verticaux",
  "Tall Tales": "Récits épiques",
  "Side Quest": "Quête annexe",
  "Pocket Arena": "Arène de poche",
  "Story Mode": "Mode histoire",
  "Hero Stack": "Pile de héros",
  "Quest Line": "Fil de quêtes",
  "Action Rush": "Ruée d'action",
  "Arcade Heat": "Fièvre arcade",
  "Adventure Lane": "Chemin de l'aventure",
  "Power Plays": "Coups de force",
  "Speed Run": "Course contre la montre",
  "Boss Arena": "Arène des boss",
  "Final Wave": "Vague finale",

  Premium: "Premium",
  "Premium Games": "Jeux Premium",
  "Open Premium Games": "Ouvrir les jeux Premium",
  "Close premium games": "Fermer les jeux Premium",
  "Close catalog": "Fermer le catalogue",
  "Copyright. All rights reserved.": "Copyright. Tous droits réservés.",
  "Premium Picks": "Sélection Premium",
  "Premium Hits": "Hits Premium",
  "Studio Favorites": "Favoris du studio",
  "Premium Classics": "Classiques Premium",
  "Premium Rush": "Ruée Premium",
  "Elite Play": "Jeu d'élite",
  "Premium Mix": "Mix Premium",
  "Because you played": "Parce que vous avez joué à",
  "Similar games you might like": "Des jeux similaires qui pourraient vous plaire",
  "Close recommendations": "Fermer les recommandations",
  "Not now": "Pas maintenant",

  "Featured Reel": "Sélection à la une",
  "Pick Your Next Match": "Choisissez votre prochaine partie",
  "Scroll the Arena": "Parcourez l'arène",
  "Hover to peel layers · click a card to play":
    "Survolez pour révéler les couches · cliquez sur une carte pour jouer",
  "Tap a card to play": "Touchez une carte pour jouer",
  "▶ Click to play": "▶ Cliquez pour jouer",
  "Action Hero": "Héros d'action",
  "Arcade Blitz": "Blitz arcade",
  "Adventure Quest": "Quête d'aventure",
  "Casual Play": "Jeu décontracté",
  "HTML5 Game": "Jeu HTML5",
};

const ar: Dictionary = {
  // Hero slides (updated after game removal)
  "Rescue the day, one hero at a time.": "أنقذ اليوم، بطلاً تلو الآخر.",
  "Jump into Hero Rescue and save the day in high-speed action.": "انطلق في إنقاذ البطل وأنقذ اليوم بأكشن فائق السرعة.",
  "Smash everything in your path.": "حطّم كل ما يعترض طريقك.",
  "Take on the monsters and smash your way to the top in Monster Destroyer.": "واجه الوحوش وشق طريقك إلى القمة في مدمّر الوحوش.",
  "Blast through the stars and clear the sector.": "اخترق النجوم ونظّف القطاع.",
  "Blast through the stars in Space Shooter — pure arcade fun, one more run.": "اخترق النجوم في معركة الفضاء: متعة أركيد خالصة، جولة أخرى.",
  Home: "الرئيسية",
  Action: "أكشن",
  Arcade: "أركيد",
  Adventure: "مغامرة",
  Reel: "المميزة",
  "All Games": "جميع الألعاب",
  "Your rush.": "اندفاعك.",
  "Scroll to Explore": "مرّر للاستكشاف",
  "← Back": "→ رجوع",
  Back: "رجوع",
  "Close game": "إغلاق اللعبة",
  "Next →": "← التالي",
  "▶ All Games": "▶ جميع الألعاب",
  "▶ Play": "▶ العب",
  "Scroll for next →": "← مرّر للتالي",
  "Previous slide": "الشريحة السابقة",
  "Next slide": "الشريحة التالية",
  "Go to slide {n}": "انتقل إلى الشريحة {n}",
  Close: "إغلاق",
  "Open menu": "فتح القائمة",
  "Close menu": "إغلاق القائمة",
  Language: "اللغة",
  "Play {name}": "العب {name}",

  "Play Now": "العب الآن",
  "Browse Action": "تصفح الأكشن",
  "Arcade Next": "التالي: أركيد",
  "Game Deck": "مجموعة الألعاب",
  "View All Games": "عرض جميع الألعاب",
  "Play Food Fight": "العب معركة الطعام",
  "Back to Top": "العودة للأعلى",

  Welcome: "مرحبًا",
  Power: "القوة",
  "Team-Up": "فريق",
  Hero: "بطل",
  Pilot: "طيّار",
  Chaos: "فوضى",
  Speed: "سرعة",
  Spy: "جاسوس",
  Martial: "فنون قتالية",
  Quest: "مهمة",
  "Fairy Tale": "حكاية خيالية",
  Catalog: "الكتالوج",
  Featured: "مميز",
  "Project Insights": "عن المشروع",

  "Welcome to {brand}": "مرحبًا بك في {brand}",
  "Player Picks": "اختيارات اللاعبين",
  "Behind Game Rush": "وراء Game Rush",

  "Stream {count}+ HTML5 games instantly in {brand} — heroes, arcade blasts, adventures, and more. Pick a title and press play.":
    "العب أكثر من {count} لعبة HTML5 فورًا على {brand} — أبطال، وألعاب أركيد حماسية، ومغامرات، والمزيد. اختر لعبة واضغط تشغيل.",
  "Kid sidekick. Full-size danger.": "مساعد صغير. خطر بحجم كبير.",
  "Suit up for Henry Danger: Who's Your Enemy — high-speed hero chaos in Game Rush.":
    "ارتدِ بدلتك في هنري دينجر: من هو عدوك؟ — فوضى أبطال فائقة السرعة على Game Rush.",
  "When rage meets responsibility.": "حين يلتقي الغضب بالمسؤولية.",
  "Unleash the Hulk and smash through Chitauri waves in this explosive action hit.":
    "أطلق العنان لهالك وحطّم موجات التشيتاوري في لعبة الأكشن المتفجرة هذه.",
  "Cowabunga combat in the concrete jungle.": "قتال كوابونغا في غابة الإسمنت.",
  "Pick your turtle and clear the streets in Teenage Mutant Ninja Turtles: City Showdown.":
    "اختر سلحفاتك ونظّف الشوارع في سلاحف النينجا: مواجهة المدينة.",
  "Dash hard. Save the day.": "انطلق بقوة. أنقذ الموقف.",
  "Jump into Avenger Hydra Dash for high-speed hero action straight from the Game Rush library.":
    "انطلق في المنتقم: اندفاع هيدرا لأكشن أبطال فائق السرعة مباشرة من مكتبة Game Rush.",
  "Jump to lightspeed and blast the empire.": "انطلق بسرعة الضوء وحطّم الإمبراطورية.",
  "Classic Star Wars Arcade energy — lasers, speed, and that one-more-try loop.":
    "طاقة حرب النجوم أركيد الكلاسيكية — ليزر وسرعة وحماس «محاولة أخرى».",
  "Lock S-foils in attack position.": "ثبّت الأجنحة في وضع الهجوم.",
  "Take the stick and weave through enemy fire in X-Wing Fighter.":
    "أمسك عصا القيادة وراوغ نيران العدو في مقاتلة إكس وينغ.",
  "Wile E. energy. Road Runner pace.": "طاقة ويلي كايوتي. سرعة رود رنر.",
  "Dash and detonate through Looney Tunes: Acme Rocket Dash.":
    "اندفع وفجّر كل شيء في لوني تونز: اندفاع صاروخ أكمي.",
  "Carts, chaos, and cartoon velocity.": "عربات وفوضى وسرعة كرتونية.",
  "Blast the track in DisneyNOW Cart Blaster — pure arcade fun.":
    "انطلق على الحلبة في ديزني ناو: العربة المتفجرة — متعة أركيد خالصة.",
  "What’s the sitch? Saving the day.": "ما الأخبار؟ إنقاذ الموقف.",
  "Stealth, gadgets, and globe-trotting ops in Kim Possible: Mission Improbable.":
    "تخفٍّ وأدوات ومهام حول العالم في كيم بوسيبل: مهمة غير محتملة.",
  "Skadoosh your way to legend status.": "سكادوش! اصنع أسطورتك.",
  "Train and combo with Kung Fu Panda: Paw'Some Panda.":
    "تدرّب ونفّذ الضربات المتتالية في كونغ فو باندا: الباندا الرائع.",
  "Royal adventures in Avalor.": "مغامرات ملكية في أفالور.",
  "Explore Elena of Avalor: Adventures in Avalor — story-led play for curious explorers.":
    "استكشف إيلينا أميرة أفالور: مغامرات في أفالور — لعب قصصي للمستكشفين الفضوليين.",
  "Forest magic and friendly quests.": "سحر الغابة ومهام ودّية.",
  "Wander fairy-tale trails in Goldie & Bear: Fairy Tale Forest Adventures.":
    "تجوّل في دروب الحكايات في جولدي والدب: مغامرات غابة الحكايات.",
  "Hand-picked drops from the catalog.": "مختارات منتقاة من الكتالوج.",
  "Start with Food Fight or jump into any featured title.":
    "ابدأ بمعركة الطعام أو انطلق في أي لعبة مميزة.",
  "Crafted with code. Tuned for joy.": "مصنوع بالبرمجة. مضبوط للمتعة.",
  "Scroll-snap storytelling, magnetic UI, and parallax motion across the Game Rush experience.":
    "سرد بالتمرير، وواجهة مغناطيسية، وحركة بارالاكس عبر تجربة Game Rush بالكامل.",

  "<h2>Action</h2><p>Hero missions and combat games ready to launch inside <strong>Game Rush</strong>.</p>":
    "<h2>أكشن</h2><p>مهام أبطال وألعاب قتال جاهزة للتشغيل على <strong>Game Rush</strong>.</p>",
  "<h2>Arcade</h2><p>Quick sessions and sticky score chases — classic arcade energy, modern HTML5 play.</p>":
    "<h2>أركيد</h2><p>جولات سريعة وسباق مثير على النقاط — طاقة الأركيد الكلاسيكية بلعب HTML5 حديث.</p>",
  "<h2>Adventure</h2><p>Story-led quests and character worlds for players who love the journey.</p>":
    "<h2>مغامرة</h2><p>مهام قصصية وعوالم شخصيات للاعبين الذين يحبون الرحلة.</p>",
  "The Game Rush Experience": "تجربة Game Rush",
  "<h2>The Game Rush Experience</h2><p>An immersive gaming showcase with parallax motion and instant play.</p>":
    "<h2>تجربة Game Rush</h2><p>معرض ألعاب غامر مع حركة بارالاكس ولعب فوري.</p>",
  "Crafting Playful Motion": "صناعة حركة مرحة",
  "<h2>Crafting Playful Motion</h2><p>React + Vite + GSAP, with scroll-snapping, parallax layers, and iframe embeds for instant play.</p>":
    "<h2>صناعة حركة مرحة</h2><p>React + Vite + GSAP، مع تمرير مُثبّت وطبقات بارالاكس وإطارات iframe للعب الفوري.</p>",
  "Stay Connected": "ابقَ على تواصل",
  "<h2>Stay Connected</h2><p>Built for the New Games Theme project as <strong>Game Rush</strong>.</p>":
    "<h2>ابقَ على تواصل</h2><p>تم إنشاؤه لمشروع New Games Theme باسم <strong>Game Rush</strong>.</p>",

  "✕ Close": "✕ إغلاق",
  "Close all games": "إغلاق جميع الألعاب",
  "Scroll {title} left": "مرّر {title} لليسار",
  "Scroll {title} right": "مرّر {title} لليمين",
  "Hot Picks": "الأكثر رواجًا",
  "Fresh Drop": "إصدارات جديدة",
  "Crowd Favorites": "مفضلة الجمهور",
  "Quick Play": "لعب سريع",
  "Daily Mix": "مزيج اليوم",
  "Arcade Box": "صندوق الأركيد",
  "Puzzle Pack": "حزمة الألغاز",
  "Action Lane": "مسار الأكشن",
  "Chill Zone": "منطقة الاسترخاء",
  "Top Rated": "الأعلى تقييمًا",
  "New Wave": "الموجة الجديدة",
  "Bonus Round": "جولة إضافية",
  "Party Mode": "وضع الحفلة",
  "Skill Test": "اختبار المهارة",
  "Endless Fun": "متعة بلا نهاية",
  "Pro League": "دوري المحترفين",
  "Night Ops": "عمليات ليلية",
  "Weekend Hits": "أفضل ألعاب العطلة",
  "Hidden Gems": "جواهر مخفية",
  "Final Lap": "اللفة الأخيرة",
  "Extra Lives": "أرواح إضافية",
  "Champion Set": "مجموعة الأبطال",
  "Vertical Hits": "ألعاب عمودية",
  "Tall Tales": "حكايات ملحمية",
  "Side Quest": "مهمة جانبية",
  "Pocket Arena": "ساحة الجيب",
  "Story Mode": "وضع القصة",
  "Hero Stack": "كومة الأبطال",
  "Quest Line": "سلسلة المهام",
  "Action Rush": "اندفاع الأكشن",
  "Arcade Heat": "حماس الأركيد",
  "Adventure Lane": "درب المغامرة",
  "Power Plays": "حركات القوة",
  "Speed Run": "سباق السرعة",
  "Boss Arena": "ساحة الزعماء",
  "Final Wave": "الموجة الأخيرة",

  Premium: "بريميوم",
  "Premium Games": "ألعاب بريميوم",
  "Open Premium Games": "فتح ألعاب بريميوم",
  "Close premium games": "إغلاق ألعاب بريميوم",
  "Close catalog": "إغلاق الكتالوج",
  "Copyright. All rights reserved.": "حقوق النشر. جميع الحقوق محفوظة.",
  "Premium Picks": "مختارات بريميوم",
  "Premium Hits": "أفضل ألعاب بريميوم",
  "Studio Favorites": "مفضلة الاستوديو",
  "Premium Classics": "كلاسيكيات بريميوم",
  "Premium Rush": "اندفاع بريميوم",
  "Elite Play": "لعب النخبة",
  "Premium Mix": "مزيج بريميوم",
  "Because you played": "لأنك لعبت",
  "Similar games you might like": "ألعاب مشابهة قد تعجبك",
  "Close recommendations": "إغلاق التوصيات",
  "Not now": "ليس الآن",

  "Featured Reel": "العرض المميز",
  "Pick Your Next Match": "اختر مباراتك التالية",
  "Scroll the Arena": "تصفّح الساحة",
  "Hover to peel layers · click a card to play": "مرّر المؤشر لكشف الطبقات · انقر على بطاقة للعب",
  "Tap a card to play": "اضغط على بطاقة للعب",
  "▶ Click to play": "▶ انقر للعب",
  "Action Hero": "بطل أكشن",
  "Arcade Blitz": "أركيد خاطف",
  "Adventure Quest": "رحلة مغامرة",
  "Casual Play": "لعب خفيف",
  "HTML5 Game": "لعبة HTML5",
};

const DICTIONARIES: Record<Lang, Dictionary> = { en: {}, es, fr, ar };

export type TranslateVars = Record<string, string | number>;

export function translate(lang: Lang, text: string, vars?: TranslateVars): string {
  const template = DICTIONARIES[lang][text] ?? text;
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in vars ? String(vars[key]) : match
  );
}
