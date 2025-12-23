// KATEGORİ: DÜŞÜNME VE ÖĞRENME STİLİ
const kategoriData = {
    title: "DÜŞÜNME VE ÖĞRENME STİLİ",
    description: "Bu kategori, çocuğunuzun dünyayı nasıl algıladığını, bilgiyi nasıl işlediğini, hangi alanlarda doğal bir yeteneğe sahip olduğunu ve en etkili nasıl öğrendiğini keşfetmenize yardımcı olur.",
    icon: "fa-solid fa-heart",
    scales: [
        {
                "id": "sozel-zek-kelimelerin-buyucusu-bu",
                "title": "Sözel Zekâ (Kelimelerin Büyücüsü)",
                "description": "Bu ölçek, çocuğunuzun kelimelerle, dille ve hikayelerle olan ilişkisini, yani sözel zekâ potansiyelini anlamanıza yardımcı olur.",
                "icon": "fa-solid fa-chart-line",
                "questions": [
                        {
                                "text": "Kitaplarla olan ilişkisi nasıldır?",
                                "options": {
                                        "A": "Kitaplara bayılır, sık sık size kitap okumanızı ister ve hikayeleri dikkatle dinler.",
                                        "B": "Kitap okunmasından hoşlanır ama ilgisi kolayca dağılabilir.",
                                        "C": "Kitap okumak yerine hareketli oyunları veya oyuncakları tercih eder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Size bir şeyler anlatırken, kelime dağarcığı nasıldır?",
                                "options": {
                                        "A": "Yaşına göre oldukça zengin bir kelime dağarcığı vardır, duyduğu yeni kelimeleri hemen kullanmaya çalışır.",
                                        "B": "Genellikle bildiği temel kelimeleri kullanır.",
                                        "C": "Kendini kelimelerden çok eylemlerle veya işaretlerle ifade eder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Hayali oyunlar oynarken veya size bir şeyler anlatırken kendi kendine hikayeler uydurur mu?",
                                "options": {
                                        "A": "Evet, sık sık hayali karakterler veya olaylar içeren hikayeler anlatır.",
                                        "B": "Nadiren. Genellikle yaşadığı gerçek olayları anlatır.",
                                        "C": "Hayır, hikaye anlatma eğilimi pek yoktur."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Tekerlemeleri, şarkı sözlerini veya basit şiirleri kolayca ezberler mi?",
                                "options": {
                                        "A": "Evet, duyduğu tekerlemeleri ve şarkıları şaşırtıcı bir hızda ezberler.",
                                        "B": "Birkaç kez tekrar ettikten sonra ezberleyebilir.",
                                        "C": "Ezberlemekte zorlanır veya pek ilgi göstermez."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Konuşurken kelime oyunları, şakalar veya komik sesler kullanır mı?",
                                "options": {
                                        "A": "Evet, kelimelerle oynamayı ve sizi güldürmeyi sever.",
                                        "B": "Bazen.",
                                        "C": "Hayır, bu tür bir eğilimi yoktur."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "\"Bu ne demek?\" diye yeni kelimelerin anlamını sorar mı?",
                                "options": {
                                        "A": "Evet, dil konusunda çok meraklıdır.",
                                        "B": "Nadiren.",
                                        "C": "Hayır, pek sormaz."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Birbirine benzeyen nesneler arasındaki ince farkları (örneğin \"gemi\" ile \"tekne\") fark eder ve sorar mı?",
                                "options": {
                                        "A": "Evet, bu tür detaylara ve isimlendirmelere dikkat eder.",
                                        "B": "Genellikle etmez.",
                                        "C": "Hayır, bu tür ayrımlar ilgisini çekmez."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Duygularını ve isteklerini kelimelerle ifade etme becerisi nasıldır?",
                                "options": {
                                        "A": "\"Kızdım çünkü...\" veya \"Üzüldüm çünkü...\" gibi ifadelerle duygularını anlatabilir.",
                                        "B": "Genellikle sadece \"kızgın\" veya \"mutlu\" gibi temel duyguları söyler.",
                                        "C": "Duygularını genellikle ağlayarak, bağırarak veya davranışlarıyla gösterir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Yeni tanıştığı insanların veya karakterlerin isimlerini hatırlar mı?",
                                "options": {
                                        "A": "Evet, isim hafızası oldukça iyidir.",
                                        "B": "Bazen hatırlar, bazen unutur.",
                                        "C": "Genellikle unutur."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir şeyi öğrenirken, sözel açıklamaları mı yoksa görsel olarak gösterilmesini mi tercih eder?",
                                "options": {
                                        "A": "Anlatarak öğretmek genellikle yeterli olur.",
                                        "B": "Hem anlatıp hem göstermek gerekir.",
                                        "C": "Sadece yaparak veya görerek daha iyi anlar."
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
                                "title": "Kelimelerin Büyücüsü",
                                "content": "Çocuğunuzun en güçlü sihirli değneği kelimeler! O, dünyayı dil aracılığıyla anlayan, kendini hikayelerle, şarkılarla ve zengin bir kelime dağarcığıyla ifade eden doğal bir sözel zekâya sahip. Onun için öğrenmenin en keyifli yolu dinlemek, konuşmak ve anlatmaktır. Bu potansiyel, ona gelecekte güçlü bir iletişimci, ikna edici bir konuşmacı ve yaratıcı bir yazar olmanın kapılarını aralar.",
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
                                "title": "Meraklı Hikâye Dinleyicisi",
                                "content": "Çocuğunuz, kelimeler dünyasına ilgi duyan ve özellikle iyi bir dinleyici olan bir kâşif. Henüz kendi hikayelerini yaratmasa da, sizin anlattığınız hikayeleri dinlemekten, yeni kelimeler duymaktan keyif alır. Sözel zekâsı sağlıklı bir şekilde gelişiyor ve doğru teşvikle bu alanda daha da parlayabilir.",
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
                                "title": "Eylem Konuşmacısı",
                                "content": "Çocuğunuz \"Lafla peynir gemisi yürümez\" felsefesini benimsemiş bir eylem insanı! Onun için dünya, hakkında konuşulacak bir yer değil, dokunulacak, hareket edilecek ve deneyimlenecek bir yerdir. Sözel zekâsı diğer zekâ alanlarına göre daha geri planda olabilir, çünkü o, kendini kelimelerle değil, eylemleriyle ifade etmeyi tercih eder. Bu bir eksiklik değil, farklı bir öğrenme ve iletişim stilidir."
                        }
                },
                "pointRanges": {
                        "high": 24.0,
                        "medium": 18.0
                }
        },
        {
                "id": "mantiksal-zek-minik-bilim-insani",
                "title": "Mantıksal Zekâ (Minik Bilim İnsanı)",
                "description": "Bu ölçek, çocuğunuzun neden-sonuç ilişkisi kurma, gruplama, sıralama ve problem çözme gibi mantıksal-matematiksel zekâ potansiyelini anlamanıza yardımcı olur.",
                "icon": "fa-solid fa-chart-line",
                "questions": [
                        {
                                "text": "Oyuncaklarını belirli bir özelliğe göre (renklerine, türlerine göre arabalar bir yere, hayvanlar bir yere) gruplar mı?",
                                "options": {
                                        "A": "Evet, sık sık oyuncaklarını veya nesneleri bu şekilde kategorize eder.",
                                        "B": "Bazen yapar ama genellikle dağınık oynar.",
                                        "C": "Hayır, böyle bir eğilimi yoktur."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "\"Eğer\" ile başlayan cümleleri anlar mı? (\"Eğer yemeğini bitirirsen, parka gideceğiz.\")",
                                "options": {
                                        "A": "Evet, neden-sonuç ilişkisini kolayca anlar.",
                                        "B": "Anlar ama sık sık hatırlatmak gerekir.",
                                        "C": "Genellikle anlamakta zorlanır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bloklarla oynarken, rastgele üst üste koymak yerine simetrik veya desenli yapılar inşa eder mi?",
                                "options": {
                                        "A": "Evet, düzenli ve planlı yapılar yapma eğilimindedir.",
                                        "B": "Bazen.",
                                        "C": "Hayır, genellikle rastgele oynar."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Sayı saymaya veya rakamlara özel bir ilgisi var mı?",
                                "options": {
                                        "A": "Evet, etrafındaki nesneleri saymayı sever, rakamları tanımaya çalışır.",
                                        "B": "Sadece temel düzeyde (1'den 10'a kadar) ilgilenir.",
                                        "C": "Rakamlar ve sayılar pek ilgisini çekmez."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "\"Bu neden oluyor?\", \"Bu nasıl çalışıyor?\" gibi sorular sorar mı?",
                                "options": {
                                        "A": "Evet, eşyaların çalışma prensibini ve olayların nedenini çok merak eder.",
                                        "B": "Nadiren.",
                                        "C": "Hayır, pek sormaz."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Basit, kuralları olan masa oyunlarından (eşleştirme kartları, basit tombala) keyif alır mı?",
                                "options": {
                                        "A": "Evet, kuralları anlamayı ve strateji kurmayı sever.",
                                        "B": "Sever ama kurallara uymakta zorlanabilir.",
                                        "C": "Bu tür oyunlar yerine serbest oyunu tercih eder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Günlük rutinlerdeki bir sonraki adımı tahmin edebilir mi? (\"Banyodan sonra ne yaparız?\")",
                                "options": {
                                        "A": "Evet, \"Pijamaları giyeriz!\" gibi cevaplarla sırayı bildiğini gösterir.",
                                        "B": "Genellikle sizin yönlendirmenize ihtiyaç duyar.",
                                        "C": "Pek tahmin edemez."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Basit problem çözme durumlarında ne yapar? (Örn: Ulaşamadığı bir oyuncağı almak için bir tabure kullanmak)",
                                "options": {
                                        "A": "Çözüm üretmek için etrafındaki nesneleri bir araç olarak kullanmayı akıl edebilir.",
                                        "B": "Bir süre denedikten sonra sizden yardım ister.",
                                        "C": "Hemen pes eder veya ağlayarak yardım ister."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Desenleri (renk, şekil sırası) fark eder ve devam ettirebilir mi?",
                                "options": {
                                        "A": "Evet, \"kırmızı, mavi, kırmızı, mavi...\" gibi desenleri kolayca fark eder ve devam ettirir.",
                                        "B": "Basit desenleri anlar ama devam ettirmekte zorlanır.",
                                        "C": "Desenler pek ilgisini çekmez."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir hikayedeki mantık hatalarını fark eder mi? (\"Ve sonra fil uçmuş...\")",
                                "options": {
                                        "A": "Evet, \"Ama filler uçamaz ki!\" gibi bir tepkiyle mantık hatasını yakalar.",
                                        "B": "Fark etmeyebilir.",
                                        "C": "Hikayenin hayal gücü kısmına odaklanır, mantığı sorgulamaz."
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
                                "title": "Minik Bilim İnsanı",
                                "content": "Çocuğunuzun zihni, dünyadaki düzeni, desenleri ve neden-sonuç ilişkilerini çözmeye çalışan bir bilim insanı gibi çalışıyor! O, doğal bir problem çözücü ve mantıksal-matematiksel zekâsı oldukça parlak. Nesneleri sınıflandırmak, olaylar arasındaki bağlantıyı kurmak ve \"nasıl çalışır?\" diye sormak onun en sevdiği zihinsel aktivitelerdir. Bu, gelecekteki matematik ve bilim sevgisinin temelini oluşturur."
                        },
                        "medium": {
                                "title": "Meraklı Gözlemci",
                                "content": "Çocuğunuz, etrafındaki dünyayı anlamlandırmaya çalışan meraklı bir gözlemci. Neden-sonuç ilişkilerini ve desenleri fark etmeye başlıyor ama bu henüz onun ana odak noktası değil. Mantıksal zekâ potansiyeli var ve doğru uyaranlarla bu alanda önemli bir gelişim gösterebilir.",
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
                                "title": "Yaratıcı Ruh",
                                "content": "Çocuğunuz dünyayı kurallar, desenler ve mantık çerçevesinden değil; renkler, duygular ve hayal gücü penceresinden görüyor. Onun için bir blok, bir kulenin parçası olmak zorunda değildir; o bir telefon, bir yemek veya bir uzay gemisi olabilir. Mantıksal zekâsı diğer zekâ alanlarına göre daha az baskın olabilir, çünkü o bir bilim insanı değil, bir sanatçıdır. Bu bir eksiklik değil, dünyaya farklı bir pencereden bakma zenginliğidir.",
                                "superPowers": [
                                                        "Bu alan henüz gelişim aşamasında.",
                                                        "Her çocuğun kendi gelişim hızı vardır.",
                                                        "Farklı alanlarda güçlü olabilir."
                                ],
                                "developmentAreas": [
                                                        "Baskı yapmadan, oyun yoluyla bu beceriyi destekleyin.",
                                                        "Profesyonel destek gerekip gerekmediğini değerlendirin."
                                ],
                                "actionStep": "Bu hafta, çocuğunuzun bu alandaki zorluklarını anlayışla karşılayın ve ona güvenli bir ortam sağlayın."}
                },
                "pointRanges": {
                        "high": 16.8,
                        "medium": 12.6
                }
        },
        {
                "id": "gorsel-meknsal-zek-hayal-gucu",
                "title": "Görsel & Mekânsal Zekâ (Hayal Gücü Mimarı)",
                "description": "Bu ölçek, çocuğunuzun resimler, renkler, şekiller ve uzamsal ilişkiler aracılığıyla dünyayı anlama ve zihninde canlandırma potansiyelini keşfetmenize yardımcı olur.",
                "icon": "fa-solid fa-chart-line",
                "questions": [
                        {
                                "text": "Boş bir kağıt ve boya kalemleri verildiğinde genellikle ne yapar?",
                                "options": {
                                        "A": "Belirgin nesneler, insanlar veya sahneler çizmeye çalışır, renkleri ve şekilleri bilinçli olarak kullanır.",
                                        "B": "Rastgele karalamalar yapar ve renklerle oynamaktan keyif alır.",
                                        "C": "Kağıt ve kalemle pek ilgilenmez, kısa sürede sıkılır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Yapboz (puzzle) yapma becerisi nasıldır?",
                                "options": {
                                        "A": "Yaşına uygun yapbozları şaşırtıcı bir hız ve kolaylıkla tamamlayabilir.",
                                        "B": "Deneme-yanılma yoluyla, biraz zorlanarak da olsa yapbozu tamamlar.",
                                        "C": "Yapboz yapmaktan pek hoşlanmaz veya çok çabuk pes eder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Lego veya bloklarla oynarken nasıl yapılar inşa eder?",
                                "options": {
                                        "A": "Belirli bir planı varmış gibi (ev, araba, kule) karmaşık ve üç boyutlu yapılar inşa eder.",
                                        "B": "Genellikle blokları üst üste dizer veya yan yana sıralar.",
                                        "C": "Blokları genellikle bir yerden bir yere taşır veya birbirine vurarak oynar."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Daha önce gittiği bir yerin (örneğin anneannesinin evi, park) yolunu veya içindeki eşyaların yerini hatırlar mı?",
                                "options": {
                                        "A": "Evet, \"Şimdi sağa döneceğiz\" gibi yönlendirmelerle veya \"O oyuncak koltuğun arkasındaydı\" gibi ifadelerle güçlü bir mekânsal hafıza gösterir.",
                                        "B": "Sadece çok sık gittiği yerleri hatırlar.",
                                        "C": "Genellikle hatırlamaz."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Odada yapılan küçük bir değişikliği (yeni bir tablo, bir eşyanın yerinin değişmesi) fark eder mi?",
                                "options": {
                                        "A": "Evet, görsel değişikliklere karşı çok dikkatlidir ve hemen fark eder.",
                                        "B": "Sadece büyük ve belirgin değişiklikleri fark eder.",
                                        "C": "Genellikle fark etmez."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Size bir şeyler anlatırken, görsel detaylar kullanır mı? (\"Büyük, kırmızı bir top vardı...\")",
                                "options": {
                                        "A": "Evet, anlatımları genellikle görsel tasvirlerle doludur.",
                                        "B": "Nadiren.",
                                        "C": "Hayır, anlatımları genellikle eylem odaklıdır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Sadece resimlerine bakarak bir kitabın hikayesini tahmin etmeye veya anlatmaya çalışır mı?",
                                "options": {
                                        "A": "Evet, resimlerden yola çıkarak kendi hikayesini uydurmayı sever.",
                                        "B": "Genellikle sizin anlatmanızı bekler.",
                                        "C": "Resimlere pek dikkat etmez, sadece sayfaları hızla çevirir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Oyuncaklarını belirli bir düzene göre (örneğin bir sahne oluşturacak şekilde) dizer mi?",
                                "options": {
                                        "A": "Evet, oyuncaklarıyla görsel bir kompozisyon yaratır.",
                                        "B": "Bazen yapar.",
                                        "C": "Hayır, genellikle dağınık oynar."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir şeyi öğrenirken, sözel açıklamadan çok sizin o şeyi çizerek veya göstererek anlatmanızdan mı daha iyi anlar?",
                                "options": {
                                        "A": "Kesinlikle evet. Görsel bir harita veya çizim onun için her şeyi netleştirir.",
                                        "B": "Her ikisi de benzer etkiyi yaratır.",
                                        "C": "Sözel açıklamaları veya yaparak öğrenmeyi tercih eder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Hayallere daldığı veya boş boş bir noktaya bakarak kendi zihninde bir şeyler canlandırdığı olur mu?",
                                "options": {
                                        "A": "Evet, sık sık hayal dünyasına daldığını gözlemlersiniz.",
                                        "B": "Bazen.",
                                        "C": "Hayır, genellikle hep bir eylem içindedir."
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
                                "title": "Hayal Gücü Mimarı",
                                "content": "Çocuğunuzun zihni, kelimelerle veya sayılarla değil, resimlerle ve üç boyutlu imgelerle çalışıyor. O, zihninde dünyalar kurabilen, yolları ezberleyebilen ve bir kağıt parçasını bir şahesere dönüştürebilen doğal bir görsel & mekânsal zekâya sahip. Onun için bir şeyleri \"görmek\", \"duymaktan\" veya \"okumaktan\" çok daha anlamlıdır. Bu, geleceğin sanatçısının, mimarının veya mühendisinin ilk eskizleridir."
                        },
                        "medium": {
                                "title": "Resim Kitabı Kâşifi",
                                "content": "Çocuğunuz görsel dünyadan keyif alan ve öğrenme sürecinde görsel materyallerden faydalanan bir kâşif. Resimli kitaplara bakmayı, renkli çizimler yapmayı sever. Görsel zekâsı gelişmiştir, ancak bu onun tek veya baskın öğrenme yolu olmayabilir. Diğer zekâ alanlarıyla dengeli bir gelişim göstermektedir.",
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
                                "title": "İşitsel veya Dokunsal Öğrenen",
                                "content": "Çocuğunuz için dünya, bakılacak bir resimden çok, dinlenecek bir şarkı veya dokunulacak bir nesnedir. O, bilgiyi gözleriyle değil, kulaklarıyla veya elleriyle işlemeyi tercih eder. Görsel zekâsı diğer alanlara göre daha az baskın olabilir. Bu bir eksiklik değil, sadece öğrenme stilinin farklı olduğunun bir işaretidir. O, bir şeyi görerek değil, yaparak veya duyarak öğrenir.",
                                "superPowers": [
                                                        "Bu alan henüz gelişim aşamasında.",
                                                        "Her çocuğun kendi gelişim hızı vardır.",
                                                        "Farklı alanlarda güçlü olabilir."
                                ],
                                "developmentAreas": [
                                                        "Baskı yapmadan, oyun yoluyla bu beceriyi destekleyin.",
                                                        "Profesyonel destek gerekip gerekmediğini değerlendirin."
                                ],
                                "actionStep": "Bu hafta, çocuğunuzun bu alandaki zorluklarını anlayışla karşılayın ve ona güvenli bir ortam sağlayın."}
                },
                "pointRanges": {
                        "high": 19.200000000000003,
                        "medium": 14.399999999999999
                }
        },
        {
                "id": "muziksel-zek-ritim-koleksiyoncusu-bu",
                "title": "Müziksel Zekâ (Ritim Koleksiyoncusu)",
                "description": "Bu ölçek, çocuğunuzun ritim, melodi ve seslere olan doğal duyarlılığını, yani müziksel zekâ potansiyelini anlamanıza yardımcı olur.",
                "icon": "fa-solid fa-chart-line",
                "questions": [
                        {
                                "text": "Müzik çaldığında genellikle ne yapar?",
                                "options": {
                                        "A": "Hemen dans etmeye, sallanmaya veya ritim tutmaya başlar. Müzik onu anında etkiler.",
                                        "B": "Müziği fark eder ve dinlemekten hoşlanır ama genellikle yaptığı işe devam eder.",
                                        "C": "Müziği pek fark etmez veya kapatmanızı isteyebilir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Duyduğu bir şarkının melodisini daha sonra mırıldandığı veya söylediği olur mu?",
                                "options": {
                                        "A": "Evet, şarkıları (sözleri yanlış olsa bile) melodik olarak şaşırtıcı bir doğrulukla tekrar edebilir.",
                                        "B": "Sadece çok sık duyduğu ve çok basit şarkıları tekrar edebilir.",
                                        "C": "Hayır, böyle bir eğilimi yoktur."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Kendi kendine oynarken veya bir iş yaparken şarkı söyler veya sesler çıkarır mı?",
                                "options": {
                                        "A": "Evet, hayatının doğal bir parçasıdır. Kendi kendine sürekli bir şeyler mırıldanır.",
                                        "B": "Bazen.",
                                        "C": "Hayır, genellikle sessizce oynar."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Elleriyle veya nesnelerle (kaşık, kalem) bir yerlere vurarak ritim tutar mı?",
                                "options": {
                                        "A": "Evet, sık sık etrafındaki nesneleri birer davul gibi kullanır.",
                                        "B": "Nadiren.",
                                        "C": "Hayır, hiç yapmaz."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Çevresindeki seslere (kuş cıvıltısı, ambulans sireni, yağmur sesi) karşı duyarlı mıdır?",
                                "options": {
                                        "A": "Evet, bu tür sesleri hemen fark eder ve \"Bu ne sesi?\" diye sorar.",
                                        "B": "Sadece çok belirgin sesleri fark eder.",
                                        "C": "Çevresindeki seslere pek dikkat etmez."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Sizin detone (yanlış notada) şarkı söylediğinizi fark eder mi?",
                                "options": {
                                        "A": "Evet, müzikal hatalara karşı hassastır ve sizi düzeltebilir.",
                                        "B": "Fark etmez.",
                                        "C": "Şarkı söylemenizle pek ilgilenmez."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir şeyi öğrenirken, o bilgiyi bir şarkıya veya tekerlemeye dönüştürdüğünüzde daha mı kolay öğrenir?",
                                "options": {
                                        "A": "Kesinlikle evet. Alfabe şarkısı gibi, müzikle öğrenmek onun için en kolay yoldur.",
                                        "B": "Fark etmez.",
                                        "C": "Hayır, bu durum dikkatini daha çok dağıtabilir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Oyuncak müzik aletlerine (ksilofon, davul, piyano) özel bir ilgisi var mı?",
                                "options": {
                                        "A": "Evet, bu tür oyuncaklarla uzun süre ve keyifle vakit geçirir.",
                                        "B": "Diğer oyuncaklar kadar ilgisini çeker.",
                                        "C": "Pek ilgilenmez."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Farklı müzik türlerine (klasik, pop, çocuk şarkısı) farklı tepkiler verir mi?",
                                "options": {
                                        "A": "Evet, bazı müzikler onu sakinleştirirken bazıları hareketlendirir.",
                                        "B": "Genellikle vermez.",
                                        "C": "Genellikle müziğin türüyle ilgilenmez."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Konuşurken bile ses tonunda melodik bir iniş çıkış var mıdır?",
                                "options": {
                                        "A": "Evet, konuşması oldukça müzikal ve ritmiktir.",
                                        "B": "Normal bir konuşma tonu vardır.",
                                        "C": "Konuşması daha monoton bir tondadır."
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
                                "title": "Ritim Koleksiyoncusu",
                                "content": "Çocuğunuz için dünya, sesler ve ritimlerle dolu dev bir orkestra! O, duyduğu her sesten bir melodi, her hareketten bir ritim çıkaran doğal bir müziksel zekâya sahip. Bu, onun sadece müzikten keyif aldığı anlamına gelmez; aynı zamanda dünyayı seslerin diliyle anladığı ve öğrendiği anlamına gelir. Bu potansiyel, onun hayatına sadece neşe değil, aynı zamanda disiplin ve duygusal bir ifade kanalı da katabilir.",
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
                                "title": "Müziksever Dinleyici",
                                "content": "Çocuğunuz müziği seven ve takdir eden bir dinleyici. Bir şarkı çaldığında keyif alır, dans edebilir. Müziksel zekâsı var, ancak bu onun baskın öğrenme veya kendini ifade etme kanalı olmayabilir. O, müziği hayatını renklendiren keyifli bir fon olarak kullanır.",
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
                                "title": "Görsel veya Fiziksel Sanatçı",
                                "content": "Çocuğunuzun kendini ifade etme tuvali sesler değil, renkler veya hareketlerdir. Müzik onun için sadece bir arka plan gürültüsü olabilir ve bu kesinlikle bir sorun değildir. Müziksel zekâsı daha az baskın olabilir, çünkü onun dehası görsel, mantıksal veya bedensel alanlarda parlamayı bekliyordur. O, enerjisini ve yaratıcılığını farklı kanallara yönlendiren bir sanatçıdır.",
                                "superPowers": [
                                                        "Bu alan henüz gelişim aşamasında.",
                                                        "Her çocuğun kendi gelişim hızı vardır.",
                                                        "Farklı alanlarda güçlü olabilir."
                                ],
                                "developmentAreas": [
                                                        "Baskı yapmadan, oyun yoluyla bu beceriyi destekleyin.",
                                                        "Profesyonel destek gerekip gerekmediğini değerlendirin."
                                ],
                                "actionStep": "Bu hafta, çocuğunuzun bu alandaki zorluklarını anlayışla karşılayın ve ona güvenli bir ortam sağlayın."}
                },
                "pointRanges": {
                        "high": 21.6,
                        "medium": 16.2
                }
        },
        {
                "id": "bedensel-zek-enerji-atleti-bu",
                "title": "Bedensel Zekâ (Enerji Atleti)",
                "description": "Bu ölçek, çocuğunuzun vücudunu kullanarak öğrenme, kendini ifade etme ve problem çözme potansiyelini, yani bedensel-kinestetik zekâsını anlamanıza yardımcı olur.",
                "icon": "fa-solid fa-chart-line",
                "questions": [
                        {
                                "text": "Genel aktivite seviyesi nasıldır? Bir yerde uzun süre oturabilir mi?",
                                "options": {
                                        "A": "Neredeyse hiç durmaz. Sürekli koşar, zıplar, tırmanır. Uzun süre oturmak onun için bir işkencedir.",
                                        "B": "Hem hareketli oyunları hem de sakin aktiviteleri sever. Bir süre oturabilir ama sonra hareket etme ihtiyacı duyar.",
                                        "C": "Genellikle sakin aktiviteleri (kitap bakma, çizim yapma) tercih eder ve uzun süre oturabilir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Kaba motor becerileri (koşma, zıplama, top atma) nasıldır?",
                                "options": {
                                        "A": "Yaşına göre oldukça çevik ve koordinelidir.",
                                        "B": "Normal bir gelişim gösterir.",
                                        "C": "Biraz sakardır, sık sık düşer veya bir yerlere çarpar."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "İnce motor becerileri (kalem tutma, makas kullanma, küçük legoları takma) nasıldır?",
                                "options": {
                                        "A": "Bu tür el becerisi gerektiren işlerde oldukça yeteneklidir.",
                                        "B": "Yapabilir ama biraz zorlanır.",
                                        "C": "Bu tür aktivitelerden pek hoşlanmaz ve çabuk sıkılır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir şeyi öğrenirken, sadece dinlemek veya izlemek yerine dokunarak ve yaparak mı daha iyi öğrenir?",
                                "options": {
                                        "A": "Kesinlikle! Bir oyuncağın nasıl çalıştığını anlamak için onu eline alıp kurcalaması gerekir.",
                                        "B": "Bazen yaparak öğrenir, bazen izleyerek.",
                                        "C": "Genellikle izleyerek veya dinleyerek daha iyi anlar."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Konuşurken ellerini, kollarını ve tüm vücudunu kullanır mı?",
                                "options": {
                                        "A": "Evet, kendini ifade ederken çok fazla jest ve mimik kullanır.",
                                        "B": "Bazen.",
                                        "C": "Hayır, genellikle sakindir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Duygularını (heyecan, öfke) nasıl ifade eder?",
                                "options": {
                                        "A": "Vücuduyla. Heyecanlandığında zıplar, öfkelendiğinde ise tepinir.",
                                        "B": "Hem vücuduyla hem de sözleriyle.",
                                        "C": "Genellikle sadece sözleriyle veya yüz ifadesiyle."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Dokunarak keşfetmeyi sever mi? (Farklı dokular, oyun hamuru, kum, su)",
                                "options": {
                                        "A": "Evet, duyusal oyunlar en sevdiği aktivitelerdir.",
                                        "B": "Hoşuna gider ama ilk tercihi değildir.",
                                        "C": "Kirli veya yapışkan şeylere dokunmaktan pek hoşlanmaz."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Rol yapma ve drama oyunlarından (bir hayvanı taklit etmek, bir karakteri canlandırmak) hoşlanır mı?",
                                "options": {
                                        "A": "Evet, bayılır! Vücudunu kullanarak farklı karakterlere bürünmek en büyük eğlencesidir.",
                                        "B": "Bazen oynar.",
                                        "C": "Bu tür oyunlar pek ilgisini çekmez."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir yerde beklemesi gerektiğinde ne yapar?",
                                "options": {
                                        "A": "Yerinde duramaz, sürekli kıpırdanır, etrafta döner.",
                                        "B": "Biraz kıpırdanır ama genellikle durumu idare edebilir.",
                                        "C": "Sakince bekleyebilir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Ona sarıldığınızda veya onu gıdıkladığınızda, fiziksel temasa nasıl tepki verir?",
                                "options": {
                                        "A": "Çok hoşuna gider, güreşmek veya boğuşmak gibi fiziksel oyunları sever.",
                                        "B": "Hoşuna gider ama daha sakin bir teması tercih eder.",
                                        "C": "Gıdıklanmaktan veya sert oyunlardan pek hoşlanmaz."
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
                                "title": "Enerji Atleti",
                                "content": "Çocuğunuzun beyni, vücudundadır! O, dünyayı oturduğu yerden izleyerek değil, ona dokunarak, içinde hareket ederek ve onu bizzat deneyimleyerek öğrenen bir enerji atleti. Bu, yüksek bedensel-kinestetik zekânın en net işaretidir. Onun için \"otur ve dinle\" demek, bir kuşa \"uçma\" demek gibidir. O, öğrenmek için hareket etmek zorundadır."
                        },
                        "medium": {
                                "title": "Dengeli Kâşif",
                                "content": "Çocuğunuz, hem bir parkta koşup oynamanın keyfini hem de bir masada sakin bir yapboz yapmanın huzurunu bilen dengeli bir kâşif. Bedensel zekâsı sağlıklıdır, ancak bu onun tek öğrenme kanalı değildir. O, duruma göre hem hareket ederek hem de oturarak öğrenebilen, esnek bir yapıya sahiptir.",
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
                                "title": "Sakin Gözlemci",
                                "content": "Çocuğunuz, dünyayı fethetmek için koşturmak yerine, onu oturduğu yerden dikkatle gözlemlemeyi ve anlamayı tercih eden bir düşünür. Bedensel zekâsı, diğer zekâ alanlarına (sözel, mantıksal veya görsel) göre daha az baskın olabilir. O, enerjisini kaslarına değil, beynine yatırmayı tercih eder. Bu, onun \"tembel\" olduğu anlamına gelmez, sadece farklı bir çalışma stiline sahip olduğu anlamına gelir."
                        }
                },
                "pointRanges": {
                        "high": 19.200000000000003,
                        "medium": 14.399999999999999
                }
        }
]
};

export default kategoriData;
