/*
  A tartalom a „Zita adventi szovegek.odt” fájlból készült.
  Kézzel is szerkesztheted.
  Mezők naponta: title, message, images, caption, link, linkText
*/
const gifts = [
  {"title": "A kezdetek", "message": "Na, drágám, ez is eljött. Itt van az első karácsonyi visszaszámlálásunk. Remélem, tudod, hogy te a világot jelented nekem, de ha esetleg erre még nem jöttél volna rá, akkor az elkövetkezendő 24 napban ezt jobban kifejtem. Ezt a kis kalendárt azért csináltam, hogy felelevenítsem az eddigi emlékeinket, és visszautazhass a legjobb és kedvenc emlékeinkbe. Nem véletlenül neveztem el ezt a napot a kezdeteknek, hiszen elkezdődött az advent, és emellett minden itt kezdődött, ennél a képnél: Vorgartenstraße 204, az első közös kép mint emlék. És még 23 ugyanilyen szép emlék vár rád. Ahogy már kitalálhattad, mindegyik ajtócska egy emléket őriz. De addig is, amíg vársz a következő napokra, már most el szeretném mondani, hogy kibaszott büszke vagyok rád mindenért, amit eddig elértél, és azokért is, amiket még el fogsz érni, és nagyon, de nagyon szeretlek, én kis pufipofikám.", "images": ["fotok/Kep1.jpeg"]},
  {"title": "Amikor még cipeltelek", "message": "Tisztán emlékszem azokra a pillanatokra, amikor olyan ötleteim voltak, hogy én most csak azért is hazaviszlek Bécsbe, én most csak azért is elviszlek táncra, én most csak azért is hazaviszlek Pestre. Őszintén megmondva, nagyon szerettem azokat az időket, amikor még volt pénzem, és mindent meg tudtam neked adni, amit csak akartam. És olyan sok szép emlék keletkezett belőle, hogy már szinte meg lehetne vele tölteni egy egész naptárat 😉. Emlékszem, milyen jókat beszélgettünk abban a parkban a táncstúdió előtt. Imádtam, hogy már akkor tudtuk, hogy mi egymásnak valók vagyunk, és már ott tervezgettük a jövőnket együtt. Egyszerűen már ott végtelenül beléd voltam zúgva, és akkor még nem is sejtettem, hogy ez az érzés még erősebb lesz idővel. Már alig várom, hogy láthasd a többi nap képeit és emlékeit, de addig is nagyon szeretlek, szerelmem.", "images": ["fotok/Kep2.jpeg"]},
  {"title": "Az első randik", "message": "Ezt a napot arra szánom, hogy felelevenítsem az első randijainkat. Nyilván nem kell emlékeztetnelek az első randinkra, hiszen hihetetlenül emlékezetes volt. Az első ölelés, a séta a parkig, az étterem, ahol a legromantikusabb helyet kaptuk. Felejthetetlen a metró utáni futás, és nyilván az első csókunk a parkban, a padon. Az utána lévő bowling és a friss alsógatya kérése meg már csak hab volt a tortán. Aztán ott volt ugye a Halálos iramban tervezett végignézése, amiből sajnos vagy nem sajnos, nem lett semmi, és az, hogy bemutattalak a szüleimnek. Nagyon imádtam, hogy itt voltál, és már akkor alig vártam, hogy még többször gyere. Szerencsédre Mangó és Cooper is jól fogadtak. Vagyis te lettél az egyik kedvencük. Voltak utána még kisebb-nagyobb randik, de azok majd külön napot vagy akár napokat érdemelnek. Addig is elmondhatatlanul szeretlek, hercegnőm.", "images": ["fotok/Kep3.jpeg"]},
  {"title": "Szombathely", "message": "És már el is érkezett az a nap, amikor elmentünk egyet kajálni a Határmentibe, ahol ettem egy jó kis vörösboros marhapörköltet, te meg szerintem rántott sajtot. Aztán ugye elmentünk gokartozni, ahol nyilván porrá vertelek. Amúgy nagyon szeretlek. Utána elmentünk ahhoz a kis tóhoz, ahol aztán elkezdett esni az eső, és kitaláltuk azt a csodás ötletet, hogy miért is ne menjünk el egymásnak bemutatni egymás szombathelyi nagyszüleit. Megengedtem, hogy vezethesd Brownit. Aztán odaértünk mamádékhoz, és tök jól elvoltunk, beszélgettünk, röhögcséltünk. Én nagyon jól éreztem magam. Utána meg elindultunk, és az úton hazafelé még az én mamáméknál is meg tudtunk állni és egy picit beszélgetni, ahol megismerhetted Mamát, Papát és Izát is. Remélem, jól érezted magad, és azt is remélem, hogy 26-án újra el tudsz jönni Herénybe. De addig is nagyon szeretlek, életem.", "images": ["fotok/Kep25.jpeg"]},
  {"title": "A gyönyörű Budapest", "message": "Úúúúúgy szerettem az első hosszú Pesten töltött időnket. Az egész egy jó hosszú vonatúttal kezdődött nekem Keszthelyre. Aztán amikor ott vártál a peronon, na, az volt a tökéletes hét kezdete. Amúgy tök jó volt már az út is Pestre, közéd és Viki közé beszorítva. Tetszett a közös otthoni mekizés anyudékkal. Aztán jött az egyik legjobb részem a héten. Az esti hosszú-hosszú séta. A Kálvinon át, a Szabadság hídon át, fel a sok-sok lépcsőn, mielőtt elértük volna a Citadellát egy kis extra motiváció segítségével. Gyönyörű volt a kilátás Pestre, és imádtam, ahogy csak mutogattál a helyekre, és mesélted hozzájuk a jobbnál jobb sztorikat. Például, ahogy karácsonykor az atlétikai stadionban futottál. De én végig csak téged bámultalak, és mintha lelassult volna az idő. Te voltál ott is a leggyönyörűbb. Aztán átmentünk a Halászbástyához, és ott is életem legjobb pillanatait élhettem át veled. Ott is gyönyörű volt minden: a kilátás, a pillanat és persze te. Aztán pedig hazafelé ez a briliáns kép készült rólad a 41-es villamoson, amit imádok, mert olyan, mint mi vagyunk. Kiizzadva, mintha most basztunk volna nagyon szenvedélyesen. A többi Pesten eltöltött tökéletes napról meg majd az elkövetkezendő pár napban fogsz olvasni. De addig is nagyon, de nagyon szeretlek, picikém.", "images": ["fotok/Kep5.jpeg"]},
  {"title": "Az állatkertes lábkínzás", "message": "A többi Pesten eltöltött időnk egyik legjobb programja szerintem az állatkertes nap volt. Azt leszámítva, hogy milyen kurva jól éreztem magam veled Mogyoródon a csúszdaparkban, és a szabadulószobákról nem is beszéltem, szerintem az állatkertezés az egyik legjobb programunk, ami így szokásunkká vált. Szóval csak azt szerettem volna mondani, hogy nagyon szeretem ezt a szokásunkat is. Mint ahogy Pécsen, úgy a pesti állatkertben is kurva jól éreztem magam. Tudom, hogy kisétáltuk a belünket is. Én szó szerint, mert volt egy nagy WC-s látogatásom is xddd. Imádtam az egész napot ott veled, szerintem nagyon cuki volt. És hogy végre láthattam egy vörös pandát, az még jobbá tette a napot. Szóval igen, ez egy tökéletes lezárása volt a Pesten eltöltött időnknek. Boldog Mikulást, és kibaszottul szeretlek, szívecském.", "images": ["fotok/Kep6.jpeg", "fotok/Kep7.jpeg"]},
  {"title": "A piknik", "message": "Na, drágám, ez most egy picit rövidebb üzi lesz. Emlékszem, hogy sokáig ez volt az egyetlen hónapfordulónk, amit együtt tudtunk ünnepelni. Szóval hadd meséljek róla egy picit. Az egész azzal kezdődött, hogy megbeszéltük, hogy mind a ketten kitalálunk egy randit erre a napra. Végig titokban tudtuk tartani, és a nagy napon mindketten izgatottan vártuk, hogy a másik vajon mit talált ki. De először kaptál tőlem egy kis kézzel készített emlékdobozkát, amit amúgy majd nagyon szívesen frissítenék új képekkel. Talán még emlékszel arra a dobozkádra. Azt mondják, az elfelejtett dolgok az idővel beporosodnak, szóval majd kíváncsi leszek, hogy ez a kis szív mennyire poros már. Visszatérve a randira, szerintem mind a ketten nagyon örültünk egymás kis ajándékának. Vagyis én emlékszem, hogy kibaszottul örültem a kis legós doboznak és a levélnek meg főleg, ami a mai napig ott van a komódomon, és mindig, amikor ránézek, az a tökéletes nap jut eszembe. Szerintem nagyon jó ötlet volt kombinálni egymás randijait, és ráadásul még az időjárás is tökéletes volt, úgy, ahogy te abban a gyönyörű sundressben. Fun fact: amikor sétáltunk a helyre, ahol végül lecuccoltunk, megfordult a fejemben, hogy én most lemegyek a térdemre, hogy megvicceljelek azzal, mintha megkérném a kezed. Szóval összefoglalva, én nagyon jól éreztem magam a kis legós-piknikes randinkon, és remélem, te is. Szokásunkhoz híven, nyilván átbeszéltük azt is, hogy milyen jó lenne ott baszni xddd. Remélem, továbbra is türelemmel és érdeklődéssel várod a többi napot, hiszen kezd izgalmas lenni a történet. Addig is, gecire szeretlek, drágám.", "images": ["fotok/Kep8.jpeg"]},
  {"title": "A nyaralás káoszos kezdete", "message": "Szerintem nem kell emlékeztetnelek arra, hogy hogyan is kezdődött az egész. Még egy héttel indulás előtt már mondtam neked, hogy fáj a torkom, és betegnek érzem magam. Nagymenően be is vállaltam nyilván, hogy én majd simán meggyógyulok addigra, mire mennénk Olaszországba. Hát, ez sajnos nem igazán sikerült. Aztán folytattuk a szerencsétlen sorozatunkat egy jó kis defekttel. Szóval úgy álltunk, hogy a kocsi, amivel mentünk volna, defektes volt, én meg próbáltam egy élő ember formáját hozni. Az indulás reggele sem úgy alakult, ahogy azt elterveztük. Én jó korán kezdtem a kórházi kiruccanásomat, és hát nem nagyon voltam jól. Sajnos le kellett mondani az olasz utat, amit már úgy vártunk. De egy nappal rá, amikor már sokkal, de sokkal jobban voltam, és már nem kellett értem aggódni, tudtunk még szerencsére egy spontán horvát utat tervezni. El is indultunk végül egy nappal később, és egy pár órás út után már meg is érkeztünk Umagba. Nagyon tetszett az odavezető út. Ahogy énekelgettünk, beszélgettünk és röhögcséltünk. Amíg meg a többi napra vársz, addig is tudd, hogy nagyon szeretlek, Zizikém.", "images": ["fotok/Kep9.jpeg"]},
  {"title": "Az út Pulára és vissza", "message": "Ma egy rövidke üzenetet kapsz sajnos. Ne haragudj előre is 🥺. Emlékszem, amikor kitaláltuk, hogy egy napra elmegyünk Pulába. Nagyon vártuk már, hogy odaérjünk, és együtt bejárjuk a városok egyikét, ahol gyerekkorunkban nyaraltunk, csak akkor még a saját családjainkkal. Most meg már mi ketten lehettünk ott boldogan, és nagyon hiányzik amúgy az a nap. Az út oda és vissza, amiről a mai nap szól, hogy is mondjam, versenyzős volt xddd. Elmondhatom, hogy legyorsultam egy Porschét a horvát autópályán. Te meg ott aggódtál mellettem. Nem a saját épségedért, hanem azért, hogy ne büntessenek meg. Fun fact: megnéztem, hogy azért milyen büntit kaptam volna, és lehet, hogy inkább nem akarod megtudni, mert valószínűleg nélkülem jöttél volna haza. Na, de majd holnap olvashatsz többet a pulai napunkról és a maradék horvát élményeinkről is. De addig is, nagyon szeretlek, én kis okoskám.", "images": ["fotok/Kep10.jpeg"]},
  {"title": "Horvátország", "message": "Visszatérve Pulára, én nagyon jól éreztem magam. Úgy is, hogy még nem voltam teljesen a toppon, és hogy sütött a nap, és gecire meleg is volt. Szerintem összességében egy nagyon élvezhető napunk volt ott. A kis kitérőnk ahhoz a lagúnaszerűséghez, ahol végül nem is csináltunk semmit, a fagyizás a magyarul beszélő fagyisoknál és a városnézés. Mind nagyon tetszett, mert veled voltam, és veled tölthettem azt a gyönyörű időt. Imádtam, ahogy sugárzott rólad is, hogy élvezted a napot, akkor is, hogy éppen menstruáltál. Szóval összefoglalva, nagyon cuki kis napunk volt szerintem Pulában, és az is cuki volt tőled, hogy vettél nekem ott egy kalapot, amire nagyon fogok továbbra is vigyázni. Holnap pedig mesélek a két legkedvencebb napomról vagy programomról Umagban. De addig is tudd, hogy kurvára hiányzol, és nagyon szeretlek, te kis hüleeee.", "images": ["fotok/Kep11.jpeg"]},
  {"title": "", "message": "", "images": ["fotok/Kep12.jpeg"]},
  {"title": "", "message": "", "images": ["fotok/Kep13.jpeg"]},
  {"title": "", "message": "", "images": ["fotok/Kep14.jpeg"]},
  {"title": "", "message": "", "images": ["fotok/Kep15.jpeg"]},
  {"title": "", "message": "", "images": ["fotok/Kep16.jpeg"]},
  {"title": "", "message": "", "images": ["fotok/Kep17.jpeg", "fotok/Kep18.jpeg"]},
  {"title": "", "message": "", "images": []},
  {"title": "", "message": "", "images": ["fotok/Kep19.jpeg"]},
  {"title": "", "message": "", "images": ["fotok/Kep23.jpeg"]},
  {"title": "", "message": "", "images": ["fotok/Kep24.jpeg"]},
  {"title": "", "message": "", "images": ["fotok/Kep20.jpeg"]},
  {"title": "", "message": "", "images": ["fotok/Kep28.jpeg", "fotok/Kep29.jpeg"]},
  {"title": "", "message": "", "images": ["fotok/Kep22.jpeg", "fotok/Kep21.jpeg"]},
  {"title": "", "message": "", "images": ["fotok/Kep26.jpeg"]}
];

