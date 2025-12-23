// KATEGORİ: SOSYAL VE OYUN BECERİLERİ
const kategoriData = {
    title: "SOSYAL VE OYUN BECERİLERİ",
    description: "Bu kategori, çocuğunuzun diğer insanlarla (hem yetişkinler hem de akranları) nasıl etkileşim kurduğunu, oyun oynama biçimini ve sosyal bir ortamda kendini nasıl konumlandırdığını anlamanıza odaklanır.",
    icon: "fa-solid fa-heart",
    scales: [
        {
                "id": "oyun-stili-olcegi",
                "title": "Oyun Stili Ölçeği",
                "description": "Tek Başına mı, Birlikte mi?",
                "icon": "fa-solid fa-chart-line",
                "questions": [
                        {
                                "text": "Parkta veya bir oyun alanında, diğer çocukların olduğu bir ortamda genellikle ne yapar?",
                                "options": {
                                        "A": "Diğer çocukların oyunlarına katılmaya çalışır, onlarla konuşur veya ortak bir oyun başlatır.",
                                        "B": "Diğer çocukların yakınında, onlarla aynı tür oyuncaklarla ama kendi başına oynar. Göz teması kurar ama pek etkileşime girmez.",
                                        "C": "Diğer çocuklardan uzakta, kendi başına oynamayı veya sadece onları izlemeyi tercih eder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Eve bir arkadaşı oynamaya geldiğinde genellikle nasıl bir oyun kurarlar?",
                                "options": {
                                        "A": "Evcilik, doktorculuk gibi ortak bir hayal gücüne dayalı, rollerin olduğu oyunlar oynarlar.",
                                        "B": "Her ikisi de aynı odada, benzer oyuncaklarla ama kendi ayrı oyunlarını oynarlar.",
                                        "C": "Genellikle her biri odanın farklı köşelerinde, tamamen kendi oyuncaklarıyla ilgilenir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Yapboz veya lego gibi bir aktiviteyi bir arkadaşıyla birlikte yapması gerektiğinde ne olur?",
                                "options": {
                                        "A": "\"O parçayı sen koy, bunu da ben takayım\" gibi işbirliği yapar.",
                                        "B": "Yapbozun kendi bölümünü yapar, arkadaşının ne yaptığıyla pek ilgilenmez.",
                                        "C": "Tüm yapbozu kendi yapmak ister ve arkadaşının müdahalesinden hoşlanmaz."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir grup içinde oynanan \"körebe\" veya \"saklambaç\" gibi kurallı oyunlara katılır mı?",
                                "options": {
                                        "A": "Evet, grubun bir parçası olmaktan ve kurallara uymaktan keyif alır.",
                                        "B": "Katılır ama genellikle kendi bildiği gibi oynamaya çalışır.",
                                        "C": "Bu tür grup oyunlarına katılmaktan kaçınır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Oyun oynarken diğer çocuklarla ne sıklıkta konuşur veya ses çıkarır?",
                                "options": {
                                        "A": "Sürekli! Oyunun bir parçası olarak onlarla konuşur, güler ve etkileşime girer.",
                                        "B": "Ara sıra birkaç kelime söyler ama genellikle sessizce oynar.",
                                        "C": "Neredeyse hiç konuşmaz."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir arkadaşı bir kule yaparken, o da yanına oturup bir kule yapmaya başlar mı?",
                                "options": {
                                        "A": "Evet ve \"Bak benimki daha yüksek oldu!\" gibi bir etkileşim başlatır.",
                                        "B": "Evet ama kendi kulesine odaklanır, diğer kuleyle pek ilgilenmez.",
                                        "C": "Hayır, ilgisini çekmez ve tamamen farklı bir şeyle oynamaya devam eder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "\"Hadi hep beraber bir resim yapalım\" dediğinizde tepkisi ne olur?",
                                "options": {
                                        "A": "Heyecanlanır ve ortak bir resim yapma fikrini sever.",
                                        "B": "Kendi kağıdına kendi resmini yapmayı tercih eder.",
                                        "C": "Resim yapmak istemez veya tek başına yapmak ister."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Oyun sırasında bir oyuncak hem onun hem de arkadaşının oynaması için gerekliyse (örneğin bir top), ne olur?",
                                "options": {
                                        "A": "Topu birbirlerine atarak veya sırayla oynayarak ortak bir çözüm bulurlar.",
                                        "B": "Genellikle topu bir süre biri, bir süre diğeri alır ama birlikte oynamazlar.",
                                        "C": "Top için kavga çıkar ve genellikle biri oyunu bırakır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Diğer çocukların ne oynadığını izler mi?",
                                "options": {
                                        "A": "Evet ve sonra onlara katılmak için bir yol arar.",
                                        "B": "Evet ama genellikle sadece izlemekle yetinir, katılmaya çalışmaz.",
                                        "C": "Hayır, diğer çocukların oyunları pek ilgisini çekmez."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Oyun bittikten sonra size günü anlatırken hangi ifadeyi daha sık kullanır?",
                                "options": {
                                        "A": "\"Biz bugün kale yaptık.\"",
                                        "B": "\"Ben bugün arabalarla oynadım.\"",
                                        "C": "Genellikle ne oynadığını pek anlatmaz."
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
                                "title": "Takım Kaptanı",
                                "content": "Çocuğunuz, sosyal oyunun en gelişmiş aşamalarından olan \"İşbirlikçi Oyun\" evresine girmiş veya girmek üzere. Onun için oyun, sadece bir aktivite değil, aynı zamanda başkalarıyla bağ kurma, ortak hedefler belirleme ve birlikte bir şeyler yaratma sanatıdır. Bu, onun sosyal becerilerinin ve duygusal zekasının yaşına göre ne kadar iyi geliştiğinin bir işaretidir."
                        },
                        "medium": {
                                "title": "Paralel Evren Kâşifi",
                                "content": "Çocuğunuz, sosyal gelişimin en önemli ve en normal aşamalarından birinde: \"Paralel Oyun\" evreninde! Bu evrende, çocuklar bir arada ama aslında yalnızdır. Birbirlerinin yanında, benzer oyuncaklarla oynarlar ama aralarında pek bir etkileşim yoktur. Bu, \"asosyal\" oldukları anlamına gelmez. Tam tersine, bu, sosyalleşmeyi öğrenmenin en güvenli yoludur. Birbirlerini izler, taklit eder ve bir sonraki aşama olan işbirlikçi oyuna hazırlanırlar."
                        },
                        "low": {
                                "title": "Kendi Dünyasının Mimarı",
                                "content": "Çocuğunuz, kendi hayal gücünün ve yaratıcılığının efendisi olduğu \"Tek Başına Oyun\" aşamasının keyfini çıkarıyor. Bu, gelişimsel olarak son derece önemli ve sağlıklı bir evredir. Tek başına oyun, çocuğun odaklanma, problem çözme ve hayal gücünü kullanma gibi kritik becerileri geliştirdiği bir laboratuvardır. Onun diğer çocuklarla oynamaması, onları sevmediği veya bir sorunu olduğu anlamına gelmez; sadece şu an kendi iç dünyasını inşa etmekle meşgul olduğu anlamına gelir."
                        }
                },
                "pointRanges": {
                        "high": 19.200000000000003,
                        "medium": 14.399999999999999
                }
        },
        {
                "id": "iletisim-becerileri-olcegi",
                "title": "İletişim Becerileri Ölçeği",
                "description": "Kendini Nasıl İfade Ediyor?",
                "icon": "fa-solid fa-chart-line",
                "questions": [
                        {
                                "text": "Ulaşamadığı bir oyuncağı istediğinde genellikle ne yapar?",
                                "options": {
                                        "A": "\"Anne, o kırmızı arabayı bana verir misin?\" gibi tam bir cümle kurar.",
                                        "B": "\"Araba\" der ve parmağıyla işaret eder.",
                                        "C": "Sadece işaret eder, mızmızlanır veya ağlar."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Ona \"Ayakkabılarını giy ve montunu al\" gibi iki adımlı bir komut verdiğinizde ne yapar?",
                                "options": {
                                        "A": "Genellikle her iki komutu da anlar ve yerine getirir.",
                                        "B": "Genellikle ilk komutu yapar ama ikincisini unutur veya tekrar sormanız gerekir.",
                                        "C": "Kafası karışır, hiçbirini yapmayabilir veya sadece son söylediğinizi yapar."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Size gün içinde ne yaptığını anlatmaya çalıştığında, konuşması nasıldır?",
                                "options": {
                                        "A": "Birkaç cümleyi bir araya getirerek basit bir olay örgüsü anlatabilir.",
                                        "B": "Tek tek kelimelerle veya kısa, kopuk ifadelerle anlatmaya çalışır.",
                                        "C": "Anlatmak yerine, genellikle yaptığı şeyi eylemleriyle gösterir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Konuşurken sık sık \"Neden?\" diye sorar mı?",
                                "options": {
                                        "A": "Evet, dünyayı anlamak için sürekli \"Neden?\" diye sorar.",
                                        "B": "Bazen sorar.",
                                        "C": "Neredeyse hiç sormaz."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Sizin ses tonunuzdaki duyguyu (mutlu, kızgın, üzgün) anladığını belli eder mi?",
                                "options": {
                                        "A": "Evet, ses tonuma göre davranışlarını veya yüz ifadesini değiştirir.",
                                        "B": "Sadece çok belirgin olduğunda (bağırdığımda) fark eder.",
                                        "C": "Genellikle fark etmez, sadece kelimelere odaklanır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir hikaye kitabındaki resimlere bakarak, orada ne olduğu hakkında konuşabilir mi?",
                                "options": {
                                        "A": "Evet, \"Bak köpek koşuyor!\" gibi basit cümlelerle resmi anlatabilir.",
                                        "B": "Sadece resimdeki nesnelerin adını söyler (\"Köpek\", \"Top\").",
                                        "C": "Genellikle sessizce bakar veya sadece sayfayı çevirmek ister."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Yabancı kelimeler duyduğunda veya anlamadığı bir şey olduğunda ne yapar?",
                                "options": {
                                        "A": "\"O ne demek?\" diye sorar.",
                                        "B": "Anlamamış gibi size bakar.",
                                        "C": "Görmezden gelir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Konuşması ne kadar anlaşılırdır? (Aile dışından biri tarafından)",
                                "options": {
                                        "A": "Neredeyse tamamen anlaşılırdır.",
                                        "B": "Genellikle anlaşılırdır ama bazı kelimeleri sadece aile anlar.",
                                        "C": "Konuşmasının büyük bir kısmı yabancılar için anlaşılmazdır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Oyun oynarken kendi kendine konuşur veya oyuncaklarını konuşturur mu?",
                                "options": {
                                        "A": "Evet, oyunlarının önemli bir parçası budur.",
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
                                "text": "Bir ihtiyacını (su, tuvalet) size nasıl belli eder?",
                                "options": {
                                        "A": "\"Su istiyorum\" veya \"Tuvaletim geldi\" diyerek net bir şekilde söyler.",
                                        "B": "\"Su, su\" gibi tek kelimeyle veya sizi tuvalete doğru çekiştirerek.",
                                        "C": "Sadece huysuzlanarak veya ağlayarak, nedenini sizin bulmanız gerekir."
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
                                "title": "Minik Hikâye Anlatıcısı",
                                "content": "Çocuğunuz, kelimelerin gücünü keşfetmiş bir hikâye anlatıcısı olma yolunda ilerliyor. Karmaşık cümleler kurma, soyut sorular sorma (\"Neden?\") ve başkalarının söylediklerini anlama becerisi yaşına göre oldukça gelişmiş durumda. Bu, sadece güçlü bir dil becerisine değil, aynı zamanda gelişmiş bir bilişsel kapasiteye de işaret eder."
                        },
                        "medium": {
                                "title": "İhtiyaç Bildirme Uzmanı",
                                "content": "Çocuğunuz, temel ihtiyaçlarını ve isteklerini size bildirme konusunda oldukça yetkin bir iletişimci. \"Su\", \"Park\", \"Anne gel\" gibi kısa ama etkili ifadelerle dünyasında yolunu bulabiliyor. Dil gelişimi normal ve sağlıklı bir seyirde ilerliyor. Henüz karmaşık hikayeler anlatmasa da, iletişimin temel amacını – yani mesajı karşı tarafa iletmeyi – başarıyla gerçekleştiriyor."
                        },
                        "low": {
                                "title": "Beden Dili Virtüözü",
                                "content": "Çocuğunuz, kelimelerden çok daha fazlasıyla iletişim kuruyor. O, bir beden dili virtüözü! İşaret etmek, sizi bir yere çekiştirmek, mimikler yapmak veya sesler çıkarmak, onun kendini ifade etme biçimi. Bu, dil gelişiminde bir sorun olduğu anlamına gelmek zorunda değildir; sadece sözel ifadenin henüz onun için en kolay yol olmadığını gösterir. Önemli olan, onun iletişim kurma \"niyetidir\"."
                        }
                },
                "pointRanges": {
                        "high": 19.200000000000003,
                        "medium": 14.399999999999999
                }
        },
        {
                "id": "paylasma-ve-isbirligi-olcegi",
                "title": "Paylaşma ve İşbirliği Ölçeği",
                "description": "\"Benim\" mi, \"Bizim\" mi?",
                "icon": "fa-solid fa-chart-line",
                "questions": [
                        {
                                "text": "Bir arkadaşı, onun o an oynadığı en sevdiği oyuncağıyla oynamak istediğinde ne yapar?",
                                "options": {
                                        "A": "\"Ben bitirince sana vereceğim\" der veya bir süre sonra oyuncağı arkadaşına verir.",
                                        "B": "Oyuncağı vermek istemez ama sizin ısrarınızla veya pazarlıkla (örneğin başka bir oyuncak karşılığında) verir.",
                                        "C": "Oyuncağına sıkıca sarılır, \"Bu benim!\" der ve kesinlikle vermeyi reddeder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir kâse dolusu krakeri bir arkadaşıyla paylaşması gerektiğinde nasıl davranır?",
                                "options": {
                                        "A": "Kâseyi arkadaşına uzatır ve onun da almasına izin verir.",
                                        "B": "Önce kendisi birkaç tane alır, sonra isteksizce uzatır.",
                                        "C": "Kâseyi kendine çeker ve hepsinin kendi hakkı olduğunu düşünür."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Büyük bir resim kağıdına bir arkadaşıyla birlikte resim yapmaları istendiğinde ne yapar?",
                                "options": {
                                        "A": "Keyif alır, arkadaşıyla konuşarak ortak bir şeyler çizmeye çalışır.",
                                        "B": "Kağıdın sadece kendi tarafını kullanır ve arkadaşının ne yaptığıyla pek ilgilenmez.",
                                        "C": "Tüm kağıdı kendisi kullanmak ister ve arkadaşının alanını işgal eder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Parktaki kaydırak için sıra beklemesi gerektiğinde ne yapar?",
                                "options": {
                                        "A": "Sıranın kendisine gelmesini sabırla bekler.",
                                        "B": "Sürekli \"Ne zaman sıra bana gelecek?\" diye sorar ama genellikle sırayı bozmaz.",
                                        "C": "Kaynağını öne geçmeye çalışır veya beklemek istemediği için ağlar."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Oyun oynarken başka bir çocuk \"Ben de oynayabilir miyim?\" diye sorduğunda tepkisi ne olur?",
                                "options": {
                                        "A": "\"Evet, gel!\" diyerek onu oyuna dahil eder.",
                                        "B": "Ne yapacağını bilemez bir şekilde size bakar.",
                                        "C": "\"Hayır, oynayamazsın\" der."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Oyun sonrası oyuncakları birlikte toplama zamanı geldiğinde nasıl davranır?",
                                "options": {
                                        "A": "Genellikle işbirliği yapar ve toplama sürecine katılır.",
                                        "B": "Sadece sevdiği oyuncakları veya birkaç parçayı toplar.",
                                        "C": "Toplamayı reddeder veya siz toplarken oynamaya devam eder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Ona yeni alınmış bir oyuncağı arkadaşıyla paylaşması söylendiğinde ne yapar?",
                                "options": {
                                        "A": "Yeni olduğu için biraz tereddüt etse de, paylaşmaya razı olur.",
                                        "B": "Sadece siz başında durursanız ve sürekli hatırlatırsanız paylaşır.",
                                        "C": "Kesinlikle paylaşmaz, oyuncağını saklar."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Boyama yaparken arkadaşının istediği bir boya kalemi onun elindeyse ne yapar?",
                                "options": {
                                        "A": "\"Benim işim bitince alabilirsin\" der veya o an kullanmıyorsa direkt verir.",
                                        "B": "Kalemi vermek istemez, \"Bu bana lazım\" der.",
                                        "C": "Kalemi saklar veya vermemek için elinde sıkıca tutar."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir arkadaşı onunla oyuncağını paylaştığında ne hisseder?",
                                "options": {
                                        "A": "Çok mutlu olur ve bu durumun bir dahaki sefere kendisinin de paylaşması için bir teşvik olduğunu anlar.",
                                        "B": "Oyuncağı alır ama bu durum kendi davranışını pek etkilemez.",
                                        "C": "Bunu normal bir durum olarak görür, özel bir tepki vermez."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir kuleyi bir arkadaşıyla birlikte yapmaları gerektiğinde, arkadaşının koyduğu bir parçayı beğenmezse ne yapar?",
                                "options": {
                                        "A": "\"Bence bu parçayı şuraya koysak daha iyi olur\" gibi bir öneride bulunur.",
                                        "B": "Arkadaşının koyduğu parçayı sessizce değiştirir.",
                                        "C": "Sinirlenir ve \"Öyle değil!\" diyerek parçayı söker."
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
                                "title": "Cömert Kalpli Diplomat",
                                "content": "Çocuğunuz, sosyal ilişkilerin temel para birimi olan paylaşmanın ve işbirliğinin değerini anlamaya başlamış. Başkalarıyla bir şeyler paylaşmanın veya bir hedefe birlikte ulaşmanın getirdiği mutluluğu keşfediyor. Bu, onun sadece cömert bir kalbe sahip olduğunu değil, aynı zamanda karmaşık sosyal kuralları anlayan bir diplomata dönüştüğünü de gösterir.",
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
                                "title": "Pazarlıkçı Tüccar",
                                "content": "Çocuğunuz için dünya bir ticaret merkezi ve oyuncaklar da en değerli mallar! Paylaşmanın sosyal bir gereklilik olduğunu anlıyor ama bu ticaretten kârlı çıkmak istiyor. Genellikle yetişkin yönlendirmesi, pazarlık veya bir teşvik ile paylaşmaya ikna oluyor. Bu, gelişimsel olarak çok normal bir aşamadır; o, sosyal kuralları ve mülkiyet kavramını öğrenmeye çalışan bir tüccar.",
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
                                "title": "\"Benim!\" Kalesinin Muhafızı",
                                "content": "\"BENİM!\" Bu kelime, çocuğunuzun krallığının milli marşı. Bu yaş grubunda bu son derece normal ve sağlıklıdır. O, \"bencil\" değil; sadece kendi benliğini, sınırlarını ve mülkiyet kavramını tanımlamaya çalışan bir muhafız. Bir oyuncağı paylaşmayı reddetmesi, \"kötü\" bir çocuk olduğu anlamına gelmez. Bu, \"Bu oyuncak benim ve ben varım, benim de bir iradem var\" demenin en ilkel yoludur."
                        }
                },
                "pointRanges": {
                        "high": 16.8,
                        "medium": 12.6
                }
        },
        {
                "id": "liderlik-kirintilari-olcegi",
                "title": "Liderlik Kırıntıları Ölçeği",
                "description": "Oyunu Yöneten mi, Uyan mı?",
                "icon": "fa-solid fa-chart-line",
                "questions": [
                        {
                                "text": "Birkaç çocuk bir araya geldiğinde ve ne oynayacaklarına karar verilmediğinde, genellikle ne yapar?",
                                "options": {
                                        "A": "\"Hadi evcilik oynayalım, ben baba olayım!\" gibi bir fikir atarak oyunu başlatır.",
                                        "B": "Diğer çocukların ne yapacağını bekler ve bir oyun başladığında ona katılır.",
                                        "C": "Genellikle tek başına oynamaya başlar."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Hayali bir oyun (restorancılık, okulculuk) oynanırken genellikle hangi roldedir?",
                                "options": {
                                        "A": "Öğretmen, anne/baba, yönetici gibi oyunu yönlendiren rollerdedir.",
                                        "B": "Öğrenci, çocuk, müşteri gibi yönlendirilen rolleri alır.",
                                        "C": "Oyuna kendi kurallarını eklemeye çalışır veya rolden kolayca çıkar."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir oyunu oynarken, \"Hayır, öyle değil, böyle yapalım\" diyerek kuralları veya gidişatı değiştirir mi?",
                                "options": {
                                        "A": "Evet, oyunun daha eğlenceli olması için sık sık yeni fikirler sunar.",
                                        "B": "Genellikle mevcut kurallara uyar.",
                                        "C": "Başka bir çocuğun kural koymasından hoşlanmaz."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Siz bir oyun fikri sunduğunuzda nasıl tepki verir?",
                                "options": {
                                        "A": "Fikrinizi alır ve üzerine kendi yaratıcılığını ekler.",
                                        "B": "Fikrinizi olduğu gibi kabul eder ve keyifle oynar.",
                                        "C": "Genellikle sizin fikriniz yerine kendi oynamak istediği oyunu oynamayı tercih eder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Oyun oynarken diğer çocuklara direktif verir mi? (\"Sen şuraya geç\", \"Sen şunu getir\" gibi)",
                                "options": {
                                        "A": "Evet, oyunun organizasyonu için sık sık yapar.",
                                        "B": "Nadiren.",
                                        "C": "Sadece kendi istediği bir şey olduğunda yapar."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Diğer çocuklar tarafından yönetilen bir oyuna ne kadar süre dahil olabilir?",
                                "options": {
                                        "A": "Bir süre sonra sıkılır ve kendi oyununu kurmak isteyebilir.",
                                        "B": "Oyun eğlenceli olduğu sürece keyifle devam eder.",
                                        "C": "Başkasının kurallarına uymakta zorlanır ve genellikle oyunu terk eder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir oyuna yeni birini davet etme veya dışlama eğilimi nasıldır?",
                                "options": {
                                        "A": "Kimin oyuna katılıp katılamayacağına karar veren kişi genellikle odur.",
                                        "B": "Herkesin katılmasına açıktır.",
                                        "C": "Genellikle oyununa kimseyi dahil etmek istemez."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Oyuncaklarını belirli bir senaryoya göre düzenler ve organize eder mi?",
                                "options": {
                                        "A": "Evet, arabalarını bir otoparka dizer veya bebeklerini bir çay partisi için oturtur.",
                                        "B": "Oyuncaklarla anlık olarak, plansız bir şekilde oynar.",
                                        "C": "Oyuncakları genellikle dağıtır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir sorun çıktığında (örneğin bir oyuncak kaybolduğunda), ne yapar?",
                                "options": {
                                        "A": "\"Herkes arasın!\" diyerek bir arama ekibi organize eder.",
                                        "B": "Ne yapacağını bir yetişkine sorar.",
                                        "C": "Ağlar veya oyunu bırakır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Grubun enerjisi düştüğünde veya çocuklar sıkıldığında ne yapar?",
                                "options": {
                                        "A": "\"Şimdi de saklambaç oynayalım!\" gibi yeni bir fikirle grubu canlandırmaya çalışır.",
                                        "B": "O da sıkılır ve başka bir şey yapmak için birinin fikir bulmasını bekler.",
                                        "C": "Gruptan ayrılır."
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
                                "title": "Oyun Kurucu Kaptan",
                                "content": "Çocuğunuzun içinde, oyunları başlatan, rolleri dağıtan ve senaryoları yazan doğal bir yönetmen ve lider var! Bu, onun güçlü bir hayal gücüne, organizasyon becerisine ve sosyal girişkenliğe sahip olduğunu gösterir. O, olayların olmasını beklemek yerine, olayları olduran kişidir. Bu, gelecekteki inisiyatif alma ve liderlik becerilerinin ilk ve en değerli kırıntılarıdır.",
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
                                "title": "Uyumlu Takım Oyuncusu",
                                "content": "Çocuğunuz sosyal bir bukalemun gibi; hem liderin olmadığı bir ortamda bir fikir ortaya atabilir, hem de başka birinin kurduğu oyuna keyifle dahil olabilir. Onun için önemli olan oyunu yönetmek değil, oyunun bir parçası olmaktır. Bu inanılmaz bir sosyal esneklik ve uyum becerisidir. O, bir takımın başarısı için hem liderlik edebilen hem de takip edebilen, her takımın aradığı o değerli oyuncudur.",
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
                                "title": "Mutlu Takipçi",
                                "content": "Çocuğunuz, oyunu başlatan kişi olmak yerine, başlayan bir oyuna katılmaktan ve o oyunun bir parçası olmaktan mutluluk duyan, harika bir dinleyici ve oyuncudur. Bu bir eksiklik veya pasiflik değil, tam tersine çok değerli bir sosyal beceridir. O, bir grubun uyum içinde çalışmasını sağlayan, egosunu bir kenara bırakıp ortak hedefe odaklanabilen bir \"takım oyuncusu\" ruhuna sahiptir. Liderler fikirleri bulur, ama o olmadan bu fikirler asla hayata geçemez."
                        }
                },
                "pointRanges": {
                        "high": 21.6,
                        "medium": 16.2
                }
        },
        {
                "id": "anlasmazlik-cozme-olcegi",
                "title": "Anlaşmazlık Çözme Ölçeği",
                "description": "Kriz Anında Ne Yapar?",
                "icon": "fa-solid fa-chart-line",
                "questions": [
                        {
                                "text": "Bir arkadaşı elindeki oyuncağı zorla aldığında ilk tepkisi ne olur?",
                                "options": {
                                        "A": "\"O benim, geri ver!\" der veya ağlayarak bir yetişkinden yardım ister.",
                                        "B": "Sadece ağlar ve ne yapacağını bilemez bir şekilde donakalır.",
                                        "C": "O da arkadaşına vurur, iter veya onun elindeki başka bir oyuncağı kapar."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Kendisinin oynamak istediği bir oyuncakla başka bir çocuk oynuyorsa ne yapar?",
                                "options": {
                                        "A": "\"Ben de oynayabilir miyim?\" veya \"İşin bitince bana verir misin?\" diye sorar.",
                                        "B": "Oyuncağın boşalmasını sessizce bekler.",
                                        "C": "Oyuncağı diğer çocuğun elinden çeker."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Birisi kazara onun yaptığı kumdan kaleyi bozduğunda ne yapar?",
                                "options": {
                                        "A": "\"Kalbimi bozdun!\" diyerek üzüntüsünü veya kızgınlığını dile getirir.",
                                        "B": "Ağlamaya başlar ama bir süre sonra sakinleşir.",
                                        "C": "O da gidip diğer çocuğun kalesini bozar veya ona kum atar."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir oyunun kuralları hakkında bir arkadaşıyla anlaşmazlığa düştüğünde ne yapar?",
                                "options": {
                                        "A": "Kendi istediği kuralı söyler ve arkadaşını ikna etmeye çalışır.",
                                        "B": "Genellikle arkadaşının dediğini kabul eder.",
                                        "C": "Sinirlenir ve oyunu bozar."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Oyun oynayan bir grup çocuk ona \"Sen bizim oyunumuza katılamazsın\" dediğinde ne yapar?",
                                "options": {
                                        "A": "\"Neden?\" diye sorar veya üzgün bir şekilde yanınızdan yardım istemeye gelir.",
                                        "B": "Hiçbir şey demeden sessizce oradan uzaklaşır.",
                                        "C": "Onlara bağırır veya ağlayarak karşılık verir."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Kazara bir arkadaşını düşürdüğünde veya canını acıttığında ne yapar?",
                                "options": {
                                        "A": "Durur, \"özür dilerim\" der ve arkadaşının iyi olup olmadığını kontrol eder.",
                                        "B": "Korkar ve ne yapacağını bilemez bir şekilde size bakar.",
                                        "C": "Hiçbir şey olmamış gibi oyununa devam eder."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir arkadaşı ona karşı \"patronluk\" tasladığında (\"Onu oraya değil, buraya koyacaksın!\") nasıl tepki verir?",
                                "options": {
                                        "A": "\"Hayır, ben böyle yapmak istiyorum\" diyerek kendi fikrini savunur.",
                                        "B": "Arkadaşının dediğini yapar.",
                                        "C": "Oyunu oynamayı bırakır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Haksızlığa uğradığını düşündüğünde (örneğin sırası kapıldığında) ne yapar?",
                                "options": {
                                        "A": "\"Sıra bendeydi!\" diyerek hakkını sözleriyle aramaya çalışır.",
                                        "B": "Üzülür ama genellikle hakkını aramaz.",
                                        "C": "Hakkını fiziksel olarak (iterek, çekerek) geri almaya çalışır."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "Bir arkadaşına kızdığında, bu kızgınlığını nasıl ifade eder?",
                                "options": {
                                        "A": "\"Sana kızdım çünkü oyuncağımı aldın.\"",
                                        "B": "Surat asar ve o arkadaşıyla bir süre konuşmaz.",
                                        "C": "Bağırır, vurur veya kötü bir kelime söyler."
                                },
                                "scores": {
                                        "A": 3,
                                        "B": 2,
                                        "C": 1
                                }
                        },
                        {
                                "text": "İki arkadaşının kavga ettiğini gördüğünde ne yapar?",
                                "options": {
                                        "A": "\"Kavga etmeyin\" der veya bir yetişkini çağırmaya gider.",
                                        "B": "Endişeyle onları izler.",
                                        "C": "Kavgayı görmezden gelir veya ilgisini çekmez."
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
                                "title": "Barış Elçisi Adayı",
                                "content": "Çocuğunuz, sosyal problemlerin kas gücüyle değil, kelimelerin gücüyle çözülebileceğini öğrenmeye başlamış bir barış elçisi adayı. Anlaşmazlık anında duygularını ve isteklerini sözel olarak ifade etme veya bir yetişkinden yardım isteme gibi son derece gelişmiş stratejiler kullanıyor. Bu, onun problem çözme becerilerinin ve dürtü kontrolünün gelişmekte olduğunu gösterir.",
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
                                "title": "Acil Durum Diplomatı",
                                "content": "Çocuğunuz bir sorun çıktığında ne yapılması gerektiğini biliyor: Durumu bir üst makama (yani size) bildirmek! Bu, onun sorunu çözmek için henüz kendi araçları olmadığını ama bir sorun olduğunu ve bunun çözülmesi gerektiğini bildiğini gösteren akıllıca bir stratejidir. O, çözüm için doğru adrese başvuran bir acil durum diplomatıdır.",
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
                                "title": "Fiziksel Müzakereci",
                                "content": "Çocuğunuzun henüz kelimelerden oluşan bir anayasası yok; onun anayasası bedenidir. İsteklerini, öfkesini ve hayal kırıklığını en ilkel ve en doğal yolla – yani fiziksel olarak (itme, vurma, çekme) – ifade ediyor. Bu onun \"kötü\" bir çocuk olduğu anlamına gelmez. Bu sadece, beyninin dürtü kontrolü ve sözel ifade merkezlerinin, duygusal tepki merkezinden daha yavaş geliştiğini gösterir. O, kelimelerle değil, eylemlerle müzakere eden bir savaşçıdır."
                        }
                },
                "pointRanges": {
                        "high": 21.6,
                        "medium": 16.2
                }
        }
]
};

export default kategoriData;
