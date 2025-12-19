// Türk Edebiyatı Veri Bankası

const yazarlar = [
    {
        id: 1,
        ad: "Namık Kemal",
        dogum: "1840",
        olum: "1888",
        donem: "tanzimat",
        resim: "📚",
        kisaOzet: "Türk edebiyatının ve fikir hayatının öncü isimlerinden biri.",
        biyografi: "Namık Kemal, Tanzimat döneminin en önemli şair ve yazarlarından biridir. Vatan şairi olarak bilinir. Osmanlı'da özgürlük, vatan ve millet kavramlarını ilk kez edebiyata taşıyan isimdir. 'Vatan yahut Silistre' oyunu büyük yankı uyandırmış ve halkı derinden etkilemiştir.",
        onemliEserler: ["Vatan yahut Silistre", "İntibah", "Celaleddin Harzemşah", "Hürriyet Kasidesi"]
    },
    {
        id: 2,
        ad: "Şinasi",
        dogum: "1826",
        olum: "1871",
        donem: "tanzimat",
        resim: "📖",
        kisaOzet: "Tanzimat edebiyatının kurucusu ve ilk tiyatro yazarı.",
        biyografi: "İbrahim Şinasi, Türk edebiyatında Batılılaşma hareketinin öncüsüdür. İlk özel gazete olan Tercüman-ı Ahval'i çıkarmış, Türk edebiyatında ilk tiyatro eseri olan 'Şair Evlenmesi'ni yazmıştır. La Fontaine'den tercümeler yapmış, şiirde sadelik akımını başlatmıştır.",
        onemliEserler: ["Şair Evlenmesi", "Tercüme-i Manzume", "Durub-ı Emsal-i Osmaniye", "Müntehabat-ı Eş'ar"]
    },
    {
        id: 3,
        ad: "Tevfik Fikret",
        dogum: "1867",
        olum: "1915",
        donem: "serveti-funun",
        resim: "🖋️",
        kisaOzet: "Servet-i Fünun akımının en büyük şairi.",
        biyografi: "Tevfik Fikret, Servet-i Fünun döneminin en önemli şairidir. Galatasaray Lisesi'nde öğretmenlik yapmış, Servet-i Fünun dergisinin başyazarlığını üstlenmiştir. Şiirlerinde toplumsal eleştiri, özgürlük ve insanlık temaları işlemiştir. 'Sis' şiiri İstanbul eleştirisi olarak ünlüdür.",
        onemliEserler: ["Rübab-ı Şikeste", "Haluk'un Defteri", "Şermin", "Tarih-i Kadim"]
    },
    {
        id: 4,
        ad: "Mehmet Akif Ersoy",
        dogum: "1873",
        olum: "1936",
        donem: "milli",
        resim: "🇹🇷",
        kisaOzet: "İstiklal Marşı şairi, milli edebiyatın öncüsü.",
        biyografi: "Mehmet Akif Ersoy, Türkiye Cumhuriyeti'nin milli marşı olan İstiklal Marşı'nın yazarıdır. Milli Edebiyat döneminin en önemli şairlerinden biri olan Ersoy, şiirlerinde İslami değerler, vatan sevgisi ve toplumsal konuları işlemiştir. Safahat adlı eseri en bilinen çalışmasıdır.",
        onemliEserler: ["Safahat", "İstiklal Marşı", "Çanakkale Şehitlerine"]
    },
    {
        id: 5,
        ad: "Yahya Kemal Beyatlı",
        dogum: "1884",
        olum: "1958",
        donem: "milli",
        resim: "🌙",
        kisaOzet: "Neo-klasik Türk şiirinin ustası.",
        biyografi: "Yahya Kemal Beyatlı, modern Türk şiirinin kurucularından biridir. Divan şiiri geleneğini çağdaş bir anlayışla yorumlamıştır. İstanbul sevgisi şiirlerinin ana temalarındandır. 'Ok' şiiri ve 'Sessiz Gemi' en bilinen eserlerindendir. Aynı zamanda önemli bir düşünür ve politikacıdır.",
        onemliEserler: ["Kendi Gök Kubbemiz", "Eski Şiirin Rüzgarıyla", "Aziz İstanbul", "Eğil Dağlar"]
    },
    {
        id: 6,
        ad: "Nazım Hikmet",
        dogum: "1902",
        olum: "1963",
        donem: "cumhuriyet",
        resim: "❤️",
        kisaOzet: "Türk şiirinde serbest nazımın öncüsü, dünya çapında tanınan şair.",
        biyografi: "Nazım Hikmet Ran, 20. yüzyılın en önemli Türk şairlerinden biridir. Serbest vezni Türk şiirine kazandırmıştır. Toplumcu gerçekçi şiirin temsilcisi olan Hikmet, birçok dile çevrilmiş ve dünya çapında tanınmıştır. 'Memleketimden İnsan Manzaraları' başyapıtıdır.",
        onemliEserler: ["Memleketimden İnsan Manzaraları", "Şeyh Bedrettin Destanı", "Kuvayı Milliye", "Yaşamaya Dair"]
    },
    {
        id: 7,
        ad: "Orhan Veli Kanık",
        dogum: "1914",
        olum: "1950",
        donem: "cumhuriyet",
        resim: "🎭",
        kisaOzet: "Garip akımının kurucusu, günlük hayatı şiire taşıyan şair.",
        biyografi: "Orhan Veli Kanık, Türk şiirinde devrim niteliğinde değişiklikler yapan Garip akımının kurucularındandır. Şiirde ölçü ve kafiyeyi reddederek günlük konuşma dilini kullanmıştır. Sade ve içten şiirleriyle tanınır. 'Anlatamıyorum' ve 'İstanbul'u Dinliyorum' en sevilen şiirleridir.",
        onemliEserler: ["Garip", "Vazgeçemediğim", "Destan Gibi", "Karşı", "Nasrettin Hoca Hikayeleri"]
    },
    {
        id: 8,
        ad: "Yaşar Kemal",
        dogum: "1923",
        olum: "2015",
        donem: "cagdas",
        resim: "🌾",
        kisaOzet: "Türk edebiyatının dünya çapında tanınan romancısı.",
        biyografi: "Yaşar Kemal, Nobel Edebiyat Ödülü'ne aday gösterilen tek Türk yazardır. Çukurova'yı anlatan romanlarıyla tanınır. 'İnce Memed' serisi dünya klasikleri arasında yer almaktadır. Folklor, doğa ve toplumsal adaletsizlik eserlerinin ana temalarıdır.",
        onemliEserler: ["İnce Memed", "Orta Direk", "Yer Demir Gök Bakır", "Teneke", "Kuşlar da Gitti"]
    },
    {
        id: 9,
        ad: "Oğuz Atay",
        dogum: "1934",
        olum: "1977",
        donem: "cagdas",
        resim: "📝",
        kisaOzet: "Postmodern Türk edebiyatının öncüsü.",
        biyografi: "Oğuz Atay, Türk edebiyatında postmodern anlatı tekniklerini kullanan ilk yazarlardandır. 'Tutunamayanlar' romanı Türk edebiyatının en önemli eserlerinden biri kabul edilir. Bilinç akışı, parodi ve ironi tekniklerini ustaca kullanmıştır.",
        onemliEserler: ["Tutunamayanlar", "Tehlikeli Oyunlar", "Bir Bilim Adamının Romanı", "Korkuyu Beklerken"]
    },
    {
        id: 10,
        ad: "Orhan Pamuk",
        dogum: "1952",
        olum: "-",
        donem: "cagdas",
        resim: "🏆",
        kisaOzet: "Nobel Edebiyat Ödüllü yazar.",
        biyografi: "Orhan Pamuk, 2006 yılında Nobel Edebiyat Ödülü'nü kazanan ilk Türk yazardır. Postmodern anlatı teknikleri ve Doğu-Batı karşıtlığı romanlarının ana temalarıdır. Eserleri 60'tan fazla dile çevrilmiştir. 'Benim Adım Kırmızı' ve 'Kar' en bilinen romanlarıdır.",
        onemliEserler: ["Benim Adım Kırmızı", "Kar", "Masumiyet Müzesi", "İstanbul", "Kara Kitap", "Kafamda Bir Tuhaflık"]
    },
    {
        id: 11,
        ad: "Sabahattin Ali",
        dogum: "1907",
        olum: "1948",
        donem: "cumhuriyet",
        resim: "💔",
        kisaOzet: "Toplumcu gerçekçi edebiyatın önemli temsilcisi.",
        biyografi: "Sabahattin Ali, hikâye ve romanlarıyla tanınan önemli bir Türk yazarıdır. Toplumsal gerçekçi bir bakış açısıyla köy ve kasaba hayatını, aşkı ve toplumsal sorunları işlemiştir. 'Kürk Mantolu Madonna' romanı bugün hâlâ çok okunan bir eserdir.",
        onemliEserler: ["Kürk Mantolu Madonna", "İçimizdeki Şeytan", "Kuyucaklı Yusuf", "Değirmen", "Ses"]
    },
    {
        id: 12,
        ad: "Ahmet Hamdi Tanpınar",
        dogum: "1901",
        olum: "1962",
        donem: "cumhuriyet",
        resim: "⏰",
        kisaOzet: "Zaman ve mekan üzerine derin düşüncelerle tanınan yazar ve şair.",
        biyografi: "Ahmet Hamdi Tanpınar, hem şair hem de romancı olarak Türk edebiyatının en özgün isimlerinden biridir. Zaman, hayal, rüya ve bilinçaltı temaları eserlerinde sık işlenir. 'Huzur' ve 'Saatleri Ayarlama Enstitüsü' başyapıtlarıdır.",
        onemliEserler: ["Huzur", "Saatleri Ayarlama Enstitüsü", "Beş Şehir", "Mahur Beste", "Sahnenin Dışındakiler"]
    }
];

