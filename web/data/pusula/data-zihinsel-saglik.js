const zihinselSaglikData = {
    title: "ZİHİNSEL SAĞLIK & STRES YÖNETİMİ",
    description: "Stres kaynaklarınızı keşfedin, kaygı seviyenizi ölçün ve hayat-denge tekerleğinizin ne kadar pürüzsüz döndüğünü görün.",
    icon: "fa-solid fa-brain",
    scales: [
        { 
            id: "stres-kaynagi", 
            title: "Stres Kaynağınız", 
            description: "Seni strese sokan tetikleyiciler ne? Teflon zihinli misin, yoksa felaket senaristi mi?", 
            icon: "fa-solid fa-fire", 
            questions: [
                { text: "Yoğun bir iş gününün ortasında, yöneticinizden \"Acil odama gel\" diye bir e-posta aldınız. İlk düşünceniz ne olur?", options: { A: "\"Muhtemelen yeni bir projeyle ilgili bir bilgilendirme yapacak. Gidip ne olduğunu öğreneyim.\"", B: "\"Kesin bir hata yaptım. Kötü bir haber alacağım. Belki de işten çıkarılacağım.\"", C: "\"Yine ne çıktı başımıza... Zaten işim başımdan aşkın, bir de bu eklendi.\"" }, scores: { A: 3, C: 2, B: 1 } },
                { text: "Yakın bir arkadaşınız, sizin de olduğunuz bir WhatsApp grubuna tatil fotoğrafları atıyor. Ne hissedersiniz?", options: { A: "Fotoğraflara bakar, arkadaşım adına mutlu olurum. \"Harika görünüyor!\" gibi bir yorum yazarım.", B: "Kendi hayatımla kıyaslarım. \"Herkes ne güzel geziyor, ben ise burada çalışıyorum\" diye düşünerek moralim bozulur.", C: "Grubu sessize alır, fotoğraflara bakmamaya çalışırım. \"Gösteriş yapmaya ne gerek var\" diye düşünürüm." }, scores: { A: 3, C: 2, B: 1 } },
                { text: "Yapılacaklar listenizdeki maddeler bir türlü azalmıyor, aksine artıyor. Bu durum sizi nasıl etkiler?", options: { A: "Durumu kabul eder, en önemli 3 maddeyi seçer ve onlara odaklanırım. \"Hepsini bitiremem ama en önemlileri halledebilirim.\"", B: "Tam bir panik ve felç hali yaşarım. Nereden başlayacağımı bilemez, bir o işe bir bu işe atlar ama hiçbirini bitiremem.", C: "Listeyi tamamen görmezden gelirim. \"Bugün de böyle olsun\" der, sosyal medyada veya dizilerde kaybolurum." }, scores: { A: 3, B: 1, C: 2 } },
                { text: "Trafikte sıkışıp kaldınız ve önemli bir randevunuza geç kalıyorsunuz. Arabadaki haliniz nasıldır?", options: { A: "Derin bir nefes alır, durumu değiştiremeyeceğimi kabul ederim. Randevuyu arayıp gecikeceğimi haber verir, radyoda çalan müziğe odaklanırım.", B: "Sürekli kornaya basar, diğer sürücülere öfkelenir, direksiyonu yumruklarım. Kalp atışım hızlanır.", C: "Telefonumu elime alır, sanki trafikte değilmişim gibi e-postalarıma veya sosyal medyaya dalarım." }, scores: { A: 3, B: 1, C: 2 } },
                { text: "Bir konuda karar vermeniz gerekiyor ama iki seçenek de iyi görünmüyor. Ne yaparsınız?", options: { A: "İki seçeneğin de artı ve eksilerini bir kağıda yazar, mantıklı bir analiz yapar ve en az kötü olanı seçerim.", B: "Günlerce bu kararı düşünür, uyuyamaz, her iki seçeneğin de felaketle sonuçlanacağına dair senaryolar kurarım.", C: "Karar vermeyi erteleyebildiğim kadar ertelerim. Belki sorun kendi kendine çözülür diye umut ederim." }, scores: { A: 3, B: 1, C: 2 } },
                { text: "Sosyal medyada siyasi veya toplumsal bir tartışma gördüğünüzde ne yaparsınız?", options: { A: "Farklı görüşleri okur, konuyu anlamaya çalışır ama tartışmaya girmem. Gerekirse gönderiyi sessize alırım.", B: "Sinirlenir, hemen kendi görüşümü savunan ateşli bir yorum yazar, tanımadığım insanlarla saatlerce tartışırım.", C: "\"Bu ülke adam olmaz\" der, uygulamayı kapatır ve moralimin bozulmasına izin veririm." }, scores: { A: 3, B: 1, C: 2 } },
                { text: "Vücudunuzda daha önce fark etmediğiniz bir ağrı veya belirti hissettiniz. İlk tepkiniz?", options: { A: "\"Muhtemelen basit bir şeydir\" diye düşünür, birkaç gün takip eder, geçmezse bir doktordan randevu alırım.", B: "Hemen internette belirtileri araştırır, en kötü hastalıklara sahip olduğuma kendimi ikna eder, büyük bir korku yaşarım.", C: "Ağrıyı görmezden gelirim. \"Kendi kendine geçer\" der, doktora gitme fikrini sürekli ertelerim." }, scores: { A: 3, B: 1, C: 2 } },
                { text: "Bir arkadaşınız size anlatırken sürekli dert yanıyor ve negatif konuşuyor. Bu sohbet sizi nasıl etkiler?", options: { A: "Onu dinler, empati kurar ama onun negatif enerjisinin beni aşağı çekmesine izin vermem. Sohbet bitince kendi moduma dönerim.", B: "Onun bütün negatifliğini sünger gibi çekerim. Sohbet bittiğinde kendimi bitkin, umutsuz ve gergin hissederim.", C: "Onu dinliyormuş gibi yapar ama zihnen oradan uzaklaşırım. Telefonlarına çıkmamaya, görüşmekten kaçınmaya başlarım." }, scores: { A: 3, B: 1, C: 2 } },
                { text: "\"Hayır\" demeniz gereken bir durumla karşılaştınız. Bu sizde ne hissettirir?", options: { A: "Kendi sınırlarımı koruduğum için hafif bir rahatlama.", B: "Karşımdakini hayal kırıklığına uğrattığım için yoğun bir suçluluk.", C: "Çatışma ve gerginlik potansiyeli yüzünden büyük bir rahatsızlık." }, scores: { A: 3, B: 1, C: 2 } },
                { text: "Sessiz ve hiçbir şey yapmadan oturduğunuz bir anda, zihniniz genellikle nereye gider?", options: { A: "Geleceğe dair umutlu hayallere veya geçmişteki güzel anılara.", B: "Gelecekte olabilecek potansiyel sorunlara veya geçmişte yaptığım hatalara.", C: "Genellikle boşlukta hissederim, pek bir şey düşünmemeye çalışırım." }, scores: { A: 3, B: 1, C: 2 } }
            ],
            results: {
                high: { title: "Teflon Zihin", content: "Tebrikler! Sizin zihniniz, yapışmaz bir teflon tava gibi. Hayatın can sıkıcı olayları, üzerinize dökülen yanmış süt gibi, bir süre kalıyor ama sonra kolayca akıp gidiyor. Stresli durumları kişisel bir felaket olarak değil, çözülmesi gereken geçici bir sorun olarak görme konusunda doğal bir yeteneğiniz var." },
                medium: { title: "Hava Durumu Sunucusu", content: "Sizin zihinsel hava durumunuz oldukça değişken. Bazen pırıl pırıl güneşli ve her şey yolunda. Ama bazen de beklenmedik bir \"felaketleştirme\" fırtınası veya \"kıyaslama\" sisi çökebiliyor. Belirli tetikleyiciler sizin içsel barometrenizi anında düşürebiliyor." },
                low: { title: "Felaket Senaristi", content: "Hollywood sizin yeteneğinizi henüz keşfetmemiş! En basit olaydan bile gişe rekorları kıracak bir felaket filmi senaryosu yazma konusunda inanılmaz bir yeteneğiniz var. Dökülen bir kahve, \"Bugün her şey ters gidecek\" filminin başlangıcıdır. Zihniniz, olabilecek en kötü ihtimalleri bulup çıkaran bir \"felaket mıknatısı\" gibi çalışıyor." }
            }, pointRanges: { high: 24, medium: 17 }
        },
        { 
            id: "stresle-savas", 
            title: "Stresle Savaş Sanatı", 
            description: "Hangi savunma mekanizmasını kullanıyorsun? Sorunla yüzleşir misin, yoksa kafanı kuma mı gömersin?", 
            icon: "fa-solid fa-person-running", 
            questions: [
                { text: "Zorlu bir görevle karşılaştığınızda ilk içgüdünüz nedir?", options: { A: "Görevi parçalara ayırır ve bir an önce ilk adımı atmak için plan yaparım.", B: "O görevin bende yarattığı stresi azaltmak için bir arkadaşımla konuşur veya yürüyüşe çıkarım.", C: "Görevi görmezden gelir, daha kolay ve keyifli işlere yönelirim." }, scores: { A: 3, B: 2, C: 1 } },
                { text: "Birisi sizi eleştirdiğinde ne yaparsınız?", options: { A: "Eleştirinin haklı olup olmadığını anlamaya çalışır, eğer haklıysa kendimi geliştirmek için ne yapabileceğimi düşünürüm.", B: "Çok üzülür veya sinirlenirim. Bu duygularla başa çıkmak için kendime zaman tanırım.", C: "Konuyu hemen değiştirir veya şakaya vururum." }, scores: { A: 3, B: 2, C: 1 } },
                { text: "Finansal bir sorun yaşadığınızda yaklaşımınız ne olur?", options: { A: "Hemen bir bütçe planı yapar, harcamaları kısabileceğim yerleri belirler ve ek gelir yolları ararım.", B: "Bu durumun yarattığı kaygıyı azaltmak için güvendiğim biriyle dertleşirim.", C: "Bankadan gelen mesajları okumaz, faturaları bir kenara koyar ve sorun yokmuş gibi davranırım." }, scores: { A: 3, B: 2, C: 1 } },
                { text: "Sağlığınızla ilgili endişe verici bir durum olduğunda ne yaparsınız?", options: { A: "Hemen konuyla ilgili güvenilir kaynaklardan bilgi toplar ve bir doktordan randevu alırım.", B: "Korkumu ve endişemi partnerimle veya bir yakınımla paylaşarak destek ararım.", C: "Doktora gitmeyi sürekli ertelerim, \"kendi kendine geçer\" diye umut ederim." }, scores: { A: 3, B: 2, C: 1 } },
                { text: "İş yerinde bir proje ters gitti. Ne yaparsınız?", options: { A: "Nerede hata yapıldığını bulmak ve sorunu çözmek için ekibi toplarım.", B: "Olayın yarattığı hayal kırıklığını ve stresi atmak için iş çıkışı arkadaşlarımla buluşurum.", C: "Suçu başkasına atmaya çalışır veya projenin o kısmıyla benim ilgilenmediğimi söylerim." }, scores: { A: 3, B: 2, C: 1 } },
                { text: "\"Stres\" kelimesi sizin için ne ifade ediyor?", options: { A: "Çözülmesi gereken bir problem.", B: "Başa çıkılması gereken zor bir duygu.", C: "Kaçınılması gereken bir durum." }, scores: { A: 3, B: 2, C: 1 } },
                { text: "Bir sunum yapmanız gerekiyor ve topluluk önünde konuşmaktan korkuyorsunuz. Nasıl hazırlanırsınız?", options: { A: "Sunumuma çok iyi çalışır, defalarca prova yapar ve olası soruları tahmin etmeye çalışırım.", B: "Heyecanımı yatıştırmak için nefes egzersizleri yapar veya sakinleştirici müzikler dinlerim.", C: "Sunumu son ana kadar erteler, hatta hasta olduğumu söyleyip gitmemeyi bile düşünebilirim." }, scores: { A: 3, B: 2, C: 1 } },
                { text: "Yakın bir ilişkinizde sorun yaşadığınızda ne yaparsınız?", options: { A: "Sorunu konuşmak ve bir çözüm bulmak için karşımdaki kişiyle bir araya gelirim.", B: "Üzüntümü ve öfkemi bir günlüğe yazarak veya spor yaparak atmaya çalışırım.", C: "O kişiden bir süre uzak durur, telefonlarına çıkmam." }, scores: { A: 3, B: 2, C: 1 } },
                { text: "Stresli olduğunuzda yeme alışkanlıklarınız nasıl değişir?", options: { A: "Pek değişmez, sağlıklı beslenmeye özen gösteririm.", B: "Beni rahatlatan, genellikle sağlıksız yiyeceklere (çikolata, cips) yönelirim.", C: "İştahım tamamen kesilir veya ne yediğimin farkında olmadan aşırı yerim." }, scores: { A: 3, B: 2, C: 1 } },
                { text: "Sizin için en etkili rahatlama yöntemi nedir?", options: { A: "Yapılacaklar listemdeki bir maddeyi tamamlamak.", B: "Sevdiğim biriyle sohbet etmek.", C: "Sevdiğim bir dizinin yeni bölümünü izlemek." }, scores: { A: 3, B: 2, C: 1 } }
            ],
            results: {
                high: { title: "Sorun Çözücü Mühendis", content: "Tebrikler! Siz, stresi bir düşman olarak değil, çözülmesi gereken bir mühendislik problemi olarak görüyorsunuz. Bir sorunla karşılaştığınızda, duygusal olarak paniğe kapılmak veya ondan kaçmak yerine, hemen alet çantanızı çıkarır ve \"Bu sorunu nasıl çözebilirim?\" diye düşünürsünüz." },
                medium: { title: "Duygusal İlk Yardımcı", content: "Stresli bir durumla karşılaştığınızda, sizin ilk hedefiniz sorunun kendisini çözmek değil, o sorunun yarattığı kötü duyguları yatıştırmaktır. Bir arkadaşınızı arayıp dertleşmek, yürüyüşe çıkmak gibi yöntemler kullanırsınız. Ancak, sadece duyguyu yatıştırıp sorunun kaynağına dokunmazsanız, aynı yaranın sürekli kanamasına neden olursunuz." },
                low: { title: "Devekuşu Stratejisti", content: "Stres kapınızı çaldığında, sizin ilk tepkiniz kapıyı açmak değil, kafanızı kuma gömmek oluyor. Sorunu görmezden gelmek, ondan kaçmak veya dikkat dağıtıcı şeylerle kendinizi uyuşturmak sizin en iyi bildiğiniz savunma sanatı. Kısa vadede işe yarar, ancak sorun çözülmediği için bir kartopu gibi büyüyerek geri döner." }
            }, pointRanges: { high: 24, medium: 17 }
        },
        { 
            id: "kaygi-seviyesi", 
            title: "Kaygı Seviyeniz", 
            description: "Zihnin sakin bir deniz mi, yoksa sürekli alarmda olan bir okyanus mu?", 
            icon: "fa-solid fa-water", 
            questions: [
                { text: "Gelecek hakkında düşündüğünüzde genellikle ne hissedersiniz?", options: { A: "Umut ve heyecan.", B: "Biraz endişe ve belirsizlik.", C: "Korku ve karamsarlık." }, scores: { A: 3, B: 2, C: 1 } },
                { text: "Yeni bir ortama girdiğinizde veya yeni insanlarla tanıştığınızda ne hissedersiniz?", options: { A: "Merak ve rahatlık.", B: "Başta biraz gerginlik ama sonra alışırım.", C: "Yoğun bir gerginlik ve \"acaba hakkımda ne düşünüyorlar?\" endişesi." }, scores: { A: 3, B: 2, C: 1 } },
                { text: "Küçük, günlük kararlar (ne giyeceğim, ne yiyeceğim gibi) verirken zorlanır mısınız?", options: { A: "Hayır, genellikle kolayca karar veririm.", B: "Bazen kararsız kalırım.", C: "Evet, yanlış karar verme korkusuyla sık sık zorlanırım." }, scores: { A: 3, B: 2, C: 1 } },
                { text: "Zihninizde olası en kötü senaryoları canlandırdığınız olur mu?", options: { A: "Nadiren.", B: "Bazen, özellikle stresli olduğumda.", C: "Evet, bu benim zihnimin standart çalışma şeklidir." }, scores: { A: 3, B: 2, C: 1 } },
                { text: "Fiziksel olarak sebepsiz yere kalp çarpıntısı, terleme veya mide rahatsızlığı yaşadığınız olur mu?", options: { A: "Hayır, pek olmaz.", B: "Nadiren, genellikle önemli bir olaydan önce.", C: "Evet, sık sık yaşarım." }, scores: { A: 3, B: 2, C: 1 } },
                { text: "Bir işe başlamadan önce, \"Ya başaramazsam?\" düşüncesi aklınıza ne sıklıkla gelir?", options: { A: "Aklıma gelse bile, beni durdurmasına izin vermem.", B: "Sık sık gelir ve motivasyonumu düşürür.", C: "Neredeyse her zaman gelir ve başlamamı engeller." }, scores: { A: 3, B: 2, C: 1 } },
                { text: "Başkalarının sizin hakkınızdaki düşüncelerini ne kadar önemsersiniz?", options: { A: "Sevdiklerimin düşünceleri önemlidir ama herkesi memnun edemeyeceğimi bilirim.", B: "Oldukça önemserim ve genellikle herkes tarafından sevilmek isterim.", C: "Aşırı derecede önemserim. Birinin beni sevmediği düşüncesi bile beni çok üzer." }, scores: { A: 3, B: 2, C: 1 } },
                { text: "Bir hata yaptığınızda, bunu ne kadar süre düşünürsünüz?", options: { A: "Dersimi alır ve yoluma devam ederim.", B: "Birkaç gün aklıma takılır.", C: "Haftalarca, hatta aylarca kendimi suçlarım." }, scores: { A: 3, B: 2, C: 1 } },
                { text: "\"Her şey kontrolüm altında\" hissini ne sıklıkla yaşarsınız?", options: { A: "Genellikle hayatımın kontrolünün bende olduğunu hissederim.", B: "Bazen.", C: "Neredeyse hiç. Hayat kontrol edemediğim olaylarla dolu gibi gelir." }, scores: { A: 3, B: 2, C: 1 } },
                { text: "Rahatlamak ve gevşemek sizin için ne kadar kolay?", options: { A: "Oldukça kolay.", B: "Zaman ve doğru ortam gerekir.", C: "Çok zor. Zihnim bir türlü susmaz." }, scores: { A: 3, B: 2, C: 1 } }
            ],
            results: {
                high: { title: "Sakin Deniz", content: "Sizin zihniniz, fırtınaların pek uğramadığı, sakin ve huzurlu bir deniz gibi. \"Ya olursa?\" sorusu, sizin için bir alarm sireni değil, sadece uzaktan geçen bir geminin düdüğü gibi. Gelecek hakkında aşırı endişelenmez, olayları genellikle olduğu gibi kabul edersiniz." },
                medium: { title: "Hafif Dalgalı Göl", content: "Sizin zihniniz, genellikle sakin ama rüzgar çıktığında (yani bir sunum, bir sınav veya önemli bir görüşme olduğunda) dalgalanan bir göl gibi. Kaygı, hayatınızın tamamını yönetmiyor ama belirli durumlarda ortaya çıkıp performansınızı ve huzurunuzu etkileyebiliyor." },
                low: { title: "Alarmdaki Okyanus", content: "Sizin zihniniz, sürekli fırtına alarmı verilen bir okyanus gibi. Sakin anlar çok nadir ve en ufak bir rüzgar bile dev dalgalar yaratabiliyor. \"Ya olursa?\" sorusu, zihninizde sürekli tekrar eden bir nakarat. Sadece belirli durumlarda değil, genel olarak hayata karşı bir endişe ve gerginlik hali içindesiniz." }
            }, pointRanges: { high: 24, medium: 17 }
        },
        { 
            id: "dusunce-sarmali", 
            title: "Düşünce Sarmalı", 
            description: "Kafanın içinde çok mu fazla vakit geçiriyorsun? Zihin labirentinin bir sakini misin?", 
            icon: "fa-solid fa-infinity", 
            questions: [
                { text: "Geçmişte yaşadığınız utanç verici veya üzücü bir olayı, ne sıklıkla zihninizde tekrar canlandırırsınız?", options: { A: "Nadiren, aklıma gelirse de üzerinde durmam.", B: "Bazen, özellikle moralim bozuk olduğunda.", C: "Sık sık, sanki dün yaşanmış gibi tüm detaylarıyla." }, scores: { A: 3, B: 2, C: 1 } },
                { text: "Önemli bir karar vermeden önce ne yaparsınız?", options: { A: "Seçenekleri mantıklı bir şekilde tartar, bir karar verir ve yoluma devam ederim.", B: "Tüm olası sonuçları, en ince ayrıntısına kadar defalarca düşünür, genellikle karar vermekte zorlanırım.", C: "Genellikle ilk aklıma yatanı yapar veya bir başkasının fikrini sorarım." }, scores: { A: 3, B: 1, C: 2 } },
                { text: "Bir arkadaşınızla yaptığınız bir sohbetten sonra, \"Keşke şunu söyleseydim\" veya \"Neden böyle dedim ki?\" diye düşünür müsünüz?", options: { A: "Hayır, sohbet bittikten sonra biter.", B: "Evet, bazen konuşmayı zihnimde tekrar oynatırım.", C: "Neredeyse her zaman. Her kelimemi analiz eder ve kendimi eleştiririm." }, scores: { A: 3, B: 2, C: 1 } },
                { text: "Uykuya dalmakta zorlanır mısınız? Bunun sebebi genellikle nedir?", options: { A: "Hayır, genellikle kolayca uykuya dalarım.", B: "Bazen zorlanırım, özellikle stresli olduğumda gün içinde olanları düşünürüm.", C: "Evet, zihnim bir türlü kapanmaz. Geçmişi ve geleceği düşünmekten uyuyamam." }, scores: { A: 3, B: 2, C: 1 } },
                { text: "Birisi size \"Biraz fazla düşünüyorsun\" der mi?", options: { A: "Hayır, hiç duymadım.", B: "Evet, birkaç kez duydum.", C: "Evet, bu benim en sık duyduğum cümledir." }, scores: { A: 3, B: 2, C: 1 } },
                { text: "Basit bir işi yaparken (bulaşık yıkamak gibi), zihniniz genellikle nerededir?", options: { A: "Yaptığım iştedir. Suyun sıcaklığını, sabunun kokusunu fark ederim.", B: "Genellikle o gün veya ertesi gün yapmam gerekenleri planlarım.", C: "Genellikle geçmişteki bir sorunu veya gelecekteki bir endişeyi düşünürüm." }, scores: { A: 3, B: 2, C: 1 } },
                { text: "Bir film izlerken veya kitap okurken, aklınızın başka yerlere daldığı olur mu?", options: { A: "Nadiren, genellikle yaptığım şeye odaklanırım.", B: "Bazen olur, ama tekrar odaklanabilirim.", C: "Evet, sık sık olur. Aynı paragrafı defalarca okuduğumu fark ederim." }, scores: { A: 3, B: 2, C: 1 } },
                { text: "Bir sorunu çözmek için ne kadar düşünürsünüz?", options: { A: "Çözüm bulana kadar düşünür, sonra düşünmeyi bırakırım.", B: "Çözüm bulduktan sonra bile, \"Acaba daha iyi bir çözüm var mıydı?\" diye düşünmeye devam ederim.", C: "O kadar çok düşünürüm ki, sonunda hiçbir şey yapamaz hale gelirim." }, scores: { A: 3, B: 2, C: 1 } },
                { text: "Zihninizdeki \"ses\" genellikle size ne söyler?", options: { A: "Genellikle destekleyici ve sakindir.", B: "Genellikle eleştirel ve sorgulayıcıdır.", C: "Genellikle endişeli ve panik halindedir." }, scores: { A: 3, B: 2, C: 1 } },
                { text: "\"Düşünmeyi bırakabilmeyi\" ne kadar çok istersiniz?", options: { A: "Pek istemem, düşünmek benim için bir araçtır.", B: "Bazen, özellikle yorulduğumda.", C: "Her şeyden çok!" }, scores: { A: 3, B: 2, C: 1 } }
            ],
            results: {
                high: { title: "Anı Yaşayan Zen Ustası", content: "Tebrikler! Sizin zihniniz, geçmişin pişmanlıkları veya geleceğin kaygılarıyla dolu bir depo değil, şimdiki anın yaşandığı ferah ve aydınlık bir oda gibi. Bir olay yaşandığında, onu tekrar tekrar zihninizde canlandırıp kendinizi yıpratmazsınız." },
                medium: { title: "Nostalji Yolcusu", content: "Sizin bir zaman makineniz var ve genellikle geçmişe seyahat etmeyi seviyorsunuz. Özellikle de utandığınız, pişman olduğunuz veya \"keşke şöyle yapsaydım\" dediğiniz anılara... Düşünce sarmalına girip çıkıyorsunuz ama neyse ki orada kalıcı olarak yaşamıyorsunuz." },
                low: { title: "Zihin Labirenti Sakini", content: "Sizin zihniniz, çıkış kapısı olmayan bir labirent gibi. Sürekli aynı koridorlarda (düşüncelerde) dönüp duruyorsunuz. Geçmişteki bir olayı veya gelecekteki bir olasılığı o kadar çok analiz edersiniz ki, sonunda hareket edemez hale gelirsiniz. Bu, \"analiz felci\" olarak bilinir." }
            }, pointRanges: { high: 24, medium: 17 }
        },
        { 
            id: "hayat-denge", 
            title: "Hayat-Denge Tekerleği", 
            description: "Yaşamının hangi alanı daha çok ilgi istiyor? Tekerleğin pürüzsüz mü dönüyor, yoksa zıplıyor mu?", 
            icon: "fa-solid fa-dharmachakra", 
            questions: [
                { text: "Geçen ayki zamanınızı düşündüğünüzde, en çok hangi alana vakit ayırdınız?", options: { A: "İş / Kariyer.", B: "Aile / İlişki.", C: "Zamanım birçok farklı alan arasında oldukça dengeli dağıldı." }, scores: { C: 3, B: 2, A: 1 } },
                { text: "\"Eğlence ve Hobiler\" için kendinize en son ne zaman \"gerçekten\" zaman ayırdınız?", options: { A: "Bu hafta içinde.", B: "Bu ay içinde.", C: "Hatırlamıyorum bile." }, scores: { A: 3, B: 2, C: 1 } },
                { text: "Fiziksel sağlığınız (beslenme, spor, uyku) konusunda kendinize 10 üzerinden kaç verirsiniz?", options: { A: "8-10 arası.", B: "5-7 arası.", C: "1-4 arası." }, scores: { A: 3, B: 2, C: 1 } },
                { text: "Arkadaşlarınızla ve sosyal çevrenizle olan ilişkinizi nasıl tanımlarsınız?", options: { A: "Güçlü ve besleyici. Düzenli olarak görüşürüz.", B: "İyi ama ihmal edilmiş. \"Bir ara mutlaka görüşelim\" deriz ama o ara pek gelmez.", C: "Zayıf. Pek sosyal bir hayatım olduğu söylenemez." }, scores: { A: 3, B: 2, C: 1 } },
                { text: "Kişisel gelişiminize (kitap okumak, yeni bir şey öğrenmek) ne kadar yatırım yapıyorsunuz?", options: { A: "Bu benim için bir önceliktir ve düzenli olarak zaman ayırırım.", B: "Aklıma geldikçe veya fırsat buldukça.", C: "Hiç zamanım veya enerjim olmuyor." }, scores: { A: 3, B: 2, C: 1 } },
                { text: "Mali durumunuzu (bütçe, birikim) yönetme konusunda ne kadar başarılısınız?", options: { A: "Oldukça başarılıyım, bir planım var ve ona uyuyorum.", B: "İdare ediyorum ama daha iyi olabilirdi.", C: "Tam bir kaos. Nereye ne kadar harcadığımı pek bilmem." }, scores: { A: 3, B: 2, C: 1 } },
                { text: "Ruhsal ve zihinsel sağlığınız için bilinçli olarak bir şeyler yapıyor musunuz? (meditasyon, doğada vakit geçirme vb.)", options: { A: "Evet, bu benim rutinimin bir parçası.", B: "Bazen yaparım ama düzenli değil.", C: "Hayır, bu tür şeylere pek inanmam veya vaktim olmaz." }, scores: { A: 3, B: 2, C: 1 } },
                { text: "Hayatınızın genelinden ne kadar memnunsunuz?", options: { A: "Çok memnunum, hayatım anlamlı ve tatmin edici.", B: "Memnunum ama bazı eksiklikler var.", C: "Pek memnun değilim, bir şeylerin değişmesi gerektiğini hissediyorum." }, scores: { A: 3, B: 2, C: 1 } },
                { text: "Bir tekerlek düşünün ve hayatınızın her bir alanı (iş, aile, sağlık vb.) bu tekerleğin bir çubuğu olsun. Tekerleğiniz ne kadar pürüzsüz dönerdi?", options: { A: "Neredeyse mükemmel bir daire gibi, pürüzsüzce dönerdi.", B: "Biraz zıplayarak, sarsıntılı bir şekilde dönerdi.", C: "Dönemezdi, çünkü bazı çubuklar çok kısa." }, scores: { A: 3, B: 2, C: 1 } },
                { text: "En çok ihmal ettiğinizi düşündüğünüz alan hangisi?", options: { A: "Kendim (kişisel bakım, eğlence, hobiler).", B: "İlişkilerim (partner, aile, arkadaşlar).", C: "Kariyerim veya finansal geleceğim." }, scores: { A: 3, B: 2, C: 1 } }
            ],
            results: {
                high: { title: "Mükemmel Denge Çarkı", content: "Tebrikler! Siz, hayatın farklı alanlarını birbiriyle uyum içinde yöneten bir denge ustasısınız. Sizin hayat tekerleğiniz, pürüzsüz bir şekilde dönen, neredeyse mükemmel bir daire. İşinize, ailenize, arkadaşlarınıza, sağlığınıza ve kişisel gelişiminize gereken önemi ve zamanı ayırmayı başarıyorsunuz." },
                medium: { title: "Eliptik Tekerlek", content: "Sizin hayat tekerleğiniz tam bir daire değil, daha çok bir yumurtaya veya elipse benziyor. Bazı alanlar (genellikle kariyer ve aile) oldukça gelişmişken, diğer alanlar (genellikle kişisel bakım, eğlence) daha basık ve ihmal edilmiş durumda. Bu, hayat yolculuğunuzun sarsıntılı bir şekilde gitmesine neden oluyor." },
                low: { title: "Tek Tekerlekli Bisiklet", content: "Hayatınız, tek bir tekerlek üzerinde ilerlemeye çalışan bir sirk bisikleti gibi. Muhtemelen o tek tekerlekte (kariyer veya aile) inanılmaz derecede iyisiniz ve bütün enerjinizi oraya yatırıyorsunuz. Ama diğer alanlar (sağlık, arkadaşlar, eğlence) neredeyse tamamen ihmal edilmiş durumda. O tek tekerlek patladığında, tüm sistem çöker." }
            }, pointRanges: { high: 24, medium: 17 }
        }
    ]
};


export default zihinselSaglikData;
