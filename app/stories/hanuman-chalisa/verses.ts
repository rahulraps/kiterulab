/** Shri Hanuman Chalisa by Goswami Tulsidas (traditional text). `w` is the length of each word in beats, used to light up the words. */
export type Verse = { n: number; hi: string[]; ro: string[]; en: string; hm: string; w: number[][] };
/** [verse, second it starts, second it ends] */
export type Cue = [number, number, number];

export const VERSES: Verse[] = [
  {
    "n": 0,
    "hi": [
      "श्रीगुरु चरन सरोज रज, निज मनु मुकुरु सुधारि।",
      "बरनउँ रघुबर बिमल जसु, जो दायकु फल चारि॥"
    ],
    "ro": [
      "Shri Guru charan saroj raj, nij manu mukuru sudhaari",
      "Baranau Raghubar bimal jasu, jo daayaku phal chaari"
    ],
    "en": "I clean the mirror of my mind with the dust of my Guru's lotus feet, and tell of Shri Rama's pure glory, which gives the four fruits of life.",
    "hm": "श्री गुरु के चरण कमलों की धूल से अपने मन का दर्पण साफ़ करके, मैं श्री राम के निर्मल यश का वर्णन करता हूँ, जो चारों फल देने वाला है।",
    "w": [
      [
        4,
        3,
        4,
        2,
        2,
        2,
        3,
        4
      ],
      [
        4,
        4,
        3,
        2,
        2,
        4,
        2,
        3
      ]
    ]
  },
  {
    "n": 0,
    "hi": [
      "बुद्धिहीन तनु जानिके, सुमिरौं पवन-कुमार।",
      "बल बुधि बिद्या देहु मोहिं, हरहु कलेस बिकार॥"
    ],
    "ro": [
      "Buddhiheen tanu jaanike, sumirau Pavan-Kumaar",
      "Bal budhi bidya dehu mohi, harahu kales bikaar"
    ],
    "en": "Knowing how little I know, I remember you, son of the Wind. Please give me strength, wisdom and knowledge, and take away my sorrows and faults.",
    "hm": "अपने को बुद्धिहीन जानकर, हे पवनपुत्र, मैं आपका स्मरण करता हूँ। मुझे बल, बुद्धि और विद्या दीजिए, और मेरे दुख और दोष दूर कीजिए।",
    "w": [
      [
        6,
        2,
        5,
        4,
        7
      ],
      [
        2,
        2,
        4,
        3,
        4,
        3,
        4,
        4
      ]
    ]
  },
  {
    "n": 1,
    "hi": [
      "जय हनुमान ज्ञान गुन सागर।",
      "जय कपीस तिहुँ लोक उजागर॥"
    ],
    "ro": [
      "Jai Hanuman gyaan gun saagar",
      "Jai Kapees tihu lok ujaagar"
    ],
    "en": "Victory to Hanuman ji, ocean of wisdom and goodness. Your light fills all three worlds.",
    "hm": "हनुमान जी की जय हो, आप ज्ञान और गुणों के सागर हैं। हे कपीश्वर, आपका यश तीनों लोकों में प्रकाशित है।",
    "w": [
      [
        2,
        5,
        3,
        2,
        4
      ],
      [
        2,
        4,
        2,
        3,
        5
      ]
    ]
  },
  {
    "n": 2,
    "hi": [
      "राम दूत अतुलित बल धामा।",
      "अंजनि-पुत्र पवनसुत नामा॥"
    ],
    "ro": [
      "Ram doot atulit bal dhaama",
      "Anjani-putra Pavansut naama"
    ],
    "en": "You are Shri Rama's messenger and the home of matchless strength. You are known as the son of Mata Anjani and of the Wind.",
    "hm": "आप श्री राम के दूत और अतुलनीय बल के धाम हैं। आप अंजनी पुत्र और पवनसुत नाम से जाने जाते हैं।",
    "w": [
      [
        3,
        3,
        4,
        2,
        4
      ],
      [
        7,
        5,
        4
      ]
    ]
  },
  {
    "n": 3,
    "hi": [
      "महाबीर बिक्रम बजरंगी।",
      "कुमति निवार सुमति के संगी॥"
    ],
    "ro": [
      "Mahaabeer bikram Bajrangi",
      "Kumati nivaar sumati ke sangi"
    ],
    "en": "Great hero, strong as a thunderbolt. You drive away bad thoughts and stay with those who think well.",
    "hm": "आप महान वीर, पराक्रमी और वज्र जैसे बलवान हैं। आप बुरी बुद्धि दूर करते हैं और अच्छी बुद्धि वालों के साथी हैं।",
    "w": [
      [
        6,
        4,
        6
      ],
      [
        3,
        4,
        3,
        2,
        4
      ]
    ]
  },
  {
    "n": 4,
    "hi": [
      "कंचन बरन बिराज सुबेसा।",
      "कानन कुंडल कुंचित केसा॥"
    ],
    "ro": [
      "Kanchan baran biraaj subesa",
      "Kaanan kundal kunchit kesa"
    ],
    "en": "Golden in colour and beautifully dressed, with earrings and curly hair.",
    "hm": "आपका रंग सोने जैसा है और वेश सुंदर है। कानों में कुंडल हैं और बाल घुँघराले हैं।",
    "w": [
      [
        4,
        3,
        4,
        5
      ],
      [
        4,
        4,
        4,
        4
      ]
    ]
  },
  {
    "n": 5,
    "hi": [
      "हाथ बज्र औ ध्वजा बिराजै।",
      "काँधे मूँज जनेऊ साजै॥"
    ],
    "ro": [
      "Haath bajra au dhvaja biraajai",
      "Kaandhe moonj janeu saajai"
    ],
    "en": "The thunderbolt and the flag shine in your hands, and the sacred thread of munja grass rests on your shoulder.",
    "hm": "आपके हाथों में वज्र और ध्वजा शोभा देते हैं, और कंधे पर मूँज का जनेऊ सजा है।",
    "w": [
      [
        3,
        3,
        2,
        3,
        5
      ],
      [
        4,
        3,
        5,
        4
      ]
    ]
  },
  {
    "n": 6,
    "hi": [
      "संकर सुवन केसरीनंदन।",
      "तेज प्रताप महा जग बंदन॥"
    ],
    "ro": [
      "Sankar suvan Kesarinandan",
      "Tej prataap maha jag bandan"
    ],
    "en": "You are of Lord Shiva himself, and the joy of Kesari. The whole world bows to your radiance and courage.",
    "hm": "आप भगवान शंकर के अंश और केसरी के नंदन हैं। आपके तेज और प्रताप की सारा जगत वंदना करता है।",
    "w": [
      [
        4,
        3,
        9
      ],
      [
        3,
        4,
        3,
        2,
        4
      ]
    ]
  },
  {
    "n": 7,
    "hi": [
      "बिद्यावान गुनी अति चातुर।",
      "राम काज करिबे को आतुर॥"
    ],
    "ro": [
      "Bidyaavaan guni ati chaatur",
      "Ram kaaj karibe ko aatur"
    ],
    "en": "You are learned, good and very wise, and always eager to do Shri Rama's work.",
    "hm": "आप विद्वान, गुणी और अत्यंत चतुर हैं, और श्री राम का काज करने को सदा आतुर रहते हैं।",
    "w": [
      [
        7,
        3,
        2,
        4
      ],
      [
        3,
        3,
        4,
        2,
        4
      ]
    ]
  },
  {
    "n": 8,
    "hi": [
      "प्रभु चरित्र सुनिबे को रसिया।",
      "राम लखन सीता मन बसिया॥"
    ],
    "ro": [
      "Prabhu charitra sunibe ko rasiya",
      "Ram Lakhan Sita man basiya"
    ],
    "en": "You love to listen to the story of the Lord. Shri Rama, Lakshmana and Mata Sita live in your heart.",
    "hm": "आपको प्रभु की कथा सुनने में आनंद आता है। श्री राम, लक्ष्मण और माता सीता आपके मन में बसते हैं।",
    "w": [
      [
        2,
        4,
        4,
        2,
        4
      ],
      [
        3,
        3,
        4,
        2,
        4
      ]
    ]
  },
  {
    "n": 9,
    "hi": [
      "सूक्ष्म रूप धरि सियहिं दिखावा।",
      "बिकट रूप धरि लंक जरावा॥"
    ],
    "ro": [
      "Sookshma roop dhari Siyahi dikhaava",
      "Bikat roop dhari Lanka jaraava"
    ],
    "en": "You took a tiny form before Mata Sita, and a fearsome one to burn Lanka.",
    "hm": "आप छोटा रूप धरकर माता सीता के सामने आए, और विकराल रूप धरकर लंका जलाई।",
    "w": [
      [
        3,
        3,
        2,
        4,
        5
      ],
      [
        3,
        3,
        2,
        3,
        5
      ]
    ]
  },
  {
    "n": 10,
    "hi": [
      "भीम रूप धरि असुर सँहारे।",
      "रामचंद्र के काज सँवारे॥"
    ],
    "ro": [
      "Bheem roop dhari asur sanhaare",
      "Ramchandra ke kaaj sanvaare"
    ],
    "en": "You took a mighty form to defeat the asuras, and completed Shri Ramachandra's work.",
    "hm": "आपने विशाल रूप धरकर असुरों का संहार किया, और श्री रामचंद्र जी के काज सँवारे।",
    "w": [
      [
        3,
        3,
        2,
        3,
        5
      ],
      [
        6,
        2,
        3,
        5
      ]
    ]
  },
  {
    "n": 11,
    "hi": [
      "लाय सजीवन लखन जियाये।",
      "श्रीरघुबीर हरषि उर लाये॥"
    ],
    "ro": [
      "Laay sajeevan Lakhan jiyaaye",
      "Shri Raghubeer harashi ur laaye"
    ],
    "en": "You brought the Sanjeevani and gave Lakshmana back his life. Shri Rama held you to his heart with joy.",
    "hm": "आपने संजीवनी लाकर लक्ष्मण जी को जीवन दिया। श्री राम ने प्रसन्न होकर आपको हृदय से लगा लिया।",
    "w": [
      [
        3,
        5,
        3,
        5
      ],
      [
        7,
        3,
        2,
        4
      ]
    ]
  },
  {
    "n": 12,
    "hi": [
      "रघुपति कीन्ही बहुत बड़ाई।",
      "तुम मम प्रिय भरतहि सम भाई॥"
    ],
    "ro": [
      "Raghupati keenhi bahut badaai",
      "Tum mam priya Bharatahi sam bhaai"
    ],
    "en": "Shri Rama praised you greatly and said, \"You are as dear to me as my brother Bharata.\"",
    "hm": "श्री राम ने आपकी बहुत प्रशंसा की और कहा, \"तुम मुझे भरत के समान प्रिय भाई हो।\"",
    "w": [
      [
        4,
        4,
        3,
        5
      ],
      [
        2,
        2,
        2,
        4,
        2,
        4
      ]
    ]
  },
  {
    "n": 13,
    "hi": [
      "सहस बदन तुम्हरो जस गावैं।",
      "अस कहि श्रीपति कंठ लगावैं॥"
    ],
    "ro": [
      "Sahas badan tumharo jas gaavai",
      "As kahi Shripati kanth lagaavai"
    ],
    "en": "\"May the thousand-headed Shesha sing your glory.\" Saying this, Shri Rama embraced you.",
    "hm": "\"हज़ार मुख वाले शेषनाग तुम्हारा यश गाएँ।\" यह कहकर श्री राम ने आपको गले लगा लिया।",
    "w": [
      [
        3,
        3,
        5,
        2,
        4
      ],
      [
        2,
        2,
        4,
        3,
        5
      ]
    ]
  },
  {
    "n": 14,
    "hi": [
      "सनकादिक ब्रह्मादि मुनीसा।",
      "नारद सारद सहित अहीसा॥"
    ],
    "ro": [
      "Sanakaadik Brahmaadi muneesa",
      "Naarad Saarad sahit Aheesa"
    ],
    "en": "Sanaka and the sages, Lord Brahma and the gods, Narada, Mata Saraswati and Shesha all sing of you.",
    "hm": "सनक आदि ऋषि, ब्रह्मा जी आदि देवता, मुनीश्वर, नारद जी, माता सरस्वती और शेषनाग, सभी आपका यश गाते हैं।",
    "w": [
      [
        6,
        5,
        5
      ],
      [
        4,
        4,
        3,
        5
      ]
    ]
  },
  {
    "n": 15,
    "hi": [
      "जम कुबेर दिगपाल जहाँ ते।",
      "कबि कोबिद कहि सके कहाँ ते॥"
    ],
    "ro": [
      "Jam Kuber digpaal jahaan te",
      "Kabi kobid kahi sake kahaan te"
    ],
    "en": "Yama, Kubera, the guardians of the directions, poets and scholars: none of them can fully describe your glory.",
    "hm": "यमराज, कुबेर, दिशाओं के रक्षक, कवि और विद्वान, कोई भी आपके यश का पूरा वर्णन नहीं कर सकता।",
    "w": [
      [
        2,
        4,
        5,
        3,
        2
      ],
      [
        2,
        4,
        2,
        3,
        3,
        2
      ]
    ]
  },
  {
    "n": 16,
    "hi": [
      "तुम उपकार सुग्रीवहिं कीन्हा।",
      "राम मिलाय राज पद दीन्हा॥"
    ],
    "ro": [
      "Tum upkaar Sugreevahi keenha",
      "Ram milaay raaj pad deenha"
    ],
    "en": "You helped Sugriva. You brought him to Shri Rama, and he became king again.",
    "hm": "आपने सुग्रीव पर उपकार किया। उन्हें श्री राम से मिलाया और राजपद दिलाया।",
    "w": [
      [
        2,
        5,
        7,
        4
      ],
      [
        3,
        4,
        3,
        2,
        4
      ]
    ]
  },
  {
    "n": 17,
    "hi": [
      "तुम्हरो मंत्र बिभीषन माना।",
      "लंकेस्वर भए सब जग जाना॥"
    ],
    "ro": [
      "Tumharo mantra Bibheeshan maana",
      "Lankesvar bhaye sab jag jaana"
    ],
    "en": "Vibhishana took your advice and became the king of Lanka, as all the world knows.",
    "hm": "विभीषण ने आपकी सलाह मानी और वे लंका के राजा बने, यह सारा संसार जानता है।",
    "w": [
      [
        5,
        3,
        5,
        4
      ],
      [
        6,
        3,
        2,
        2,
        4
      ]
    ]
  },
  {
    "n": 18,
    "hi": [
      "जुग सहस्र जोजन पर भानू।",
      "लील्यो ताहि मधुर फल जानू॥"
    ],
    "ro": [
      "Jug sahasra jojan par bhaanu",
      "Leelyo taahi madhur phal jaanu"
    ],
    "en": "The sun was thousands of leagues away. You thought it was a sweet fruit and swallowed it.",
    "hm": "हज़ारों योजन दूर सूर्य को आपने मीठा फल समझकर निगल लिया।",
    "w": [
      [
        2,
        4,
        4,
        2,
        4
      ],
      [
        4,
        3,
        3,
        2,
        4
      ]
    ]
  },
  {
    "n": 19,
    "hi": [
      "प्रभु मुद्रिका मेलि मुख माहीं।",
      "जलधि लाँघि गये अचरज नाहीं॥"
    ],
    "ro": [
      "Prabhu mudrika meli mukh maahi",
      "Jaladhi laanghi gaye acharaj naahi"
    ],
    "en": "You carried Shri Rama's ring in your mouth and leapt across the ocean. For you, that is no surprise.",
    "hm": "प्रभु श्री राम की अँगूठी मुख में रखकर आप समुद्र लाँघ गए। आपके लिए इसमें कोई आश्चर्य नहीं।",
    "w": [
      [
        2,
        5,
        3,
        2,
        4
      ],
      [
        3,
        3,
        3,
        4,
        4
      ]
    ]
  },
  {
    "n": 20,
    "hi": [
      "दुर्गम काज जगत के जेते।",
      "सुगम अनुग्रह तुम्हरे तेते॥"
    ],
    "ro": [
      "Durgam kaaj jagat ke jete",
      "Sugam anugraha tumhare tete"
    ],
    "en": "Every hard task in this world becomes easy with your grace.",
    "hm": "संसार के जितने भी कठिन काम हैं, वे आपकी कृपा से सरल हो जाते हैं।",
    "w": [
      [
        4,
        3,
        3,
        2,
        4
      ],
      [
        3,
        5,
        5,
        4
      ]
    ]
  },
  {
    "n": 21,
    "hi": [
      "राम दुआरे तुम रखवारे।",
      "होत न आज्ञा बिनु पैसारे॥"
    ],
    "ro": [
      "Ram duaare tum rakhvaare",
      "Hot na aagya binu paisaare"
    ],
    "en": "You guard Shri Rama's door. No one enters without your leave.",
    "hm": "श्री राम के द्वार के आप रखवाले हैं। आपकी आज्ञा के बिना कोई भीतर नहीं जा सकता।",
    "w": [
      [
        3,
        5,
        2,
        6
      ],
      [
        3,
        1,
        4,
        2,
        6
      ]
    ]
  },
  {
    "n": 22,
    "hi": [
      "सब सुख लहै तुम्हारी सरना।",
      "तुम रच्छक काहू को डर ना॥"
    ],
    "ro": [
      "Sab sukh lahai tumhaari sarna",
      "Tum rachchhak kaahu ko dar na"
    ],
    "en": "Every happiness is found in your shelter. When you protect us, there is nothing to fear.",
    "hm": "आपकी शरण में सभी सुख मिलते हैं। जब आप रक्षक हैं, तो किसी का डर नहीं।",
    "w": [
      [
        2,
        2,
        3,
        6,
        4
      ],
      [
        2,
        4,
        4,
        2,
        2,
        2
      ]
    ]
  },
  {
    "n": 23,
    "hi": [
      "आपन तेज सम्हारो आपै।",
      "तीनों लोक हाँक तें काँपै॥"
    ],
    "ro": [
      "Aapan tej samhaaro aapai",
      "Teeno lok haank te kaapai"
    ],
    "en": "Only you can hold your own power. All three worlds tremble at your call.",
    "hm": "अपना तेज आप ही सँभाल सकते हैं। आपकी एक हाँक से तीनों लोक काँप उठते हैं।",
    "w": [
      [
        4,
        3,
        6,
        4
      ],
      [
        4,
        3,
        3,
        2,
        4
      ]
    ]
  },
  {
    "n": 24,
    "hi": [
      "भूत पिसाच निकट नहिं आवै।",
      "महाबीर जब नाम सुनावै॥"
    ],
    "ro": [
      "Bhoot pisaach nikat nahi aavai",
      "Mahaabeer jab naam sunaavai"
    ],
    "en": "No evil spirit comes near when your name, Mahavir, is spoken.",
    "hm": "जब महावीर जी का नाम लिया जाता है, तब भूत-पिशाच पास नहीं आते।",
    "w": [
      [
        3,
        4,
        3,
        3,
        4
      ],
      [
        6,
        2,
        3,
        5
      ]
    ]
  },
  {
    "n": 25,
    "hi": [
      "नासै रोग हरै सब पीरा।",
      "जपत निरंतर हनुमत बीरा॥"
    ],
    "ro": [
      "Naasai rog harai sab peera",
      "Japat nirantar Hanumat beera"
    ],
    "en": "Illness and pain fade for those who keep repeating brave Hanuman ji's name.",
    "hm": "वीर हनुमान जी का निरंतर जप करने से रोग मिटते हैं और सब पीड़ा दूर होती है।",
    "w": [
      [
        4,
        3,
        3,
        2,
        4
      ],
      [
        3,
        5,
        4,
        4
      ]
    ]
  },
  {
    "n": 26,
    "hi": [
      "संकट तें हनुमान छुड़ावै।",
      "मन क्रम बचन ध्यान जो लावै॥"
    ],
    "ro": [
      "Sankat te Hanuman chhudaavai",
      "Man kram bachan dhyaan jo laavai"
    ],
    "en": "Hanuman ji frees us from every trouble when we hold him in our thoughts, actions and words.",
    "hm": "जो मन, कर्म और वचन से उनका ध्यान करता है, हनुमान जी उसे संकट से छुड़ा लेते हैं।",
    "w": [
      [
        4,
        2,
        5,
        5
      ],
      [
        2,
        2,
        3,
        3,
        2,
        4
      ]
    ]
  },
  {
    "n": 27,
    "hi": [
      "सब पर राम तपस्वी राजा।",
      "तिन के काज सकल तुम साजा॥"
    ],
    "ro": [
      "Sab par Ram tapasvi raaja",
      "Tin ke kaaj sakal tum saaja"
    ],
    "en": "Shri Rama, the king who lived as an ascetic, is above all. You carried out all his work.",
    "hm": "तपस्वी राजा श्री राम सबसे ऊपर हैं। उनके सभी काज आपने पूरे किए।",
    "w": [
      [
        2,
        2,
        3,
        5,
        4
      ],
      [
        2,
        2,
        3,
        3,
        2,
        4
      ]
    ]
  },
  {
    "n": 28,
    "hi": [
      "और मनोरथ जो कोइ लावै।",
      "सोइ अमित जीवन फल पावै॥"
    ],
    "ro": [
      "Aur manorath jo koi laavai",
      "Soi amit jeevan phal paavai"
    ],
    "en": "Whoever brings you a wish receives the boundless fruit of life.",
    "hm": "जो कोई आपके पास अपना मनोरथ लेकर आता है, वह जीवन का असीम फल पाता है।",
    "w": [
      [
        3,
        5,
        2,
        3,
        4
      ],
      [
        3,
        3,
        4,
        2,
        4
      ]
    ]
  },
  {
    "n": 29,
    "hi": [
      "चारों जुग परताप तुम्हारा।",
      "है परसिद्ध जगत उजियारा॥"
    ],
    "ro": [
      "Chaaro jug partaap tumhaara",
      "Hai parsiddh jagat ujiyaara"
    ],
    "en": "Your glory runs through all four ages. Your fame lights up the world.",
    "hm": "चारों युगों में आपका प्रताप है। आपका यश संसार में प्रकाश की तरह फैला है।",
    "w": [
      [
        4,
        2,
        5,
        6
      ],
      [
        2,
        5,
        3,
        6
      ]
    ]
  },
  {
    "n": 30,
    "hi": [
      "साधु संत के तुम रखवारे।",
      "असुर निकंदन राम दुलारे॥"
    ],
    "ro": [
      "Saadhu sant ke tum rakhvaare",
      "Asur nikandan Ram dulaare"
    ],
    "en": "You guard the good and the holy. You defeat the asuras, and you are dear to Shri Rama.",
    "hm": "आप साधु-संतों के रखवाले हैं, असुरों का नाश करने वाले और श्री राम के दुलारे हैं।",
    "w": [
      [
        3,
        3,
        2,
        2,
        6
      ],
      [
        3,
        5,
        3,
        5
      ]
    ]
  },
  {
    "n": 31,
    "hi": [
      "अष्ट सिद्धि नौ निधि के दाता।",
      "अस बर दीन जानकी माता॥"
    ],
    "ro": [
      "Asht siddhi nau nidhi ke daata",
      "As bar deen Jaanaki maata"
    ],
    "en": "Mata Janaki gave you this boon: that you can grant the eight powers and the nine treasures.",
    "hm": "माता जानकी ने आपको ऐसा वरदान दिया कि आप आठों सिद्धियाँ और नौ निधियाँ दे सकते हैं।",
    "w": [
      [
        3,
        3,
        2,
        2,
        2,
        4
      ],
      [
        2,
        2,
        3,
        5,
        4
      ]
    ]
  },
  {
    "n": 32,
    "hi": [
      "राम रसायन तुम्हरे पासा।",
      "सदा रहो रघुपति के दासा॥"
    ],
    "ro": [
      "Ram rasaayan tumhare paasa",
      "Sada raho Raghupati ke daasa"
    ],
    "en": "You hold the medicine of Shri Rama's name, and you are always his servant.",
    "hm": "आपके पास राम नाम का रसायन है, और आप सदा श्री राम के सेवक रहते हैं।",
    "w": [
      [
        3,
        5,
        5,
        4
      ],
      [
        3,
        3,
        4,
        2,
        4
      ]
    ]
  },
  {
    "n": 33,
    "hi": [
      "तुम्हरे भजन राम को पावै।",
      "जनम जनम के दुख बिसरावै॥"
    ],
    "ro": [
      "Tumhare bhajan Ram ko paavai",
      "Janam janam ke dukh bisraavai"
    ],
    "en": "Singing of you leads us to Shri Rama, and the sorrows of many births are forgotten.",
    "hm": "आपका भजन करने से श्री राम मिलते हैं, और जन्म-जन्म के दुख भूल जाते हैं।",
    "w": [
      [
        5,
        3,
        3,
        2,
        4
      ],
      [
        3,
        3,
        2,
        2,
        6
      ]
    ]
  },
  {
    "n": 34,
    "hi": [
      "अंत काल रघुबर पुर जाई।",
      "जहाँ जन्म हरि-भक्त कहाई॥"
    ],
    "ro": [
      "Ant kaal Raghubar pur jaai",
      "Jahaan janma Hari-bhakt kahaai"
    ],
    "en": "At the end of life one goes to Shri Rama's home, and wherever one is born, one is known as the Lord's devotee.",
    "hm": "वह अंत समय में श्री राम के धाम जाता है, और जहाँ भी जन्म ले, हरि भक्त कहलाता है।",
    "w": [
      [
        3,
        3,
        4,
        2,
        4
      ],
      [
        3,
        3,
        5,
        5
      ]
    ]
  },
  {
    "n": 35,
    "hi": [
      "और देवता चित्त न धरई।",
      "हनुमत सेइ सर्ब सुख करई॥"
    ],
    "ro": [
      "Aur devta chitt na dharai",
      "Hanumat sei sarb sukh karai"
    ],
    "en": "Even one who prays to no other deity finds every happiness by serving Hanuman ji.",
    "hm": "जो किसी और देवता को मन में न धरे, उसे भी हनुमान जी की सेवा से सब सुख मिल जाते हैं।",
    "w": [
      [
        3,
        5,
        3,
        1,
        4
      ],
      [
        4,
        3,
        3,
        2,
        4
      ]
    ]
  },
  {
    "n": 36,
    "hi": [
      "संकट कटै मिटै सब पीरा।",
      "जो सुमिरै हनुमत बलबीरा॥"
    ],
    "ro": [
      "Sankat katai mitai sab peera",
      "Jo sumirai Hanumat balbeera"
    ],
    "en": "Troubles end and pain disappears for those who remember strong and brave Hanuman ji.",
    "hm": "जो बलवीर हनुमान जी का स्मरण करता है, उसके संकट कट जाते हैं और सब पीड़ा मिट जाती है।",
    "w": [
      [
        4,
        3,
        3,
        2,
        4
      ],
      [
        2,
        4,
        4,
        6
      ]
    ]
  },
  {
    "n": 37,
    "hi": [
      "जै जै जै हनुमान गोसाईं।",
      "कृपा करहु गुरु देव की नाईं॥"
    ],
    "ro": [
      "Jai jai jai Hanuman Gosaai",
      "Kripa karahu Guru Dev ki naai"
    ],
    "en": "Victory, victory, victory to Hanuman ji. Please be kind to me, as a Guru is.",
    "hm": "हे स्वामी हनुमान जी, आपकी जय हो, जय हो, जय हो। गुरुदेव की तरह मुझ पर कृपा कीजिए।",
    "w": [
      [
        2,
        2,
        2,
        5,
        6
      ],
      [
        3,
        3,
        2,
        3,
        2,
        4
      ]
    ]
  },
  {
    "n": 38,
    "hi": [
      "जो सत बार पाठ कर कोई।",
      "छूटहि बंदि महा सुख होई॥"
    ],
    "ro": [
      "Jo sat baar paath kar koi",
      "Chhootahi bandi maha sukh hoi"
    ],
    "en": "Whoever recites this a hundred times is freed from bonds and finds great joy.",
    "hm": "जो कोई इसका सौ बार पाठ करता है, वह बंधन से छूट जाता है और उसे महान सुख मिलता है।",
    "w": [
      [
        2,
        2,
        3,
        3,
        2,
        4
      ],
      [
        4,
        3,
        3,
        2,
        4
      ]
    ]
  },
  {
    "n": 39,
    "hi": [
      "जो यह पढ़ै हनुमान चलीसा।",
      "होय सिद्धि साखी गौरीसा॥"
    ],
    "ro": [
      "Jo yah padhai Hanuman Chaleesa",
      "Hoy siddhi saakhi Gaureesa"
    ],
    "en": "Whoever reads this Hanuman Chalisa finds fulfilment. Lord Shiva is the witness.",
    "hm": "जो यह हनुमान चालीसा पढ़ता है, उसे सिद्धि मिलती है। इसके साक्षी स्वयं भगवान शंकर हैं।",
    "w": [
      [
        2,
        2,
        3,
        5,
        5
      ],
      [
        3,
        3,
        4,
        6
      ]
    ]
  },
  {
    "n": 40,
    "hi": [
      "तुलसीदास सदा हरि चेरा।",
      "कीजै नाथ हृदय महँ डेरा॥"
    ],
    "ro": [
      "Tulsidas sada Hari chera",
      "Keejai naath hriday mah dera"
    ],
    "en": "Tulsidas is forever the Lord's servant. O Lord, please make your home in my heart.",
    "hm": "तुलसीदास सदा प्रभु के सेवक हैं। हे नाथ, मेरे हृदय में निवास कीजिए।",
    "w": [
      [
        7,
        3,
        2,
        4
      ],
      [
        4,
        3,
        3,
        2,
        4
      ]
    ]
  },
  {
    "n": 0,
    "hi": [
      "पवनतनय संकट हरन, मंगल मूरति रूप।",
      "राम लखन सीता सहित, हृदय बसहु सुर भूप॥"
    ],
    "ro": [
      "Pavantanay sankat haran, mangal moorati roop",
      "Ram Lakhan Sita sahit, hriday basahu sur bhoop"
    ],
    "en": "Son of the Wind, remover of troubles, blessed in form: please live in my heart with Shri Rama, Lakshmana and Mata Sita.",
    "hm": "हे पवनपुत्र, आप संकट हरने वाले और मंगलमय स्वरूप हैं। श्री राम, लक्ष्मण और माता सीता सहित मेरे हृदय में बसिए।",
    "w": [
      [
        6,
        4,
        3,
        4,
        4,
        3
      ],
      [
        3,
        3,
        4,
        3,
        3,
        3,
        2,
        3
      ]
    ]
  }
];

