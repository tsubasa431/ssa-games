// Los juegos que salen en la página.
// Para añadir uno, copia un bloque { … } y cambia sus datos. "nombres" es el nombre en cada idioma y "tr" son las traducciones: [de qué trata, jugadores]. "progreso" es lo que el juego guarda en el navegador y borra el botón "Empezar de nuevo".
const JUEGOS_LOCALES=[
 {
  "id": "bestikart",
  "nombre": "Bestikart: carrera",
  "enlace": "https://ssagames.net/juegos/bestikart/",
  "progreso": ["bestikart"],
  "texto": "Carreras de karts con animales que se transforman en robot.",
  "tipo": "carreras",
  "jugadores": "1 o 2 jugadores",
  "portada": "portadas/carrera.jpg",
  "creado": 1,
  "tr": {
   "en": [
    "Kart races with animals that turn into robots.",
    "1 or 2 players"
   ],
   "fr": [
    "Des courses de karts avec des animaux qui se transforment en robots.",
    "1 ou 2 joueurs"
   ],
   "pt": [
    "Corridas de kart com animais que se transformam em robôs.",
    "1 ou 2 jogadores"
   ],
   "de": [
    "Kartrennen mit Tieren, die sich in Roboter verwandeln.",
    "1 oder 2 Spieler"
   ],
   "it": [
    "Gare di kart con animali che si trasformano in robot.",
    "1 o 2 giocatori"
   ],
   "ru": [
    "Гонки на картах со зверями, которые превращаются в роботов.",
    "1 или 2 игрока"
   ],
   "ar": [
    "سباقات كارت مع حيوانات تتحول إلى روبوتات.",
    "لاعب أو لاعبان"
   ],
   "hi": [
    "जानवरों की कार्ट रेस, जो रोबोट बन जाते हैं।",
    "1 या 2 खिलाड़ी"
   ],
   "zh": [
    "动物开卡丁车比赛，还能变身机器人。",
    "1 或 2 名玩家"
   ],
   "ja": [
    "ロボットに変身する動物たちのカートレース。",
    "1人または2人"
   ],
   "ko": [
    "로봇으로 변신하는 동물들의 카트 경주.",
    "1~2명"
   ]
  },
  "nombres": {
   "es": "Bestikart: carrera",
   "en": "Bestikart: Racing",
   "fr": "Bestikart : la course",
   "pt": "Bestikart: corrida",
   "de": "Bestikart: Rennen",
   "it": "Bestikart: la corsa",
   "ru": "Bestikart: гонка",
   "ar": "Bestikart: السباق",
   "hi": "Bestikart: रेस",
   "zh": "Bestikart：赛车",
   "ja": "Bestikart：レース",
   "ko": "Bestikart: 레이스"
  }
 },
 {
  "id": "bestikart-futbol",
  "nombre": "Bestikart Fútbol",
  "enlace": "https://ssagames.net/juegos/bestikart-futbol/",
  "progreso": ["bkf_story_v1"],
  "texto": "Clubes, selecciones, Modo Historia y una Mini Copa del Mundo.",
  "tipo": "deportes",
  "jugadores": "1 o 2 jugadores",
  "portada": "portadas/futbol.jpg",
  "creado": 2,
  "tr": {
   "en": [
    "Clubs, national teams, Story Mode and a Mini World Cup.",
    "1 or 2 players"
   ],
   "fr": [
    "Clubs, sélections, mode Histoire et une mini Coupe du monde.",
    "1 ou 2 joueurs"
   ],
   "pt": [
    "Clubes, seleções, Modo História e uma Mini Copa do Mundo.",
    "1 ou 2 jogadores"
   ],
   "de": [
    "Vereine, Nationalteams, Story-Modus und eine Mini-Weltmeisterschaft.",
    "1 oder 2 Spieler"
   ],
   "it": [
    "Club, nazionali, Modalità Storia e un Mini Mondiale.",
    "1 o 2 giocatori"
   ],
   "ru": [
    "Клубы, сборные, режим истории и мини-чемпионат мира.",
    "1 или 2 игрока"
   ],
   "ar": [
    "أندية ومنتخبات وطور القصة وكأس عالم مصغرة.",
    "لاعب أو لاعبان"
   ],
   "hi": [
    "क्लब, राष्ट्रीय टीमें, स्टोरी मोड और मिनी वर्ल्ड कप।",
    "1 या 2 खिलाड़ी"
   ],
   "zh": [
    "俱乐部、国家队、故事模式和迷你世界杯。",
    "1 或 2 名玩家"
   ],
   "ja": [
    "クラブ、代表チーム、ストーリーモード、ミニワールドカップ。",
    "1人または2人"
   ],
   "ko": [
    "클럽, 국가대표, 스토리 모드, 미니 월드컵.",
    "1~2명"
   ]
  },
  "nombres": {
   "es": "Bestikart Fútbol",
   "en": "Bestikart Football",
   "fr": "Bestikart Football",
   "pt": "Bestikart Futebol",
   "de": "Bestikart Fußball",
   "it": "Bestikart Calcio",
   "ru": "Bestikart Футбол",
   "ar": "Bestikart كرة القدم",
   "hi": "Bestikart फ़ुटबॉल",
   "zh": "Bestikart 足球",
   "ja": "Bestikart サッカー",
   "ko": "Bestikart 축구"
  }
 },
 {
  "id": "estrella-de-la-moda",
  "nombre": "Estrella de la moda",
  "enlace": "https://ssagames.net/juegos/estrella-de-la-moda/",
  "progreso": ["edlm-best-2d", "edlm-designs"],
  "texto": "Elige tu look en la boutique, desfila en la pasarela y vota con estrellas.",
  "tipo": "moda",
  "jugadores": "Multijugador",
  "portada": "portadas/moda.jpg",
  "creado": 3,
  "tr": {
   "en": [
    "Choose your look in the boutique, walk the runway and vote with stars.",
    "Multiplayer"
   ],
   "fr": [
    "Choisis ton look à la boutique, défile sur le podium et vote avec des étoiles.",
    "Multijoueur"
   ],
   "pt": [
    "Escolha seu look na boutique, desfile na passarela e vote com estrelas.",
    "Multijogador"
   ],
   "de": [
    "Such dir in der Boutique einen Look aus, lauf über den Laufsteg und stimme mit Sternen ab.",
    "Mehrspieler"
   ],
   "it": [
    "Scegli il tuo look in boutique, sfila in passerella e vota con le stelle.",
    "Multigiocatore"
   ],
   "ru": [
    "Выбери образ в бутике, пройдись по подиуму и голосуй звёздами.",
    "Многопользовательская"
   ],
   "ar": [
    "اختر إطلالتك في المتجر، وسر على منصة العرض، وصوّت بالنجوم.",
    "متعددة اللاعبين"
   ],
   "hi": [
    "बुटीक में अपना लुक चुनो, रैंप पर चलो और सितारों से वोट दो।",
    "मल्टीप्लेयर"
   ],
   "zh": [
    "在精品店挑选造型，走上T台，用星星投票。",
    "多人游戏"
   ],
   "ja": [
    "ブティックでコーデを選び、ランウェイを歩いて、星で投票しよう。",
    "マルチプレイ"
   ],
   "ko": [
    "부티크에서 옷을 고르고 런웨이를 걷고 별로 투표하세요.",
    "멀티플레이"
   ]
  },
  "nombres": {
   "es": "Estrella de la moda",
   "en": "Fashion Star",
   "fr": "Star de la mode",
   "pt": "Estrela da moda",
   "de": "Modestar",
   "it": "Stella della moda",
   "ru": "Звезда моды",
   "ar": "نجمة الموضة",
   "hi": "फ़ैशन स्टार",
   "zh": "时尚之星",
   "ja": "ファッションスター",
   "ko": "패션 스타"
  }
 },
 {
  "id": "party",
  "nombre": "The Cool Party",
  "enlace": "https://ssagames.net/juegos/party/",
  "progreso": ["ciudad-fiesta-v1"],
  "texto": "Un tablero de fiesta con minijuegos, estrellas y gemas.",
  "tipo": "fiesta",
  "jugadores": "1 a 4 jugadores",
  "portada": "portadas/fiesta.jpg",
  "creado": 4,
  "tr": {
   "en": [
    "A party board game with minigames, stars and gems.",
    "1 to 4 players"
   ],
   "fr": [
    "Un jeu de plateau festif avec des mini-jeux, des étoiles et des gemmes.",
    "1 à 4 joueurs"
   ],
   "pt": [
    "Um tabuleiro de festa com minijogos, estrelas e gemas.",
    "1 a 4 jogadores"
   ],
   "de": [
    "Ein Party-Brettspiel mit Minispielen, Sternen und Edelsteinen.",
    "1 bis 4 Spieler"
   ],
   "it": [
    "Un gioco da tavolo di festa con minigiochi, stelle e gemme.",
    "Da 1 a 4 giocatori"
   ],
   "ru": [
    "Настольная вечеринка с мини-играми, звёздами и самоцветами.",
    "От 1 до 4 игроков"
   ],
   "ar": [
    "لوحة لعب احتفالية مع ألعاب صغيرة ونجوم وجواهر.",
    "من لاعب إلى 4 لاعبين"
   ],
   "hi": [
    "मिनीगेम, सितारों और रत्नों वाला पार्टी बोर्ड गेम।",
    "1 से 4 खिलाड़ी"
   ],
   "zh": [
    "派对棋盘游戏，有小游戏、星星和宝石。",
    "1 至 4 名玩家"
   ],
   "ja": [
    "ミニゲームと星と宝石のパーティーすごろく。",
    "1〜4人"
   ],
   "ko": [
    "미니게임과 별, 보석이 있는 파티 보드게임.",
    "1~4명"
   ]
  }
 },
 {
  "id": "hide-and-seek",
  "nombre": "Hide and Seek",
  "enlace": "https://ssagames.net/juegos/hide-and-seek/",
  "texto": "Escóndete o busca en 3D: transfórmate, píntate para camuflarte y explora cuatro mapas.",
  "tipo": "aventura",
  "jugadores": "1 jugador",
  "portada": "portadas/escondite.jpg",
  "creado": 5,
  "sinBorrar": true,
  "tr": {
   "en": [
    "Hide or seek in 3D: transform, paint yourself to blend in and explore four maps.",
    "1 player"
   ],
   "fr": [
    "Cache-toi ou cherche en 3D : transforme-toi, peins-toi pour te camoufler et explore quatre cartes.",
    "1 joueur"
   ],
   "pt": [
    "Esconda-se ou procure em 3D: transforme-se, pinte-se para se camuflar e explore quatro mapas.",
    "1 jogador"
   ],
   "de": [
    "Versteck dich oder such in 3D: Verwandle dich, bemal dich zur Tarnung und entdecke vier Karten.",
    "1 Spieler"
   ],
   "it": [
    "Nasconditi o cerca in 3D: trasformati, dipingiti per mimetizzarti ed esplora quattro mappe.",
    "1 giocatore"
   ],
   "ru": [
    "Прячься или ищи в 3D: превращайся, раскрашивай себя для маскировки и исследуй четыре карты.",
    "1 игрок"
   ],
   "ar": [
    "اختبئ أو ابحث بالأبعاد الثلاثية: تحوّل، ولوّن نفسك للتمويه، واستكشف أربع خرائط.",
    "لاعب واحد"
   ],
   "hi": [
    "3D में छुपो या खोजो: रूप बदलो, छिपने के लिए खुद को रंगो और चार नक्शे घूमो।",
    "1 खिलाड़ी"
   ],
   "zh": [
    "在3D世界里躲藏或寻找：变身、涂色伪装，探索四张地图。",
    "1 名玩家"
   ],
   "ja": [
    "3Dでかくれんぼ：変身したり、体をぬってまぎれたり、4つのマップで遊ぼう。",
    "1人"
   ],
   "ko": [
    "3D 숨바꼭질: 변신하고, 몸을 칠해 위장하고, 네 개의 맵을 탐험하세요.",
    "1명"
   ]
  }
 },
 {
  "id": "monstris",
  "nombre": "Monstris",
  "enlace": "https://ssagames.net/juegos/monstris/",
  "progreso": [
   "monstris:record"
  ],
  "texto": "Monstruos que caen como bloques: apílalos, completa líneas y atrápalos a todos.",
  "tipo": "otro",
  "jugadores": "1 jugador",
  "portada": "portadas/monstris.jpg",
  "creado": 6,
  "tr": {
   "en": [
    "Monsters that fall like blocks: stack them, clear lines and catch them all.",
    "1 player"
   ],
   "fr": [
    "Des monstres qui tombent comme des blocs : empile-les, complète des lignes et attrape-les tous.",
    "1 joueur"
   ],
   "pt": [
    "Monstros que caem como blocos: empilhe-os, complete linhas e capture todos.",
    "1 jogador"
   ],
   "de": [
    "Monster fallen wie Blöcke: Staple sie, räume Reihen ab und fang sie alle.",
    "1 Spieler"
   ],
   "it": [
    "Mostri che cadono come blocchi: impilali, completa le linee e catturali tutti.",
    "1 giocatore"
   ],
   "ru": [
    "Монстры падают, как блоки: складывай их, собирай линии и лови всех.",
    "1 игрок"
   ],
   "ar": [
    "وحوش تسقط مثل المكعبات: كدّسها وأكمل الصفوف واصطدها كلها.",
    "لاعب واحد"
   ],
   "hi": [
    "ब्लॉकों की तरह गिरते राक्षस: उन्हें जमाओ, लाइनें पूरी करो और सबको पकड़ो।",
    "1 खिलाड़ी"
   ],
   "zh": [
    "像方块一样落下的怪兽：把它们堆起来，消除整行，全部抓住。",
    "1 名玩家"
   ],
   "ja": [
    "ブロックのように落ちてくるモンスター。積み上げて列をそろえ、全部つかまえよう。",
    "1人"
   ],
   "ko": [
    "블록처럼 떨어지는 몬스터: 쌓고 줄을 지워서 모두 잡아 보세요.",
    "1명"
   ]
  },
  "nombres": {
   "es": "Monstris",
   "en": "Monstris",
   "fr": "Monstris",
   "pt": "Monstris",
   "de": "Monstris",
   "it": "Monstris",
   "ru": "Monstris",
   "ar": "Monstris",
   "hi": "Monstris",
   "zh": "Monstris",
   "ja": "Monstris",
   "ko": "Monstris"
  }
 },
 {
  "id": "cocina-estrella",
  "nombre": "Cocina Estrella",
  "enlace": "https://ssagames.net/juegos/cocina-estrella/",
  "progreso": [
   "cocina-estrella-v1"
  ],
  "texto": "Crea tu chef, cocina platos tiernos paso a paso y explora ciudades y mundos mágicos en 3D.",
  "tipo": "aventura",
  "jugadores": "1 a 4 jugadores",
  "portada": "portadas/cocina.jpg",
  "creado": 7,
  "tr": {
   "en": [
    "Create your chef, cook cute dishes step by step and explore 3D cities and magical worlds.",
    "1 to 4 players"
   ],
   "fr": [
    "Crée ton chef, cuisine des plats mignons étape par étape et explore des villes et des mondes magiques en 3D.",
    "1 à 4 joueurs"
   ],
   "pt": [
    "Crie seu chef, cozinhe pratos fofos passo a passo e explore cidades e mundos mágicos em 3D.",
    "1 a 4 jogadores"
   ],
   "de": [
    "Erstelle deinen Koch, koche Schritt für Schritt niedliche Gerichte und erkunde Städte und magische Welten in 3D.",
    "1 bis 4 Spieler"
   ],
   "it": [
    "Crea il tuo chef, cucina piatti teneri passo dopo passo ed esplora città e mondi magici in 3D.",
    "Da 1 a 4 giocatori"
   ],
   "ru": [
    "Создай своего повара, готовь милые блюда шаг за шагом и исследуй города и волшебные миры в 3D.",
    "От 1 до 4 игроков"
   ],
   "ar": [
    "اصنع طاهيك، واطبخ أطباقًا لطيفة خطوة بخطوة، واستكشف مدنًا وعوالم سحرية ثلاثية الأبعاد.",
    "من لاعب إلى 4 لاعبين"
   ],
   "hi": [
    "अपना शेफ़ बनाओ, कदम-दर-कदम प्यारे पकवान पकाओ और 3D शहरों और जादुई दुनियाओं में घूमो।",
    "1 से 4 खिलाड़ी"
   ],
   "zh": [
    "创建你的厨师，一步步做出可爱的美食，探索3D城市和魔法世界。",
    "1 至 4 名玩家"
   ],
   "ja": [
    "自分のシェフを作って、かわいい料理を順番に作り、3Dの街や魔法の世界を冒険しよう。",
    "1〜4人"
   ],
   "ko": [
    "나만의 셰프를 만들고, 귀여운 요리를 차근차근 만들며 3D 도시와 마법 세계를 탐험하세요.",
    "1~4명"
   ]
  },
  "nombres": {
   "es": "Cocina Estrella",
   "en": "Star Kitchen",
   "fr": "Cuisine étoile",
   "pt": "Cozinha Estrela",
   "de": "Sternenküche",
   "it": "Cucina Stella",
   "ru": "Звёздная кухня",
   "ar": "مطبخ النجوم",
   "hi": "स्टार किचन",
   "zh": "星星厨房",
   "ja": "スターキッチン",
   "ko": "스타 키친"
  }
 },
 {
  "id": "pinta-pinta-pinta",
  "nombre": "Pinta Pinta Pinta",
  "enlace": "https://ssagames.net/juegos/pinta-pinta-pinta/",
  "progreso": [
   "pinta-2d",
   "pinta-boceto"
  ],
  "texto": "Sale un tema y pintas lo que tú quieras. Compite con tus cuadros y explora países y mundos anime en 3D.",
  "tipo": "aventura",
  "jugadores": "1 jugador",
  "portada": "portadas/pinta.jpg",
  "creado": 8,
  "tr": {
   "en": [
    "A theme appears and you paint whatever you like! Compete with cute paintings and explore 3D countries and anime worlds.",
    "1 player"
   ],
   "fr": [
    "Un thème apparaît et tu peins ce que tu veux ! Participe à des concours de peinture et explore des pays et des mondes animés en 3D.",
    "1 joueur"
   ],
   "pt": [
    "Aparece um tema e você pinta o que quiser! Participe de concursos de pintura e explore países e mundos anime em 3D.",
    "1 jogador"
   ],
   "de": [
    "Ein Thema erscheint und du malst, was du willst! Nimm an Malwettbewerben teil und erkunde Länder und Anime-Welten in 3D.",
    "1 Spieler"
   ],
   "it": [
    "Esce un tema e dipingi quello che vuoi! Partecipa a gare di pittura ed esplora paesi e mondi anime in 3D.",
    "1 giocatore"
   ],
   "ru": [
    "Появляется тема, а ты рисуешь что хочешь! Участвуй в конкурсах рисунков и исследуй страны и аниме-миры в 3D.",
    "1 игрок"
   ],
   "ar": [
    "يظهر موضوع وترسم ما تشاء! شارك في مسابقات الرسم واستكشف بلدانًا وعوالم أنمي ثلاثية الأبعاد.",
    "لاعب واحد"
   ],
   "hi": [
    "एक विषय आता है और तुम जो चाहो बनाओ! पेंटिंग प्रतियोगिता में भाग लो और 3D देशों और एनीमे दुनियाओं में घूमो।",
    "1 खिलाड़ी"
   ],
   "zh": [
    "出现一个主题，你想画什么就画什么！参加绘画比赛，探索3D国家和动漫世界。",
    "1 名玩家"
   ],
   "ja": [
    "テーマが出たら、好きな絵をかこう！お絵かきコンテストに出て、3Dの国やアニメの世界を冒険しよう。",
    "1人"
   ],
   "ko": [
    "주제가 나오면 그리고 싶은 것을 마음껏 그려요! 그림 대회에 참가하고 3D 나라와 애니메이션 세계를 탐험하세요.",
    "1명"
   ]
  },
  "nombres": {
   "es": "Pinta Pinta Pinta",
   "en": "Pinta Pinta Pinta",
   "fr": "Pinta Pinta Pinta",
   "pt": "Pinta Pinta Pinta",
   "de": "Pinta Pinta Pinta",
   "it": "Pinta Pinta Pinta",
   "ru": "Pinta Pinta Pinta",
   "ar": "Pinta Pinta Pinta",
   "hi": "Pinta Pinta Pinta",
   "zh": "Pinta Pinta Pinta",
   "ja": "Pinta Pinta Pinta",
   "ko": "Pinta Pinta Pinta"
  }
 },
 {
  "id": "estrella-del-baile",
  "nombre": "Estrella del baile",
  "enlace": "https://ssagames.net/juegos/estrella-del-baile/",
  "progreso": [
   "edb-1"
  ],
  "texto": "Elige ropa y música, crea tu baile, compite ante los jueces y viaja en globo por ciudades de baile en 3D.",
  "tipo": "moda",
  "jugadores": "1 jugador",
  "portada": "portadas/baile.jpg",
  "creado": 9,
  "tr": {
   "en": [
    "Pick your clothes and music, create your dance, compete before the judges and travel by balloon to 3D dance cities.",
    "1 player"
   ],
   "fr": [
    "Choisis tes vêtements et ta musique, crée ta danse, affronte les juges et voyage en ballon dans des villes de danse en 3D.",
    "1 joueur"
   ],
   "pt": [
    "Escolha roupas e música, crie sua dança, compita diante dos jurados e viaje de balão por cidades da dança em 3D.",
    "1 jogador"
   ],
   "de": [
    "Wähle Kleidung und Musik, erfinde deinen Tanz, tritt vor die Jury und reise im Ballon durch Tanzstädte in 3D.",
    "1 Spieler"
   ],
   "it": [
    "Scegli vestiti e musica, crea il tuo ballo, gareggia davanti ai giudici e viaggia in mongolfiera tra le città della danza in 3D.",
    "1 giocatore"
   ],
   "ru": [
    "Выбирай одежду и музыку, придумывай танец, выступай перед судьями и летай на воздушном шаре по танцевальным 3D-городам.",
    "1 игрок"
   ],
   "ar": [
    "اختر ملابسك وموسيقاك، وابتكر رقصتك، وتنافس أمام الحكام، وسافر بالمنطاد إلى مدن الرقص ثلاثية الأبعاد.",
    "لاعب واحد"
   ],
   "hi": [
    "कपड़े और संगीत चुनो, अपना डांस बनाओ, जजों के सामने मुकाबला करो और गुब्बारे में 3D डांस शहरों की सैर करो।",
    "1 खिलाड़ी"
   ],
   "zh": [
    "挑选服装和音乐，编排你的舞蹈，在评委面前比赛，乘热气球游览3D舞蹈城市。",
    "1 名玩家"
   ],
   "ja": [
    "服と音楽を選んでダンスを作り、審査員の前で競い、気球で3Dのダンスの街を旅しよう。",
    "1人"
   ],
   "ko": [
    "옷과 음악을 고르고, 나만의 춤을 만들어 심사위원 앞에서 겨루고, 열기구를 타고 3D 춤의 도시를 여행하세요.",
    "1명"
   ]
  },
  "nombres": {
   "es": "Estrella del baile",
   "en": "Dance Star",
   "fr": "Étoile de la danse",
   "pt": "Estrela da Dança",
   "de": "Tanzstern",
   "it": "Stella della danza",
   "ru": "Звезда танца",
   "ar": "نجمة الرقص",
   "hi": "डांस स्टार",
   "zh": "舞蹈之星",
   "ja": "ダンススター",
   "ko": "댄스 스타"
  }
 },
 {
  "id": "olimpiadas-chibi",
  "nombre": "Olimpiadas chibi",
  "enlace": "https://ssagames.net/juegos/olimpiadas-chibi/",
  "progreso": [
   "chibi.cfg",
   "chibi.best",
   "chibi.medals",
   "chibi.mine",
   "chibi.coins",
   "chibi.owned",
   "chibi.fit",
   "chibi.idea",
   "chibi.free",
   "chibi.story",
   "chibi.story2",
   "chibi.trip",
   "chibi.tripAt",
   "chibi.mundial","chibi.oli",
   "chibi.coreo"
  ],
  "texto": "Compite en 15 deportes de verano y de invierno, vive la historia hasta el oro y viaja por 24 países, en 2D o 3D.",
  "tipo": "deportes",
  "jugadores": "1 jugador",
  "portada": "portadas/olimpiadas.jpg",
  "creado": 10,
  "tr": {
   "en": [
    "Compete in 15 summer and winter sports, live the story all the way to gold and travel to 24 countries, in 2D or 3D.",
    "1 player"
   ],
   "fr": [
    "Participe à 15 sports d'été et d'hiver, vis l'histoire jusqu'à l'or et voyage dans 24 pays, en 2D ou en 3D.",
    "1 joueur"
   ],
   "pt": [
    "Compita em 15 esportes de verão e de inverno, viva a história até o ouro e viaje por 24 países, em 2D ou 3D.",
    "1 jogador"
   ],
   "de": [
    "Tritt in 15 Sommer- und Wintersportarten an, erlebe die Story bis zum Gold und reise durch 24 Länder, in 2D oder 3D.",
    "1 Spieler"
   ],
   "it": [
    "Gareggia in 15 sport estivi e invernali, vivi la storia fino all'oro e viaggia in 24 Paesi, in 2D o in 3D.",
    "1 giocatore"
   ],
   "ru": [
    "Соревнуйся в 15 летних и зимних видах спорта, пройди историю до золота и объезди 24 страны в 2D или 3D.",
    "1 игрок"
   ],
   "ar": [
    "نافس في 15 رياضة صيفية وشتوية، وعِش القصة حتى الذهب، وسافر إلى 24 بلدًا، في 2D أو 3D.",
    "لاعب واحد"
   ],
   "hi": [
    "गर्मी और सर्दी के 15 खेलों में मुकाबला करो, सोने तक की कहानी जियो और 24 देशों की सैर करो, 2D या 3D में।",
    "1 खिलाड़ी"
   ],
   "zh": [
    "参加15项夏季和冬季运动，体验一路夺金的故事，并游览24个国家，支持2D和3D。",
    "1 名玩家"
   ],
   "ja": [
    "夏と冬の15種目に挑戦し、金メダルへのストーリーを進め、24か国を旅しよう。2Dでも3Dでも遊べる。",
    "1人"
   ],
   "ko": [
    "여름과 겨울 15개 종목에 도전하고, 금메달까지의 스토리를 즐기고, 24개 나라를 여행하세요. 2D와 3D로 할 수 있어요.",
    "1명"
   ]
  },
  "nombres": {
   "es": "Olimpiadas chibi",
   "en": "Chibi Olympics",
   "fr": "Olympiades chibi",
   "pt": "Olimpíadas chibi",
   "de": "Chibi-Olympiade",
   "it": "Olimpiadi chibi",
   "ru": "Олимпиада чиби",
   "ar": "أولمبياد تشيبي",
   "hi": "चिबी ओलंपिक",
   "zh": "Q版奥运会",
   "ja": "ちびオリンピック",
   "ko": "치비 올림픽"
  }
 }
];
