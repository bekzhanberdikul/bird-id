// Файл создан tools/make_data.py, вручную не править.
const BIRDS = [
 {
  "latin": "Cygnus olor",
  "ru": "Лебедь-шипун",
  "en": "Mute Swan",
  "group": "Гусеобразные",
  "iucn": "LC",
  "clue": "Крупная белая птица с очень длинной шеей. Клюв оранжево-красный, у его основания чёрная шишка.",
  "similar": [
   "Cygnus cygnus",
   "Pelecanus crispus",
   "Pelecanus onocrotalus",
   "Ardea alba"
  ]
 },
 {
  "latin": "Cygnus cygnus",
  "ru": "Лебедь-кликун",
  "en": "Whooper Swan",
  "group": "Гусеобразные",
  "iucn": "LC",
  "clue": "Крупная белая птица, шею держит прямо. На чёрном клюве большое жёлтое пятно, заходящее клином вперёд, шишки нет.",
  "similar": [
   "Cygnus olor",
   "Pelecanus crispus",
   "Pelecanus onocrotalus",
   "Ardea alba"
  ]
 },
 {
  "latin": "Tadorna ferruginea",
  "ru": "Огарь",
  "en": "Ruddy Shelduck",
  "group": "Гусеобразные",
  "iucn": "LC",
  "clue": "Вся оранжево-рыжая, голова светлее. В полёте на крыле видно большое белое поле. Голос гнусавый, трубный.",
  "similar": [
   "Anser anser",
   "Anser indicus",
   "Tadorna tadorna"
  ]
 },
 {
  "latin": "Tadorna tadorna",
  "ru": "Пеганка",
  "en": "Common Shelduck",
  "group": "Гусеобразные",
  "iucn": "LC",
  "clue": "Белая утка с тёмно-зелёной головой, красным клювом и широкой рыжей перевязью через грудь.",
  "similar": [
   "Spatula clypeata",
   "Anas platyrhynchos",
   "Anser anser",
   "Anser indicus",
   "Tadorna ferruginea"
  ]
 },
 {
  "latin": "Anas platyrhynchos",
  "ru": "Кряква",
  "en": "Mallard",
  "group": "Гусеобразные",
  "iucn": "LC",
  "clue": "У самца блестящая зелёная голова, белое кольцо на шее и жёлтый клюв. На крыле синее зеркальце с белыми каймами.",
  "similar": [
   "Anas acuta",
   "Spatula clypeata",
   "Netta rufina",
   "Tadorna tadorna"
  ]
 },
 {
  "latin": "Anas acuta",
  "ru": "Шилохвость",
  "en": "Northern Pintail",
  "group": "Гусеобразные",
  "iucn": "LC",
  "clue": "У самца шоколадная голова, белая полоса заходит с груди на шею, хвост вытянут в длинное острое «шило».",
  "similar": [
   "Anas platyrhynchos",
   "Spatula clypeata",
   "Netta rufina",
   "Oxyura leucocephala",
   "Podiceps cristatus"
  ]
 },
 {
  "latin": "Spatula clypeata",
  "ru": "Широконоска",
  "en": "Northern Shoveler",
  "group": "Гусеобразные",
  "iucn": "LC",
  "clue": "Огромный клюв, расширенный на конце лопатой. У самца зелёная голова, белая грудь и рыжие бока.",
  "similar": [
   "Anas platyrhynchos",
   "Anas acuta",
   "Netta rufina",
   "Tadorna tadorna"
  ]
 },
 {
  "latin": "Netta rufina",
  "ru": "Красноносый нырок",
  "en": "Red-crested Pochard",
  "group": "Гусеобразные",
  "iucn": "LC",
  "clue": "У самца пышная рыже-оранжевая голова, ярко-красный клюв, чёрная грудь и белые бока.",
  "similar": [
   "Anas platyrhynchos",
   "Anas acuta",
   "Spatula clypeata",
   "Oxyura leucocephala",
   "Podiceps cristatus",
   "Phalacrocorax carbo"
  ]
 },
 {
  "latin": "Oxyura leucocephala",
  "ru": "Савка",
  "en": "White-headed Duck",
  "group": "Гусеобразные",
  "iucn": "EN",
  "clue": "Коренастая утка: у самца белая голова с чёрной шапочкой и вздутый голубой клюв. Жёсткий хвост часто торчит вверх.",
  "similar": [
   "Netta rufina",
   "Anas acuta",
   "Podiceps cristatus",
   "Phalacrocorax carbo"
  ]
 },
 {
  "latin": "Anser anser",
  "ru": "Серый гусь",
  "en": "Greylag Goose",
  "group": "Гусеобразные",
  "iucn": "LC",
  "clue": "Крупная серо-бурая водоплавающая птица с толстым оранжево-розовым клювом и розовыми ногами. В полёте перед крыла очень светлый.",
  "similar": [
   "Anser indicus",
   "Tadorna ferruginea",
   "Tadorna tadorna"
  ]
 },
 {
  "latin": "Anser indicus",
  "ru": "Горный гусь",
  "en": "Bar-headed Goose",
  "group": "Гусеобразные",
  "iucn": "LC",
  "clue": "Светлая водоплавающая птица: на белой голове две тёмные поперечные полосы. Перелетает через высочайшие горы Азии.",
  "similar": [
   "Anser anser",
   "Tadorna ferruginea",
   "Tadorna tadorna"
  ]
 },
 {
  "latin": "Phoenicopterus roseus",
  "ru": "Розовый фламинго",
  "en": "Greater Flamingo",
  "group": "Водные и околоводные",
  "iucn": "LC",
  "clue": "Очень длинные ноги и шея, бледно-розовое оперение, толстый клюв резко изогнут вниз.",
  "similar": [
   "Ardea alba",
   "Platalea leucorodia",
   "Ciconia ciconia"
  ]
 },
 {
  "latin": "Podiceps cristatus",
  "ru": "Чомга",
  "en": "Great Crested Grebe",
  "group": "Водные и околоводные",
  "iucn": "LC",
  "clue": "Водная птица с длинной белой спереди шеей. Весной на голове тёмные «рожки» и рыжий воротник. Известна брачным танцем.",
  "similar": [
   "Oxyura leucocephala",
   "Netta rufina",
   "Anas acuta",
   "Phalacrocorax carbo"
  ]
 },
 {
  "latin": "Pelecanus crispus",
  "ru": "Кудрявый пеликан",
  "en": "Dalmatian Pelican",
  "group": "Водные и околоводные",
  "iucn": "NT",
  "clue": "Огромная серовато-белая птица с горловым мешком. Перья на затылке завиваются локонами, ноги серые.",
  "similar": [
   "Cygnus olor",
   "Cygnus cygnus",
   "Pelecanus onocrotalus",
   "Ardea alba"
  ]
 },
 {
  "latin": "Pelecanus onocrotalus",
  "ru": "Розовый пеликан",
  "en": "Great White Pelican",
  "group": "Водные и околоводные",
  "iucn": "LC",
  "clue": "Огромная белая с розоватым оттенком птица с горловым мешком. Снизу в полёте чёрные маховые резко контрастируют с белым крылом.",
  "similar": [
   "Cygnus olor",
   "Cygnus cygnus",
   "Pelecanus crispus",
   "Ardea alba"
  ]
 },
 {
  "latin": "Phalacrocorax carbo",
  "ru": "Большой баклан",
  "en": "Great Cormorant",
  "group": "Водные и околоводные",
  "iucn": "LC",
  "clue": "Чёрная рыбоядная птица с крючковатым клювом. Часто сидит, расправив крылья для просушки.",
  "similar": [
   "Podiceps cristatus",
   "Netta rufina",
   "Oxyura leucocephala"
  ]
 },
 {
  "latin": "Ardea cinerea",
  "ru": "Серая цапля",
  "en": "Grey Heron",
  "group": "Водные и околоводные",
  "iucn": "LC",
  "clue": "Высокая серая птица с чёрной полосой от глаза к затылку. Летает, сложив шею буквой S.",
  "similar": [
   "Grus grus",
   "Grus virgo",
   "Ciconia nigra",
   "Ciconia ciconia",
   "Platalea leucorodia"
  ]
 },
 {
  "latin": "Ardea alba",
  "ru": "Большая белая цапля",
  "en": "Great Egret",
  "group": "Водные и околоводные",
  "iucn": "LC",
  "clue": "Высокая, целиком белая птица с длинной тонкой шеей и тёмными ногами. Клюв кинжаловидный, вне гнездового сезона жёлтый.",
  "similar": [
   "Cygnus olor",
   "Cygnus cygnus",
   "Pelecanus crispus",
   "Pelecanus onocrotalus",
   "Platalea leucorodia",
   "Ciconia ciconia",
   "Phoenicopterus roseus"
  ]
 },
 {
  "latin": "Ciconia ciconia",
  "ru": "Белый аист",
  "en": "White Stork",
  "group": "Водные и околоводные",
  "iucn": "LC",
  "clue": "Белая с чёрными маховыми, клюв и ноги красные. Часто гнездится на столбах и крышах, щёлкает клювом.",
  "similar": [
   "Ardea alba",
   "Platalea leucorodia",
   "Phoenicopterus roseus",
   "Ciconia nigra",
   "Ardea cinerea"
  ]
 },
 {
  "latin": "Ciconia nigra",
  "ru": "Чёрный аист",
  "en": "Black Stork",
  "group": "Водные и околоводные",
  "iucn": "LC",
  "clue": "Чёрная с зеленоватым отливом, брюхо белое, клюв и ноги красные. Скрытная, гнездится в глухих местах.",
  "similar": [
   "Ardea cinerea",
   "Grus grus",
   "Grus virgo",
   "Ciconia ciconia",
   "Platalea leucorodia"
  ]
 },
 {
  "latin": "Platalea leucorodia",
  "ru": "Колпица",
  "en": "Eurasian Spoonbill",
  "group": "Водные и околоводные",
  "iucn": "LC",
  "clue": "Белая птица с длинным чёрным клювом, плоско расширенным на конце. Кормится, водя им из стороны в сторону.",
  "similar": [
   "Ardea alba",
   "Ciconia ciconia",
   "Phoenicopterus roseus",
   "Ciconia nigra",
   "Ardea cinerea"
  ]
 },
 {
  "latin": "Aquila nipalensis",
  "ru": "Степной орёл",
  "en": "Steppe Eagle",
  "group": "Хищные птицы",
  "iucn": "EN",
  "clue": "Крупный тёмно-бурый пернатый хищник открытых равнин. Жёлтый разрез рта заходит назад до заднего края глаза. Часто гнездится на земле.",
  "similar": [
   "Aquila heliaca",
   "Aquila chrysaetos",
   "Haliaeetus albicilla",
   "Milvus migrans",
   "Circus aeruginosus",
   "Pandion haliaetus"
  ]
 },
 {
  "latin": "Aquila heliaca",
  "ru": "Орёл-могильник",
  "en": "Eastern Imperial Eagle",
  "group": "Хищные птицы",
  "iucn": "VU",
  "clue": "Взрослые очень тёмные, с палево-золотистыми затылком и шеей и белыми пятнами на плечах.",
  "similar": [
   "Aquila nipalensis",
   "Aquila chrysaetos",
   "Haliaeetus albicilla",
   "Milvus migrans"
  ]
 },
 {
  "latin": "Aquila chrysaetos",
  "ru": "Беркут",
  "en": "Golden Eagle",
  "group": "Хищные птицы",
  "iucn": "LC",
  "clue": "Мощный хищник гор с золотистым затылком. У молодых белые пятна на крыле и белое основание хвоста с тёмной каймой.",
  "similar": [
   "Aquila nipalensis",
   "Aquila heliaca",
   "Haliaeetus albicilla",
   "Milvus migrans"
  ]
 },
 {
  "latin": "Haliaeetus albicilla",
  "ru": "Орлан-белохвост",
  "en": "White-tailed Eagle",
  "group": "Хищные птицы",
  "iucn": "LC",
  "clue": "Очень крупный хищник с широкими «дощатыми» крыльями, массивным жёлтым клювом и коротким клиновидным белым хвостом.",
  "similar": [
   "Aquila nipalensis",
   "Aquila heliaca",
   "Aquila chrysaetos",
   "Milvus migrans",
   "Gyps himalayensis",
   "Gypaetus barbatus",
   "Neophron percnopterus"
  ]
 },
 {
  "latin": "Milvus migrans",
  "ru": "Чёрный коршун",
  "en": "Black Kite",
  "group": "Хищные птицы",
  "iucn": "",
  "clue": "Бурый хищник среднего размера. Главная примета в полёте — хвост с неглубокой вилкой.",
  "similar": [
   "Aquila nipalensis",
   "Aquila heliaca",
   "Aquila chrysaetos",
   "Haliaeetus albicilla",
   "Circus aeruginosus",
   "Pandion haliaetus"
  ]
 },
 {
  "latin": "Circus aeruginosus",
  "ru": "Болотный лунь",
  "en": "Western Marsh Harrier",
  "group": "Хищные птицы",
  "iucn": "LC",
  "clue": "Низко парит над тростниками, держа крылья буквой V. У самца крыло трёхцветное: бурое, серое и чёрное.",
  "similar": [
   "Milvus migrans",
   "Pandion haliaetus",
   "Aquila nipalensis"
  ]
 },
 {
  "latin": "Gyps himalayensis",
  "ru": "Кумай",
  "en": "Himalayan Vulture",
  "group": "Хищные птицы",
  "iucn": "NT",
  "clue": "Огромный очень светлый падальщик высокогорий с тёмными маховыми, пуховой головой и перьевым воротником.",
  "similar": [
   "Gypaetus barbatus",
   "Neophron percnopterus",
   "Haliaeetus albicilla"
  ]
 },
 {
  "latin": "Gypaetus barbatus",
  "ru": "Бородач",
  "en": "Bearded Vulture",
  "group": "Хищные птицы",
  "iucn": "NT",
  "clue": "Горный падальщик с длинными узкими крыльями и ромбовидным хвостом. От клюва свисают чёрные щетинки. Разбивает кости о камни.",
  "similar": [
   "Gyps himalayensis",
   "Neophron percnopterus",
   "Haliaeetus albicilla"
  ]
 },
 {
  "latin": "Neophron percnopterus",
  "ru": "Стервятник",
  "en": "Egyptian Vulture",
  "group": "Хищные птицы",
  "iucn": "EN",
  "clue": "Некрупный белый падальщик с чёрными маховыми, голой жёлтой кожей на лице и клиновидным хвостом.",
  "similar": [
   "Gyps himalayensis",
   "Gypaetus barbatus",
   "Haliaeetus albicilla"
  ]
 },
 {
  "latin": "Pandion haliaetus",
  "ru": "Скопа",
  "en": "Osprey",
  "group": "Хищные птицы",
  "iucn": "LC",
  "clue": "Снизу белый, через глаз идёт широкая тёмная полоса. Зависает над водой и бросается за рыбой ногами вперёд.",
  "similar": [
   "Milvus migrans",
   "Circus aeruginosus",
   "Aquila nipalensis"
  ]
 },
 {
  "latin": "Falco tinnunculus",
  "ru": "Пустельга",
  "en": "Common Kestrel",
  "group": "Хищные птицы",
  "iucn": "",
  "clue": "Небольшой рыжеспинный сокол. Часто «висит» в воздухе на одном месте, трепеща крыльями.",
  "similar": [
   "Falco peregrinus",
   "Falco cherrug",
   "Cuculus canorus",
   "Bubo bubo",
   "Asio otus",
   "Athene noctua"
  ]
 },
 {
  "latin": "Falco peregrinus",
  "ru": "Сапсан",
  "en": "Peregrine Falcon",
  "group": "Хищные птицы",
  "iucn": "LC",
  "clue": "Крепкий сокол с аспидно-серой спиной, широкими чёрными «усами» и поперечно полосатым брюхом. Рекордсмен по скорости пикирования.",
  "similar": [
   "Falco tinnunculus",
   "Falco cherrug",
   "Cuculus canorus"
  ]
 },
 {
  "latin": "Falco cherrug",
  "ru": "Балобан",
  "en": "Saker Falcon",
  "group": "Хищные птицы",
  "iucn": "EN",
  "clue": "Крупный бурый сокол со светлой головой и слабо выраженными «усами». Степной охотник, издавна ценимый в ловчей охоте.",
  "similar": [
   "Falco tinnunculus",
   "Falco peregrinus",
   "Cuculus canorus"
  ]
 },
 {
  "latin": "Grus grus",
  "ru": "Серый журавль",
  "en": "Common Crane",
  "group": "Журавли, дрофы и кулики",
  "iucn": "LC",
  "clue": "Высокая серая птица с чёрной шеей, широкой белой полосой по бокам головы и красной шапочкой. Громко трубит.",
  "similar": [
   "Ardea cinerea",
   "Grus virgo",
   "Ciconia nigra"
  ]
 },
 {
  "latin": "Grus virgo",
  "ru": "Красавка",
  "en": "Demoiselle Crane",
  "group": "Журавли, дрофы и кулики",
  "iucn": "LC",
  "clue": "Небольшая изящная серая птица. От глаза назад свисают пучки белых перьев, чёрные перья груди удлинены.",
  "similar": [
   "Ardea cinerea",
   "Grus grus",
   "Ciconia nigra"
  ]
 },
 {
  "latin": "Otis tarda",
  "ru": "Дрофа",
  "en": "Great Bustard",
  "group": "Журавли, дрофы и кулики",
  "iucn": "EN",
  "clue": "Очень тяжёлая степная птица: серая голова, рыжая в тёмную полоску спина. Самцы на току «выворачиваются» белыми перьями.",
  "similar": [
   "Chlamydotis macqueenii",
   "Phasianus colchicus",
   "Tetraogallus himalayensis"
  ]
 },
 {
  "latin": "Chlamydotis macqueenii",
  "ru": "Джек",
  "en": "Asian Houbara",
  "group": "Журавли, дрофы и кулики",
  "iucn": "VU",
  "clue": "Песчаная птица пустыни с длинными ногами и чёрной полосой из удлинённых перьев по бокам шеи.",
  "similar": [
   "Otis tarda",
   "Phasianus colchicus",
   "Tetraogallus himalayensis",
   "Syrrhaptes paradoxus",
   "Columba palumbus"
  ]
 },
 {
  "latin": "Himantopus himantopus",
  "ru": "Ходулочник",
  "en": "Black-winged Stilt",
  "group": "Журавли, дрофы и кулики",
  "iucn": "",
  "clue": "Чёрно-белый кулик с тонким прямым чёрным клювом и необычайно длинными розово-красными ногами.",
  "similar": [
   "Recurvirostra avosetta",
   "Vanellus vanellus",
   "Vanellus gregarius"
  ]
 },
 {
  "latin": "Recurvirostra avosetta",
  "ru": "Шилоклювка",
  "en": "Pied Avocet",
  "group": "Журавли, дрофы и кулики",
  "iucn": "LC",
  "clue": "Белый с чёрным рисунком кулик. Тонкий чёрный клюв заметно загнут вверх.",
  "similar": [
   "Himantopus himantopus",
   "Vanellus vanellus",
   "Vanellus gregarius",
   "Ichthyaetus ichthyaetus",
   "Chroicocephalus ridibundus",
   "Sterna hirundo"
  ]
 },
 {
  "latin": "Vanellus vanellus",
  "ru": "Чибис",
  "en": "Northern Lapwing",
  "group": "Журавли, дрофы и кулики",
  "iucn": "NT",
  "clue": "На голове длинный тонкий хохол, спина тёмная с зелёным отливом, на груди чёрный «нагрудник». Крик похож на «чьи вы?».",
  "similar": [
   "Himantopus himantopus",
   "Recurvirostra avosetta",
   "Vanellus gregarius"
  ]
 },
 {
  "latin": "Vanellus gregarius",
  "ru": "Кречётка",
  "en": "Sociable Lapwing",
  "group": "Журавли, дрофы и кулики",
  "iucn": "CR",
  "clue": "Серо-бурый степной кулик: чёрная шапочка, белые брови, на брюхе чёрно-каштановое пятно. Под угрозой полного исчезновения.",
  "similar": [
   "Himantopus himantopus",
   "Recurvirostra avosetta",
   "Vanellus vanellus"
  ]
 },
 {
  "latin": "Ichthyaetus ichthyaetus",
  "ru": "Черноголовый хохотун",
  "en": "Pallas's Gull",
  "group": "Чайки, голуби и рябки",
  "iucn": "LC",
  "clue": "Очень крупная рыбоядная птица побережий: весной голова целиком чёрная, клюв массивный жёлтый с тёмной перевязью и красным концом.",
  "similar": [
   "Chroicocephalus ridibundus",
   "Sterna hirundo",
   "Recurvirostra avosetta"
  ]
 },
 {
  "latin": "Chroicocephalus ridibundus",
  "ru": "Озёрная чайка",
  "en": "Black-headed Gull",
  "group": "Чайки, голуби и рябки",
  "iucn": "LC",
  "clue": "Небольшая шумная птица водоёмов с красными клювом и ногами. Весной у неё шоколадно-бурый «капюшон», зимой — тёмное пятно за глазом.",
  "similar": [
   "Ichthyaetus ichthyaetus",
   "Sterna hirundo",
   "Recurvirostra avosetta"
  ]
 },
 {
  "latin": "Sterna hirundo",
  "ru": "Речная крачка",
  "en": "Common Tern",
  "group": "Чайки, голуби и рябки",
  "iucn": "LC",
  "clue": "Изящная светлая водная птица с чёрной шапочкой, красным клювом с тёмным концом и вильчатым хвостом. Ныряет с лёта.",
  "similar": [
   "Ichthyaetus ichthyaetus",
   "Chroicocephalus ridibundus",
   "Recurvirostra avosetta"
  ]
 },
 {
  "latin": "Columba palumbus",
  "ru": "Вяхирь",
  "en": "Common Wood Pigeon",
  "group": "Чайки, голуби и рябки",
  "iucn": "LC",
  "clue": "Самый крупный из наших голубей: белое пятно на боку шеи и белые полосы поперёк крыла.",
  "similar": [
   "Syrrhaptes paradoxus",
   "Chlamydotis macqueenii",
   "Phasianus colchicus",
   "Tetraogallus himalayensis"
  ]
 },
 {
  "latin": "Syrrhaptes paradoxus",
  "ru": "Саджа",
  "en": "Pallas's Sandgrouse",
  "group": "Чайки, голуби и рябки",
  "iucn": "LC",
  "clue": "Песочная птица пустынь с коротенькими оперёнными лапами, оранжевым горлом, чёрным пятном на брюхе и нитевидными перьями хвоста.",
  "similar": [
   "Chlamydotis macqueenii",
   "Phasianus colchicus",
   "Tetraogallus himalayensis",
   "Columba palumbus"
  ]
 },
 {
  "latin": "Phasianus colchicus",
  "ru": "Фазан",
  "en": "Common Pheasant",
  "group": "Куриные",
  "iucn": "LC",
  "clue": "У самца медно-рыжее тело, тёмно-зелёная голова, красная кожа вокруг глаз и очень длинный полосатый хвост.",
  "similar": [
   "Otis tarda",
   "Chlamydotis macqueenii",
   "Tetraogallus himalayensis",
   "Syrrhaptes paradoxus",
   "Columba palumbus"
  ]
 },
 {
  "latin": "Tetraogallus himalayensis",
  "ru": "Гималайский улар",
  "en": "Himalayan Snowcock",
  "group": "Куриные",
  "iucn": "LC",
  "clue": "Крупная куриная птица высокогорий: серая, с каштановыми полосами по бокам головы и шеи. По утрам далеко слышен её свист.",
  "similar": [
   "Otis tarda",
   "Chlamydotis macqueenii",
   "Phasianus colchicus",
   "Syrrhaptes paradoxus",
   "Columba palumbus"
  ]
 },
 {
  "latin": "Bubo bubo",
  "ru": "Филин",
  "en": "Eurasian Eagle-Owl",
  "group": "Совы и яркие птицы",
  "iucn": "LC",
  "clue": "Самая крупная из наших сов: длинные перьевые «уши» и оранжевые глаза.",
  "similar": [
   "Asio otus",
   "Athene noctua",
   "Falco tinnunculus"
  ]
 },
 {
  "latin": "Athene noctua",
  "ru": "Домовый сыч",
  "en": "Little Owl",
  "group": "Совы и яркие птицы",
  "iucn": "LC",
  "clue": "Маленькая плотная сова без перьевых «ушей», с жёлтыми глазами и «нахмуренными» белыми бровями. Заметна и днём.",
  "similar": [
   "Bubo bubo",
   "Asio otus",
   "Falco tinnunculus"
  ]
 },
 {
  "latin": "Asio otus",
  "ru": "Ушастая сова",
  "en": "Long-eared Owl",
  "group": "Совы и яркие птицы",
  "iucn": "LC",
  "clue": "Стройный ночной хищник средних размеров с длинными перьевыми «ушами» и оранжевыми глазами. Зимой собирается группами на деревьях.",
  "similar": [
   "Bubo bubo",
   "Athene noctua",
   "Falco tinnunculus"
  ]
 },
 {
  "latin": "Cuculus canorus",
  "ru": "Кукушка",
  "en": "Common Cuckoo",
  "group": "Совы и яркие птицы",
  "iucn": "LC",
  "clue": "Серая птица с поперечно полосатым брюхом и длинным хвостом. Подбрасывает яйца в чужие гнёзда.",
  "similar": [
   "Falco tinnunculus",
   "Falco peregrinus",
   "Falco cherrug"
  ]
 },
 {
  "latin": "Upupa epops",
  "ru": "Удод",
  "en": "Common Hoopoe",
  "group": "Совы и яркие птицы",
  "iucn": "LC",
  "clue": "Рыжеватая птица с веерным хохлом, чёрно-белыми крыльями и длинным изогнутым клювом.",
  "similar": [
   "Merops apiaster",
   "Coracias garrulus",
   "Alcedo atthis",
   "Oriolus oriolus",
   "Pica pica",
   "Dendrocopos major",
   "Motacilla alba",
   "Terpsiphone paradisi",
   "Bombycilla garrulus",
   "Lanius collurio"
  ]
 },
 {
  "latin": "Merops apiaster",
  "ru": "Золотистая щурка",
  "en": "European Bee-eater",
  "group": "Совы и яркие птицы",
  "iucn": "LC",
  "clue": "Пёстрая стройная птица: жёлтое горло, каштановая шапочка, бирюзовое брюхо. Ловит в полёте пчёл и ос.",
  "similar": [
   "Coracias garrulus",
   "Alcedo atthis",
   "Oriolus oriolus",
   "Upupa epops",
   "Hirundo rustica",
   "Delichon urbicum",
   "Apus apus"
  ]
 },
 {
  "latin": "Coracias garrulus",
  "ru": "Сизоворонка",
  "en": "European Roller",
  "group": "Совы и яркие птицы",
  "iucn": "LC",
  "clue": "Размером с галку, бирюзово-голубая с рыже-каштановой спиной. Любит сидеть на проводах.",
  "similar": [
   "Merops apiaster",
   "Alcedo atthis",
   "Oriolus oriolus",
   "Upupa epops"
  ]
 },
 {
  "latin": "Alcedo atthis",
  "ru": "Зимородок",
  "en": "Common Kingfisher",
  "group": "Совы и яркие птицы",
  "iucn": "LC",
  "clue": "Маленькая птица с блестящей бирюзовой спиной, оранжевым низом и длинным прямым клювом. Ныряет за рыбками.",
  "similar": [
   "Merops apiaster",
   "Coracias garrulus",
   "Oriolus oriolus",
   "Upupa epops"
  ]
 },
 {
  "latin": "Dendrocopos major",
  "ru": "Большой пёстрый дятел",
  "en": "Great Spotted Woodpecker",
  "group": "Совы и яркие птицы",
  "iucn": "LC",
  "clue": "Чёрно-белая лесная птица с крупными белыми пятнами на плечах и красным подхвостьем. Громко барабанит.",
  "similar": [
   "Pica pica",
   "Upupa epops",
   "Motacilla alba"
  ]
 },
 {
  "latin": "Oriolus oriolus",
  "ru": "Иволга",
  "en": "Eurasian Golden Oriole",
  "group": "Воробьиные",
  "iucn": "LC",
  "clue": "Самец ярко-жёлтый с чёрными крыльями. Держится в кронах, поёт флейтовым свистом.",
  "similar": [
   "Merops apiaster",
   "Coracias garrulus",
   "Alcedo atthis",
   "Upupa epops",
   "Motacilla alba",
   "Motacilla citreola",
   "Parus major"
  ]
 },
 {
  "latin": "Pica pica",
  "ru": "Сорока",
  "en": "Eurasian Magpie",
  "group": "Воробьиные",
  "iucn": "",
  "clue": "Чёрно-белая птица с очень длинным ступенчатым хвостом, отливающим зеленью.",
  "similar": [
   "Dendrocopos major",
   "Upupa epops",
   "Motacilla alba"
  ]
 },
 {
  "latin": "Corvus frugilegus",
  "ru": "Грач",
  "en": "Rook",
  "group": "Воробьиные",
  "iucn": "LC",
  "clue": "Чёрная птица с фиолетовым отливом, у взрослых основание клюва голое и светлое. Гнездится колониями.",
  "similar": [
   "Corvus corax",
   "Pyrrhocorax graculus",
   "Sturnus vulgaris"
  ]
 },
 {
  "latin": "Corvus corax",
  "ru": "Ворон",
  "en": "Northern Raven",
  "group": "Воробьиные",
  "iucn": "LC",
  "clue": "Самая крупная воробьиная птица: вся чёрная, мощный клюв, хвост клином. Голос — гулкое «крук».",
  "similar": [
   "Corvus frugilegus",
   "Pyrrhocorax graculus",
   "Sturnus vulgaris"
  ]
 },
 {
  "latin": "Pyrrhocorax graculus",
  "ru": "Альпийская галка",
  "en": "Alpine Chough",
  "group": "Воробьиные",
  "iucn": "LC",
  "clue": "Чёрная горная птица с жёлтым клювом и красными ногами. Стаями кружит у скал.",
  "similar": [
   "Corvus frugilegus",
   "Corvus corax",
   "Sturnus vulgaris",
   "Myophonus caeruleus",
   "Melanocorypha yeltoniensis"
  ]
 },
 {
  "latin": "Parus major",
  "ru": "Большая синица",
  "en": "Great Tit",
  "group": "Воробьиные",
  "iucn": "",
  "clue": "Жёлтое брюшко с чёрной «галстучной» полосой, чёрная шапочка и белые щёки.",
  "similar": [
   "Motacilla alba",
   "Motacilla citreola",
   "Oriolus oriolus"
  ]
 },
 {
  "latin": "Hirundo rustica",
  "ru": "Деревенская ласточка",
  "en": "Barn Swallow",
  "group": "Воробьиные",
  "iucn": "LC",
  "clue": "Синевато-чёрный верх, рыжие лоб и горло, хвост с очень длинными косицами.",
  "similar": [
   "Delichon urbicum",
   "Apus apus",
   "Merops apiaster"
  ]
 },
 {
  "latin": "Delichon urbicum",
  "ru": "Воронок",
  "en": "Western House Martin",
  "group": "Воробьиные",
  "iucn": "LC",
  "clue": "Чёрный верх, чисто белый низ и белое надхвостье. Лепит под карнизами почти закрытые гнёзда из грязи.",
  "similar": [
   "Hirundo rustica",
   "Apus apus",
   "Merops apiaster"
  ]
 },
 {
  "latin": "Apus apus",
  "ru": "Чёрный стриж",
  "en": "Common Swift",
  "group": "Воробьиные",
  "iucn": "LC",
  "clue": "Тёмная птица с длинными серповидными крыльями. С визгом носится над городом и почти всю жизнь проводит в воздухе.",
  "similar": [
   "Hirundo rustica",
   "Delichon urbicum",
   "Merops apiaster"
  ]
 },
 {
  "latin": "Sturnus vulgaris",
  "ru": "Скворец",
  "en": "Common Starling",
  "group": "Воробьиные",
  "iucn": "LC",
  "clue": "Чёрная птица с металлическим отливом, весной с жёлтым клювом, осенью в светлых крапинах. Отличный пересмешник.",
  "similar": [
   "Corvus frugilegus",
   "Corvus corax",
   "Pyrrhocorax graculus",
   "Myophonus caeruleus",
   "Melanocorypha yeltoniensis",
   "Pastor roseus",
   "Acridotheres tristis"
  ]
 },
 {
  "latin": "Pastor roseus",
  "ru": "Розовый скворец",
  "en": "Rosy Starling",
  "group": "Воробьиные",
  "iucn": "LC",
  "clue": "Тело нежно-розовое, голова, крылья и хвост чёрные, на голове хохолок. Стаями преследует саранчу.",
  "similar": [
   "Sturnus vulgaris",
   "Acridotheres tristis",
   "Myophonus caeruleus"
  ]
 },
 {
  "latin": "Acridotheres tristis",
  "ru": "Майна",
  "en": "Common Myna",
  "group": "Воробьиные",
  "iucn": "LC",
  "clue": "Бурая птица с чёрной головой, жёлтой голой кожей за глазом, жёлтыми клювом и ногами. В крыле белое пятно.",
  "similar": [
   "Sturnus vulgaris",
   "Pastor roseus",
   "Myophonus caeruleus"
  ]
 },
 {
  "latin": "Passer domesticus",
  "ru": "Домовый воробей",
  "en": "House Sparrow",
  "group": "Воробьиные",
  "iucn": "LC",
  "clue": "У самца серая шапочка, каштановые бока головы и большое чёрное пятно на горле и груди.",
  "similar": [
   "Passer montanus",
   "Fringilla coelebs",
   "Panurus biarmicus"
  ]
 },
 {
  "latin": "Passer montanus",
  "ru": "Полевой воробей",
  "en": "Eurasian Tree Sparrow",
  "group": "Воробьиные",
  "iucn": "LC",
  "clue": "Каштановая шапочка и чёрное пятно на белой щеке. Самец и самка окрашены одинаково.",
  "similar": [
   "Passer domesticus",
   "Fringilla coelebs",
   "Panurus biarmicus",
   "Lanius collurio",
   "Remiz pendulinus"
  ]
 },
 {
  "latin": "Fringilla coelebs",
  "ru": "Зяблик",
  "en": "Eurasian Chaffinch",
  "group": "Воробьиные",
  "iucn": "",
  "clue": "У самца голубовато-серая шапочка, кирпично-розовая грудь и две белые полосы на крыле.",
  "similar": [
   "Passer domesticus",
   "Passer montanus",
   "Panurus biarmicus",
   "Carduelis carduelis",
   "Pyrrhula pyrrhula",
   "Bombycilla garrulus"
  ]
 },
 {
  "latin": "Carduelis carduelis",
  "ru": "Щегол",
  "en": "European Goldfinch",
  "group": "Воробьиные",
  "iucn": "LC",
  "clue": "Красная «маска» на лице, чёрно-белая голова и широкая жёлтая полоса на чёрном крыле.",
  "similar": [
   "Fringilla coelebs",
   "Pyrrhula pyrrhula",
   "Bombycilla garrulus"
  ]
 },
 {
  "latin": "Pyrrhula pyrrhula",
  "ru": "Снегирь",
  "en": "Eurasian Bullfinch",
  "group": "Воробьиные",
  "iucn": "LC",
  "clue": "Чёрная шапочка, толстый короткий клюв, у самца ярко-красная грудь. Хорошо заметен зимой.",
  "similar": [
   "Fringilla coelebs",
   "Carduelis carduelis",
   "Bombycilla garrulus"
  ]
 },
 {
  "latin": "Bombycilla garrulus",
  "ru": "Свиристель",
  "en": "Bohemian Waxwing",
  "group": "Воробьиные",
  "iucn": "LC",
  "clue": "Розовато-бурая птица с хохлом, чёрной «маской», жёлтым концом хвоста и красными капельками на крыле.",
  "similar": [
   "Fringilla coelebs",
   "Carduelis carduelis",
   "Pyrrhula pyrrhula",
   "Terpsiphone paradisi",
   "Lanius collurio",
   "Upupa epops"
  ]
 },
 {
  "latin": "Phoenicurus ochruros",
  "ru": "Горихвостка-чернушка",
  "en": "Black Redstart",
  "group": "Воробьиные",
  "iucn": "LC",
  "clue": "Небольшая тёмная птица с постоянно подрагивающим рыжим хвостом. Живёт среди скал и построек.",
  "similar": [
   "Luscinia svecica",
   "Cinclus cinclus",
   "Tichodroma muraria"
  ]
 },
 {
  "latin": "Luscinia svecica",
  "ru": "Варакушка",
  "en": "Bluethroat",
  "group": "Воробьиные",
  "iucn": "LC",
  "clue": "У самца яркое синее горло с пятном в середине, ниже чёрная и рыжая полосы.",
  "similar": [
   "Phoenicurus ochruros",
   "Cinclus cinclus",
   "Tichodroma muraria"
  ]
 },
 {
  "latin": "Motacilla alba",
  "ru": "Белая трясогузка",
  "en": "White Wagtail",
  "group": "Воробьиные",
  "iucn": "LC",
  "clue": "Серо-чёрно-белая птица с длинным хвостом, который всё время покачивается. Белые лоб и щёки.",
  "similar": [
   "Pica pica",
   "Dendrocopos major",
   "Upupa epops",
   "Motacilla citreola",
   "Parus major",
   "Oriolus oriolus"
  ]
 },
 {
  "latin": "Motacilla citreola",
  "ru": "Желтоголовая трясогузка",
  "en": "Citrine Wagtail",
  "group": "Воробьиные",
  "iucn": "LC",
  "clue": "Длиннохвостая птица сырых лугов: у самца целиком ярко-жёлтые голова и низ, серая спина.",
  "similar": [
   "Motacilla alba",
   "Parus major",
   "Oriolus oriolus"
  ]
 },
 {
  "latin": "Melanocorypha yeltoniensis",
  "ru": "Чёрный жаворонок",
  "en": "Black Lark",
  "group": "Воробьиные",
  "iucn": "LC",
  "clue": "Крупная певчая птица степи: весенний самец почти весь угольно-чёрный, с толстым светлым клювом.",
  "similar": [
   "Sturnus vulgaris",
   "Myophonus caeruleus",
   "Pyrrhocorax graculus"
  ]
 },
 {
  "latin": "Terpsiphone paradisi",
  "ru": "Райская мухоловка",
  "en": "Indian Paradise Flycatcher",
  "group": "Воробьиные",
  "iucn": "LC",
  "clue": "Чёрная голова с хохлом. У взрослых самцов хвост с двумя лентами намного длиннее тела.",
  "similar": [
   "Bombycilla garrulus",
   "Lanius collurio",
   "Upupa epops"
  ]
 },
 {
  "latin": "Myophonus caeruleus",
  "ru": "Синяя птица",
  "en": "Chinese Whistling Thrush",
  "group": "Воробьиные",
  "iucn": "",
  "clue": "Тёмный, с фиолетовым отливом певец горных ущелий с блестящими крапинами и жёлтым клювом. Громко свистит у бурных речек.",
  "similar": [
   "Sturnus vulgaris",
   "Melanocorypha yeltoniensis",
   "Pyrrhocorax graculus",
   "Pastor roseus",
   "Acridotheres tristis"
  ]
 },
 {
  "latin": "Tichodroma muraria",
  "ru": "Краснокрылый стенолаз",
  "en": "Wallcreeper",
  "group": "Воробьиные",
  "iucn": "LC",
  "clue": "Пепельно-серая птица, ползающая по отвесным скалам. Раскрывая крылья, словно бабочка, показывает малиновые пятна.",
  "similar": [
   "Phoenicurus ochruros",
   "Luscinia svecica",
   "Cinclus cinclus"
  ]
 },
 {
  "latin": "Cinclus cinclus",
  "ru": "Оляпка",
  "en": "White-throated Dipper",
  "group": "Воробьиные",
  "iucn": "LC",
  "clue": "Бурая короткохвостая птица с белой грудью. Ныряет в горные речки и бегает по дну.",
  "similar": [
   "Phoenicurus ochruros",
   "Luscinia svecica",
   "Tichodroma muraria"
  ]
 },
 {
  "latin": "Lanius collurio",
  "ru": "Жулан",
  "en": "Red-backed Shrike",
  "group": "Воробьиные",
  "iucn": "LC",
  "clue": "У самца серая голова, чёрная «маска» и рыжая спина. Накалывает добычу на колючки.",
  "similar": [
   "Panurus biarmicus",
   "Remiz pendulinus",
   "Passer montanus",
   "Terpsiphone paradisi",
   "Bombycilla garrulus",
   "Upupa epops"
  ]
 },
 {
  "latin": "Panurus biarmicus",
  "ru": "Усатка",
  "en": "Bearded Reedling",
  "group": "Воробьиные",
  "iucn": "LC",
  "clue": "Рыжая длиннохвостая птичка тростников. У самца голубовато-серая голова и свисающие чёрные «усы».",
  "similar": [
   "Passer domesticus",
   "Passer montanus",
   "Fringilla coelebs",
   "Lanius collurio",
   "Remiz pendulinus"
  ]
 },
 {
  "latin": "Remiz pendulinus",
  "ru": "Ремез",
  "en": "Eurasian Penduline Tit",
  "group": "Воробьиные",
  "iucn": "",
  "clue": "Крошечная птичка с чёрной «маской». Плетёт из пуха висячее гнездо-рукавичку на конце ветки.",
  "similar": [
   "Lanius collurio",
   "Panurus biarmicus",
   "Passer montanus"
  ]
 }
];
