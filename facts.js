"use strict";
// Факты, отобранные вручную. Для остальных видов игра показывает отрывок из Википедии об образе жизни.
const FACTS = {
  "Apus apus": {
    ru: "Вне сезона гнездования может не садиться около 10 месяцев подряд: это показали датчики, надетые на птиц.",
    kk: "Ұя салу маусымынан тыс кезде 10 айға жуық қонбай ұша алады: мұны құстарға тағылған датчиктер көрсетті.",
    en: "Outside the breeding season it can stay airborne for about 10 months; loggers carried by the birds showed this.",
  },
  "Anser indicus": {
    ru: "Во время перелёта пересекает Гималаи. Датчики регистрировали этих птиц на высоте более 7000 метров.",
    kk: "Қоныс аударғанда Гималай тауларынан асады. Датчиктер оларды 7000 метрден жоғары биіктікте тіркеген.",
    en: "It crosses the Himalayas on migration; tracked birds have been recorded above 7,000 metres.",
  },
  "Upupa epops": {
    ru: "Самка и птенцы выделяют резко пахнущую жидкость, которая отпугивает врагов от гнезда.",
    kk: "Мекиені мен балапандары жағымсыз иісті сұйықтық бөліп, жауларын ұясынан үркітеді.",
    en: "The female and chicks produce a foul-smelling liquid that keeps predators away from the nest.",
  },
  "Cuculus canorus": {
    ru: "Только что вылупившийся птенец выталкивает из гнезда яйца и птенцов приёмных родителей.",
    kk: "Жұмыртқадан жаңа шыққан балапаны асыраушы құстардың жұмыртқалары мен балапандарын ұядан итеріп тастайды.",
    en: "The newly hatched chick pushes the host's eggs and young out of the nest.",
  },
  "Falco peregrinus": {
    ru: "Атакуя добычу в пикирующем полёте, разгоняется быстрее 300 км/ч.",
    kk: "Олжасына жоғарыдан шүйілгенде жылдамдығы сағатына 300 км-ден асады.",
    en: "When stooping on prey it can exceed 300 km/h.",
  },
  "Gypaetus barbatus": {
    ru: "Его основная пища — кости. Слишком крупные он бросает с высоты на камни, чтобы расколоть.",
    kk: "Негізгі қорегі — сүйек. Тым ірі сүйектерді жару үшін биіктен тасқа тастайды.",
    en: "It feeds mostly on bones, dropping the large ones onto rocks to break them.",
  },
  "Phoenicopterus roseus": {
    ru: "Розовый цвет ему дают пигменты из пищи — мелких рачков и водорослей. Без них оперение бледнеет.",
    kk: "Қызғылт түсті оған қорегіндегі пигменттер береді: ұсақ шаян тәрізділер мен балдырлар. Оларсыз қауырсыны бозарады.",
    en: "Its pink colour comes from pigments in its food, small crustaceans and algae. Without them the plumage fades.",
  },
  "Cinclus cinclus": {
    ru: "Это певчая птица, которая ныряет в быстрые горные реки и ходит по дну в поисках пищи.",
    kk: "Бұл — ағысы қатты тау өзендеріне сүңгіп, қорек іздеп түбімен жүретін ән салғыш құс.",
    en: "A songbird that dives into fast mountain streams and walks along the bottom looking for food.",
  },
  "Merops apiaster": {
    ru: "Прежде чем проглотить пчелу, бьёт и трёт её о ветку, чтобы обезвредить жало.",
    kk: "Араны жұтар алдында оның инесін зиянсыздандыру үшін бұтаққа ұрып, ысқылайды.",
    en: "Before swallowing a bee, it beats and rubs it against a perch to disarm the sting.",
  },
  "Lanius collurio": {
    ru: "Накалывает насекомых и мелких животных на колючки, делая запас еды.",
    kk: "Жәндіктер мен ұсақ жануарларды тікенге шаншып, азық қорын жасайды.",
    en: "It impales insects and small animals on thorns to store them for later.",
  },
  "Remiz pendulinus": {
    ru: "Сплетает из растительного пуха и волокон висячее гнездо с боковым входом, похожее на рукавичку.",
    kk: "Өсімдік мамығы мен талшықтарынан бүйірінен кіретін, қолғапқа ұқсайтын салбыраған ұя тоқиды.",
    en: "It weaves a hanging, mitten-like nest with a side entrance from plant down and fibres.",
  },
  "Asio otus": {
    ru: "Её «ушки» — это пучки перьев. Настоящие ушные отверстия скрыты по бокам головы.",
    kk: "Оның «құлақтары» — жай ғана қауырсын шоқтары. Нағыз құлақ тесіктері басының екі жағында жасырынған.",
    en: "Its 'ears' are just tufts of feathers. The real ear openings are hidden at the sides of the head.",
  },
  "Neophron percnopterus": {
    ru: "Умеет пользоваться орудием: в Африке разбивает страусиные яйца, бросая в них камни.",
    kk: "Құрал қолдана біледі: Африкада түйеқұс жұмыртқасын тас лақтырып жарады.",
    en: "It uses tools: in Africa it cracks ostrich eggs by throwing stones at them.",
  },
  "Pica pica": {
    ru: "В опытах 2008 года некоторые сороки, увидев в зеркале метку на своих перьях, пытались снять её с себя.",
    kk: "2008 жылғы тәжірибелерде кейбір сауысқандар айнадан өз қауырсынындағы белгіні көріп, оны алып тастауға тырысқан.",
    en: "In 2008 experiments some magpies saw a mark on themselves in a mirror and tried to remove it.",
  },
  "Sturnus vulgaris": {
    ru: "Подражает голосам других птиц и даже искусственным звукам. Большие стаи кружат в воздухе, меняя форму как одно целое.",
    kk: "Басқа құстардың даусын, тіпті жасанды дыбыстарды да салады. Үлкен үйірлері аспанда бір денедей пішінін өзгертіп ұшады.",
    en: "It mimics other birds and even artificial sounds. Huge flocks wheel through the sky, changing shape like one body.",
  },
  "Otis tarda": {
    ru: "Взрослые самцы — одни из самых тяжёлых птиц на Земле, способных летать.",
    kk: "Ересек қоразы — жер бетіндегі ұша алатын ең ауыр құстардың бірі.",
    en: "Adult males are among the heaviest flying birds on Earth.",
  },
  "Spatula clypeata": {
    ru: "По краям широкого клюва идут тонкие пластинки: ими птица процеживает из воды мелкий корм.",
    kk: "Жалпақ тұмсығының жиектеріндегі жіңішке тақташалар арқылы судан ұсақ қоректі сүзіп алады.",
    en: "Fine comb-like plates along its broad bill let it strain tiny food from the water.",
  },
  "Haliaeetus albicilla": {
    ru: "Пара может годами занимать одно гнездо и достраивать его, так что оно становится огромным.",
    kk: "Жұп бір ұяны жылдар бойы пайдаланып, үстіне қайта-қайта салады, сондықтан ұя орасан үлкейеді.",
    en: "A pair may reuse one nest for years, adding to it until it becomes huge.",
  },
  "Dendrocopos major": {
    ru: "Весенняя барабанная дробь по сухому суку заменяет ему песню: так он заявляет о своём участке.",
    kk: "Көктемде құрғақ бұтақты тықылдатуы оған ән орнына жүреді: осылай өз аумағын білдіреді.",
    en: "Its spring drumming on a dry branch works like a song, announcing its territory.",
  },
  "Alcedo atthis": {
    ru: "Гнездится в норе, которую сам роет в речном обрыве.",
    kk: "Өзен жарынан өзі қазған інге ұя салады.",
    en: "It nests in a burrow that it digs into a river bank.",
  },
  "Pandion haliaetus": {
    ru: "Наружный палец у неё поворачивается назад: так удобнее удерживать скользкую рыбу двумя пальцами с каждой стороны.",
    kk: "Сыртқы саусағы артқа бұрыла алады: тайғақ балықты екі жағынан екі саусақпен ұстау ыңғайлы.",
    en: "Its outer toe can swivel backwards, so it grips slippery fish with two toes on each side.",
  },
  "Falco tinnunculus": {
    ru: "Зависая в воздухе при встречном ветре, почти неподвижно держит голову и высматривает добычу.",
    kk: "Қарсы желде ауада қалықтап тұрғанда басын қозғалтпай дерлік ұстап, олжасын аңдиды.",
    en: "While hovering into the wind it keeps its head almost perfectly still as it searches for prey.",
  },
  "Pastor roseus": {
    ru: "Кочует вслед за саранчой, и там, где её много, может гнездиться огромными колониями.",
    kk: "Шегірткенің соңынан көшіп жүреді, ол мол жерде үлкен колония құрып ұялай алады.",
    en: "It wanders after locust swarms and may breed in huge colonies where they are plentiful.",
  },
  "Vanellus gregarius": {
    ru: "Находится на грани исчезновения, а степи Казахстана — главное место его гнездования.",
    kk: "Жойылу алдында тұрған түр, ал Қазақстан даласы — оның негізгі ұя салатын мекені.",
    en: "It is critically endangered, and the steppes of Kazakhstan are its main breeding ground.",
  },
  "Grus virgo": {
    ru: "Некоторые популяции этого небольшого журавля по пути на зимовку перелетают через Гималаи.",
    kk: "Бұл шағын тырнаның кейбір популяциялары қыстауға бара жатып Гималайдан асады.",
    en: "Some populations of this small crane cross the Himalayas on the way to their wintering grounds.",
  },
};
