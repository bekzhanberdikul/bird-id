// Гнездование: по книге E. Gavrilov, A. Gavrilov, The Birds of Kazakhstan (abridged edition), Tethys, 2005
// (использовано с разрешения авторов). Тексты написаны вручную своими словами, без копирования фраз книги.
// Пока пилот: 28 видов. Перевод на казахский нужно проверить носителю языка.
const NESTS = {
  "Cygnus olor": {
    ru: "Гнездится на озёрах с зарослями тростника. Большое гнездо из сухих стеблей строит на мелководье среди тростника; в кладке 3–7 яиц. Прилетает с конца февраля (на юге) до начала апреля (на севере).",
    kk: "Қамысты көлдерде ұя салады. Үлкен ұясын таяз суда, қамыстың арасында, құрғақ қамыс сабағынан жасайды; жұмыртқасы 3–7. Оңтүстікке ақпанның соңында, солтүстікке сәуірдің басында оралады.",
    en: "Nests on reedy lakes. The big nest of dry reed stems stands in shallow water among reeds; 3–7 eggs. Arrives from late February in the south to early April in the north.",
  },
  "Cygnus cygnus": {
    ru: "Гнездится в северной половине страны на больших озёрах с тростником. Прилетает очень рано, когда на озёрах ещё лёд. В кладке чаще 4–6 яиц; насиживает только самка 35–40 дней, птенцов выращивают оба родителя.",
    kk: "Елдің солтүстік жартысында қамысты ірі көлдерде ұя салады. Өте ерте келеді, көлдер әлі мұз болып жатқанда. Жұмыртқасы көбіне 4–6; тек аналығы 35–40 күн басады, балапандарын екеуі бірге өсіреді.",
    en: "Breeds in the northern half of the country on large reedy lakes. Arrives very early, while lakes are still icy. Usually 4–6 eggs; only the female incubates, for 35–40 days, and both parents rear the young.",
  },
  "Anas platyrhynchos": {
    ru: "Гнездится у озёр, рек и ручьёв, в горах до 2200 м. Гнездо прячет в траве, кустах, тростнике, иногда занимает старые вороньи гнёзда на деревьях. В кладке 5–11 яиц. Прилетает одним из первых, едва появляются проталины.",
    kk: "Көлдерде, өзендерде, бұлақтарда, тауда 2200 м-ге дейін ұя салады. Ұясын шөптің, бұтаның, қамыстың арасына, кейде ағаштағы ескі қарға ұясына салады. Жұмыртқасы 5–11. Көктемде алғашқылардың бірі болып, жер ашыла бастағанда келеді.",
    en: "Nests by lakes, rivers and streams, up to 2,200 m in the mountains. Hides the nest in grass, bushes or reeds, sometimes in old crow nests in trees. 5–11 eggs. Among the first to arrive, as soon as bare ground appears.",
  },
  "Anser anser": {
    ru: "Гнездится на пресных озёрах с тростником, во влажных лугах и болотах; на пролёте кормится на жнивье. Гнездо в тростнике выстилает собственным пухом. Чаще всего 4–6 яиц; самка насиживает 27–28 дней, а самец охраняет её рядом.",
    kk: "Қамысты тұщы көлдерде, ылғалды шалғында, батпақта ұя салады; көшкен кезде егін орылған алқапта жайылады. Қамыстағы ұясының ішін өз түбітімен төсейді. Жұмыртқасы көбіне 4–6; аналығы 27–28 күн басады, аталығы жанында күзетеді.",
    en: "Nests on freshwater reedy lakes, wet meadows and marshes; feeds on stubble fields on migration. Lines its reed nest with its own down. Usually 4–6 eggs; the female incubates for 27–28 days while the male guards nearby.",
  },
  "Podiceps cristatus": {
    ru: "Гнездится на больших озёрах с тростником, предпочитает водоёмы с рыбой. Гнездо — плавучая куча из стеблей тростника и водорослей. В кладке 3–7 яиц; о птенцах заботятся оба родителя. После потери кладки часто гнездится повторно.",
    kk: "Қамысты ірі көлдерде ұя салады, балығы бар су қоймаларын жақсы көреді. Ұясы — қамыс сабағы мен балдырдан жасалған жүзбелі үйінді. Жұмыртқасы 3–7; балапандарына екі ата-ана да қарайды. Ұясынан айрылса, қайта ұя салады.",
    en: "Nests on large reedy lakes and prefers waters with fish. The nest is a floating pile of reed stems and algae. 3–7 eggs; both parents tend the chicks. Often nests again after losing a clutch.",
  },
  "Phoenicopterus roseus": {
    ru: "Гнездится нерегулярно на сильно солёных мелководных озёрах (например, Тенгиз), колониями от десятков до десятков тысяч пар. Гнездо — конус из ила высотой 7–60 см. Основная пища — рачок артемия. В Казахстане не зимует.",
    kk: "Қатты тұзды таяз көлдерде (мысалы, Теңізде) тұрақсыз ұя салады, колониясы ондаған жұптан ондаған мың жұпқа дейін жетеді. Ұясы — биіктігі 7–60 см балшық төмпешік. Негізгі қорегі — артемия шаяны. Қазақстанда қыстамайды.",
    en: "Nests irregularly on very salty, shallow lakes (such as Tengiz) in colonies of dozens to tens of thousands of pairs. The nest is a mud mound 7–60 cm tall. Feeds mainly on brine shrimp. Does not winter in Kazakhstan.",
  },
  "Pelecanus onocrotalus": {
    ru: "Гнездится большими колониями на крупных рыбных озёрах с тростником, на тростниковых кучах или песчаных островах. Обычно в кладке 2 яйца, насиживают оба родителя 33–39 дней. Прилетает с конца февраля, когда водоёмы ещё частично во льду.",
    kk: "Қамысты, балықты ірі көлдерде үлкен колониямен ұя салады: қамыс үйіндісіне немесе құмды аралдарға. Әдетте 2 жұмыртқа салады, екеуі де 33–39 күн басады. Ақпанның соңында, су қоймалары әлі жартылай мұз болғанда келеді.",
    en: "Nests in big colonies on large fish-rich lakes with reeds, on heaps of reeds or sandy islands. Usually 2 eggs, incubated by both parents for 33–39 days. Arrives from late February, while waters are still partly frozen.",
  },
  "Ardea cinerea": {
    ru: "Гнездится колониями до 200–300 гнёзд, часто рядом с бакланами, на деревьях (лох, тополь, ива) на высоте 6–10 м или в тростнике. Обычно 4–5 яиц; насиживают оба родителя 26–27 дней. Прилетает очень рано, когда ещё лежит снег.",
    kk: "Колониясы 200–300 ұяға дейін жетеді, көбіне басқа су құстарымен аралас; ағаштарға (жиде, терек, тал) 6–10 м биіктікке немесе қамысқа салады. Жұмыртқасы көбіне 4–5; екеуі де 26–27 күн басады. Қар әлі жатқанда, өте ерте келеді.",
    en: "Nests in colonies of up to 200–300 nests, often alongside cormorants, in trees (Russian olive, poplar, willow) 6–10 m up or in reeds. Usually 4–5 eggs; both parents incubate for 26–27 days. Arrives very early, while snow still lies.",
  },
  "Ciconia ciconia": {
    ru: "Редко гнездится на юге страны. Селится в культурном ландшафте: гнездо на столбах, водонапорных башнях, старых постройках или деревьях на высоте 3,5–7 м. Если гнездо не трогать, оно служит несколько лет. В кладке 3–5 яиц.",
    kk: "Елдің оңтүстігінде сирек ұя салады. Егістік, ауылдық жерде тіреуіштерге, су мұнараларына, ескі құрылыстарға немесе ағаштарға 3,5–7 м биіктікке салады. Тиіспесе, ұясы бірнеше жыл қызмет етеді. Жұмыртқасы 3–5.",
    en: "A rare breeder in the south. Lives in farmland and nests on poles, water towers, old buildings or trees 3.5–7 m up. An undisturbed nest is reused for several years. 3–5 eggs.",
  },
  "Grus grus": {
    ru: "Гнездится редко, в основном на севере: в тростниках озёр и на сырых лугах. Гнездо — на сухом клочке среди воды; 2–3 яйца, самка насиживает около месяца. В конце мая–июне негнездящиеся журавли собираются тысячами на солёных озёрах на линьку.",
    kk: "Сирек ұя салады, негізінен солтүстікте: көлдің қамысында, ылғалды шалғында. Ұясы судың ортасындағы құрғақ жерде; жұмыртқасы 2–3, аналығы шамамен бір ай басады. Мамыр аяғы мен маусымда ұя салмаған тырналар түлеу үшін тұзды көлдерге мыңдап жиналады.",
    en: "A rare breeder, mainly in the north, in lake reedbeds and wet meadows. The nest sits on a dry patch among water; 2–3 eggs, incubated by the female for about a month. In late May–June, non-breeding cranes gather in their thousands on salt lakes to moult.",
  },
  "Fulica atra": {
    ru: "Гнездится на озёрах и прудах с тростником. В кладке чаще 7–9 яиц (5–12), насиживают оба родителя. Многие гнёзда гибнут от хищников и подъёма воды, и пары гнездятся заново. Большинство лысух зимует в Индии.",
    kk: "Қамысты көлдерде, тоғандарда ұя салады. Жұмыртқасы көбіне 7–9 (5–12), екеуі де басады. Көп ұя жыртқыштан немесе су көтерілуінен бүлінеді, сондықтан жұптар қайта ұя салады. Көпшілігі Үндістанда қыстайды.",
    en: "Nests on reedy lakes and ponds. Usually 7–9 eggs (5–12), incubated by both parents. Many nests are lost to predators or rising water, so pairs build again. Most winter in India.",
  },
  "Vanellus vanellus": {
    ru: "Гнездится на сырых лугах, у озёр и болот. Гнездо — ямка на земле, выстланная сухой травой. Почти всегда 4 яйца; насиживают оба родителя 24–29 дней. Прилетает рано: на юге уже в феврале–марте.",
    kk: "Ылғалды шалғында, көл мен батпақтың жағасында ұя салады. Ұясы — құрғақ шөппен төселген жердегі шұңқыр. Жұмыртқасы көбіне 4; екеуі де 24–29 күн басады. Ерте келеді: оңтүстікке ақпан–наурызда.",
    en: "Nests on wet meadows and by lakes and marshes. The nest is a ground hollow lined with dry grass. Almost always 4 eggs; both parents incubate for 24–29 days. Arrives early, in February–March in the south.",
  },
  "Himantopus himantopus": {
    ru: "Гнездится на мелководных озёрах с илистыми берегами, часто колониями вместе с чайками и крачками. Гнездо на островке или кочке; если вода поднимается, птицы надстраивают его. Обычно 4 яйца. Пролетает очень высоко, поэтому пролёт почти не заметен.",
    kk: "Таяз, балшықты жағалаулы көлдерде ұя салады, көбіне шағала мен қарқылдақпен бірге колония құрады. Ұясын арал мен төмпешікке салады, су көтерілсе, ұясын биіктете түседі. Жұмыртқасы көбіне 4. Өте биік ұшады, сондықтан көшуі байқалмайды.",
    en: "Nests on shallow lakes with muddy shores, often in colonies alongside gulls and terns. The nest sits on an islet or hummock and is built up when water rises. Usually 4 eggs. Migrates so high it is rarely seen passing.",
  },
  "Upupa epops": {
    ru: "Гнездится в дуплах, обрывах и щелях построек, даже на кладбищах; подстилки не делает. В кладке 5–12 яиц; самку, которая насиживает 16–18 дней, кормит самец. Птенцы покидают гнездо в 22–24 дня.",
    kk: "Ағаш қуысына, жартасқа, құрылыс саңылауларына, тіпті қорымдарға ұя салады; ұясына ештеңе төсемейді. Жұмыртқасы 5–12; 16–18 күн басқан аналығын аталығы тамақтандырады. Балапандары 22–24 күнде ұядан ұшады.",
    en: "Nests in tree holes, cliffs and gaps in buildings, even cemeteries; adds no lining. 5–12 eggs; the male feeds the female while she incubates for 16–18 days. Chicks leave the nest at 22–24 days.",
  },
  "Cuculus canorus": {
    ru: "Гнёзд не строит: откладывает яйца в гнёзда мелких птиц — камышовок, трясогузок, варакушек, сорокопутов и других. Яйца появляются с середины мая до начала июля. Прилетает с середины апреля до мая.",
    kk: "Ұя салмайды: жұмыртқасын ұсақ құстардың ұясына салады. Жұмыртқалары мамыр ортасынан шілденің басына дейін кездеседі. Сәуірдің ортасынан мамырға дейін келеді.",
    en: "Builds no nest: lays its eggs in the nests of small birds such as warblers, wagtails, bluethroats and shrikes. Eggs appear from mid-May to early July. Arrives from mid-April to May.",
  },
  "Merops apiaster": {
    ru: "Гнездится колониями до нескольких десятков пар в земляных и глинистых обрывах. Нору длиной 1–2 м роют оба родителя 10–15 дней, подстилки нет. В кладке 4–7 яиц; насиживают около 20 дней. Прилетает во второй половине апреля — мае.",
    kk: "Топырақты, сазды жарларда ондаған жұпқа дейінгі колониямен ұя салады. Ұзындығы 1–2 м індерді екеуі 10–15 күн қазады, ішіне ештеңе төсемейді. Жұмыртқасы 4–7; шамамен 20 күн басады. Сәуірдің екінші жартысы мен мамырда келеді.",
    en: "Nests in colonies of up to several dozen pairs in earth and clay cliffs. Both partners dig a 1–2 m burrow in 10–15 days; no lining. 4–7 eggs, incubated about 20 days. Arrives in the second half of April–May.",
  },
  "Alcedo atthis": {
    ru: "Гнездится по берегам рек, ручьёв и рыбных озёр, в норе длиной до 3 м, вырытой в обрыве. Со временем дно гнезда покрывается рыбьими костями. В кладке 4–8 яиц, вероятно, за лето бывает два выводка. Прилетает с апреля до середины мая.",
    kk: "Өзен, бұлақ, балықты көл жағасындағы жарға ұзындығы 3 м-ге дейінгі інді қазып ұя салады. Уақыт өте ұяның түбін балық сүйегі жабады. Жұмыртқасы 4–8, жазда екі рет балапан шығаруы мүмкін. Сәуірден мамырдың ортасына дейін келеді.",
    en: "Nests in a burrow up to 3 m long dug into a bank by rivers, streams and fish-rich lakes. Over time the floor is covered with fish bones. 4–8 eggs, probably two broods a season. Arrives from April to mid-May.",
  },
  "Hirundo rustica": {
    ru: "Гнездится рядом с человеком: лепит чашу из комочков глины под крышами, в сараях, под мостами, в колодцах. Строят оба партнёра за 4–10 дней. В кладке чаще 4–6 яиц, самка насиживает 12–18 дней; за лето бывает два выводка. 1 октября 1967 года на перевале Чокпак за три часа насчитали 300–400 тысяч ласточек.",
    kk: "Адамның жанында ұя салады: балшық кесектерінен тостағандай ұяны төбенің астына, қораға, көпір астына, құдыққа жапсырады. Екеуі 4–10 күнде салады. Жұмыртқасы көбіне 4–6, аналығы 12–18 күн басады; жазда екі рет балапан шығарады. 1967 жылы 1 қазанда Шоқпар асуында үш сағатта 300–400 мың қарлығаш санаған.",
    en: "Lives alongside people: builds a cup of mud pellets under eaves, in sheds, under bridges and in wells. Both partners build for 4–10 days. Usually 4–6 eggs, incubated by the female for 12–18 days; two broods a year. On 1 October 1967, 300–400 thousand were counted at Chokpak Pass in three hours.",
  },
  "Sturnus vulgaris": {
    ru: "Гнездится в дуплах, норах в обрывах, скворечниках; нередко занимает бывшие норы береговушек и щурок. Во время насиживания добавляет в гнездо свежую зелень: полынь, укроп, листья томата. В кладке чаще 5–6 яиц. Осенью на ночёвку в тростниках собираются сотни тысяч скворцов.",
    kk: "Ағаш қуысына, жарлардағы індерге, ұя жәшіктеріне ұя салады. Жұмыртқасын басып жатқанда ұясына жусан сияқты иісті шөптерді қосады. Жұмыртқасы көбіне 5–6. Жаз соңы мен күзде жүздеген мың құс қамыстың арасына түнеуге жиналады.",
    en: "Nests in tree holes, cliff burrows and nest boxes, often taking over old martin and bee-eater holes. Adds fresh herbs, such as wormwood, dill or tomato leaves, while incubating. Usually 5–6 eggs. In late summer and autumn hundreds of thousands roost together in reedbeds.",
  },
  "Pica pica": {
    ru: "Гнездится в рощах, лесополосах и кустарниках. Шарообразное гнездо с куполом из веток и земли строят оба партнёра: первое — 25–30 дней. Оно расположено на дереве на высоте до 22 м или в кустах. В кладке 4–8 яиц, насиживает самка 17–19 дней, самец её кормит.",
    kk: "Тоғайларда, орман жолақтарында, бұталарда ұя салады. Шар тәріздес ұясын бұтақ пен топырақтан екеуі салады: біріншісіне 25–30 күн кетеді. Ұясы ағаштың 22 м-ге дейінгі биіктігінде немесе бұтада. Жұмыртқасы 4–8, аналығы 17–19 күн басады, аталығы оны тамақтандырады.",
    en: "Nests in groves, shelterbelts and thickets. Both partners build a domed nest of twigs and mud, taking 25–30 days for the first one. It sits up to 22 m high in a tree or in a bush. 4–8 eggs; the female incubates for 17–19 days and the male feeds her.",
  },
  "Parus major": {
    ru: "Оседлая птица лесов и рощ. Гнездится в дуплах, постройках и синичниках, выстилая гнездо шерстью и перьями. В кладке 7–15 яиц; бывает два выводка. В 1961–1962 годах более 500 больших синиц привезли в Алматы из Омска и Новосибирска, и теперь они гнездятся в Заилийском Алатау.",
    kk: "Орман мен тоғайда тұрақты тіршілік етеді. Ағаш қуысына, құрылыстарға, ұя жәшіктеріне ұя салып, ішін жүн мен қауырсынмен төсейді. Жұмыртқасы 7–15; жылына екі рет балапан шығарады. 1961–1962 жылдары Омбы мен Новосібірден 500-ден астам құсты Алматыға әкелген, қазір олар Іле Алатауында ұя салады.",
    en: "A resident of forests and groves. Nests in tree holes, buildings and nest-boxes, lining the nest with hair and feathers. 7–15 eggs; two broods a year. In 1961–1962 more than 500 were brought to Almaty from Omsk and Novosibirsk, and they now breed in the Zailiysky Alatau.",
  },
  "Passer domesticus": {
    ru: "Оседлая птица населённых пунктов. Гнездо из травы и соломы, выстланное перьями, устраивает в щелях построек, на деревьях или в обрывах. В кладке чаще 5–6 яиц; за лето бывает до трёх выводков. Две самки отмечены даже на высоте 3300 м.",
    kk: "Елді мекендерде тұрақты тіршілік етеді. Шөп пен сабаннан жасалған, қауырсынмен төселген ұясын құрылыс саңылауларына, ағашқа, жарға салады. Жұмыртқасы көбіне 5–6; жазда үш рет те балапан шығаруы мүмкін. Екі аналығы 3300 м биіктікте де байқалған.",
    en: "A resident of towns and villages. Builds a nest of grass and straw lined with feathers in gaps in buildings, in trees or cliffs. Usually 5–6 eggs; up to three broods a year. Two females were once seen as high as 3,300 m.",
  },
  "Motacilla alba": {
    ru: "Гнездится на открытых местах у воды: в береговых обрывах, под кустами, под мостами, в нишах построек. Гнездо выстилает шерстью. В кладке чаще 5–6 яиц; птенцы вылетают в 14–15 дней. Прилетает в марте — начале апреля.",
    kk: "Су жанындағы ашық жерлерде ұя салады: жағалаудағы жарда, бұта түбінде, көпір астында, құрылыс қуыстарында. Ұясын жүнмен төсейді. Жұмыртқасы көбіне 5–6; балапандары 14–15 күнде ұядан ұшады. Наурызда — сәуірдің басында келеді.",
    en: "Nests on open ground near water: in riverbanks, under shrubs, under bridges and in gaps in buildings, lining the nest with hair. Usually 5–6 eggs; chicks leave the nest at 14–15 days. Arrives in March–early April.",
  },
  "Falco tinnunculus": {
    ru: "Своё гнездо строит очень редко: чаще занимает старые гнёзда ворон, сорок, грачей и других птиц на деревьях или устраивается в нише обрыва. В кладке 3–7 яиц, насиживает преимущественно самка около 30 дней, самец её кормит.",
    kk: "Ұяны өзі өте сирек салады: көбіне ағаштағы қарға, сауысқан және басқа құстардың ескі ұясын иемденеді немесе жардың қуысына орналасады. Жұмыртқасы 3–7; негізінен аналығы шамамен 30 күн басады, аталығы оны тамақтандырады.",
    en: "Rarely builds its own nest: usually takes over old nests of crows, magpies, rooks or other birds in trees, or uses a niche in a cliff. 3–7 eggs; mostly the female incubates, for about 30 days, and the male feeds her.",
  },
  "Aquila chrysaetos": {
    ru: "Гнездится в горах до 3000 м, а также в прирусловых лесах и на деревьях в степи. Пара держит 2–4 гнезда на скалах или деревьях и пользуется ими по очереди. Обычно 2 яйца, насиживание длится около 45 дней. Выводок держится вместе почти до зимы.",
    kk: "Таудағы 3000 м-ге дейін, сондай-ақ өзен бойындағы тоғайларда ұя салады. Бір жұптың жартаста немесе ағашта 2–4 ұясы болады, оларды кезек-кезек пайдаланады. Әдетте 2 жұмыртқа салады, басу шамамен 45 күнге созылады. Балапандары қысқа дейін бірге жүреді.",
    en: "Nests in mountains up to 3,000 m, and in riverside woods and tree patches in the steppe. Each pair keeps 2–4 nests on rocks or in trees and uses them in turn. Usually 2 eggs, incubated for about 45 days. The brood stays together almost until winter.",
  },
  "Bubo bubo": {
    ru: "Редкая оседлая птица скал и обрывов. Гнездо без подстилки — на земле, в пещерке, под камнем или кустами. Яйца (2–5) откладывает уже в марте–апреле; самка насиживает около 35 дней, самец её кормит.",
    kk: "Жартас пен жарлы жерлерде сирек кездесетін тұрақты құс. Ұясы төсемсіз: жерде, үңгірде, тастың немесе бұтаның астында. Жұмыртқасын (2–5) наурыз–сәуірде салады; аналығы шамамен 35 күн басады, аталығы оны тамақтандырады.",
    en: "A rare resident of rocky and cliffy places. The nest has no lining: a scrape on the ground in a cave, under a stone or bush. Lays 2–5 eggs as early as March–April; the female incubates for about 35 days and the male feeds her.",
  },
  "Otis tarda": {
    ru: "Редкая птица степей с ковылём и полынью. Самка сама делает неглубокую ямку на земле и выстилает её травой. В кладке 1–3 яйца, насиживает она же 25–30 дней. У одного самца бывает 2–3 самки.",
    kk: "Бетегелі, жусанды далада сирек кездесетін құс. Аналығы өзі жердегі таяз шұңқыр қазып, шөппен төсейді. Жұмыртқасы 1–3, оны да аналығы 25–30 күн басады. Бір аталықтың 2–3 аналығы болады.",
    en: "A rare bird of feather-grass and wormwood steppe. The female alone makes a shallow scrape on the ground and lines it with grass. 1–3 eggs, incubated by her for 25–30 days. One male may have 2–3 females.",
  },
  "Pterocles orientalis": {
    ru: "Гнездится в глинистых и каменистых пустынях, не далее 60–80 км от воды. Гнездо — неглубокая ямка без подстилки; обычно 3 яйца. Днём насиживает самка, ночью самец. До 92% гнёзд гибнет от хищников, поэтому птицы часто гнездятся повторно.",
    kk: "Сазды және малта тасты шөлдерде, судан 60–80 км-ден аспайтын жерде ұя салады. Ұясы — төсемсіз таяз шұңқыр; жұмыртқасы әдетте 3. Күндіз аналығы, түнде аталығы басады. Ұялардың 92%-ға дейіні жыртқыштан жойылады, сондықтан құстар жиі қайта ұя салады.",
    en: "Nests in clay and stony deserts, no farther than 60–80 km from water. The nest is a shallow, unlined hollow; usually 3 eggs. The female incubates by day and the male by night. Up to 92% of nests are lost to predators, so birds often nest again.",
  },
};