const eserler = [
    {
        id: 1,
        ad: "İnce Memed",
        yazar: "Yaşar Kemal",
        yazarId: 8,
        yil: "1955",
        tur: "roman",
        ozet: "Çukurova'da geçen, zulme karşı ayaklanan bir eşkıyanın destansı hikâyesi. Türk edebiyatının en önemli romanlarından biri olarak kabul edilir.",
        konular: ["Toplumsal adalet", "Köy hayatı", "Başkaldırı", "Sevgi"],
        onem: "Dünya edebiyatında Türk romanının en çok tanınan örneği. 40'tan fazla dile çevrildi."
    },
    {
        id: 2,
        ad: "Tutunamayanlar",
        yazar: "Oğuz Atay",
        yazarId: 9,
        yil: "1971-1972",
        tur: "roman",
        ozet: "Turgut Özben'in arkadaşı Selim Işık'ın intiharından sonra onun hayatını araştırması üzerine kurulu, toplumda yer bulamayan aydınların trajedisi.",
        konular: ["Yabancılaşma", "Aydın bunalımı", "Toplumsal eleştiri", "Varoluşçuluk"],
        onem: "Türk edebiyatında postmodern romanın öncüsü. Bilinç akışı tekniğinin ustaca kullanıldığı bir başyapıt."
    },
    {
        id: 3,
        ad: "Benim Adım Kırmızı",
        yazar: "Orhan Pamuk",
        yazarId: 10,
        yil: "1998",
        tur: "roman",
        ozet: "16. yüzyıl İstanbul'unda, Osmanlı minyatür sanatçıları arasında işlenen bir cinayet üzerine kurulu, sanat ve kimlik sorgulaması.",
        konular: ["Doğu-Batı", "Sanat", "Kimlik", "Tarih", "Cinayet"],
        onem: "Orhan Pamuk'a uluslararası üne kavuşturan roman. IMPAC Dublin Ödülü kazandı."
    },
    {
        id: 4,
        ad: "Kürk Mantolu Madonna",
        yazar: "Sabahattin Ali",
        yazarId: 11,
        yil: "1943",
        tur: "roman",
        ozet: "Raif Efendi'nin Berlin'de yaşadığı büyük aşkın trajik hikâyesi. Maria Puder adlı ressamla olan ilişkisi ve bu aşkın yıkıcı sonu.",
        konular: ["Aşk", "Yalnızlık", "Kültür çatışması", "Trajedi"],
        onem: "Son yıllarda yeniden keşfedilen ve en çok satan Türk romanlarından biri."
    },
    {
        id: 5,
        ad: "Huzur",
        yazar: "Ahmet Hamdi Tanpınar",
        yazarId: 12,
        yil: "1949",
        tur: "roman",
        ozet: "Mümtaz ve Nuran'ın aşkı etrafında, İstanbul'un güzelliklerini ve Türk toplumunun geçiş dönemini anlatan roman.",
        konular: ["Aşk", "İstanbul", "Zaman", "Musiki", "Geçmiş-gelecek"],
        onem: "Türk romanında estetik ve düşünsel derinliğin zirvesi kabul edilir."
    },
    {
        id: 6,
        ad: "Saatleri Ayarlama Enstitüsü",
        yazar: "Ahmet Hamdi Tanpınar",
        yazarId: 12,
        yil: "1961",
        tur: "roman",
        ozet: "Hayri İrdal'ın hayatı üzerinden Türk toplumunun modernleşme çabasının ironik bir eleştirisi.",
        konular: ["Modernleşme", "Bürokrasi", "Zaman", "Kimlik", "Toplum"],
        onem: "Türk edebiyatının en özgün ve komik romanlarından biri."
    },
    {
        id: 7,
        ad: "Vatan yahut Silistre",
        yazar: "Namık Kemal",
        yazarId: 1,
        yil: "1873",
        tur: "tiyatro",
        ozet: "1853 Osmanlı-Rus Savaşı sırasında Silistre kalesinin savunmasını anlatan vatan sevgisi dolu oyun.",
        konular: ["Vatan sevgisi", "Kahramanlık", "Fedakarlık"],
        onem: "Türk tiyatrosunun ilk başarılı eseri. İlk sergilenmesinde büyük heyecan yarattı."
    },
    {
        id: 8,
        ad: "Şair Evlenmesi",
        yazar: "Şinasi",
        yazarId: 2,
        yil: "1860",
        tur: "tiyatro",
        ozet: "Görücü usulü evliliği hicveden, Türk edebiyatının Batılı anlamda ilk tiyatro eseri.",
        konular: ["Toplumsal eleştiri", "Evlilik", "Gelenek"],
        onem: "Türk edebiyatında yazılan ilk tiyatro oyunu."
    },
    {
        id: 9,
        ad: "Memleketimden İnsan Manzaraları",
        yazar: "Nazım Hikmet",
        yazarId: 6,
        yil: "1966-1967",
        tur: "siir",
        ozet: "Türkiye'nin farklı kesimlerinden insanları ve onların hikâyelerini anlatan destan niteliğinde şiir.",
        konular: ["Toplum", "İnsanlık", "Tarih", "Sınıf mücadelesi"],
        onem: "20. yüzyıl dünya şiirinin en önemli eserlerinden biri."
    },
    {
        id: 10,
        ad: "Safahat",
        yazar: "Mehmet Akif Ersoy",
        yazarId: 4,
        yil: "1911-1933",
        tur: "siir",
        ozet: "Yedi kitaptan oluşan, toplumsal ve dini konuları işleyen şiir külliyatı.",
        konular: ["Vatan", "Din", "Ahlak", "Toplum"],
        onem: "Milli Edebiyat döneminin en önemli şiir eseri."
    },
    {
        id: 11,
        ad: "Garip",
        yazar: "Orhan Veli Kanık",
        yazarId: 7,
        yil: "1941",
        tur: "siir",
        ozet: "Orhan Veli, Oktay Rifat ve Melih Cevdet'in birlikte çıkardığı, Türk şiirinde devrim yaratan kitap.",
        konular: ["Günlük hayat", "Sadelik", "İroni"],
        onem: "Türk şiirinde Garip akımını başlatan manifesto niteliğinde eser."
    },
    {
        id: 12,
        ad: "Kar",
        yazar: "Orhan Pamuk",
        yazarId: 10,
        yil: "2002",
        tur: "roman",
        ozet: "Ka adlı şairin Kars'ta geçirdiği üç günde yaşadığı politik ve romantik olaylar.",
        konular: ["Politika", "Din", "Aşk", "Kimlik", "Doğu-Batı"],
        onem: "Türkiye'nin politik gerçekliğini anlatan güçlü bir roman."
    }
];