export const CUES: Record<string, Cue[]> = {"vijay": [[0, 66.53, 89.75], [1, 89.75, 112.98], [2, 128.46, 136.2], [3, 136.2, 143.95], [4, 143.95, 151.69], [5, 151.69, 159.43], [6, 159.43, 167.17], [7, 167.17, 174.91], [8, 174.91, 182.66], [9, 182.66, 190.4], [10, 205.88, 213.62], [11, 213.62, 221.37], [12, 221.37, 229.11], [13, 229.11, 236.85], [14, 236.85, 244.59], [15, 244.59, 252.33], [16, 252.33, 260.08], [17, 260.08, 267.82], [18, 283.3, 291.04], [19, 291.04, 298.79], [20, 298.79, 306.53], [21, 306.53, 314.27], [22, 314.27, 322.01], [23, 322.01, 329.75], [24, 329.75, 337.5], [25, 337.5, 345.24], [26, 360.72, 368.46], [27, 368.46, 376.21], [28, 376.21, 383.95], [29, 383.95, 391.69], [30, 391.69, 399.43], [31, 399.43, 407.17], [32, 407.17, 414.92], [33, 414.92, 422.66], [34, 438.14, 445.88], [35, 445.88, 453.63], [36, 453.63, 461.37], [37, 461.37, 469.11], [38, 469.11, 476.85], [39, 476.85, 484.59], [40, 484.59, 492.34], [41, 492.34, 500.08], [42, 515.56, 538.79]], "sandeep": [[2, 3.3, 10.68], [3, 10.68, 18.07], [4, 18.07, 25.46], [5, 25.46, 32.84], [6, 32.84, 40.22], [7, 40.22, 47.61], [8, 47.61, 54.99], [9, 54.99, 62.38], [10, 62.38, 69.77], [11, 69.77, 77.15], [12, 77.15, 84.53], [13, 84.53, 91.92], [14, 91.92, 99.3], [15, 99.3, 106.69], [16, 106.69, 114.07], [17, 114.07, 121.46], [18, 124.4, 131.8]], "lata": [[0, 4.0, 35.0], [1, 35.0, 69.0], [2, 94.2, 105.36], [3, 105.36, 116.53], [4, 116.53, 127.69], [5, 127.69, 138.86], [6, 150.02, 161.18], [7, 161.18, 172.35], [8, 172.35, 183.51], [9, 183.51, 194.68], [10, 205.84, 217.0], [11, 217.0, 228.17], [12, 228.17, 239.33], [13, 239.33, 250.5], [14, 261.66, 272.82], [15, 272.82, 283.99], [16, 283.99, 295.15], [17, 295.15, 306.32], [18, 317.48, 328.64], [19, 328.64, 339.81], [20, 339.81, 350.97], [21, 350.97, 362.14], [22, 373.3, 384.46], [23, 384.46, 395.63], [24, 395.63, 406.79], [25, 406.79, 417.96], [26, 429.12, 440.28], [27, 440.28, 451.45], [28, 451.45, 462.61], [29, 462.61, 473.78], [30, 484.94, 496.1], [31, 496.1, 507.27], [32, 507.27, 518.43], [33, 518.43, 529.6], [34, 540.76, 551.92], [35, 551.92, 563.09], [36, 563.09, 574.25], [37, 574.25, 585.42], [38, 596.58, 607.74], [39, 607.74, 618.91], [40, 618.91, 630.07], [41, 630.07, 641.24], [42, 642.5, 684.0]], "quiet": [[0, 0, 14], [1, 14, 28], [2, 28, 37], [3, 37, 46], [4, 46, 55], [5, 55, 64], [6, 64, 73], [7, 73, 82], [8, 82, 91], [9, 91, 100], [10, 100, 109], [11, 109, 118], [12, 118, 127], [13, 127, 136], [14, 136, 145], [15, 145, 154], [16, 154, 163], [17, 163, 172], [18, 172, 181], [19, 181, 190], [20, 190, 199], [21, 199, 208], [22, 208, 217], [23, 217, 226], [24, 226, 235], [25, 235, 244], [26, 244, 253], [27, 253, 262], [28, 262, 271], [29, 271, 280], [30, 280, 289], [31, 289, 298], [32, 298, 307], [33, 307, 316], [34, 316, 325], [35, 325, 334], [36, 334, 343], [37, 343, 352], [38, 352, 361], [39, 361, 370], [40, 370, 379], [41, 379, 388], [42, 388, 402]]};