// Titkos ajtó: december 25-től jelenik meg a kalendárium alatt
const secretGift = {"title": "", "message": "", "images": ["fotok/Kep27.jpeg"]};

const siteTexts = {};

const photoList = [
  "fotok/Kep1.jpeg",
  "fotok/Kep2.jpeg",
  "fotok/Kep3.jpeg",
  "fotok/Kep4.jpeg",
  "fotok/Kep5.jpeg",
  "fotok/Kep6.jpeg",
  "fotok/Kep7.jpeg",
  "fotok/Kep8.jpeg",
  "fotok/Kep9.jpeg",
  "fotok/Kep10.jpeg",
  "fotok/Kep11.jpeg",
  "fotok/Kep12.jpeg",
  "fotok/Kep13.jpeg",
  "fotok/Kep14.jpeg",
  "fotok/Kep15.jpeg",
  "fotok/Kep16.jpeg",
  "fotok/Kep17.jpeg",
  "fotok/Kep18.jpeg",
  "fotok/Kep19.jpeg",
  "fotok/Kep20.jpeg",
  "fotok/Kep21.jpeg",
  "fotok/Kep22.jpeg",
  "fotok/Kep23.jpeg",
  "fotok/Kep24.jpeg",
  "fotok/Kep25.jpeg",
  "fotok/Kep26.jpeg",
  "fotok/Kep27.jpeg",
  "fotok/Kep28.jpeg",
  "fotok/Kep29.jpeg"
];
