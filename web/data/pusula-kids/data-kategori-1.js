// KATEGORİ: MİZAÇ VE DUYGU DÜNYASI
const kategoriData = {
    title: "MİZAÇ VE DUYGU DÜNYASI",
    description: "Bu kategori, çocuğunuzun doğuştan getirdiği, onun \"fabrika ayarları\" olarak da düşünebileceğimiz mizaç yapısını ve duygularını nasıl deneyimleyip ifade ettiğini anlamanıza yardımcı olacaktır.",
    icon: "fa-solid fa-heart",
    scales: [
        {
                "id": "mizac-tipi-olcegi",
                "title": "Mizaç Tipi Ölçeği",
                "description": "Hangi \"Hava\"da Bir Çocuğunuz Var?",
                "icon": "fa-solid fa-chart-line",
                "questions": [
                        {
                                "text": "Yeni bir ortama (örneğin bir arkadaşınızın evi, yeni bir park) girdiğinde genellikle nasıl davranır?",
                                "options": {
                                        "A": "Genellikle sakindir, etrafı merakla inceler ve kısa sürede ortama adapte olur.",
                                        "B": "Başta size yapışır veya bir köşeden etrafı gözlemler, ortama alışması zaman alır.",
                                        "C": "Huzursuzlanır, ağlayabilir veya aşırı hareketli davranarak tepkisini gösterir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Günlük rutinleri (yemek, uyku saati) beklenmedik bir şekilde değiştiğinde tepkisi ne olur?",
                                "options": {
                                        "A": "Genellikle esnektir, değişikliğe kolayca uyum sağlar.",
                                        "B": "Biraz huysuzlanır ama durumu açıkladığınızda genellikle kabullenir.",
                                        "C": "Düzeni bozulduğu için çok zorlanır, yoğun tepkiler gösterebilir ve sakinleşmesi uzun sürer."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Genel ruh hali gün içinde nasıldır?",
                                "options": {
                                        "A": "Çoğunlukla neşeli, pozitif ve gülümseyen bir haldedir.",
                                        "B": "Genellikle sakin ve ciddidir, keyifli ve keyifsiz anları dengelidir.",
                                        "C": "Duyguları çok yoğundur; ya kahkahalarla güler ya da yoğun bir şekilde ağlar/öfkelenir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir şey istediğinde ve \"hayır\" cevabını aldığında genellikle ne yapar?",
                                "options": {
                                        "A": "Biraz üzülür ama dikkati kolayca başka bir şeye dağılır.",
                                        "B": "Israr eder, nedenini anlamaya çalışır ama sonunda genellikle durumu kabullenir.",
                                        "C": "Büyük bir öfke nöbeti geçirir ve istediğini yaptırmak için uzun süre uğraşır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Yabancı bir yetişkin onunla konuştuğunda ilk tepkisi nedir?",
                                "options": {
                                        "A": "Genellikle cana yakındır, gülümser veya rahatça cevap verir.",
                                        "B": "Utangaçtır, sizin arkanıza saklanır veya sessiz kalır.",
                                        "C": "Yabancıyı tamamen görmezden gelir veya huzursuz olduğunu belli eder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Fiziksel temas (sarılma, öpme) konusundaki tutumu nasıldır?",
                                "options": {
                                        "A": "Genellikle sarılmayı ve kucaklanmayı sever, sevgi doludur.",
                                        "B": "Sadece kendi istediği zaman ve kendi istediği kişilere karşı temas kurmaktan hoşlanır.",
                                        "C": "Genellikle fiziksel temastan pek hoşlanmaz, geri çekilebilir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Enerji seviyesi gün içinde nasıldır?",
                                "options": {
                                        "A": "Sakin ve dengelidir. Hem hareketli oyunlar oynar hem de sessizce bir aktivite yapabilir.",
                                        "B": "Genellikle sakindir ama bazen ani enerji patlamaları yaşar.",
                                        "C": "Sürekli hareket halindedir, enerjisi hiç bitmiyor gibi görünür."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Uyku ve yemek düzeni nasıldır?",
                                "options": {
                                        "A": "Genellikle düzenlidir. Ne zaman acıkacağı veya uykusunun geleceği bellidir.",
                                        "B": "Genellikle düzenlidir ama küçük değişikliklerden etkilenebilir.",
                                        "C": "Düzensizdir. Bazen çok yer, bazen yemez. Uyku saatleri de değişkendir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir oyunda veya aktivitede zorlandığında ne yapar?",
                                "options": {
                                        "A": "Sakin bir şekilde denemeye devam eder veya sizden yardım ister.",
                                        "B": "Bir süre uğraşır, hayal kırıklığına uğrar ama genellikle pes etmez.",
                                        "C": "Hemen sinirlenir, oyunu bırakır ve yoğun bir öfke gösterebilir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Onu en iyi hangi kelime tanımlar?",
                                "options": {
                                        "A": "Uyumlu",
                                        "B": "Gözlemci",
                                        "C": "Kararlı"
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        }
                ],
                "results": {
                        "high": {
                                "title": "Güneşli Bahçe Çocuğu",
                                "content": "Tebrikler! Sizin evinizde genellikle güneşli ve sakin bir hava hâkim. Çocuğunuz, psikolojide \"Uyumlu (Kolay) Mizaç\" olarak tanımlanan yapıya sahip. Bu, onun yeni durumlara kolayca adapte olabildiği, genellikle pozitif bir ruh halinde olduğu ve temel ihtiyaçlarının (uyku, yemek) bir düzen içinde olduğu anlamına gelir. Onunla hayat genellikle akıcı ve öngörülebilirdir.",
                                "superPowers": [
                                        "Esneklik: Değişen koşullara ve yeni ortamlara kolayca uyum sağlar.",
                                        "Pozitif Ruh Hali: Genellikle mutludur ve etrafına neşe saçar.",
                                        "Öngörülebilirlik: Düzenli rutinleri sayesinde hayatınızı kolaylaştırır."
                                ],
                                "developmentAreas": [
                                        "Kolaylığı Kanıksamayın: Uyumlu mizacı, onun ihtiyaçlarının olmadığı anlamına gelmez. Bazen sırf sizi üzmemek veya ortamın düzenini bozmamak için kendi isteklerini dile getirmeyebilir. Onun da duygularını ve düşüncelerini sormayı ihmal etmeyin.",
                                        "Sınırları Öğretin: Her şeye kolayca \"evet\" deme eğilimi, ileride kendi sınırlarını korumakta zorlanmasına neden olabilir. Ona nazikçe \"hayır\" demenin de normal ve sağlıklı olduğunu öğretin."
                                ],
                                "actionStep": "Bu hafta, bir karar anında (parka mı gidilsin, evde mi oynansın gibi), her zamanki uyumlu cevabını beklemeden, \"Peki, sen gerçekten ne yapmak istiyorsun?\" diye sorun ve onun tercihine öncelik verin."
                        },
                        "medium": {
                                "title": "Gözlemci Kâşif",
                                "content": "Sizin çocuğunuz, yeni bir dünyaya adım atmadan önce kapı aralığından dikkatle etrafı süzen bir kâşif gibi. Bu mizaç, \"Yavaş Alışan (Slow-to-warm-up)\" olarak adlandırılır. O, bir partiye dalarak girmek yerine, önce kenarda durup kimin ne yaptığını gözlemler. Bu bir utangaçlık veya sosyal kaygıdan çok, dünyayı güvenli bir mesafeden analiz etme ihtiyacıdır. Güvende hissettiğinde ise o kabuğundan yavaşça çıkar ve keşfe başlar.",
                                "superPowers": [
                                        "Derin Gözlem Yeteneği: Başkalarının kaçırdığı detayları fark eder.",
                                        "Düşünceli Olma: Tepki vermeden önce düşünür, bu da onu daha az dürtüsel yapar.",
                                        "Sadakat: Güvenini bir kez kazandığınızda, çok derin ve sadık bağlar kurar."
                                ],
                                "developmentAreas": [
                                        "Asla İtmeyin: Onu yeni bir duruma \"atmak\", yapabileceğiniz en büyük hatadır. Bu, onun kabuğuna daha da kapanmasına neden olur. Her zaman onun sizin \"güvenli üssünüz\" olmanıza izin verin.",
                                        "Öngörülebilirlik Sağlayın: Gideceğiniz yer veya yapacağınız aktivite hakkında ona önceden bilgi vermek, zihnini bu duruma hazırlamasını sağlar. \"Yarın parka gideceğiz, orada başka çocuklar da olacak\" gibi açıklamalar sihirli bir etki yaratır."
                                ],
                                "actionStep": "Bir sonraki misafirliğinizden veya yeni bir ortama girmeden önce, oraya gitmeden çocuğunuza ne olacağını basitçe anlatın. Hazırlıklı olmak, onun kaygısını azaltacak ve adaptasyonunu hızlandıracaktır."
                        },
                        "low": {
                                "title": "Kasırga Yürekli Çocuk",
                                "content": "Sizin evinizde hayat asla sıkıcı değildir! Çocuğunuz, duygularını yoğun yaşayan, istekleri konusunda net ve enerjisi yüksek bir yapıya sahip. Bu mizaç, \"Zor (Spirited)\" veya \"Kararlı\" olarak tanımlanır. \"İnatçılık\" olarak gördüğünüz şey, aslında inanılmaz bir kararlılık ve irade gücüdür. \"Huysuzluk\" olarak gördüğünüz şey ise dünyayı derinden hisseden bir hassasiyettir. Hata sizde değil, sadece elinizde standart bir arabanın değil, bir Formula 1 aracının kullanım kılavuzu var.",
                                "superPowers": [
                                        "Kararlılık ve Azim: Bir şeyi kafasına koyduğunda, onu başarma olasılığı çok yüksektir. Bu, gelecekteki liderlik potansiyelinin bir işaretidir.",
                                        "Tutku: Hayatı derinden ve tutkuyla yaşar.",
                                        "Dürüstlük: Ne hissettiğini veya ne istediğini bilir ve bunu net bir şekilde belli eder."
                                ],
                                "developmentAreas": [
                                        "Etiketleri Değiştirin: \"İnatçı\" yerine \"Kararlı\" demeyi deneyin. Kullandığınız kelimeler, ona olan bakış açınızı ve yaklaşımınızı tamamen değiştirir.",
                                        "Enerjisini Yönlendirin: Bir kasırgayı durduramazsınız ama ona yön verebilirsiniz. Yüksek enerjisini, onu yoracak fiziksel aktivitelere (park, spor) yönlendirin. Kararlılığını, ona kontrol edebileceği alanlarda seçenekler sunarak onurlandırın (\"Kırmızı kazağı mı, mavi kazağı mı giymek istersin?\")."
                                ],
                                "actionStep": "Bu hafta, çocuğunuzun \"inatçılık\" yaptığı ilk anda durun ve kendinize şunu sorun: \"Bu davranışın arkasındaki pozitif niyet veya ihtiyaç ne?\" Belki de sadece kontrolün kendisinde olduğunu hissetmek istiyordur."
                        }
                },
                "pointRanges": {
                        "high": 24.0,
                        "medium": 18.0
                }
        },
        {
                "id": "duygu-yonetimi-olcegi",
                "title": "Duygu Yönetimi Ölçeği",
                "description": "Fırtınalarla Nasıl Başa Çıkıyor?",
                "icon": "fa-solid fa-chart-line",
                "questions": [
                        {
                                "text": "Yapmaya çalıştığı bir şey (örneğin bir kule) yıkıldığında genellikle ne yapar?",
                                "options": {
                                        "A": "Biraz hayal kırıklığı yaşar ama sakin kalır, tekrar dener veya başka bir oyuna geçer.",
                                        "B": "Çok sinirlenir, ağlayabilir veya \"Yapamıyorum!\" diye bağırabilir ama teselli edildiğinde sakinleşir.",
                                        "C": "Büyük bir öfke nöbeti geçirir, elindekileri fırlatabilir ve uzun süre sakinleşmeyi reddeder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Parktan eve dönme zamanı geldiğinde tepkisi ne olur?",
                                "options": {
                                        "A": "\"Biraz daha\" diye ısrar etse de, durumu açıkladığınızda genellikle ikna olur ve sakince ayrılır.",
                                        "B": "Yoğun bir şekilde ağlar, sızlanır ve gitmek istemediğini söyler ama sonunda ikna olur.",
                                        "C": "Kendini yerlere atabilir, size vurabilir ve parktan ayrılmak büyük bir krize dönüşür."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir arkadaşı elindeki oyuncağı aldığında ilk tepkisi nedir?",
                                "options": {
                                        "A": "\"O benim!\" diyerek oyuncağını geri ister veya bir yetişkinden yardım ister.",
                                        "B": "Hemen ağlamaya başlar ve oyuncağını geri alması için sizin müdahale etmenizi bekler.",
                                        "C": "O da arkadaşına vurur, iter veya elindeki başka bir şeyi kapar."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Fiziksel olarak hafif bir acı çektiğinde (düşüp dizini sıyırdığında) nasıl tepki verir?",
                                "options": {
                                        "A": "Ağlar, gelip size sarılır ve kısa bir süre sonra teselli olup oyununa geri döner.",
                                        "B": "Çok şiddetli ağlar ve acının \"hiç geçmeyeceğini\" düşünür, sakinleşmesi zaman alır.",
                                        "C": "Çığlık atarak ağlar, o an kimsenin ona dokunmasına veya yardım etmesine izin vermeyebilir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Çok istediği bir şeyi (örneğin marketteki bir çikolatayı) almadığınızda ne yapar?",
                                "options": {
                                        "A": "Üzüldüğünü belli eder, biraz mızmızlanır ama durumu kabullenir.",
                                        "B": "Uzun süre ağlar ve pazarlık yapmaya çalışır.",
                                        "C": "Herkesin içinde büyük bir tepki gösterir, kendini yerlere atabilir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Yorgun veya aç olduğunda duygusal durumu nasıl olur?",
                                "options": {
                                        "A": "Biraz daha hassas olur ama genel olarak durumu idare edilebilir.",
                                        "B": "Çok daha huysuz ve alıngan olur, her şeye ağlayabilir.",
                                        "C": "Tamamen kontrolden çıkar, en küçük bir şey bile büyük bir krize neden olabilir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir oyunu kaybettiğinde tepkisi ne olur?",
                                "options": {
                                        "A": "Üzüldüğünü belli eder ama rakibini tebrik edebilir ve tekrar oynamak ister.",
                                        "B": "Ağlar, oyunu bozar veya hile yapmaya çalışır.",
                                        "C": "Çok öfkelenir, \"Senin yüzünden oldu!\" gibi suçlamalarda bulunur."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Korktuğu bir durumda (örneğin karanlık bir oda) ne yapar?",
                                "options": {
                                        "A": "Korkusunu dile getirir ve elinizi tutmak gibi bir güvence arar.",
                                        "B": "Yoğun bir şekilde ağlar ve o durumdan kaçmak için her şeyi yapar.",
                                        "C": "Donakalır, çığlık atar ve uzun süre teskin edilemez."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Siz ona kızdığınızda veya sesinizi yükselttiğinizde nasıl tepki verir?",
                                "options": {
                                        "A": "Üzülür, neden kızdığınızı anlamaya çalışır ve kendini affettirmek ister.",
                                        "B": "Hemen ağlamaya başlar ve \"kötü bir çocuk olduğu\" hissine kapılabilir.",
                                        "C": "O da size bağırarak karşılık verir veya tamamen içine kapanır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir duygu fırtınası yaşadığında, en etkili sakinleşme yöntemi nedir?",
                                "options": {
                                        "A": "Konuşmak ve ona sarılmak genellikle yeterlidir.",
                                        "B": "Dikkatini başka bir yöne çekmek (sevdiği bir oyuncak veya şarkı gibi) işe yarar.",
                                        "C": "Yalnız kalmasına veya fiziksel olarak enerjisini atmasına izin vermek gerekir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        }
                ],
                "results": {
                        "high": {
                                "title": "Duygu Dalgıcısı",
                                "content": "Çocuğunuz, duygusal okyanusun dalgalarında nasıl sörf yapacağını öğrenmeye başlamış bir dalgıç gibi. Zorlayıcı bir duygu (dalga) geldiğinde, onun altında ezilmek yerine, onunla birlikte yüzmeyi ve nefesini ayarlamayı başarıyor. Bu, duygularını sağlıklı bir şekilde tanıma ve ifade etme becerisinin geliştiğini gösterir. Siz de ona bu süreçte harika bir \"Duygu Koçu\" 1 olmuşsunuz."
                        },
                        "medium": {
                                "title": "Hava Durumu Değişken Çocuk",
                                "content": "Çocuğunuzun duygu dünyası, bazen güneşli ve sakin, bazen ise aniden fırtınaların koptuğu değişken bir hava durumu gibi. Duygularını yönetme becerisi gelişiyor, ancak özellikle yorgun, aç veya hayal kırıklığına uğramış olduğunda, bu fırtınalar daha sık ve şiddetli olabiliyor. O, duygularıyla ne yapacağını henüz tam olarak bilmiyor ve bu fırtınalar koptuğunda sizin rehberliğinize ve sakin limanınıza ihtiyaç duyuyor.",
                                "superPowers": [
                                                        "Bu alanda gelişim gösteriyor.",
                                                        "Potansiyeli var ve doğru destekle ilerleyebilir.",
                                                        "Çaba gösteriyor ve öğrenmeye açık."
                                ],
                                "developmentAreas": [
                                                        "Sabırlı olun, bu beceri zaman içinde gelişecek.",
                                                        "Pratik yapması için fırsatlar yaratın."
                                ],
                                "actionStep": "Bu hafta, çocuğunuzla bu alanda birlikte pratik yapın. Küçük adımlarla ilerleme sağlayabilirsiniz."},
                        "low": {
                                "title": "Duygu Volkanı",
                                "content": "Çocuğunuz, duygularını bir volkan gibi, aniden ve çok büyük bir güçle püskürterek yaşıyor. İçeride biriken basınç (hayal kırıklığı, öfke, korku), en küçük bir sarsıntıyla bile patlamasına neden olabiliyor. Bu durum, onun \"kötü\" veya \"şımarık\" bir çocuk olduğu anlamına gelmez; sadece duygularını düzenleme becerisinin henüz çok başlangıç seviyesinde olduğunu ve bu yoğun duygularla nasıl başa çıkacağını bilmediğini gösterir. O, volkanın içindeki lavların esiri olmuş durumda."
                        }
                },
                "pointRanges": {
                        "high": 24.0,
                        "medium": 18.0
                }
        },
        {
                "id": "empati-tohumlari-olcegi",
                "title": "Empati Tohumları Ölçeği",
                "description": "Başkalarının Duygularını Fark Ediyor mu?",
                "icon": "fa-solid fa-chart-line",
                "questions": [
                        {
                                "text": "Siz üzgün olduğunuzda veya ağladığınızda genellikle ne yapar?",
                                "options": {
                                        "A": "Yanınıza gelir, sarılır, \"Neyin var?\" diye sorar veya sizi teselli etmeye çalışır.",
                                        "B": "Durup size bakar, ne olduğunu anlamaya çalışır ama genellikle bir şey yapmaz.",
                                        "C": "Genellikle fark etmez veya fark etse bile kendi oyununa devam eder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Parkta başka bir çocuğun düştüğünü ve ağladığını gördüğünde tepkisi ne olur?",
                                "options": {
                                        "A": "Oyununu bırakır, o çocuğa bakar ve endişelendiğini belli eder.",
                                        "B": "Durup bir süre bakar, sonra kendi oyununa geri döner.",
                                        "C": "Hiç fark etmemiş gibi oyununa devam eder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Okuduğunuz bir hikayedeki bir karakter üzüldüğünde ne yapar?",
                                "options": {
                                        "A": "Yüz ifadesi değişir, \"Neden üzülmüş?\" gibi sorular sorar.",
                                        "B": "Dikkatle dinler ama pek bir duygusal tepki vermez.",
                                        "C": "Sıkılır ve hikayenin başka bir bölümüne geçmek ister."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Siz kahkahalarla güldüğünüzde veya çok neşeli olduğunuzda o ne yapar?",
                                "options": {
                                        "A": "O da sizinle birlikte güler ve neşenize ortak olur.",
                                        "B": "Neden güldüğünüzü anlamak için size bakar, gülümseyebilir.",
                                        "C": "Kendi havasındadır, sizin neşenizi pek fark etmeyebilir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir arkadaşı \"O oyuncağı istemiyorum\" diye surat astığında nasıl davranır?",
                                "options": {
                                        "A": "Arkadaşının mutsuz olduğunu anlar ve başka bir oyuncak teklif eder veya onu oyuna çekmeye çalışır.",
                                        "B": "Arkadaşının neden öyle davrandığını anlamaz ve kendi oynamaya devam eder.",
                                        "C": "O da surat asar veya o oyuncağı zorla vermeye çalışır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Kazara size veya bir arkadaşına çarptığında ve canını acıttığında ne yapar?",
                                "options": {
                                        "A": "Durur, \"özür dilerim\" der ve canınızın yanıp yanmadığını kontrol eder.",
                                        "B": "Duraksar ve ne yapacağını bilemez bir şekilde size bakar.",
                                        "C": "Hiçbir şey olmamış gibi oyununa devam eder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Aileden biri hasta olduğunda ve yattığında davranışları değişir mi?",
                                "options": {
                                        "A": "Evet, daha sessiz olmaya çalışır, hasta kişinin yanına gelip ona şefkat gösterebilir.",
                                        "B": "Durumun farkındadır ama davranışlarında belirgin bir değişiklik olmaz.",
                                        "C": "Hayır, aynı hareketli ve gürültülü davranışlarına devam eder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir hayvanın (örneğin bir kuşun) incinmiş olduğunu görse ne yapar?",
                                "options": {
                                        "A": "Üzülür ve hayvana yardım etmek için ne yapabileceğini size sorar.",
                                        "B": "Merakla bakar ama pek bir duygusal tepki vermez.",
                                        "C": "Hayvanı görmezden gelir veya onu bir oyun nesnesi olarak görebilir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Birine hediye verdiğinde, o kişinin yüzündeki mutluluğu fark eder mi?",
                                "options": {
                                        "A": "Evet, karşısındakinin sevindiğini görmekten büyük keyif alır.",
                                        "B": "Fark eder ama asıl odak noktası hediyenin kendisidir.",
                                        "C": "Pek fark etmez, hediyeyi verip hemen başka bir şeye odaklanır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Sizinle konuşurken, ses tonunuzdaki değişiklikleri (kızgın, üzgün) anlar mı?",
                                "options": {
                                        "A": "Evet, ses tonumdaki en ufak bir değişiklikten bile modumu hemen anlar.",
                                        "B": "Sadece çok belirgin olduğunda (bağırdığımda) anlar.",
                                        "C": "Hayır, genellikle sadece söylediğim kelimelere odaklanır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        }
                ],
                "results": {
                        "high": {
                                "title": "Kalp Okuyucu",
                                "content": "Çocuğunuzun, başkalarının duygusal sinyallerini algılayan hassas bir radarı var. Başka birinin üzüntüsünü, sevincini veya öfkesini fark etme ve buna şefkatle karşılık verme potansiyeli taşıyor. Bu, \"Empati\" becerisinin ilk ve en değerli tohumlarının filizlendiğini gösterir. Bu yetenek, onun gelecekte derin ve anlamlı sosyal ilişkiler kurmasının temelini oluşturacaktır."
                        },
                        "medium": {
                                "title": "Meraklı Gözlemci",
                                "content": "Çocuğunuz, etrafındaki duygusal dünyayı fark ediyor ama henüz bu karmaşık haritayı tam olarak okuyamıyor. Başka birinin ağladığını görür, durup bakar, ne olduğunu anlamaya çalışır ama ne yapması gerektiğini bilemez. Empati potansiyeli var, ancak bu potansiyelin bir rehbere, bir **\"Duygu Tercümanı\"**na 4 ihtiyacı var."
                        },
                        "low": {
                                "title": "\"Ben\" Evreninin Kaptanı",
                                "content": "Endişelenmeyin, bu son derece normal! 3-6 yaş dönemindeki çocuklar, ünlü psikolog Jean Piaget'nin tanımladığı gibi \"Benmerkezci\" bir düşünce yapısına sahiptir. Bu, onların bencil veya kalpsiz olduğu anlamına gelmez; sadece dünyayı tamamen kendi perspektiflerinden gördükleri ve başka birinin farklı bir bakış açısına veya duyguya sahip olabileceğini henüz tam olarak kavrayamadıkları anlamına gelir. O, şu an kendi evreninin kaptanı ve keşfetmesi gereken ilk ve en önemli kıta, kendisidir."
                        }
                },
                "pointRanges": {
                        "high": 24.0,
                        "medium": 18.0
                }
        },
        {
                "id": "durtu-kontrolu-olcegi",
                "title": "Dürtü Kontrolü Ölçeği",
                "description": "\"Bekle\" Kelimesiyle Arası Nasıl?",
                "icon": "fa-solid fa-chart-line",
                "questions": [
                        {
                                "text": "Fırından yeni çıkmış sıcak bir keki yemek için soğumasını beklemesi gerektiğinde ne yapar?",
                                "options": {
                                        "A": "Biraz sızlansa da, beklemesi gerektiğini anlar ve sabreder.",
                                        "B": "Sürekli \"Soğudu mu?\" diye sorar, kekin etrafında döner ve beklemekte çok zorlanır.",
                                        "C": "Siz görmediğiniz anda parmağını batırmaya veya bir parça koparmaya çalışır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Parktaki salıncakta sıra beklerken genellikle nasıl davranır?",
                                "options": {
                                        "A": "Sırasını sakince bekler.",
                                        "B": "Sabırsızlanır, öndekileri itebilir veya sürekli \"Sıra bende!\" diye bağırabilir.",
                                        "C": "Sıra beklemeyi reddeder ve başka bir oyuncağa gider veya ağlamaya başlar."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "İki yetişkin konuşurken, söze karışmaması gerektiğini söylediğinizde ne yapar?",
                                "options": {
                                        "A": "Genellikle bekleyebilir, sözünüzü bitirmenizi bekler.",
                                        "B": "Sürekli \"Anne, anne!\" diyerek veya çekiştirerek konuşmanızı böler.",
                                        "C": "Hiç beklemez, direkt olarak araya girer."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Ona bir hediye aldığınızda ve \"Akşam baban gelince açacağız\" dediğinizde tepkisi ne olur?",
                                "options": {
                                        "A": "Heyecanlanır ama genellikle akşama kadar bekleyebilir.",
                                        "B": "Paketi elinden düşürmez, sürekli açmak için pazarlık yapar.",
                                        "C": "Sizden gizli paketi yırtmaya veya açmaya çalışır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir markette yürürken, etraftaki ürünlere dokunmaması gerektiğini söylediğinizde ne yapar?",
                                "options": {
                                        "A": "Kurala genellikle uyar.",
                                        "B": "Sürekli bir şeylere dokunma eğilimindedir ve sık sık uyarmanız gerekir.",
                                        "C": "Uyarınıza rağmen gördüğü her şeye dokunur veya eline alır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir oyun oynarken (örneğin masa oyunu), sırasını bekleyebilir mi?",
                                "options": {
                                        "A": "Evet, oyunun kuralı olduğunu bilir ve sırasını bekler.",
                                        "B": "Beklemekte zorlanır ve \"Hadi sıra bana gelsin\" diye sabırsızlanır.",
                                        "C": "Genellikle başkasının sırası geldiğinde de oynamaya çalışır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Siz telefonda konuşurken acil olmayan bir şey istemesi gerektiğinde ne yapar?",
                                "options": {
                                        "A": "Yanınıza gelir ve konuşmanızın bitmesini sessizce bekler.",
                                        "B": "Konuştuğunuzu bile bile sürekli bir şeyler sorar veya anlatır.",
                                        "C": "Cevap alana kadar sizi çekiştirir veya bağırır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Sofraya oturulduğunda herkes başlamadan yemeğe başlamaması gerektiğini anlar mı?",
                                "options": {
                                        "A": "Evet, genellikle herkesin oturmasını bekler.",
                                        "B": "Çok açsa hemen başlamak ister ama uyarılınca bekler.",
                                        "C": "Sofraya oturduğu an yemeğe başlar."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir sır verdiğinizde ve \"Bunu kimseye söyleme\" dediğinizde sır tutabilir mi?",
                                "options": {
                                        "A": "Evet, genellikle sır tutmanın ne demek olduğunu anlar.",
                                        "B": "Tutmaya çalışır ama heyecandan birilerine anlatabilir.",
                                        "C": "Sırrı anında ilk gördüğü kişiye anlatır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir bitki tohumu ektiğinizde, onun büyümesini sabırla bekleyebilir mi?",
                                "options": {
                                        "A": "Evet, her gün onu sular ve büyüme sürecini merakla takip eder.",
                                        "B": "Sürekli \"Ne zaman büyüyecek?\" diye sorar.",
                                        "C": "Tohumu topraktan çıkarıp büyüyüp büyümediğini kontrol etmeye çalışabilir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        }
                ],
                "results": {
                        "high": {
                                "title": "Minik Sabır Ustası",
                                "content": "Çocuğunuz, isteklerini erteleyebilme ve anlık dürtülerini kontrol edebilme konusunda yaşına göre oldukça başarılı. Bu, beynin planlama ve karar vermeden sorumlu olan ön bölgesinin (prefrontal korteks) sağlıklı bir şekilde gelişmeye başladığını gösterir. Bu beceri, gelecekteki okul başarısından sosyal ilişkilerine kadar hayatının her alanında ona büyük bir avantaj sağlayacaktır.",
                                "superPowers": [
                                                        "Bu alanda güçlü bir potansiyel gösteriyor.",
                                                        "Yaşına göre ileri düzeyde beceriler sergiliyor.",
                                                        "Doğal bir yeteneği olduğu görülüyor."
                                ],
                                "developmentAreas": [
                                                        "Bu güçlü yönünü daha da geliştirmek için fırsatlar yaratın.",
                                                        "Başarılarını takdir edin ve cesaretlendirin."
                                ],
                                "actionStep": "Bu hafta, çocuğunuzun bu alandaki başarısını kutlayın ve ona bu yeteneğini kullanabileceği yeni fırsatlar sunun."},
                        "medium": {
                                "title": "Sabırsız Stajyer",
                                "content": "Çocuğunuz sabretme okuluna yeni yazılmış bir stajyer gibi. Bazen dersleri başarıyla tamamlıyor, bazen ise dersten tamamen kaçıyor. Dürtülerini kontrol etmesi gerektiğini biliyor ama bu her zaman kolay olmuyor. Özellikle yorgun, aç veya çok heyecanlı olduğunda, \"bekle\" komutu beyninde pek işlemiyor. Bu son derece normal bir gelişim aşamasıdır."
                        },
                        "low": {
                                "title": "\"Şimdi!\" Komutanı",
                                "content": "Çocuğunuzun dünyasında, \"sonra\" diye bir kelimeye pek yer yok. İstekler \"şimdi\" olmalı, ihtiyaçlar \"hemen\" karşılanmalıdır. Bu, onun şımarık veya yaramaz olduğu anlamına gelmez. Bu sadece, beyninin dürtü kontrolünden sorumlu bölümünün hala inşaat halinde olduğunu gösterir. O, frenleri henüz tam tutmayan, son model bir spor araba gibidir. Sizin göreviniz ona fren yapmayı öğretmektir."
                        }
                },
                "pointRanges": {
                        "high": 24.0,
                        "medium": 18.0
                }
        },
        {
                "id": "hassasiyet-radari-olcegi",
                "title": "Hassasiyet Radarı Ölçeği",
                "description": "Dünyayı Ne Kadar Yoğun Hissediyor?",
                "icon": "fa-solid fa-chart-line",
                "questions": [
                        {
                                "text": "Evdeki elektrik süpürgesi, blender gibi yüksek sesli aletler çalıştığında ne yapar?",
                                "options": {
                                        "A": "Genellikle rahatsız olmaz, oyununa devam eder.",
                                        "B": "Sesten hoşlanmadığını belli eder ama durumu idare edebilir.",
                                        "C": "Kulaklarını kapatır, ağlar ve sesten kaçmaya çalışır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Kıyafetlerinin etiketleri, dikişleri veya bazı kumaşların dokusu onu rahatsız eder mi?",
                                "options": {
                                        "A": "Hayır, genellikle ne giydiğini fark etmez.",
                                        "B": "Bazen bazı kıyafetlerden şikayet eder.",
                                        "C": "Evet, bu büyük bir sorundur. Sadece belirli, yumuşak kıyafetleri giymek ister."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Ellerinin kirlenmesi (boya, kum, çamur) konusunda tutumu nasıldır?",
                                "options": {
                                        "A": "Çok sever, kirlenmek onun için oyunun bir parçasıdır.",
                                        "B": "Biraz kirlenir ama bir süre sonra ellerini temizlemek ister.",
                                        "C": "Kirlenmekten nefret eder, en ufak bir kirlenmede hemen ellerini yıkamak ister."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Kalabalık ve gürültülü ortamlar (alışveriş merkezi, doğum günü partisi) onu nasıl etkiler?",
                                "options": {
                                        "A": "Enerjisi artar, kalabalığı ve hareketi sever.",
                                        "B": "Başta keyif alır ama bir süre sonra yorulur ve huysuzlanmaya başlar.",
                                        "C": "Bu tür ortamlardan bunalır, size yapışır veya bir an önce oradan ayrılmak ister."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Yeni bir yemeği denerken, tadından çok dokusuna veya kokusuna mı tepki verir?",
                                "options": {
                                        "A": "Hayır, genellikle tadına bakar ve öyle karar verir.",
                                        "B": "Evet, bazen bir yemeğin dokusu (pütürlü, yapışkan vb.) hoşuna gitmez.",
                                        "C": "Evet, birçok yemeği sırf dokusu veya kokusu yüzünden reddeder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Beklenmedik bir dokunuş veya sarılma karşısında nasıl tepki verir?",
                                "options": {
                                        "A": "Genellikle hoşuna gider.",
                                        "B": "Kendi başlattığı teması tercih eder, beklenmedik dokunuşlardan irkilebilir.",
                                        "C": "Genellikle geri çekilir veya rahatsız olduğunu belli eder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Parlak ışıklar veya doğrudan güneş ışığı onu rahatsız eder mi?",
                                "options": {
                                        "A": "Hayır, pek fark etmez.",
                                        "B": "Gözlerini kısar ama pek şikayet etmez.",
                                        "C": "Evet, parlak ışıklardan çok rahatsız olur ve hemen gözlerini kapatır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Parkta sallanmak veya etrafında dönmek gibi hareketli aktiviteler hakkındaki hisleri nedir?",
                                "options": {
                                        "A": "Çok sever, \"daha hızlı, daha yüksek\" diye bağırır.",
                                        "B": "Sever ama bir süre sonra başı döner ve durmak ister.",
                                        "C": "Bu tür hareketlerden korkar veya midesi bulanır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Başkalarının fark etmediği, uzaktaki bir ses veya odadaki hafif bir koku gibi detayları fark eder mi?",
                                "options": {
                                        "A": "Hayır, genellikle fark etmez.",
                                        "B": "Bazen.",
                                        "C": "Evet, sık sık. \"Bu ne kokusu?\" veya \"O sesi duydun mu?\" gibi sorular sorar."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Zor bir günün ardından sakinleşmek için en çok neye ihtiyaç duyar?",
                                "options": {
                                        "A": "Hareketli bir oyuna veya dışarı çıkmaya.",
                                        "B": "Size sarılmaya ve sakin bir aktiviteye.",
                                        "C": "Loş, sessiz bir odada tek başına kalmaya."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        }
                ],
                "results": {
                        "high": {
                                "title": "Teflon Zırhlı Kâşif",
                                "content": "Çocuğunuzun duyusal sistemi, yapışmaz bir teflon zırh gibi. Dış dünyadan gelen sesler, dokular ve ışıklar ona pek işlemiyor. Bu, onun gürültülü bir doğum günü partisinde de, çamurlu bir parkta da rahatça var olabilen, maceraya atılmaktan korkmayan bir kâşif olmasını sağlar. Duyusal eşiği yüksektir, bu da onu dış etkenlere karşı oldukça dayanıklı kılar.",
                                "superPowers": [
                                                        "Bu alanda güçlü bir potansiyel gösteriyor.",
                                                        "Yaşına göre ileri düzeyde beceriler sergiliyor.",
                                                        "Doğal bir yeteneği olduğu görülüyor."
                                ],
                                "developmentAreas": [
                                                        "Bu güçlü yönünü daha da geliştirmek için fırsatlar yaratın.",
                                                        "Başarılarını takdir edin ve cesaretlendirin."
                                ],
                                "actionStep": "Bu hafta, çocuğunuzun bu alandaki başarısını kutlayın ve ona bu yeteneğini kullanabileceği yeni fırsatlar sunun."},
                        "medium": {
                                "title": "Hassas Antenli Gözlemci",
                                "content": "Çocuğunuzun, dünyadan gelen sinyalleri yakalayan hassas antenleri var. Bazı kıyafetlerin etiketleri onu rahatsız edebilir, kalabalık bir ortam bir süre sonra onu yorabilir. Duyusal olarak hassastır ama bu hassasiyet onun hayatını yönetmez. O, hangi sinyalin önemli, hangisinin önemsiz olduğunu öğrenmeye çalışan bir gözlemcidir.",
                                "superPowers": [
                                                        "Bu alanda gelişim gösteriyor.",
                                                        "Potansiyeli var ve doğru destekle ilerleyebilir.",
                                                        "Çaba gösteriyor ve öğrenmeye açık."
                                ],
                                "developmentAreas": [
                                                        "Sabırlı olun, bu beceri zaman içinde gelişecek.",
                                                        "Pratik yapması için fırsatlar yaratın."
                                ],
                                "actionStep": "Bu hafta, çocuğunuzla bu alanda birlikte pratik yapın. Küçük adımlarla ilerleme sağlayabilirsiniz."},
                        "low": {
                                "title": "Süper Duyarlı Sanatçı",
                                "content": "Çocuğunuz, dünyayı standart bir televizyondan değil, en son teknoloji bir 4K ekrandan, en hassas ses sistemiyle deneyimliyor. Bu durum, psikolojide \"Duyusal İşlemleme Hassasiyeti\" olarak bilinir ve bir kusur değil, bir mizaç özelliğidir. Etiketler kaşındırmaz, adeta \"ısırır\". Sesler sadece yüksek değil, \"acıtıcıdır\". O, dünyayı tüm detaylarıyla, çok daha yoğun ve derin hisseden bir sanatçı ruhuna sahiptir."
                        }
                },
                "pointRanges": {
                        "high": 24.0,
                        "medium": 18.0
                }
        }
]
};

export default kategoriData;