const siirler = [
    {
        id: 1,
        baslik: "İstanbul'u Dinliyorum",
        sair: "Orhan Veli Kanık",
        metin: `İstanbul'u dinliyorum, gözlerim kapalı
Önce hafiften bir rüzgar esiyor;
Yavaş yavaş sallanıyor
Yapraklar, ağaçlarda;
Uzaklarda, çok uzaklarda,
Sucuların hiç durmayan çıngırakları
İstanbul'u dinliyorum, gözlerim kapalı.

İstanbul'u dinliyorum, gözlerim kapalı;
Kuşlar geçiyor, derken;
Yükseklerden, sürü sürü, çığlık çığlık.
Ağlar çekiliyor dalyanlarda;
Bir kadının suya değiyor ayakları;
İstanbul'u dinliyorum, gözlerim kapalı.

İstanbul'u dinliyorum, gözlerim kapalı;
Serin serin Kapalıçarşı;
Cıvıl cıvıl Mahmutpaşa;
Güvercin dolu avlular.
Çekiç sesleri geliyor doklardan,
Güzelim bahar rüzgarında ter kokuları;
İstanbul'u dinliyorum, gözlerim kapalı.`
    },
    {
        id: 2,
        baslik: "Sessiz Gemi",
        sair: "Yahya Kemal Beyatlı",
        metin: `Artık demir almak günü gelmişse zamandan,
Meçhule giden bir gemi kalkar bu limandan.

Hiç yolcusu yokmuş gibi sessizce alır yol;
Sallanmaz o kalkışta ne mendil ne de bir kol.

Rıhtımda kalanlar bu seyahat'i eleğe
Günlerce bakarlar giden son mavi serüven.

Biçare gönüller! Ne giden son gemidir bu!
Hicranlı hayatın ne de son matemidir bu!

Dünyada sevilmiş ve seven nafile bekler;
Bilmez ki giden sevgililer dönmeyecekler.

Birçok gidenin her biri memnun ki yerinden,
Birçok seneler geçti; dönen yok seferinden.`
    },
    {
        id: 3,
        baslik: "Yaşamaya Dair",
        sair: "Nazım Hikmet",
        metin: `Yaşamak şakaya gelmez,
büyük bir ciddiyetle yaşayacaksın
bir sincap gibi mesela,
yani, yaşamanın dışında ve ötesinde hiçbir şey beklemeden,
yani bütün işin gücün yaşamak olacak.

Yaşamayı ciddiye alacaksın,
yani o derecede, öylesine ki,
mesela, kolların bağlı arkadan, sırtın duvarda,
yahut kocaman gözlüklerin,
beyaz gömleğinle bir laboratuvarda
insanlar için ölebileceksin,
hem de yüzünü bile görmediğin insanlar için,
hem de hiç kimse seni buna zorlamamışken,
hem de en güzel en gerçek şeyin
yaşamak olduğunu bildiğin halde.

Yani, öylesine ciddiye alacaksın ki yaşamayı,
yetmişinde bile, mesela, zeytin dikeceksin,
hem de öyle çocuklara falan kalır diye değil,
ölmekten korktuğun halde ölüme inanmadığından,
yaşamak yani ağır bastığından.`
    },
    {
        id: 4,
        baslik: "Anlatamıyorum",
        sair: "Orhan Veli Kanık",
        metin: `Ağlasam sesimi duyar mısınız,
Mısralarımda;
Dokunabilir misiniz,
Gözyaşlarıma, ellerinizle?

Bilmezdim şarkıların bu kadar güzel,
Kelimelerinse kifayetsiz olduğunu
Bu derde düşmeden önce.

Bir yer var, biliyorum;
Her şeyi söylemek mümkün;
Epeyce yaklaşmışım, duyuyorum;
Anlatamıyorum.`
    },
    {
        id: 5,
        baslik: "İstiklal Marşı",
        sair: "Mehmet Akif Ersoy",
        metin: `Korkma, sönmez bu şafaklarda yüzen al sancak;
Sönmeden yurdumun üstünde tüten en son ocak.
O benim milletimin yıldızıdır, parlayacak;
O benimdir, o benim milletimindir ancak.

Çatma, kurban olayım, çehreni ey nazlı hilâl!
Kahraman ırkıma bir gül! Ne bu şiddet, bu celâl?
Sana olmaz dökülen kanlarımız sonra helâl...
Hakkıdır, hakk'a tapan, milletimin istiklâl!

Ben ezelden beridir hür yaşadım, hür yaşarım.
Hangi çılgın bana zincir vuracakmış? Şaşarım!
Kükremiş sel gibiyim, bendimi çiğner, aşarım.
Yırtarım dağları, enginlere sığmam, taşarım.`
    },
    {
        id: 6,
        baslik: "Sis",
        sair: "Tevfik Fikret",
        metin: `Sarmış yine âfâkını bir dûd-ı muannid,
Bir zulmet-i beyzâ ki peyâpey mütezâyid;
Tazyîkının altında silinmiş gibi eşbâh,
Bir tozlu kesâfetten ibâret bütün elvâh;
Bir tozlu ve heybetli kesâfet ki nazarlar
Dikkatle nüfûz eylemeğe kalksa yorulur.

Ey siste boğulmuş küf rengi ridâlar,
Ey tâ kurun-ı vustâda kalmış koca sîmâlar,
Ey sicn-i mezâlimde yatan serv-i hüzünler,
Ey dest-i havâdisin bıraktığı derin izler...`
    },
    {
        id: 7,
        baslik: "Hürriyet Kasidesi",
        sair: "Namık Kemal",
        metin: `Görüp ahkâm-ı asrı münharif sıdk u selametten
Çekildik izzet ü ikbal ile bâb-ı hükûmetten

Usanmaz kendini insan bilenler halka hizmetten
Mürüvvet-mend olan mazluma el çekmez iânetten

Hakîr olduysa millet şânına noksan gelir sanma
Yere düşmekle cevher sâkıt olmaz kadr ü kıymetten

Vatan bir bî-vefâ nâzende-i tannâza dönmüş kim
Ayırmaz sâdıkân-ı aşkını âlâm u mihnetten

Müberrâyız recâ vü havftan indimizde âlemde
Ne mümkün zulme tapmak ne ziyâ inkıtâ'a râzî`
    },
    {
        id: 8,
        baslik: "Bu Vatan Kimin?",
        sair: "Orhan Veli Kanık",
        metin: `Bu memleket bizim,
Nasıl oldu da bizim oldu?
Çoluğumuzla çocuğumuzla
Büyük bir aile
Bu memleket bizim.

Evler bizim,
Arabalar bizim,
Ağaçlar da bizim
Hava da suyun da...
Dahasını da isteriz!

Hep birlikte gülmek istiyoruz,
Hep birlikte kıvranıp ölmek;
Paylaşılmış olsun kederler;
Yeryüzünde sevinç kalmasın ki
Bizden sorulsun!`
    },
    {
        id: 9,
        baslik: "Ben Sana Mecburum",
        sair: "Attila İlhan",
        metin: `ben sana mecburum bilemezsin
kaderde kısmet bu bana düşmezsin
düşersen de tutamazsın yüzüstü
nasıl anlatayım bilmezsin

içimde damla damla biriken
deniz olup köpüren ne varsa
sen anlattın bana
aşkı mesela
dünyanın en güzel kadınları
senin gözlerinin içinde

sen benim dünyalarca sevdiğim
ey benim sarışın kederim`
    },
    {
        id: 10,
        baslik: "Otuz Beş Yaş",
        sair: "Cahit Sıtkı Tarancı",
        metin: `Yaş otuz beş! Yolun yarısı eder.
Dante gibi ortasındayız ömrün.
Delikanlı çağımızdaki cevher
Yalvarmak, yakarmak nafile bugün,
Gözünün yaşına bakmaz ömür.

Şakaklarıma kar mı yağdı ne var?
Benim mi Allah'ım bu çizgili yüz?
Ya gözlerin altındaki mor halkalar?
Neden böyle düşman görünürsünüz,
Yıllar yılı dost bildiğim aynalar?`
    }
];

