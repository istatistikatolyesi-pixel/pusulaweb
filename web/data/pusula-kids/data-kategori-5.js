// KATEGORİ: ÖZ BAKIM VE GÜNLÜK YAŞAM BECERİLERİ
const kategoriData = {
    title: "ÖZ BAKIM VE GÜNLÜK YAŞAM BECERİLERİ",
    description: "Bu kategori, çocuğunuzun giyinme, beslenme, temizlik gibi temel öz bakım görevlerini ne ölçüde kendi başına yapabildiğini ve evdeki günlük yaşama nasıl katıldığını anlamanıza odaklanır. Bu beceriler, özgüvenin ve bağımsızlığın temelini oluşturur.",
    icon: "fa-solid fa-heart",
    scales: [
        {
                "id": "kendi-basima-giyinebilirim-olcegi-bu",
                "title": "\"Kendi Başıma Giyinebilirim!\" Ölçeği",
                "description": "Bu ölçek, çocuğunuzun kendi kıyafetlerini seçme, giyinme ve soyunma gibi bağımsızlık yolundaki önemli adımlarını gözlemlemenize yardımcı olur.",
                "icon": "fa-solid fa-chart-line",
                "questions": [
                        {
                                "text": "Sabahları ne giyeceğine karar verme sürecine katılır mı?",
                                "options": {
                                        "A": "Evet, sunduğunuz birkaç seçenek arasından kendi istediğini seçer veya kendi seçmek ister.",
                                        "B": "Bazen seçmek ister ama genellikle sizin seçtiklerinizi giyer.",
                                        "C": "Hiç ilgilenmez, ne verirseniz onu giyer veya giydirmenizi bekler."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Basit bir tişörtü veya kazağı başından geçirmeye çalıştığında ne yapar?",
                                "options": {
                                        "A": "Genellikle başından ve kollarından doğru bir şekilde geçirmeyi başarır.",
                                        "B": "Dener ama genellikle kafası veya kolları sıkışır ve yardım ister.",
                                        "C": "Hiç denemez, doğrudan sizin giydirmenizi bekler."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Pantolon veya şortunu çekme konusunda ne kadar başarılıdır?",
                                "options": {
                                        "A": "Belinden tutup bacaklarını doğru deliklerden sokarak büyük ölçüde kendi giyebilir.",
                                        "B": "Oturarak giymeye çalışır ama genellikle sizin yardımınızla ayağa kalkıp çekmesi gerekir.",
                                        "C": "Tamamen sizin yardımınıza ihtiyaç duyar."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Çoraplarını giymeye çalıştığında ne olur?",
                                "options": {
                                        "A": "Topuğunu doğru yere denk getirmese de, çorabı ayağına geçirmeyi başarır.",
                                        "B": "Dener ama genellikle çorap buruşuk kalır veya sadece parmak uçlarına kadar giyebilir.",
                                        "C": "Çorap giyme girişiminde pek bulunmaz."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Fermuar, büyük düğme veya cırt cırtlı ayakkabı gibi bağlama mekanizmalarına karşı tutumu nedir?",
                                "options": {
                                        "A": "Bu mekanizmaları çözmek ve bağlamak için hevesle uğraşır ve genellikle başarır.",
                                        "B": "Dener ama genellikle sinirlenir ve yardım ister.",
                                        "C": "Bu tür detaylarla hiç uğraşmaz, doğrudan size bırakır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Soyunma konusunda ne kadar bağımsızdır?",
                                "options": {
                                        "A": "Genellikle kıyafetlerinin çoğunu kendi başına çıkarabilir.",
                                        "B": "Tişört gibi zorlandığı parçalar dışında çoğunu çıkarır.",
                                        "C": "Soyunmak için de tamamen sizin yardımınıza ihtiyaç duyar."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Hava durumuna göre kıyafet seçimi yapması gerektiğini anlar mı? (\"Dışarısı soğuk, mont giymeliyiz.\")",
                                "options": {
                                        "A": "Evet, soğuk havada şort giymek istememek gibi bir mantık kurmaya başlar.",
                                        "B": "Sizin yönlendirmenizle durumu anlar.",
                                        "C": "Anlamaz, her havada en sevdiği tişörtü giymek isteyebilir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Giyinirken bir hata yaptığında (ayakkabıyı ters giymek gibi) ne yapar?",
                                "options": {
                                        "A": "Rahatsızlığı fark edip düzeltmeye çalışır veya size \"Bu olmadı\" diye gösterir.",
                                        "B": "Fark etmez, siz söyleyene kadar o şekilde durur.",
                                        "C": "Fark etse bile umursamaz."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Kirli kıyafetlerini çıkarması ve kirli sepetine atması istendiğinde ne yapar?",
                                "options": {
                                        "A": "Genellikle bu sorumluluğu yerine getirir.",
                                        "B": "Sizin hatırlatmanız ve yönlendirmenizle yapar.",
                                        "C": "Çıkardığı kıyafetleri olduğu yere bırakır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Giyinme sürecine karşı genel tutumu nasıldır?",
                                "options": {
                                        "A": "\"Ben yapacağım!\" diyerek süreci sahiplenen, hevesli bir tavrı vardır.",
                                        "B": "Moduna göre değişir; bazen hevesli, bazen isteksizdir.",
                                        "C": "Genellikle bir angarya olarak görür ve kaçınmaya çalışır."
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
                                "title": "Bağımsız Stilist",
                                "content": "Çocuğunuz, kendi gardırobunun ve stilinin efendisi olma yolunda hızla ilerliyor! Giyinme ve soyunma becerilerinde yaşına göre oldukça bağımsızlaşmış. Bu, sadece gelişmiş ince ve kaba motor becerilerine değil, aynı zamanda \"Ben kendi işimi kendim görebilirim\" diyen güçlü bir özgüvene de işaret eder."
                        },
                        "medium": {
                                "title": "Stilist Asistanı",
                                "content": "Çocuğunuz giyinme sürecinde aktif bir rol almak istiyor, ancak hala bir stilistin (yani sizin) yardımına ve yönlendirmesine ihtiyaç duyan bir asistan gibi. Çabalamaya ve denemeye hevesli ama motor becerileri veya sabrı henüz tam olarak ustalaşmasına izin vermiyor. Bu, öğrenme sürecinin en doğal ve en önemli aşamasıdır.",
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
                                "title": "Kraliyet Terzisi Müşterisi",
                                "content": "Çocuğunuz, kendi kraliyet terzisi (yani siz) tarafından giydirilmenin konforunu ve keyfini yaşıyor. \"Ben yaparım\" demek yerine, \"Sen yap\" demeyi tercih ediyor. Bu durum, motor becerilerindeki bir gecikmeden çok, genellikle bu sürecin getirdiği hayal kırıklığından kaçınma veya sizinle kurduğu o yakın teması kaybetmeme arzusundan kaynaklanır."
                        }
                },
                "pointRanges": {
                        "high": 12.0,
                        "medium": 9.0
                }
        },
        {
                "id": "sofranin-minik-gurmesi-olcegi-beslenme",
                "title": "\"Sofranın Minik Gurmesi\" Ölçeği (Beslenme)",
                "description": "Bu ölçek, çocuğunuzun kendi kendine beslenme becerilerini, yeni yiyeceklere karşı tutumunu ve sofra adabının ilk adımlarını nasıl attığını gözlemlemenize yardımcı olur.",
                "icon": "fa-solid fa-chart-line",
                "questions": [
                        {
                                "text": "Kaşık veya çatal kullanma becerisi nasıldır?",
                                "options": {
                                        "A": "Kaşığı ve çatalı doğru bir şekilde tutar ve yemeğini dökmeden ağzına götürebilir.",
                                        "B": "Kullanmaya çalışır ama sık sık döker veya zorlandığında elleriyle yemeye döner.",
                                        "C": "Genellikle kullanmayı reddeder ve sizin yedirmenizi veya elleriyle yemeyi tercih eder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Daha önce hiç tatmadığı bir yemeği denemeye ne kadar isteklidir?",
                                "options": {
                                        "A": "Meraklıdır ve en azından bir lokma tatmaya genellikle açıktır.",
                                        "B": "Çok şüpheci yaklaşır ve denemesi için ikna edilmesi veya pazarlık yapılması gerekir.",
                                        "C": "Yeni bir yiyeceği denemeyi kesinlikle reddeder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Yemek sırasında masada ne kadar süre oturabilir?",
                                "options": {
                                        "A": "Genellikle yemeği bitene kadar masada sakince oturur.",
                                        "B": "Sürekli sandalyesinde kıpırdanır, kalkmak ister ama hatırlatılınca tekrar oturur.",
                                        "C": "Birkaç lokmadan sonra masadan kalkar ve etrafta koşuşturmaya başlar."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bardaktan veya alıştırma bardağından su içme becerisi nasıldır?",
                                "options": {
                                        "A": "Dökmeden, kendi başına rahatlıkla içebilir.",
                                        "B": "Bazen döker, özellikle bardağı çok doluysa.",
                                        "C": "Genellikle biberon veya suluk kullanmayı tercih eder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Masanın üzerindeki bir sürahiden bardağına su doldurma veya bir tabaktan meyve alma gibi basit servis işlerini dener mi?",
                                "options": {
                                        "A": "Evet, bu tür \"büyük insan\" işlerini yapmaya heveslidir.",
                                        "B": "Sizin gözetiminizde denemekten hoşlanır.",
                                        "C": "Hiç denemez, sizin servis yapmanızı bekler."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Açlık ve tokluk hissini size belli edebilir mi?",
                                "options": {
                                        "A": "Evet, \"karnım acıktı\" veya \"doydum\" gibi net ifadeler kullanır.",
                                        "B": "Genellikle huysuzlanarak veya yemeği reddederek belli eder.",
                                        "C": "Genellikle etmez, ne kadar yiyeceğine sizin karar vermeniz gerekir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Yemek seçme (picky eating) durumu nasıldır?",
                                "options": {
                                        "A": "Genellikle farklı yiyecek gruplarından (sebze, meyve, et) dengeli bir şekilde yer.",
                                        "B": "Sadece belirli, sevdiği 5-10 çeşit yemeği yer.",
                                        "C": "Çok seçicidir, genellikle sadece makarna, patates gibi belirli birkaç yiyeceği kabul eder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Yemek hazırlık sürecine (salatayı karıştırmak, sebzeleri yıkamak gibi) katılmaktan hoşlanır mı?",
                                "options": {
                                        "A": "Evet, mutfakta size yardım etmeye bayılır.",
                                        "B": "Sadece keyfi yerindeyse katılır.",
                                        "C": "Pek ilgisini çekmez."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Yemek yerken ağzını kapatması veya ağzında yemek varken konuşmaması gerektiğini anlar mı?",
                                "options": {
                                        "A": "Hatırlatıldığında bu kurallara uymaya çalışır.",
                                        "B": "Genellikle anlamaz veya umursamaz.",
                                        "C": "Bu kuralları bir oyun olarak görür ve tam tersini yapabilir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Genel olarak yemek zamanlarına karşı tutumu nasıldır?",
                                "options": {
                                        "A": "Genellikle keyifli ve ailenin bir araya geldiği pozitif bir zaman olarak görür.",
                                        "B": "Moduna göre değişir; bazen keyifli, bazen bir mücadeledir.",
                                        "C": "Genellikle bir savaş alanı gibidir, sürekli bir \"hadi ye\" mücadelesi yaşanır."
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
                                "title": "Maceracı Gurme",
                                "content": "Çocuğunuz sofrayı bir macera, yeni lezzetleri ise keşfedilecek birer hazine olarak görüyor! Kendi kendine yetebilme becerisi ve yeni tatlara karşı merakı, onun hem fiziksel hem de duyusal olarak sağlıklı bir gelişim içinde olduğunun işaretidir. Beslenme konusundaki bu pozitif tutum, hayat boyu sürecek sağlıklı yeme alışkanlıklarının temelini atar.",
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
                                "title": "Temkinli Tadımcı",
                                "content": "Çocuğunuz, yemek konusunda temkinli adımlar atan bir tadımcı. Bildiği ve güvendiği lezzetlerden oluşan güvenli bir limanı var ve bu limandan uzaklaşmakta tereddüt ediyor. Bu, 3-6 yaş döneminde çok sık görülen \"yemek seçiciliği\" (picky eating) aşamasıdır ve genellikle bir kontrol ve bağımsızlık ilan etme biçimidir. O \"kötü\" bir yiyici değil, sadece damak zevkini ve sınırlarını keşfeden bir çocuk."
                        },
                        "low": {
                                "title": "Sadık Lezzet Korumacısı",
                                "content": "Çocuğunuz, damak zevki krallığının sınırlarını çok net bir şekilde çizmiş ve bu sınırlara yabancı bir lezzetin girmesine izin vermeyen sadık bir korumacı. Beslenme onun için bir keşiften çok, bildiği ve sevdiği birkaç lezzetin tekrarlandığı bir rutindir. Bu durum genellikle sadece tatla ilgili değil, aynı zamanda kontrol, rutin ihtiyacı ve duyusal hassasiyetle de ilgilidir.",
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
                        "high": 24.0,
                        "medium": 18.0
                }
        },
        {
                "id": "banyodaki-minik-kaptan-olcegi-tuvalet",
                "title": "\"Banyodaki Minik Kaptan\" Ölçeği (Tuvalet ve Temizlik)",
                "description": "Bu ölçek, çocuğunuzun tuvalet alışkanlığı, el yıkama, diş fırçalama gibi temel hijyen ve temizlik becerilerindeki bağımsızlık düzeyini anlamanıza yardımcı olur.",
                "icon": "fa-solid fa-chart-line",
                "questions": [
                        {
                                "text": "Tuvalet ihtiyacını (çiş veya kaka) size ne kadar önceden haber verir?",
                                "options": {
                                        "A": "Genellikle ihtiyacı gelmeden önce \"tuvaletim geldi\" diyerek net bir şekilde söyler.",
                                        "B": "Son anda söyler veya bacaklarını sıkıştırmak gibi fiziksel sinyaller verir.",
                                        "C": "Genellikle altına kaçırdıktan sonra söyler veya siz fark edersiniz."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Tuvalete gittiğinde, pantolonunu indirme ve sifonu çekme gibi işlemleri ne kadar kendi yapar?",
                                "options": {
                                        "A": "Pantolonunu indirir, tuvalete oturur ve sifonu çekme gibi işlemlerin çoğunu kendi yapar.",
                                        "B": "Pantolonunu indirmek için yardım ister ama sifonu çekmeyi sever.",
                                        "C": "Neredeyse tüm adımlarda sizin yardımınıza ve yönlendirmenize ihtiyaç duyar."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "El yıkama alışkanlığı nasıldır?",
                                "options": {
                                        "A": "Özellikle dışarıdan gelince veya tuvaletten sonra, hatırlatmadan bile ellerini yıkaması gerektiğini bilir.",
                                        "B": "Sadece siz \"Hadi ellerini yıka\" dediğinizde yıkar.",
                                        "C": "El yıkamaktan kaçınır ve bunu bir angarya olarak görür."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Ellerini yıkarken sabun kullanır, köpürtür ve durular mı?",
                                "options": {
                                        "A": "Evet, el yıkamanın adımlarını bilir ve uygular.",
                                        "B": "Genellikle sadece suyun altında tutar, sabun kullanmayı unutur veya istemez.",
                                        "C": "El yıkamayı suyla oynamak için bir fırsat olarak görür."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Diş fırçalama rutinine karşı tutumu nasıldır?",
                                "options": {
                                        "A": "Rutinin bir parçası olduğunu kabul eder ve genellikle hevesle katılır.",
                                        "B": "Her gün bir mücadeleye dönüşür, sürekli bir pazarlık halindesinizdir.",
                                        "C": "Diş fırçalamayı kesinlikle reddeder, ağzını açmaz."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Banyo yapmaktan hoşlanır mı?",
                                "options": {
                                        "A": "Banyo zamanını sever, suyla oynamaktan ve yıkanmaktan keyif alır.",
                                        "B": "Moduna göre değişir; bazen sever, bazen istemez.",
                                        "C": "Genellikle banyo yapmaktan veya saçını yıkatmaktan nefret eder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Banyoda kendi vücudunu lifle veya elleriyle yıkamaya çalışır mı?",
                                "options": {
                                        "A": "Evet, sizi taklit ederek kendi kendini yıkama girişimlerinde bulunur.",
                                        "B": "Sadece suyla oynamakla ilgilenir.",
                                        "C": "Hiç denemez, tamamen sizin onu yıkamanızı bekler."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Burnu aktığında ne yapar?",
                                "options": {
                                        "A": "Bir peçete ister ve burnunu kendi silmeye çalışır.",
                                        "B": "Eliyle siler veya burnunu çekerek durumu idare etmeye çalışır.",
                                        "C": "Siz silene kadar akmasına izin verir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Üstü kirlendiğinde veya ıslandığında rahatsız olur mu?",
                                "options": {
                                        "A": "Evet, genellikle rahatsız olur ve değiştirmek istediğini belli eder.",
                                        "B": "Sadece çok ıslak veya yapış yapış ise rahatsız olur.",
                                        "C": "Pek umursamaz, o şekilde oynamaya devam eder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Tırnaklarının kesilmesi gerektiğinde nasıl tepki verir?",
                                "options": {
                                        "A": "Sakince durur veya biraz huysuzlansa da izin verir.",
                                        "B": "Büyük bir olay çıkarır, elini veya ayağını sürekli çeker.",
                                        "C": "Bu, evdeki en büyük savaşlardan biridir."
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
                                "title": "Bağımsız Hijyen Şampiyonu",
                                "content": "Çocuğunuz, kendi vücudunun ve temizliğinin sorumluluğunu almaya başlamış küçük bir şampiyon! Temel hijyen rutinlerini içselleştirmiş ve bu görevleri büyük ölçüde kendi başına yapabiliyor. Bu, sadece motor becerilerinin geliştiğini değil, aynı zamanda sağlıklı yaşam alışkanlıklarının da temelini attığını gösteren harika bir işarettir.",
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
                                "title": "Banyo Asistanı",
                                "content": "Çocuğunuz, temizlik ve hijyenin önemini anlıyor ama bu süreçte hala sizin yönlendirmenize ve yardımınıza ihtiyaç duyan bir asistan konumunda. Kuralları biliyor (\"Yemekten önce eller yıkanır\") ama uygulamak için sık sık sizin hatırlatmanıza gerek duyuyor. Bu, öğrenme ve alışkanlık kazanma sürecinin en doğal parçasıdır."
                        },
                        "low": {
                                "title": "Oyun Odaklı Kâşif",
                                "content": "Çocuğunuz için dünya keşfedilecek dev bir oyun parkı ve temizlik gibi rutinler bu oyunu bölen sıkıcı molalar gibidir. Onun için el yıkamak, suyla oynamak; diş fırçalamak ise ağza giren yabancı bir nesneye karşı verilen bir mücadeledir. Bu bir karşı gelme veya \"yaramazlık\" değil, oyun odaklı beyninin doğal bir tepkisidir. Göreviniz, bu sıkıcı molaları da oyunun bir parçası haline getirmektir."
                        }
                },
                "pointRanges": {
                        "high": 19.200000000000003,
                        "medium": 14.399999999999999
                }
        },
        {
                "id": "minik-ev-sefi-olcegi-ev",
                "title": "\"Minik Ev Şefi\" Ölçeği (Ev İşlerine Katılım)",
                "description": "Bu ölçek, çocuğunuzun oyuncaklarını toplama, sofraya yardım etme gibi basit ev işlerine katılımını ve ailenin bir parçası olarak sorumluluk alma konusundaki ilk adımlarını gözlemlemenize yardımcı olur.",
                "icon": "fa-solid fa-chart-line",
                "questions": [
                        {
                                "text": "Oyun oynadıktan sonra oyuncaklarını toplama zamanı geldiğinde ne yapar?",
                                "options": {
                                        "A": "Genellikle görevinin bir parçası olduğunu bilir ve kendi oyuncaklarını kutusuna koyar.",
                                        "B": "Sadece siz yardım ederseniz veya bir oyun haline getirirseniz toplar.",
                                        "C": "Toplamayı reddeder ve bu görevi tamamen size bırakır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Sofrayı kurarken size yardım etmesini istediğinizde nasıl bir tavır sergiler?",
                                "options": {
                                        "A": "Peçeteleri veya kırılmayacak tabakları masaya taşımak gibi basit görevleri yapmaktan keyif alır.",
                                        "B": "Sadece o an canı isterse katılır.",
                                        "C": "Bu görevi pek umursamaz."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Yemekten sonra kendi tabağını, kaşığını mutfak tezgahına götürmesi istendiğinde ne yapar?",
                                "options": {
                                        "A": "Genellikle bu sorumluluğu yerine getirir.",
                                        "B": "Sürekli hatırlatmanız gerekir.",
                                        "C": "Masadan kalkar ve tabağını orada bırakır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Küçük bir evcil hayvanınız varsa, onun suyunu veya mamasını koyma görevine katılır mı?",
                                "options": {
                                        "A": "Evet, bu sorumluluğu benimser ve hayvanla ilgilenmekten hoşlanır.",
                                        "B": "Sadece siz yaparken izler veya çok küçük bir kısmına yardım eder.",
                                        "C": "Hayvanla oynamakla ilgilenir ama bakımıyla ilgilenmez."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Siz evde temizlik yaparken o ne yapar?",
                                "options": {
                                        "A": "Kendine küçük bir bez veya oyuncak süpürge alarak sizi taklit etmeye ve \"yardım etmeye\" çalışır.",
                                        "B": "Ne yaptığınızı merakla izler.",
                                        "C": "Kendi oyununa dalar, sizin ne yaptığınızla ilgilenmez."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Alışverişten geldiğinizde, hafif poşetleri veya kendi aldığı bir şeyi taşımanıza yardım eder mi?",
                                "options": {
                                        "A": "Evet, \"Ben de taşıyacağım!\" diyerek hevesle yardım etmeye çalışır.",
                                        "B": "Sadece siz teklif ederseniz yardım eder.",
                                        "C": "Etmez."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Kirli çamaşırlarını kirli sepetine atması gerektiğini bilir mi?",
                                "options": {
                                        "A": "Evet, genellikle çıkardığı kıyafetleri doğru yere atar.",
                                        "B": "Siz hatırlattığınızda atar.",
                                        "C": "Genellikle çıkardığı yerde bırakır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bahçe işleri gibi bir aktiviteye ne kadar katılır? (Çiçek sulama, yaprak toplama vb.)",
                                "options": {
                                        "A": "Bu tür işlere bayılır, hemen dahil olmak ister.",
                                        "B": "Bir süre ilgilenir, sonra sıkılıp başka bir oyuna geçer.",
                                        "C": "Toprakla veya bitkilerle uğraşmaktan pek hoşlanmaz."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Yaptığı bir \"ev işi\" için onu takdir ettiğinizde ne hisseder?",
                                "options": {
                                        "A": "Çok gururlanır ve tekrar yardım etmek için motive olur.",
                                        "B": "Hoşuna gider ama davranışını pek değiştirmez.",
                                        "C": "Pek bir tepki vermez."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Genel olarak evdeki işleyişe kendini ne kadar \"dahil\" hisseder?",
                                "options": {
                                        "A": "Ailenin bir parçası olarak, evin düzenine katkıda bulunması gerektiğini anlar.",
                                        "B": "Evin, kendisine hizmet edilen bir yer olduğunu düşünür.",
                                        "C": "Bu kavramları henüz düşünmez, sadece kendi oyun ve ihtiyaçlarına odaklıdır."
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
                                "title": "Katılımcı Takım Oyuncusu",
                                "content": "Çocuğunuz, aileyi bir takım olarak görmeye ve kendisinin de bu takımın önemli bir oyuncusu olduğunu hissetmeye başlamış! Ev işlerini bir angarya olarak değil, ailenin ortak yaşamına bir katkı olarak görüyor. Bu, onun sadece sorumluluk bilincini değil, aynı zamanda aidiyet ve \"biz\" olma duygusunu da geliştirdiğini gösteren harika bir işarettir."
                        },
                        "medium": {
                                "title": "Hevesli Gönüllü",
                                "content": "Çocuğunuz, ev işlerine yardım etme potansiyeli taşıyan ama bunu düzenli bir sorumluluktan çok, o anki moduna ve hevesine bağlı olarak yapan bir gönüllü gibi. Sizi taklit etmeyi ve \"büyük işleri\" yapmayı sever ama bu ilgi genellikle kısa sürelidir. Bu, sorumluluk bilincinin gelişmeye başladığı ama henüz bir alışkanlığa dönüşmediği anlamına gelir."
                        },
                        "low": {
                                "title": "Gözlemci Misafir",
                                "content": "Çocuğunuz, evinizi konforlu bir otel, kendisini de bu otelde keyifle vakit geçiren bir misafir olarak görüyor! Ev işlerinin nasıl yapıldığını gözlemler ama bu sürecin bir parçası olma ihtiyacı hissetmez. Bu onun \"şımarık\" veya \"tembel\" olduğu anlamına gelmez; sadece henüz evdeki yaşamın ortak bir sorumluluk gerektirdiği fikrini kavrayamadığı anlamına gelir. Onun için ev, oyun ve bakım ihtiyaçlarının karşılandığı bir yerdir."
                        }
                },
                "pointRanges": {
                        "high": 19.200000000000003,
                        "medium": 14.399999999999999
                }
        },
        {
                "id": "guvenlik-gozcusu-olcegi-temel-guvenlik",
                "title": "\"Güvenlik Gözcüsü\" Ölçeği (Temel Güvenlik Bilinci)",
                "description": "Bu ölçek, çocuğunuzun prizler, sıcak nesneler, yabancılar ve trafik gibi temel güvenlik konularındaki farkındalığını ve kurallara uyma eğilimini anlamanıza yardımcı olur.",
                "icon": "fa-solid fa-chart-line",
                "questions": [
                        {
                                "text": "Evdeki prizlere veya elektrikli aletlere karşı nasıl bir tutum sergiler?",
                                "options": {
                                        "A": "Onlara dokunmanın tehlikeli olduğunu bilir ve genellikle uzak durur.",
                                        "B": "Merak eder ve dokunmaya çalışır ama \"Hayır, tehlikeli!\" uyarınıza uyar.",
                                        "C": "Uyarılarınıza rağmen sürekli prizlere bir şeyler sokmaya veya kabloları çekmeye çalışır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Sıcak bir fırın veya ocak gördüğünde ne yapar?",
                                "options": {
                                        "A": "\"Sıcak, cıs!\" gibi ifadelerle tehlikeyi anladığını belli eder ve yaklaşmaz.",
                                        "B": "Merakla yaklaşır ama sizin uyarınızla geri çekilir.",
                                        "C": "Tehlikenin farkında değildir ve dokunmaya çalışabilir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Yolda yürürken elinizi tutma kuralına ne kadar uyar?",
                                "options": {
                                        "A": "Özellikle kalabalık ve tehlikeli yerlerde elinizi tutması gerektiğini bilir ve genellikle bırakmaz.",
                                        "B": "Sık sık elini bırakıp koşmak ister ama hatırlatılınca tekrar tutar.",
                                        "C": "Elinizi tutmayı reddeder ve sürekli sizden uzağa koşmaya çalışır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Tanımadığı bir yetişkin ona şeker veya oyuncak teklif etse, bu durumdaki kuralı (yabancılarla konuşmamak/bir şey almamak) bilir mi?",
                                "options": {
                                        "A": "Evet, bu kuralı bilir ve böyle bir durumda size gelmesi gerektiğini anlar.",
                                        "B": "Kuralı bilir ama o anki cazip teklif karşısında kafası karışabilir.",
                                        "C": "Tehlikenin farkında değildir ve teklifi kabul edebilir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Evde küçük ve yutabileceği nesnelerle (düğme, bozuk para) oynar mı?",
                                "options": {
                                        "A": "Bunların ağza alınmaması gerektiğini bilir.",
                                        "B": "Merak edip ağzına götürebilir ama uyarılınca bırakır.",
                                        "C": "Sık sık ağzına bir şeyler sokma eğilimindedir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Makas, bıçak gibi keskin nesnelere karşı tutumu nedir?",
                                "options": {
                                        "A": "Bunların sadece yetişkinlerin kullanabileceği tehlikeli aletler olduğunu anlar.",
                                        "B": "Onlarla oynamak için büyük bir istek duyar ve sürekli denetim gerektirir.",
                                        "C": "Tehlikenin farkında değildir ve onları birer oyuncak olarak görebilir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir sandalyeye veya koltuğa tırmanırken, dengesini ve olası düşme tehlikesini tartar mı?",
                                "options": {
                                        "A": "Genellikle kendi sınırlarını bilir ve tehlikeli hareketlerden kaçınır.",
                                        "B": "Çok cesurdur ve sık sık tehlikeli tırmanışlara girişir.",
                                        "C": "Düşme tehlikesini pek algılamaz, sık sık sakarlık yapar."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Araba koltuğuna oturma ve kemerini takma kuralına ne kadar uyar?",
                                "options": {
                                        "A": "Bu kuralı benimsemiştir ve genellikle sorun çıkarmaz.",
                                        "B": "Her seferinde pazarlık yapar veya ağlar ama sonunda oturur.",
                                        "C": "Kemerini takmayı kesinlikle reddeder ve bu her yolculukta bir krize neden olur."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Sizden izinsiz evden veya parktan dışarı çıkmaya çalışır mı?",
                                "options": {
                                        "A": "Hayır, siz olmadan bir yere gitmemesi gerektiğini bilir.",
                                        "B": "Bazen gözden kaybolur ama genellikle çok uzağa gitmez.",
                                        "C": "Evet, bu konuda sürekli bir denetim gerektirir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "\"Hayır\" veya \"Dur\" dediğinizde, bunun genellikle onun güvenliği için olduğunu anlar mı?",
                                "options": {
                                        "A": "Evet, bu komutların genellikle bir tehlike anında geldiğini anlar ve durur.",
                                        "B": "Genellikle anlar ama bazen bir oyun olarak algılayıp kaçmaya devam edebilir.",
                                        "C": "Genellikle anlamaz ve bir kısıtlama olarak algılayıp daha çok yapmaya çalışır."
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
                                "title": "Minik Güvenlik Gözcüsü",
                                "content": "Çocuğunuz, kendi güvenliğinin sorumluluğunu almaya başlamış küçük bir gözcü! Tehlikeli durumları fark etme ve temel güvenlik kurallarını içselleştirme konusunda yaşına göre oldukça ileride. Bu, onun sadece kuralları ezberlediğini değil, aynı zamanda neden-sonuç ilişkisi kurarak davranışlarının olası sonuçlarını tahmin etmeye başladığını da gösterir.",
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
                                "title": "Meraklı Kâşif",
                                "content": "Çocuğunuz dünyayı keşfetme arzusu ile güvenlik kuralları arasında gidip gelen meraklı bir kâşif. Tehlikeleri anlamaya başlıyor ama merakı sık sık galip geliyor. Kuralları biliyor ama sınırları test etmekten de kendini alamıyor. Bu, bu yaş grubunun en tipik özelliğidir: dünya, dokunulması ve denenmesi gereken dev bir deney laboratuvarıdır ve sizin göreviniz de baş laborant olmaktır.",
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
                                "title": "Korkusuz Maceracı",
                                "content": "Çocuğunuz, tehlike kavramını henüz tam olarak anlamayan ve ölümsüz olduğuna inanan korkusuz bir maceracı! Onun için her şey bir oyuncak, her yer bir tırmanma parkurudur. Bu, onun \"yaramaz\" olduğu anlamına gelmez; sadece beyninin sonuçları öngörme ve tehlikeyi algılama bölümünün henüz gelişmediği anlamına gelir. O, anı yaşar ve o an sadece keşfetmekle ilgilidir."
                        }
                },
                "pointRanges": {
                        "high": 16.8,
                        "medium": 12.6
                }
        }
]
};

export default kategoriData;
