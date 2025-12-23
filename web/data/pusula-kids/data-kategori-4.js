// KATEGORİ: KARAKTER VE SORUMLULUK BİLİNCİ
const kategoriData = {
    title: "KARAKTER VE SORUMLULUK BİLİNCİ",
    description: "Bu kategori, çocuğunuzun doğru-yanlış kavramlarını nasıl geliştirdiğini, kendi eylemlerinin sonuçlarını anlama, görevlerini üstlenme ve zorluklar karşısında sebat gösterme gibi temel karakter özelliklerinin ilk tohumlarını keşfetmenize yardımcı olur.",
    icon: "fa-solid fa-heart",
    scales: [
        {
                "id": "sorumluluk-bilinci-olcegi",
                "title": "Sorumluluk Bilinci Ölçeği",
                "description": "\"Ben Yaparım!\" Diyor mu?",
                "icon": "fa-solid fa-chart-line",
                "questions": [
                        {
                                "text": "Oyun bittikten sonra oyuncaklarını toplama zamanı geldiğinde genellikle ne yapar?",
                                "options": {
                                        "A": "Hatırlatıldığında veya bir \"toplanma şarkısı\" eşliğinde görevini yerine getirir, işbirliği yapar.",
                                        "B": "Sürekli \"birazdan\", \"sonra\" diyerek erteler ve genellikle sizin yoğun ısrarınız veya yardımınızla toplar.",
                                        "C": "Toplamayı kesinlikle reddeder veya siz toplarken o başka bir oyuna dalar."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Sabahları giyinme süreci nasıl işler?",
                                "options": {
                                        "A": "Kendi kıyafetlerini seçmeye çalışır ve giyinmek için (pantolonunu çekmek gibi) çaba gösterir.",
                                        "B": "Siz giydirirken kollarına veya bacaklarına yardım eder.",
                                        "C": "Genellikle sizin onu tamamen giydirmenizi bekler."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Sofrayı kurarken veya toplarken size yardım etmesini istediğinizde ne yapar?",
                                "options": {
                                        "A": "Peçeteleri koymak, kendi tabağını mutfağa götürmek gibi küçük görevleri yapmaktan keyif alır.",
                                        "B": "Sadece o an canı isterse veya bir ödül karşılığında yardım eder.",
                                        "C": "Bunun sizin göreviniz olduğunu düşünür ve pek ilgilenmez."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Yanlışlıkla bir şeyi döktüğünde (su, süt) ne yapar?",
                                "options": {
                                        "A": "\"Döküldü!\" diyerek size haber verir ve bir bez getirmek gibi temizleme çabasına girer.",
                                        "B": "Size haber verir ve sizin temizlemenizi bekler.",
                                        "C": "Hiçbir şey olmamış gibi oradan uzaklaşır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Dışarıdan eve geldiğinde ayakkabılarını veya montunu çıkarması gerektiğinde nasıl davranır?",
                                "options": {
                                        "A": "Genellikle ayakkabılarını ve montunu çıkarmak için kendi çabalar.",
                                        "B": "Siz söylediğinizde çıkarmaya başlar ama genellikle sizin yardımınızla tamamlar.",
                                        "C": "Çıkarmadan evin içinde koşmaya devam eder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Kendi kendine yemek yeme konusunda tutumu nasıldır?",
                                "options": {
                                        "A": "Bulaştırsa bile kaşığı veya çatalı kendi kullanmak için ısrar eder.",
                                        "B": "Bazen kendi yer ama sıkıldığında sizin yedirmenizi ister.",
                                        "C": "Genellikle sizin tarafınızdan beslenmeyi tercih eder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Evdeki bir bitkiyi sulamak gibi basit ve düzenli bir görev verildiğinde ne yapar?",
                                "options": {
                                        "A": "Görevi benimser ve hatırlatıldığında hevesle yapar.",
                                        "B": "Birkaç kez yaptıktan sonra ilgisini kaybeder.",
                                        "C": "Görevi yapmayı unutur veya reddeder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Kirli ellerini yıkaması gerektiğini bilir mi?",
                                "options": {
                                        "A": "Evet, özellikle dışarıdan gelince veya yemekten önce kendi kendine lavaboya yönelebilir.",
                                        "B": "Sadece siz söylediğinizde ellerini yıkar.",
                                        "C": "Kirli ellerle oynamaya veya yemek yemeye devam edebilir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir şeyi kaybettiğinde (oyuncağını), onu bulma sorumluluğunu alır mı?",
                                "options": {
                                        "A": "\"Arabam nerede?\" diyerek sizinle birlikte aramaya katılır.",
                                        "B": "Sadece ağlar veya \"Bana bul!\" der.",
                                        "C": "Kaybettiği şeyle ilgilenmez, başka bir oyuncağa geçer."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Gece yatmadan önce dişlerini fırçalama rutinine karşı nasıl bir tavır sergiler?",
                                "options": {
                                        "A": "Rutinin bir parçası olduğunu bilir ve genellikle işbirliği yapar.",
                                        "B": "Her gece bir mücadeleye dönüşür, sürekli pazarlık yapar.",
                                        "C": "Fırçalamamak için kaçar veya ağlar."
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
                                "title": "Minik Hayat Koçu",
                                "content": "Çocuğunuz, kendi hayatının kaptan koltuğuna oturmaya hazırlanıyor! \"Ben yapabilirim!\" duygusu ve kendi eylemlerinin bir parçası olma isteği oldukça gelişmiş durumda. Bu, onun sağlıklı bir bağımsızlık ve sorumluluk bilinci geliştirdiğini gösterir. Sizin göreviniz artık onun kişisel asistanı olmak değil, ona yol gösteren bir \"hayat koçu\" olmaktır."
                        },
                        "medium": {
                                "title": "Proje Yöneticisinin Stajyeri",
                                "content": "Çocuğunuz sorumluluk alabilir, ama bunun için bir proje yöneticisine (yani size) ihtiyacı var. Görevleri sizin hatırlatmanız, süreci sizin yönetmeniz ve motivasyonu sizin sağlamanız gerekiyor. Bu son derece normal bir aşamadır. O, sorumluluk bilincini öğrenme sürecinde olan bir stajyerdir ve sizin rehberliğinize ihtiyaç duyar.",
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
                                "title": "Hizmet Aşığı Prens/Prenses",
                                "content": "Çocuğunuzun krallığında, her işi yapan sadık hizmetkârlar (yani siz) var! O, sevilmenin ve bakım görmenin keyfini çıkarıyor. Kendi başına bir şeyler yapma fikri henüz ona cazip gelmiyor çünkü sizin sunduğunuz \"tam hizmet\" oldukça konforlu. Bu onun \"tembel\" olduğu anlamına gelmez; sadece henüz \"yapabilirim\" aşamasına geçmek için yeterli motivasyonu veya fırsatı bulamadığı anlamına gelir."
                        }
                },
                "pointRanges": {
                        "high": 21.6,
                        "medium": 16.2
                }
        },
        {
                "id": "girisimcilik-ve-cesaret-olcegi",
                "title": "Girişimcilik ve Cesaret Ölçeği",
                "description": "Yeni Şeyler Denemekten Korkuyor mu?",
                "icon": "fa-solid fa-chart-line",
                "questions": [
                        {
                                "text": "Daha önce hiç tatmadığı bir yemeği denemesi istendiğinde ne yapar?",
                                "options": {
                                        "A": "Merak eder ve en azından bir lokma denemekten çekinmez.",
                                        "B": "Çok tereddüt eder, koklar, bakar ve denemesi için uzun süre ikna edilmesi gerekir.",
                                        "C": "Kesinlikle reddeder ve ağzını bile açmaz."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Parkta daha önce hiç binmediği, daha yüksek bir kaydırak gördüğünde ne yapar?",
                                "options": {
                                        "A": "Heyecanlanır ve denemek için hemen sıraya girer.",
                                        "B": "Önce diğer çocukların nasıl kaydığını bir süre izler, güvende hissettiğinde dener.",
                                        "C": "Korkar ve daha önce bildiği, alıştığı oyuncaklarda oynamayı tercih eder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir resim yaparken hata yaptığında (örneğin çizgiyi taşırdığında) tepkisi ne olur?",
                                "options": {
                                        "A": "Pek umursamaz, hatasını oyunun veya resmin bir parçası haline getirir.",
                                        "B": "Biraz hayal kırıklığına uğrar ve silip düzeltmeye çalışır.",
                                        "C": "Çok üzülür, \"Resmim mahvoldu!\" diyerek ağlayabilir veya kağıdı buruşturup atabilir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Daha önce hiç yapmadığı bir şeyi (düğmesini iliklemek gibi) denemesi gerektiğinde ne yapar?",
                                "options": {
                                        "A": "Sabırla denemeler yapar, başaramasa da üzmez.",
                                        "B": "Bir iki kez dener, sonra \"sen yap\" diye uzatır.",
                                        "C": "Hiç denemeden başkasının yapmasını bekler."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir problemi çözmeye çalışırken, ilk denemesi başarısız olduğunda ne yapar?",
                                "options": {
                                        "A": "Farklı bir yol dener, oyuncağı farklı bir açıdan takmaya çalışır.",
                                        "B": "Aynı şeyi tekrar tekrar dener ve olmayınca sinirlenir.",
                                        "C": "Hemen pes eder ve oyuncağı fırlatır veya bırakır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir doğum günü partisinde tanımadığı çocukların arasına karışması ne kadar sürer?",
                                "options": {
                                        "A": "Kısa sürede kaynaşır ve yeni arkadaşlarla oynamaya başlar.",
                                        "B": "Önce sizin yanınızda durur, ortama alıştıktan sonra yavaş yavaş katılır.",
                                        "C": "Genellikle sizin yanınızdan ayrılmaz ve tanıdığı çocuklarla kalmayı tercih eder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Yaptığı bir şey için alkışlandığında veya övüldüğünde ne yapar?",
                                "options": {
                                        "A": "Gururla gülümser ve genellikle yaptığı şeyi tekrar göstermek ister.",
                                        "B": "Biraz utanır ama hoşuna gider.",
                                        "C": "İlgiden rahatsız olur ve saklanmaya çalışır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir konuda fikri sorulduğunda (\"Hangi kitabı okuyalım?\") ne yapar?",
                                "options": {
                                        "A": "Kendi fikrini net bir şekilde söyler.",
                                        "B": "Kararsız kalır ve genellikle \"fark etmez\" der.",
                                        "C": "Sizin karar vermenizi bekler."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Fiziksel olarak küçük bir risk alması gerektiğinde (alçak bir duvardan atlamak gibi) ne yapar?",
                                "options": {
                                        "A": "Yapabileceğine inanır ve dener.",
                                        "B": "Tereddüt eder ve sizin elinizi tutmanızı veya \"yapabilirsin\" demenizi bekler.",
                                        "C": "Korkar ve denemeyi reddeder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir şeyi \"yanlış\" yapmaktan ne kadar korkar?",
                                "options": {
                                        "A": "Pek korkmaz, denemeyi öğrenmenin bir parçası olarak görür.",
                                        "B": "Biraz korkar, doğru yapmak onun için önemlidir.",
                                        "C": "Çok korkar, bu yüzden genellikle sadece iyi bildiği şeyleri yapar."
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
                                "title": "Cesur Kâşif",
                                "content": "Çocuğunuz, bilinmeyene doğru yelken açmaktan korkmayan, her yeni deneyimi bir macera olarak gören bir kâşif ruhuna sahip! Hata yapma korkusu, onun merakının ve keşfetme arzusunun önüne geçemiyor. Bu, psikolog Erik Erikson'ın tanımladığı \"Girişimciliğe Karşı Suçluluk\" evresini başarıyla geçtiğini ve sağlıklı bir özgüven geliştirdiğini gösterir."
                        },
                        "medium": {
                                "title": "Temkinli Gözlemci",
                                "content": "Çocuğunuz \"atlamadan önce bak\" felsefesini benimsemiş bilge ve temkinli bir gözlemci. Yeni bir duruma balıklama dalmak yerine, önce durur, gözlemler, riskleri tartar ve kendini güvende hissettiğinde ilk adımı atar. Bu bir korkaklık değil, akıllıca bir stratejidir. Girişimcilik potansiyeli vardır ama bu potansiyeli kullanmak için sizin cesaretlendirmenize ve güvenli bir ortama ihtiyaç duyar."
                        },
                        "low": {
                                "title": "Güvenli Liman Yolcusu",
                                "content": "Çocuğunuz, maceracı gemilerin dalgalı denizlerde yüzdüğü bir dünyada, bildiği ve sevdiği güvenli limanda kalmayı tercih eden bir yolcu. Rutin, öngörülebilirlik ve tanıdıklık onun en iyi dostları. Yeni şeyler denemek, onun için bir heyecandan çok, kaygı ve korku kaynağı olabilir. Bu, onun karakterinde bir \"eksiklik\" değil, sadece mizacının daha hassas ve temkinli olduğunun bir işaretidir."
                        }
                },
                "pointRanges": {
                        "high": 21.6,
                        "medium": 16.2
                }
        },
        {
                "id": "durustluk-pusulasi-olcegi",
                "title": "Dürüstlük Pusulası Ölçeği",
                "description": "Doğruyu Söylemekle Arası Nasıl?",
                "icon": "fa-solid fa-chart-line",
                "questions": [
                        {
                                "text": "Yanlışlıkla bir şeyi kırdığında tepkisi ne olur?",
                                "options": {
                                        "A": "Durumu size dürüstçe anlatır, bazen korkarak da olsa.",
                                        "B": "Size anlatmakta tereddüt eder ama sonunda itiraf eder.",
                                        "C": "Size söylememeye çalışır veya suçu başka birine/şeye (kardeşe, oyuncağa) atar."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Yememesi gereken bir abur cuburu gizlice yediğini fark ettiniz; sorgulandığında ne yapar?",
                                "options": {
                                        "A": "\"Evet yedim\" diye itiraf eder.",
                                        "B": "Önce inkar eder ama ısrar edilince kabul eder.",
                                        "C": "Kesinlikle inkar eder veya yalan söyler (\"Kardeşim yedi!\")."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Size bir olayı anlatırken, olayı daha heyecanlı veya ilginç kılmak için abarttığı veya hayali şeyler eklediği olur mu?",
                                "options": {
                                        "A": "Nadiren. Genellikle olayları olduğu gibi anlatır.",
                                        "B": "Evet, sık sık. Hikayelerine ejderhalar, süper kahramanlar eklemeyi sever.",
                                        "C": "Evet, genellikle kendini daha iyi göstermek için olayları abartır (\"En hızlı ben koştum!\")."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir arkadaşıyla sorun yaşadığında, olayı kendi bakış açısına göre çarpıtarak anlatır mı?",
                                "options": {
                                        "A": "Genellikle her iki tarafın da ne yaptığını dürüstçe anlatmaya çalışır.",
                                        "B": "Olayı genellikle sadece kendisi haklı, arkadaşı haksız olacak şekilde anlatır.",
                                        "C": "Tüm suçu arkadaşına atar ve kendi rolünü tamamen görmezden gelir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "\"Doğruyu söylemek neden önemlidir?\" diye sorduğunuzda ne gibi bir cevap verir?",
                                "options": {
                                        "A": "\"Çünkü yalan söylemek insanları üzebilir\" gibi basit bir ahlaki çıkarım yapabilir.",
                                        "B": "\"Çünkü yalan söylersem bana kızarsın\" gibi ceza odaklı bir cevap verir.",
                                        "C": "Bu soruyu anlamakta zorlanır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir şeyi yapıp yapmadığını sorduğunuzda, cevabından önce yüz ifadesinden veya beden dilinden yalan söylediğini anlar mısınız?",
                                "options": {
                                        "A": "Genellikle dürüst olduğu için böyle bir duruma pek gerek kalmaz.",
                                        "B": "Evet, yalan söylediğinde gözlerini kaçırır, elleriyle oynar.",
                                        "C": "Hayır, oldukça ikna edici bir şekilde yalan söyleyebilir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Sizin küçük, \"beyaz\" yalanlar söylediğinizi (telefonda \"müsait değil\" demek gibi) duyduğunda ne yapar?",
                                "options": {
                                        "A": "Durumu sorgular, \"Ama evdesin anne?\" gibi.",
                                        "B": "Fark etmez veya umursamaz.",
                                        "C": "Bu davranışı model alır ve kendi de kullanmaya başlar."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Doğruyu söylediğinde, sonuçları kötü olsa bile, onu takdir ettiğinizde ne hisseder?",
                                "options": {
                                        "A": "Rahatlar ve bir dahaki sefere doğruyu söylemek için cesaretlenir.",
                                        "B": "Kafası karışır, çünkü hem yanlış bir şey yapmış hem de övülmüştür.",
                                        "C": "Pek bir şey fark etmez, hala yaptığı yanlış işe odaklıdır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir hikayedeki \"yalancı çoban\" gibi dürüstlükle ilgili bir dersi anlar mı?",
                                "options": {
                                        "A": "Evet, hikayenin ana fikrini ve yalan söylemenin sonucunu anlar.",
                                        "B": "Sadece hikayenin heyecanlı kısmıyla ilgilenir.",
                                        "C": "Anlamakta zorlanır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir kuralı çiğnediğinde ve siz bunu fark ettiğinizde, temel korkusu nedir?",
                                "options": {
                                        "A": "Sizi hayal kırıklığına uğratmak.",
                                        "B": "Ceza almak (oyuncağının alınması, TV izleyememek gibi).",
                                        "C": "Sadece o anki durumdan kurtulmak."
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
                                "title": "Doğruluk Savaşçısı Adayı",
                                "content": "Çocuğunuz, dürüstlüğün ve doğruyu söylemenin değerli bir şey olduğunu içselleştirmeye başlamış bir savaşçı adayı. Hata yaptığında bile, ceza alma korkusunu yenip doğruyu söyleme cesaretini gösterebiliyor. Bu, onun güçlü bir vicdan ve ahlaki pusula geliştirdiğinin en önemli işaretidir. Sizinle arasında kurduğu güvenli bağ, onun yalana sığınma ihtiyacını azaltıyor.",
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
                                "title": "Hayalperest Hikâyeci",
                                "content": "Çocuğunuz için gerçeklik ile hayal dünyası arasındaki sınır henüz çok belirgin değil. Onun söylediği \"yalanlar\", genellikle kötü niyetli bir aldatma çabasından çok, olmasını dilediği şeyin bir ifadesidir (\"Parka gittim ve bir dinozor gördüm!\"). Bu, bu yaş grubunda çok yaygın olan \"sihirli düşüncenin\" bir parçasıdır. O bir yalancı değil, kendi hayatının hikayesini yazan bir hayalperest."
                        },
                        "low": {
                                "title": "Sorun Kaçkını",
                                "content": "Çocuğunuz, yalan söylemeyi bir sorundan (ceza, azar, hayal kırıklığı) kaçmak için kullandığı bir süper güç olarak keşfetmiş olabilir. Onun için yalan, ahlaki bir seçimden çok, o anki zor durumdan kurtulmak için pratik bir araçtır. Bu, onun \"kötü karakterli\" olduğu anlamına gelmez; sadece korkusunun ve kaçınma arzusunun, doğruyu söyleme cesaretinden daha ağır bastığını gösterir."
                        }
                },
                "pointRanges": {
                        "high": 16.8,
                        "medium": 12.6
                }
        },
        {
                "id": "azim-ve-dayaniklilik-olcegi",
                "title": "Azim ve Dayanıklılık Ölçeği",
                "description": "Düştüğünde Yeniden Kalkıyor mu?",
                "icon": "fa-solid fa-chart-line",
                "questions": [
                        {
                                "text": "Yaşına göre biraz zor bir yapbozu yapmaya çalışırken ne yapar?",
                                "options": {
                                        "A": "Sabırla dener, farklı parçaları farklı yerlere koyar ve pes etmeden uzun süre uğraşır.",
                                        "B": "Birkaç dakika denedikten sonra \"Bu çok zor!\" der ve sizden yardım ister.",
                                        "C": "İlk denemede yapamazsa hemen sinirlenir, \"Ben yapamıyorum!\" diyerek oyunu bırakır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Kendi başına ayakkabısını giymeyi öğrenirken, ilk denemelerinde başarısız olduğunda ne yapar?",
                                "options": {
                                        "A": "Hayal kırıklığına uğrasa da, tekrar tekrar denemeye devam eder.",
                                        "B": "Birkaç denemeden sonra sıkılır ve \"Sen giydir\" der.",
                                        "C": "Ağlamaya başlar ve bir daha denemeyi reddeder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Yaptığı lego kulesi tam bitmek üzereyken yıkıldığında tepkisi ne olur?",
                                "options": {
                                        "A": "\"Off!\" diyerek üzülür ama sonra genellikle daha sağlam bir kule yapmak için yeniden başlar.",
                                        "B": "Çok üzülür ve bir süre kule yapmak istemez.",
                                        "C": "Öfkelenir, kalan blokları da dağıtır ve oyunu tamamen terk eder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir şeyi başarmak için çaba göstermesi (pratik yapması) gerektiğini anlar mı?",
                                "options": {
                                        "A": "Evet, \"Daha çok denersem yapabilirim\" gibi bir içsel motivasyona sahiptir.",
                                        "B": "Çabanın önemli olduğunu anlar ama genellikle anlık başarıyı tercih eder.",
                                        "C": "Eğer bir şeyi hemen yapamıyorsa, o konuda \"kötü\" olduğuna inanır ve bırakır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Parkta bir tırmanma duvarına tırmanmaya çalışırken, yarı yolda zorlandığında ne yapar?",
                                "options": {
                                        "A": "Dinlenir ve farklı bir tutunma yolu arayarak denemeye devam eder.",
                                        "B": "\"Beni indir!\" diyerek yardım ister.",
                                        "C": "Paniğe kapılır ve ağlamaya başlar."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Sizden bir şey öğrendikten sonra (örneğin bir şarkı), onu mükemmelleştirmek için kendi kendine tekrar eder mi?",
                                "options": {
                                        "A": "Evet, kendi kendine pratik yaptığını sık sık görürsünüz.",
                                        "B": "Sadece siz teşvik ederseniz tekrar eder.",
                                        "C": "Bir kez yaptıktan sonra ilgisini kaybeder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir yarış oyununu kaybettiğinde ne yapar?",
                                "options": {
                                        "A": "\"Bir daha oynayalım, bu sefer kazanacağım!\" diyerek tekrar denemek ister.",
                                        "B": "Üzülür ve bir süre o oyunu oynamak istemez.",
                                        "C": "Ağlar, oyunu bozar veya \"Sen hile yaptın!\" gibi suçlamalarda bulunur."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir aktiviteyi yaparken sıkıldığında ne yapar?",
                                "options": {
                                        "A": "Genellikle başladığı işi bitirme eğilimindedir.",
                                        "B": "Sık sık bir aktiviteden diğerine atlar.",
                                        "C": "En ufak bir zorlukta veya sıkılma anında aktiviteyi bırakır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Ona \"Pes etme, neredeyse başarıyorsun!\" dediğinizde bu onu motive eder mi?",
                                "options": {
                                        "A": "Evet, bu tür bir teşvik ona daha fazla güç verir.",
                                        "B": "Bazen motive eder, bazen daha çok strese sokar.",
                                        "C": "Pek etki etmez, kararını çoktan vermiştir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Başarısızlığı nasıl yorumlar?",
                                "options": {
                                        "A": "\"Bu sefer olmadı\" olarak.",
                                        "B": "\"Bu çok zor\" olarak.",
                                        "C": "\"Ben beceriksizim\" olarak."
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
                                "title": "Minik Dağcı",
                                "content": "Çocuğunuzun içinde zorlukları aşılması gereken birer zirve olarak gören bir dağcı ruhu var! Başarısızlık onun için bir son değil, zirveye giden yolda sadece bir mola. Bu, psikolog Carol Dweck'in \"Gelişim Odaklı Zihniyet\" (Growth Mindset) dediği şeyin en erken ve en güçlü işaretidir. O, yeteneklerin doğuştan gelmediğine, çabayla geliştirilebileceğine dair derin bir inanç taşır. Bu azim, hayattaki en büyük başarıların anahtarıdır."
                        },
                        "medium": {
                                "title": "Destek Arayan Kâşif",
                                "content": "Çocuğunuz yeni diyarları keşfetmeye istekli bir kâşif, ancak yolda bir engele takıldığında haritasına (size) bakma ihtiyacı duyuyor. Çabalamaya istekli ama hayal kırıklığı toleransı henüz çok yüksek değil. Başarısızlık onu korkutuyor ve bu yüzden sık sık güvence veya yardım arıyor. Bu, gelişimsel olarak çok sağlıklı bir noktadır; o, azmin tek başına değil, güvenli bir destekle inşa edildiğini öğreniyor.",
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
                                "title": "Konfor Alanı Kaptanı",
                                "content": "Çocuğunuz, fırtınalı denizlerde macera aramaktansa, her zaman bildiği ve güvende olduğu limanda kalmayı tercih eden bir kaptan. Onun için zorluk, bir macera değil, keyfini kaçıran bir angaryadır. \"Hemen yapamıyorsam, bu iş bana göre değildir\" düşüncesi, yani \"Sabit Zihniyet\" (Fixed Mindset) eğilimi ağır basıyor. Bu, onun yeteneksiz veya tembel olduğu anlamına gelmez, sadece hayal kırıklığı duygusunun onun için çok yoğun ve başa çıkılması zor olduğu anlamına gelir."
                        }
                },
                "pointRanges": {
                        "high": 19.200000000000003,
                        "medium": 14.399999999999999
                }
        },
        {
                "id": "yardimseverlik-ve-nezaket-olcegi",
                "title": "Yardımseverlik ve Nezaket Ölçeği",
                "description": "İçinde Bir İyilik Perisi Var mı?",
                "icon": "fa-solid fa-chart-line",
                "questions": [
                        {
                                "text": "Siz eliniz doluyken bir kapıyı açmaya çalıştığınızda ne yapar?",
                                "options": {
                                        "A": "Durumu fark edip kapıyı sizin için tutmaya veya açmaya çalışır.",
                                        "B": "Siz \"Kapıyı tutar mısın?\" dediğinizde yardım eder.",
                                        "C": "Kendi geçer gider, durumu fark etmez."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Yere bir şey düşürdüğünüzde tepkisi ne olur?",
                                "options": {
                                        "A": "Genellikle eğilip size vermek için alır.",
                                        "B": "Düşürdüğünüzü size söyler.",
                                        "C": "Fark etmez veya umursamaz."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir arkadaşının üzgün veya ağlıyor olduğunu gördüğünde ne yapar?",
                                "options": {
                                        "A": "Yanına gider, ona sarılır veya en sevdiği oyuncağını ona teselli olarak verir.",
                                        "B": "Ne olduğunu anlamak için durup bakar ama genellikle müdahale etmez.",
                                        "C": "Kendi oyununa devam eder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Ona bir şey verdiğinizde (su, oyuncak) ne sıklıkla \"teşekkür ederim\" der?",
                                "options": {
                                        "A": "Genellikle siz hatırlatmadan, kendiliğinden söyler.",
                                        "B": "Siz \"Ne diyorduk?\" diye sorduğunuzda söyler.",
                                        "C": "Genellikle söylemeyi unutur."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir şey isterken ne sıklıkla \"lütfen\" kelimesini kullanır?",
                                "options": {
                                        "A": "Sık sık, bu kelimenin isteğini yerine getirmeyi kolaylaştırdığını öğrenmiştir.",
                                        "B": "Sadece siz hatırlattığınızda kullanır.",
                                        "C": "Genellikle \"Su ver!\" gibi emir cümleleri kurar."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Sizin yorgun veya hasta olduğunuzu fark ettiğinde davranışları değişir mi?",
                                "options": {
                                        "A": "Evet, size bir yastık getirmeye çalışır veya \"İyi misin?\" diye sorar.",
                                        "B": "Durumun farkındadır ama ne yapacağını pek bilemez.",
                                        "C": "Kendi isteklerine odaklanmaya devam eder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Kendinden küçük bir çocuğa karşı nasıl davranır?",
                                "options": {
                                        "A": "Genellikle nazik ve koruyucudur, ona oyuncağını verebilir.",
                                        "B": "Ona karşı biraz patronluk taslayabilir.",
                                        "C": "Onu görmezden gelir veya istemeden canını acıtabilir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Birine hediye hazırlama (resim çizme, kart yapma) fikri hoşuna gider mi?",
                                "options": {
                                        "A": "Evet, başkasını mutlu etme fikrinden büyük keyif alır.",
                                        "B": "Sadece çok sevdiği insanlar için yapar.",
                                        "C": "Pek ilgisini çekmez."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Oyun oynarken bir arkadaşına yardım etmesi gerektiğinde (örneğin devrilen kulesini düzeltmek) ne yapar?",
                                "options": {
                                        "A": "Genellikle yardım eder.",
                                        "B": "Sadece arkadaşı yardım isterse eder.",
                                        "C": "Bunun kendi sorunu olmadığını düşünür."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir hayvana (kedi, köpek) karşı nasıl davranır?",
                                "options": {
                                        "A": "Nazik ve şefkatlidir, onu okşamak ister.",
                                        "B": "Meraklı ama biraz çekingendir.",
                                        "C": "Hayvanı bir oyuncak gibi görür, kuyruğunu çekebilir veya canını acıtabilir."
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
                                "title": "İyilik Perisi / Kahramanı",
                                "content": "Çocuğunuzun içinde, başkalarının ihtiyaçlarını fark eden ve onlara yardım etmekten mutluluk duyan küçük bir iyilik perisi var! Empati becerisi, davranışlarına yansımaya başlamış. Nezaket kelimelerini sadece bir kural olduğu için değil, insanları mutlu ettiğini anladığı için kullanıyor. Bu, onun güçlü bir sosyal farkındalık ve şefkatli bir kalp geliştirdiğinin en güzel işaretidir.",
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
                                "title": "Nezaket Stajyeri",
                                "content": "Çocuğunuz nezaket okuluna kaydını yaptırmış ve dersleri öğrenmeye başlamış bir stajyer. \"Lütfen\" ve \"teşekkür ederim\" gibi sihirli kelimelerin işe yaradığını biliyor ama bunları kullanmak için sık sık sizin hatırlatmanıza ihtiyaç duyuyor. Başkalarına yardım etme potansiyeli var, ancak genellikle önce kendi ihtiyaçlarına odaklanıyor. Bu, bu yaş için son derece normal bir gelişim aşamasıdır."
                        },
                        "low": {
                                "title": "\"Benim Dünyamın\" Merkezi",
                                "content": "Endişelenmeyin, bu bir karakter sorunu değil, gelişimsel bir özelliktir! Çocuğunuz, henüz kendi ihtiyaç ve isteklerinin evrenin merkezi olduğu \"benmerkezci\" bir dönemden geçiyor. Başka birinin yardıma ihtiyacı olduğunu fark edememesi veya nezaket kelimelerini kullanmaması, onun \"kaba\" veya \"bencil\" olduğu anlamına gelmez. Sadece, henüz başkasının perspektifinden bakabilme becerisinin tam olarak gelişmediği anlamına gelir."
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