const terimler = [
    { terim: "Alegori", tanim: "Soyut kavramları somut imgeler aracılığıyla anlatan, genellikle ahlaki veya politik mesaj içeren uzun metafor." },
    { terim: "Aliterasyon", tanim: "Bir dize veya cümle içinde aynı ünsüz sesin tekrarlanması. Ses uyumu sağlar." },
    { terim: "Anafora", tanim: "Art arda gelen cümle veya dizelerin aynı sözcük veya sözcük grubuyla başlaması." },
    { terim: "Aruz", tanim: "Hecelerin açık ve kapalı oluşuna göre düzenlenen, Divan şiirinde kullanılan ölçü sistemi." },
    { terim: "Asonans", tanim: "Bir dize veya cümle içinde aynı ünlü sesin tekrarlanması." },
    { terim: "Beyit", tanim: "İki dizeden oluşan ve kendi içinde anlam bütünlüğü taşıyan şiir birimi." },
    { terim: "Bilinç Akışı", tanim: "Karakterin zihninden geçen düşünceleri olduğu gibi aktaran modern anlatı tekniği." },
    { terim: "Destan", tanim: "Bir milletin kahramanlıklarını, tarihsel olaylarını anlatan uzun manzum eser." },
    { terim: "Divan", tanim: "Bir şairin şiirlerinin toplandığı kitap; gazel, kaside gibi nazım şekillerini içerir." },
    { terim: "Epifora", tanim: "Art arda gelen cümle veya dizelerin aynı sözcükle bitmesi." },
    { terim: "Fabl", tanim: "Hayvanları konuşturarak ahlaki ders veren kısa öykü türü." },
    { terim: "Gazel", tanim: "Divan şiirinde aşk ve güzellik konularını işleyen, 5-15 beyitten oluşan nazım şekli." },
    { terim: "Hece Ölçüsü", tanim: "Halk şiirinde kullanılan, her dizede eşit sayıda hece bulunan ölçü sistemi." },
    { terim: "Hikaye", tanim: "Gerçek veya hayali olayları anlatan, romana göre daha kısa düzyazı türü." },
    { terim: "İmge", tanim: "Şiirde duygu ve düşünceleri somutlaştıran söz sanatı; zihinsel resim." },
    { terim: "İroni", tanim: "Söylenenin tam tersini kastetme; ince alay." },
    { terim: "Kaside", tanim: "Övgü veya yergi amacıyla yazılan, genellikle 33-99 beyitlik Divan şiiri nazım şekli." },
    { terim: "Koşma", tanim: "Halk edebiyatında en yaygın nazım şekli; aşk, doğa, kahramanlık konularını işler." },
    { terim: "Masal", tanim: "Olağanüstü olay ve kişilerin yer aldığı, genellikle mutlu sonla biten halk anlatısı." },
    { terim: "Mecaz", tanim: "Bir sözcüğün gerçek anlamı dışında kullanılması; yan anlam." },
    { terim: "Mesnevi", tanim: "Her beyiti kendi arasında kafiyeli, uzun hikayeler anlatan Divan şiiri türü." },
    { terim: "Metafor", tanim: "Bir kavramı başka bir kavramla açıklama; benzetme ilgisi kurmadan yapılan karşılaştırma." },
    { terim: "Nazım", tanim: "Ölçülü ve kafiyeli söz; şiir." },
    { terim: "Nesir", tanim: "Düzyazı; ölçü ve kafiyeye bağlı olmayan yazı türü." },
    { terim: "Novella", tanim: "Roman ve hikaye arasında uzunlukta olan anlatı türü." },
    { terim: "Ölçü (Vezin)", tanim: "Şiirde hecelerin düzenli tekrarına dayanan ritim sistemi." },
    { terim: "Pastoral", tanim: "Kır ve çoban hayatını idealize ederek anlatan edebiyat türü." },
    { terim: "Roman", tanim: "Uzun, karmaşık olay örgüsü ve karakter gelişimi içeren düzyazı türü." },
    { terim: "Rubai", tanim: "Dört dizeden oluşan, genellikle felsefi konuları işleyen şiir türü." },
    { terim: "Satir", tanim: "Eleştiri ve alay yoluyla toplumsal aksaklıkları sergileyen yazı türü." },
    { terim: "Serbest Nazım", tanim: "Ölçü ve kafiye kurallarına bağlı olmayan modern şiir anlayışı." },
    { terim: "Şiir", tanim: "Duygu, düşünce ve izlenimleri yoğun ve estetik biçimde dile getiren edebi tür." },
    { terim: "Teşbih", tanim: "Aralarında benzerlik ilgisi kurulan iki kavramı karşılaştırma; benzetme." },
    { terim: "Tiyatro", tanim: "Oyunculuk yoluyla sahnelenmek üzere yazılan edebi tür." },
    { terim: "Trajedi", tanim: "Soylu bir kahramanın düşüşünü anlatan, acı sonla biten tiyatro türü." },
    { terim: "Üslup", tanim: "Bir yazarın kendine özgü anlatım biçimi; yazma tarzı." }
];

const quizSorular = [
    {
        soru: "Türk edebiyatında Batılı anlamda ilk tiyatro eseri hangisidir?",
        secenekler: ["Vatan yahut Silistre", "Şair Evlenmesi", "Celaleddin Harzemşah", "İntibah"],
        dogru: 1
    },
    {
        soru: "İstiklal Marşı'nın şairi kimdir?",
        secenekler: ["Yahya Kemal Beyatlı", "Tevfik Fikret", "Mehmet Akif Ersoy", "Namık Kemal"],
        dogru: 2
    },
    {
        soru: "'Garip' akımının kurucusu hangisidir?",
        secenekler: ["Nazım Hikmet", "Orhan Veli Kanık", "Cahit Sıtkı Tarancı", "Ahmet Muhip Dıranas"],
        dogru: 1
    },
    {
        soru: "Nobel Edebiyat Ödülü alan ilk Türk yazar kimdir?",
        secenekler: ["Yaşar Kemal", "Orhan Pamuk", "Oğuz Atay", "Ahmet Hamdi Tanpınar"],
        dogru: 1
    },
    {
        soru: "'İnce Memed' romanının yazarı kimdir?",
        secenekler: ["Orhan Pamuk", "Sabahattin Ali", "Yaşar Kemal", "Oğuz Atay"],
        dogru: 2
    },
    {
        soru: "'Tutunamayanlar' hangi edebi akımın öncüsü kabul edilir?",
        secenekler: ["Romantizm", "Realizm", "Postmodernizm", "Natüralizm"],
        dogru: 2
    },
    {
        soru: "Servet-i Fünun döneminin en önemli şairi kimdir?",
        secenekler: ["Namık Kemal", "Tevfik Fikret", "Mehmet Akif Ersoy", "Yahya Kemal Beyatlı"],
        dogru: 1
    },
    {
        soru: "'Kürk Mantolu Madonna' romanının yazarı kimdir?",
        secenekler: ["Ahmet Hamdi Tanpınar", "Sabahattin Ali", "Yaşar Kemal", "Oğuz Atay"],
        dogru: 1
    },
    {
        soru: "'Saatleri Ayarlama Enstitüsü' hangi yazarın eseridir?",
        secenekler: ["Orhan Pamuk", "Sabahattin Ali", "Ahmet Hamdi Tanpınar", "Oğuz Atay"],
        dogru: 2
    },
    {
        soru: "Türk şiirinde serbest nazımın öncüsü kimdir?",
        secenekler: ["Yahya Kemal Beyatlı", "Nazım Hikmet", "Orhan Veli Kanık", "Tevfik Fikret"],
        dogru: 1
    },
    {
        soru: "'Memleketimden İnsan Manzaraları' kimin eseridir?",
        secenekler: ["Orhan Veli Kanık", "Yahya Kemal Beyatlı", "Nazım Hikmet", "Mehmet Akif Ersoy"],
        dogru: 2
    },
    {
        soru: "Tanzimat döneminin 'Vatan Şairi' olarak bilinen isim kimdir?",
        secenekler: ["Şinasi", "Namık Kemal", "Tevfik Fikret", "Ahmet Mithat Efendi"],
        dogru: 1
    },
    {
        soru: "'Huzur' romanı hangi şehri anlatır?",
        secenekler: ["Ankara", "İzmir", "İstanbul", "Bursa"],
        dogru: 2
    },
    {
        soru: "Divan şiirinde aşk ve güzellik konularını işleyen nazım şekli hangisidir?",
        secenekler: ["Kaside", "Mesnevi", "Gazel", "Rubai"],
        dogru: 2
    },
    {
        soru: "Aruz ölçüsü neye göre belirlenir?",
        secenekler: ["Hece sayısına", "Açık ve kapalı hecelere", "Kafiye düzenine", "Dize sayısına"],
        dogru: 1
    }
];
