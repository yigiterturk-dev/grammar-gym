/* Grammar Gym — içerik. window.GRAMMAR = { topics:[...] }
   drill.kind: "type" (serbest yazım) · "choice" (seçenek) · "build" (kelime diz)
   Her konu: kural + şak şak örnekler (from→to + not) + drill seti. */
window.GRAMMAR = {
  version: 1,
  topics: [
    /* ================= 1. REPORTED SPEECH — STATEMENTS ================= */
    {
      id: "rep-statements",
      lvl: "B1",
      title: "Reported Speech · İfadeler",
      titleEn: "Reported statements",
      goal: "Birinin söylediğini aktarırken fiili geriye kaydır.",
      coach: "Düşünme, kaydır. am→was, will→would, can→could. Refleks olana kadar tekrar.",
      rule: "Doğrudan sözü aktarırken fiil genelde BİR ADIM geriye kayar: present→past, will→would, can→could, may→might, past→past perfect. Zaman zarfları da kayar: now→then, today→that day, tomorrow→the next day, yesterday→the day before.",
      examples: [
        { from: "\u201cI'm tired,\u201d she said.", to: "She said she was tired.", note: "am → was" },
        { from: "\u201cWe're leaving now,\u201d they said.", to: "They said they were leaving then.", note: "are → were · now → then" },
        { from: "\u201cI'll call you tomorrow,\u201d he said.", to: "He said he would call me the next day.", note: "will → would · you → me · tomorrow → the next day" },
        { from: "\u201cI can swim,\u201d he said.", to: "He said he could swim.", note: "can → could" },
        { from: "\u201cI don't like coffee,\u201d she said.", to: "She said she didn't like coffee.", note: "don't → didn't" },
        { from: "\u201cI've finished,\u201d he said.", to: "He said he had finished.", note: "have → had" },
        { from: "\u201cMy father bought a car,\u201d she said.", to: "She said her father had bought a car.", note: "past → past perfect · my → her" },
        { from: "\u201cI must go,\u201d she said.", to: "She said she had to go.", note: "must → had to" }
      ],
      drills: [
        { kind: "type", q: "\u201cI am ready,\u201d he said. → Reported:", a: "he said he was ready", hint: "am → was" },
        { kind: "type", q: "\u201cWe will win,\u201d they said. → Reported:", a: "they said they would win", hint: "will → would" },
        { kind: "choice", q: "\u201cI can help,\u201d she said. → She said she ___ help.", choices: ["can", "could"], correct: 1, hint: "can → could" },
        { kind: "build", q: "\u201cI don't understand,\u201d he said.", a: "he said he didn't understand", hint: "don't → didn't" },
        { kind: "type", q: "\u201cI'm working,\u201d she said. → Reported:", a: "she said she was working", hint: "am + -ing → was + -ing" },
        { kind: "choice", q: "\u201cI saw him yesterday,\u201d she said. → She said she ___ him the day before.", choices: ["saw", "had seen", "have seen"], correct: 1, hint: "past → past perfect" },
        { kind: "type", q: "\u201cYou look tired,\u201d she told me. → Reported:", a: "she told me i looked tired", hint: "you → I · look → looked" },
        { kind: "build", q: "\u201cWe have finished,\u201d they said.", a: "they said they had finished", hint: "have → had" },
        { kind: "type", q: "\u201cI'll be there,\u201d he promised. → Reported:", a: "he promised he would be there", hint: "will → would" },
        { kind: "choice", q: "\u201cI may come,\u201d he said. → He said he ___ come.", choices: ["may", "might"], correct: 1, hint: "may → might" }
      ]
    },

    /* ================= 2. REPORTED SPEECH — QUESTIONS ================= */
    {
      id: "rep-questions",
      lvl: "B1",
      title: "Reported Speech · Sorular",
      titleEn: "Reported questions",
      goal: "Soruyu aktarırken düz cümle sırası kullan, '?' koyma.",
      coach: "Soru gider, düz cümle gelir. 'Do you...' → 'if I...'. Yardımcı fiil kaybolur.",
      rule: "Soru aktarılırken DÜZ CÜMLE sırası kullanılır ve soru işareti kalkar. Yes/No sorular 'if' veya 'whether' ile bağlanır; who/what/where gibi soru kelimeleri korunur. 'do/does/did' düşer, fiil zamana göre çekilir.",
      examples: [
        { from: "\u201cDo you like tea?\u201d", to: "He asked if I liked tea.", note: "yes/no → if · do düşer · like→liked" },
        { from: "\u201cWhere do you live?\u201d", to: "She asked where I lived.", note: "where korunur · do düşer" },
        { from: "\u201cAre you coming?\u201d", to: "He asked whether I was coming.", note: "are → was · düz sıra" },
        { from: "\u201cWhat time is it?\u201d", to: "She asked what time it was.", note: "is it → it was (düz sıra!)" },
        { from: "\u201cWhy did you leave?\u201d", to: "He asked why I had left.", note: "did + leave → had left" },
        { from: "\u201cCan you drive?\u201d", to: "He asked if I could drive.", note: "can → could" }
      ],
      drills: [
        { kind: "type", q: "\u201cDo you speak English?\u201d he asked. → Reported:", a: "he asked if i spoke english", hint: "do → (düşer) · speak → spoke" },
        { kind: "type", q: "\u201cWhere are you going?\u201d she asked. → Reported:", a: "she asked where i was going", hint: "are you → I was (düz sıra)" },
        { kind: "choice", q: "\u201cAre you tired?\u201d he asked. → He asked ___ I was tired.", choices: ["if", "that", "what"], correct: 0, hint: "yes/no → if" },
        { kind: "build", q: "\u201cWhat do you want?\u201d she asked.", a: "she asked what i wanted", hint: "do düşer · want → wanted" },
        { kind: "type", q: "\u201cWhy are you crying?\u201d he asked. → Reported:", a: "he asked why i was crying", hint: "are you → I was" },
        { kind: "choice", q: "\u201cDid you call me?\u201d she asked. → She asked ___ I had called her.", choices: ["did", "if", "that"], correct: 1, hint: "did → had + if" },
        { kind: "type", q: "\u201cHow do you know?\u201d they asked. → Reported:", a: "they asked how i knew", hint: "do düşer · know → knew" },
        { kind: "build", q: "\u201cCan she swim?\u201d he asked.", a: "he asked if she could swim", hint: "can → could · if" }
      ]
    },

    /* ================= 3. REPORTED SPEECH — COMMANDS ================= */
    {
      id: "rep-commands",
      lvl: "B2",
      title: "Reported Speech · Emir & Rica",
      titleEn: "Reported commands & requests",
      goal: "Emri/ricayı 'tell/ask + kişi + to + fiil' ile aktar.",
      coach: "Emir aktarılırken 'to' gelir, olumsuzda 'not to'. Kişiyi unutma: told me, asked her.",
      rule: "Emir veya rica aktarılırken: tell / ask / order + KİŞİ + to + fiil. Olumsuz emirde: tell someone NOT to do. 'Please' → ask (rica), sert emir → tell/order.",
      examples: [
        { from: "\u201cClose the door.\u201d", to: "He told me to close the door.", note: "tell + me + to" },
        { from: "\u201cPlease help me.\u201d", to: "She asked me to help her.", note: "please → ask" },
        { from: "\u201cDon't be late.\u201d", to: "He told us not to be late.", note: "olumsuz → not to" },
        { from: "\u201cSit down.\u201d", to: "The teacher told them to sit down.", note: "tell + them + to" },
        { from: "\u201cPlease don't smoke.\u201d", to: "She asked him not to smoke.", note: "ask + not to" },
        { from: "\u201cWait here.\u201d", to: "He told me to wait there.", note: "here → there" }
      ],
      drills: [
        { kind: "type", q: "\u201cOpen the window,\u201d he said. (tell) → Reported:", a: "he told me to open the window", hint: "tell + me + to + fiil" },
        { kind: "type", q: "\u201cPlease sit down,\u201d she said. (ask) → Reported:", a: "she asked me to sit down", hint: "ask + me + to" },
        { kind: "build", q: "\u201cDon't touch it,\u201d he told us.", a: "he told us not to touch it", hint: "olumsuz → not to" },
        { kind: "choice", q: "\u201cGo away!\u201d he shouted. → He ordered me ___ .", choices: ["to go away", "go away", "going away"], correct: 0, hint: "order + to" },
        { kind: "type", q: "\u201cPlease call me later,\u201d she asked. → Reported:", a: "she asked me to call her later", hint: "me → her" },
        { kind: "choice", q: "\u201cDon't worry,\u201d he said. → He told me ___ .", choices: ["don't worry", "not to worry", "to not worry"], correct: 1, hint: "not to + fiil" },
        { kind: "build", q: "\u201cWait for me,\u201d she said. (ask)", a: "she asked me to wait for her", hint: "ask + me + to · me→her" },
        { kind: "type", q: "\u201cBe quiet,\u201d the teacher said. (tell) → Reported:", a: "the teacher told us to be quiet", hint: "tell + us + to be" }
      ]
    },

    /* ================= 4. PASSIVE VOICE ================= */
    {
      id: "passive",
      lvl: "B2",
      title: "Passive Voice",
      titleEn: "Passive voice",
      goal: "Odağı eylem yapana değil eylemin kendisine taşı: be + V3.",
      coach: "Zamanı 'be' taşır: is/was/will be/has been. Fiil hep V3 kalır.",
      rule: "Passive = be + past participle (V3). Zaman 'be' ile değişir: present is/are, past was/were, future will be, perfect has/have been, modal must be. Sürekli zamanda: is being / was being + V3.",
      examples: [
        { from: "They built the house in 1990.", to: "The house was built in 1990.", note: "past → was + built" },
        { from: "Somebody steals cars here.", to: "Cars are stolen here.", note: "present → are + stolen" },
        { from: "They will cancel the match.", to: "The match will be cancelled.", note: "will be + V3" },
        { from: "They have repaired the road.", to: "The road has been repaired.", note: "has been + V3" },
        { from: "Someone is watching us.", to: "We are being watched.", note: "is being → are being + V3" },
        { from: "They must finish it today.", to: "It must be finished today.", note: "must be + V3" },
        { from: "People speak English here.", to: "English is spoken here.", note: "is + V3" }
      ],
      drills: [
        { kind: "type", q: "They make these cars in Japan. → These cars ___ in Japan.", a: "are made in japan", hint: "present passive: are + V3" },
        { kind: "choice", q: "Someone broke the window. → The window ___ .", choices: ["was broken", "is broken", "broke"], correct: 0, hint: "past passive: was + V3" },
        { kind: "type", q: "They will announce the results. → The results ___ .", a: "will be announced", hint: "will be + V3" },
        { kind: "build", q: "They have cancelled the flight.", a: "the flight has been cancelled", hint: "has been + V3" },
        { kind: "choice", q: "People speak French here. → French ___ here.", choices: ["is spoken", "speaks", "is speaking"], correct: 0, hint: "is + V3" },
        { kind: "type", q: "Someone is cleaning the office. → The office ___ .", a: "is being cleaned", hint: "is being + V3" },
        { kind: "choice", q: "They must pay the bill today. → The bill ___ today.", choices: ["must be paid", "must pay", "must be pay"], correct: 0, hint: "must be + V3" },
        { kind: "type", q: "They gave him a medal. → He ___ a medal.", a: "was given", hint: "was + V3" }
      ]
    },

    /* ================= 5. CONDITIONALS ================= */
    {
      id: "conditionals",
      lvl: "B2",
      title: "Conditionals · If & Wish",
      titleEn: "Conditionals and wish",
      goal: "0/1/2/3 koşul tiplerini ve 'wish' pişmanlığını ayırt et.",
      coach: "0: present, present. 1: present, will. 2: past, would. 3: had done, would have done.",
      rule: "0 (genel gerçek): If + present, present. 1 (gerçekçi): If + present, will + fiil. 2 (hayali şimdi): If + past, would + fiil. 3 (geçmiş pişmanlık): If + had + V3, would have + V3. 'I wish' + past = şimdiki pişmanlık; 'I wish' + had + V3 = geçmiş pişmanlık.",
      examples: [
        { from: "If you heat ice, ...", to: "it melts. (0)", note: "present → present" },
        { from: "If it rains, ...", to: "we will stay home. (1)", note: "present → will" },
        { from: "If I had money, ...", to: "I would travel. (2)", note: "past → would" },
        { from: "If I had studied, ...", to: "I would have passed. (3)", note: "had done → would have done" },
        { from: "I wish I knew ...", to: "the answer. (şimdi)", note: "wish + past = şimdi" },
        { from: "I wish I had listened.", to: "(geçmiş pişmanlık)", note: "wish + had + V3" },
        { from: "If I were you, ...", to: "I would apologize.", note: "were (2)" }
      ],
      drills: [
        { kind: "choice", q: "If it ___ tomorrow, we'll cancel the trip.", choices: ["rains", "will rain", "rained"], correct: 0, hint: "1. tip: if + present" },
        { kind: "type", q: "If I had time, I ___ (travel) more.", a: "would travel", hint: "2. tip: would + fiil" },
        { kind: "choice", q: "If I ___ harder, I would have passed.", choices: ["studied", "had studied", "study"], correct: 1, hint: "3. tip: had + V3" },
        { kind: "type", q: "If you heat ice, it ___ (melt).", a: "melts", hint: "0. tip: present" },
        { kind: "choice", q: "I wish I ___ the truth yesterday.", choices: ["know", "knew", "had known"], correct: 2, hint: "geçmiş pişmanlık: had + V3" },
        { kind: "build", q: "If I were you, I would apologize.", a: "if i were you i would apologize", hint: "were + would" },
        { kind: "type", q: "If it rains, we ___ (stay) home.", a: "will stay", hint: "1. tip: will + fiil" },
        { kind: "choice", q: "If I had known, I ___ you.", choices: ["told", "would tell", "would have told"], correct: 2, hint: "3. tip: would have + V3" }
      ]
    },

    /* ================= 6. MODALS OF DEDUCTION ================= */
    {
      id: "deduction",
      lvl: "C1",
      title: "Modals of Deduction",
      titleEn: "Modals of deduction",
      goal: "Geçmişe/şimdiye dair çıkarım yap: must / might / can't.",
      coach: "Eminim → must have + V3. Belki → might have + V3. İmkansız → can't have + V3.",
      rule: "Geçmişe dair çıkarım: must have + V3 (neredeyse eminim), might/may have + V3 (olabilir), can't have + V3 (imkansız). Şimdiye dair: must be / might be / can't be + sıfat veya -ing.",
      examples: [
        { from: "He must have forgotten.", to: "(çok eminim, geçmiş)", note: "must have + V3" },
        { from: "She might have missed the bus.", to: "(belki)", note: "might have + V3" },
        { from: "They can't have arrived yet.", to: "(imkansız)", note: "can't have + V3" },
        { from: "He must be tired.", to: "(şimdi, eminim)", note: "must be" },
        { from: "It might be raining.", to: "(şimdi, belki)", note: "might be + -ing" },
        { from: "You can't be serious!", to: "(imkansız)", note: "can't be" }
      ],
      drills: [
        { kind: "choice", q: "The lights are on; he ___ at home.", choices: ["must be", "can't be", "might"], correct: 0, hint: "eminim → must be" },
        { kind: "choice", q: "She's not answering. She ___ her phone.", choices: ["must have lost", "can't have lost", "must lose"], correct: 0, hint: "eminim, geçmiş → must have + V3" },
        { kind: "choice", q: "They only met yesterday; they ___ married already.", choices: ["can't be", "must be", "might"], correct: 0, hint: "imkansız → can't be" },
        { kind: "type", q: "He looks exhausted. He ___ (work) all night.", a: "must have worked", hint: "eminim, geçmiş" },
        { kind: "choice", q: "I'm not sure, but it ___ rain later.", choices: ["must", "might", "can't"], correct: 1, hint: "belki → might" },
        { kind: "choice", q: "You ___ joking — that can't be true!", choices: ["must be", "can't be", "might be"], correct: 0, hint: "eminim → must be" },
        { kind: "type", q: "The door is open. Someone ___ (leave) it open.", a: "must have left", hint: "eminim, geçmiş" },
        { kind: "choice", q: "She said she'd be here at 5. It's 5:30 — she ___ stuck in traffic.", choices: ["must be", "can't be", "must have"], correct: 0, hint: "eminim, şimdi → must be" }
      ]
    },

    /* ================= 7. RELATIVE CLAUSES ================= */
    {
      id: "relative",
      lvl: "B2",
      title: "Relative Clauses",
      titleEn: "Relative clauses",
      goal: "who/which/whose/where ile isimleri nitele.",
      coach: "Kişi → who, şey → which, iyelik → whose, yer → where. Ekstra bilgi virgülle gelir, 'that' girmez.",
      rule: "who = kişi, which = şey, whose = iyelik (onun...), where = yer. Defining (tanımlayıcı) cümlede 'that' kullanılabilir; non-defining (virgüllü, ekstra bilgi) cümlede 'that' KULLANILMAZ.",
      examples: [
        { from: "The man ___ called me...", to: "who", note: "kişi → who" },
        { from: "The book ___ I bought...", to: "which", note: "şey → which" },
        { from: "The girl ___ father is a doctor...", to: "whose", note: "iyelik → whose" },
        { from: "The city ___ I grew up...", to: "where", note: "yer → where" },
        { from: "My brother, ___ lives in Paris, ...", to: "who", note: "non-defining (virgüllü)" },
        { from: "The car ___ broke down is mine.", to: "that", note: "defining'de that olur" }
      ],
      drills: [
        { kind: "type", q: "The woman ___ lives next door is a doctor. (who/which)", a: "who", hint: "kişi → who" },
        { kind: "choice", q: "This is the book ___ I told you about.", choices: ["who", "which", "whose"], correct: 1, hint: "şey → which" },
        { kind: "type", q: "I met a man ___ car was stolen. (whose/who)", a: "whose", hint: "iyelik → whose" },
        { kind: "choice", q: "The city ___ I was born has changed.", choices: ["which", "where", "who"], correct: 1, hint: "yer → where" },
        { kind: "choice", q: "My sister, ___ lives in London, is a nurse.", choices: ["who", "that", "which"], correct: 0, hint: "non-defining: 'that' olmaz" },
        { kind: "build", q: "The film that we watched was boring.", a: "the film that we watched was boring", hint: "defining: that" },
        { kind: "type", q: "The people ___ work here are friendly. (who)", a: "who", hint: "kişi → who" },
        { kind: "choice", q: "That's the house ___ roof is red.", choices: ["which", "whose", "who"], correct: 1, hint: "iyelik → whose" }
      ]
    },

    /* ================= 8. ARTICLES ================= */
    {
      id: "articles",
      lvl: "B2",
      title: "Articles · a / an / the / —",
      titleEn: "Articles",
      goal: "a/an, the ve sıfır artikel arasındaki farkı refleks yap.",
      coach: "İlk kez + tekil sayılabilir → a/an. Belirli/tek → the. Genel çoğul, soyut, özel isim → boş.",
      rule: "a/an = ilk kez sözü edilen, sayılabilir TEKİL isim (ünlü sesle başlıyorsa an). the = dinleyicinin bildiği belirli isim, tek olan şeyler (the sun), bir kez tanıtılıp tekrar edilen isim. Sıfır artikel (—) = genel çoğullar, soyut isimler, öğünler, çoğu özel isim (I love music, we had dinner, she lives in Paris).",
      examples: [
        { from: "I saw a dog. ___ dog was huge.", to: "The dog was huge.", note: "ilk kez a → tekrar the" },
        { from: "She's ___ engineer.", to: "an engineer", note: "ünlü ses → an" },
        { from: "I love ___ music.", to: "I love music.", note: "genel/soyut → boş" },
        { from: "___ sun rises in the east.", to: "The sun", note: "tek olan → the" },
        { from: "She plays ___ piano.", to: "the piano", note: "enstrüman → the" },
        { from: "We had ___ lunch at noon.", to: "lunch", note: "öğün → boş" }
      ],
      drills: [
        { kind: "choice", q: "I bought ___ umbrella yesterday.", choices: ["a", "an", "the"], correct: 1, hint: "ünlü ses → an" },
        { kind: "choice", q: "She is ___ honest woman.", choices: ["a", "an", "the"], correct: 1, hint: "sessiz h → an" },
        { kind: "choice", q: "I love ___ classical music.", choices: ["a", "the", "\u2014"], correct: 2, hint: "genel/soyut → boş" },
        { kind: "choice", q: "He opened the door and ___ man walked in.", choices: ["a", "the", "an"], correct: 0, hint: "ilk kez → a" },
        { kind: "choice", q: "___ sun is very hot today.", choices: ["A", "The", "\u2014"], correct: 1, hint: "tek olan → the" },
        { kind: "choice", q: "We had ___ dinner at home.", choices: ["a", "the", "\u2014"], correct: 2, hint: "öğün → boş" },
        { kind: "choice", q: "She plays ___ violin beautifully.", choices: ["a", "the", "\u2014"], correct: 1, hint: "enstrüman → the" },
        { kind: "choice", q: "They live in ___ old house near the river.", choices: ["a", "an", "the"], correct: 1, hint: "ünlü ses (old) → an" }
      ]
    },

    /* ================= 9. GERUND vs INFINITIVE ================= */
    {
      id: "gerund-infinitive",
      lvl: "B2",
      title: "Gerund vs Infinitive",
      titleEn: "Gerund and infinitive",
      goal: "-ing mi, to + fiil mi? Fiile ve bağlama göre seç.",
      coach: "enjoy/avoid/suggest/finish/mind → -ing. want/decide/hope/plan/refuse → to. Edattan sonra hep -ing.",
      rule: "Bazı fiiller yalnızca -ing alır: enjoy, avoid, suggest, finish, mind, keep, miss. Bazıları yalnızca to + fiil: want, decide, hope, plan, refuse, promise, need. Edatlardan (in, at, of, about...) sonra her zaman -ing gelir. stop/remember/forget ikisini de alır ama anlam değişir (remember to do = yapmayı unutma; remember doing = yaptığını hatırla).",
      examples: [
        { from: "I enjoy ___ .", to: "reading", note: "enjoy + -ing" },
        { from: "She decided ___ .", to: "to leave", note: "decide + to" },
        { from: "He suggested ___ .", to: "going by train", note: "suggest + -ing" },
        { from: "I'm interested in ___ .", to: "learning Spanish", note: "edat + -ing" },
        { from: "Don't forget ___ the door.", to: "to lock", note: "unutmadan yap" },
        { from: "I remember ___ it.", to: "locking", note: "yaptığını hatırla" }
      ],
      drills: [
        { kind: "choice", q: "I enjoy ___ to music.", choices: ["to listen", "listening", "listen"], correct: 1, hint: "enjoy + -ing" },
        { kind: "choice", q: "She decided ___ early.", choices: ["leaving", "to leave", "leave"], correct: 1, hint: "decide + to" },
        { kind: "choice", q: "They avoided ___ the question.", choices: ["to answer", "answering", "answer"], correct: 1, hint: "avoid + -ing" },
        { kind: "choice", q: "We hope ___ you again.", choices: ["seeing", "to see", "see"], correct: 1, hint: "hope + to" },
        { kind: "choice", q: "He suggested ___ a taxi.", choices: ["to take", "taking", "take"], correct: 1, hint: "suggest + -ing" },
        { kind: "choice", q: "I'm good at ___ problems.", choices: ["to solve", "solving", "solve"], correct: 1, hint: "edat + -ing" },
        { kind: "choice", q: "Don't forget ___ the door.", choices: ["locking", "to lock", "lock"], correct: 1, hint: "unutmadan yap → to" },
        { kind: "choice", q: "I remember ___ the keys on the table.", choices: ["to put", "putting", "put"], correct: 1, hint: "yaptığını hatırla → -ing" }
      ]
    },

    /* ================= 10. CAUSATIVE ================= */
    {
      id: "causative",
      lvl: "B2",
      title: "Causative · have / get something done",
      titleEn: "Causative",
      goal: "Bir işi başkasına yaptırdığını doğru kur.",
      coach: "have/get + nesne + V3 = yaptırttım. have someone DO (to yok), get someone TO do (to var).",
      rule: "Bir işi başkasına yaptırırken: have / get + NESNE + past participle (V3). 'I had my hair cut' = saçımı kestirdim. 'get' daha günlük. Birine yaptırırken kişi nesne olursa: have + kişi + fiil (to YOK), get + kişi + TO + fiil.",
      examples: [
        { from: "I ___ my hair cut.", to: "had", note: "have + nesne + V3" },
        { from: "We're ___ the roof repaired.", to: "getting", note: "get + nesne + V3" },
        { from: "She had her car ___ .", to: "washed", note: "V3" },
        { from: "I had the plumber ___ it.", to: "fix", note: "have + kişi + fiil (to yok)" },
        { from: "She got him ___ help.", to: "to", note: "get + kişi + TO + fiil" }
      ],
      drills: [
        { kind: "choice", q: "I need to ___ my watch repaired.", choices: ["have", "do", "make"], correct: 0, hint: "have + nesne + V3" },
        { kind: "build", q: "I had my hair cut yesterday.", a: "i had my hair cut yesterday", hint: "have + nesne + V3" },
        { kind: "choice", q: "We're ___ the house painted.", choices: ["doing", "getting", "making"], correct: 1, hint: "get + nesne + V3" },
        { kind: "choice", q: "She had her nails ___ .", choices: ["do", "done", "doing"], correct: 1, hint: "have + nesne + V3" },
        { kind: "type", q: "I must get my car ___ (repair).", a: "repaired", hint: "get + nesne + V3" },
        { kind: "choice", q: "He got his brother ___ him move.", choices: ["help", "to help", "helped"], correct: 1, hint: "get + kişi + TO" },
        { kind: "choice", q: "I had the electrician ___ the light.", choices: ["fix", "fixed", "to fix"], correct: 0, hint: "have + kişi + fiil (to yok)" },
        { kind: "build", q: "She got her phone fixed.", a: "she got her phone fixed", hint: "get + nesne + V3" }
      ]
    },

    /* ================= 11. INVERSION & EMPHASIS ================= */
    {
      id: "inversion",
      lvl: "C1",
      title: "Inversion & Emphasis",
      titleEn: "Inversion",
      goal: "Vurgu için zarfla başlayınca cümleyi devir (soru gibi).",
      coach: "Never / Rarely / Seldom / Not only / Hardly cümle başında → yardımcı fiil öznenin önüne geçer: have I, did she.",
      rule: "Olumsuz veya sınırlayıcı bir zarf cümle başına alınınca devrik yapı olur (soru dizilişi gibi): Never have I..., Rarely do we..., Not only did she..., Hardly had I..., Little did he know. 'Only then / Only when...' sonrasında da devrik gelir.",
      examples: [
        { from: "Never ___ seen such a mess.", to: "have I", note: "have + özne" },
        { from: "Not only ___ sing, but she also danced.", to: "did she", note: "did + özne + fiil" },
        { from: "Rarely ___ eat out.", to: "do we", note: "do + özne" },
        { from: "Hardly ___ arrived when it started.", to: "had I", note: "had + özne" },
        { from: "Only then ___ understand.", to: "did I", note: "did + özne" },
        { from: "Little ___ know.", to: "did he", note: "did + özne" }
      ],
      drills: [
        { kind: "choice", q: "Never ___ such a beautiful sunset.", choices: ["I have seen", "have I seen", "I saw"], correct: 1, hint: "have + özne" },
        { kind: "choice", q: "Not only ___ late, but he also forgot the gift.", choices: ["he was", "was he", "he is"], correct: 1, hint: "was + özne" },
        { kind: "choice", q: "Rarely ___ so early.", choices: ["we get up", "do we get up", "we do get up"], correct: 1, hint: "do + özne" },
        { kind: "build", q: "Never have I seen this before.", a: "never have i seen this before", hint: "have + özne" },
        { kind: "choice", q: "Hardly ___ the door when the phone rang.", choices: ["I had opened", "had I opened", "I opened"], correct: 1, hint: "had + özne" },
        { kind: "choice", q: "Only then ___ the truth.", choices: ["I realized", "did I realize", "I did realize"], correct: 1, hint: "did + özne" },
        { kind: "type", q: "Little ___ (he/know) about the danger.", a: "little did he know", hint: "did + özne + fiil" },
        { kind: "choice", q: "Seldom ___ such dedication.", choices: ["we see", "do we see", "we do see"], correct: 1, hint: "do + özne" }
      ]
    }
  ]
};

/* ---- Üretim (TR→EN) ipuçları: type drill'lerin Türkçe karşılığı ----
   Üretim modunda bu drill'ler "Türkçeden İngilizceye" olarak sunulur. */
(function(){
  const TR={
    "rep-statements|he said he was ready":"Hazır olduğunu söyledi.",
    "rep-statements|they said they would win":"Kazanacaklarını söylediler.",
    "rep-statements|she said she was working":"Çalıştığını söyledi.",
    "rep-statements|she told me i looked tired":"Bana yorgun göründüğümü söyledi.",
    "rep-statements|he promised he would be there":"Orada olacağına söz verdi.",
    "rep-questions|he asked if i spoke english":"İngilizce konuşup konuşmadığımı sordu.",
    "rep-questions|she asked where i was going":"Nereye gittiğimi sordu.",
    "rep-questions|he asked why i was crying":"Neden ağladığımı sordu.",
    "rep-questions|they asked how i knew":"Nasıl bildiğimi sordular.",
    "rep-commands|he told me to open the window":"Bana pencereyi açmamı söyledi.",
    "rep-commands|she asked me to sit down":"Benden oturmamı istedi.",
    "rep-commands|she asked me to call her later":"Benden onu sonra aramamı istedi.",
    "rep-commands|the teacher told us to be quiet":"Öğretmen bize sessiz olmamızı söyledi.",
    "inversion|little did he know":"Tehlike hakkında neredeyse hiçbir şey bilmiyordu."
  };
  let n=0;
  window.GRAMMAR.topics.forEach(t=>t.drills.forEach(d=>{
    const k=t.id+"|"+d.a; if(TR[k]){ d.tr=TR[k]; n++; }
  }));
  window.GRAMMAR.productionCount=n;
})();

/* ---- build drill'lerin Türkçesi → üretim modunda build de çalışsın ---- */
(function(){
  const TR_BUILD={
    "rep-statements|he said he didn't understand":"Anlamadığını söyledi.",
    "rep-questions|she asked what i wanted":"Ne istediğimi sordu.",
    "rep-commands|he told us not to touch it":"Bize ona dokunmamamızı söyledi.",
    "rep-commands|she asked me to wait for her":"Benden onu beklememi istedi.",
    "causative|i had my hair cut yesterday":"Dün saçımı kestirdim.",
    "causative|she got her phone fixed":"Telefonunu tamir ettirdi.",
    "inversion|never have i seen this before":"Bunu daha önce hiç görmemiştim.",
    "relative|the film that we watched was boring":"İzlediğimiz film sıkıcıydı.",
    "conditionals|if i were you i would apologize":"Yerinde olsam özür dilerdim."
  };
  window.GRAMMAR.topics.forEach(t=>t.drills.forEach(d=>{ const k=t.id+"|"+d.a; if(TR_BUILD[k]) d.tr=TR_BUILD[k]; }));
})();

/* ---- ek üretim cümleleri (tam cümle dönüşüm drill'leri; her modda çalışır) ---- */
(function(){
  const EXTRA={
    passive:[
      { kind:"type", q:"Passive: They clean the office every morning.", a:"the office is cleaned every morning", tr:"Ofis her sabah temizlenir.", hint:"present passive: is + V3" },
      { kind:"type", q:"Passive: They will publish the report tomorrow.", a:"the report will be published tomorrow", tr:"Rapor yarın yayımlanacak.", hint:"will be + V3" }
    ],
    conditionals:[
      { kind:"type", q:"2nd conditional (If + past, would): I am not rich, so I don't travel.", a:"if i were rich i would travel", tr:"Zengin olsaydım seyahat ederdim.", hint:"if I were..., I would..." },
      { kind:"type", q:"3rd conditional (If + had done, would have done): I didn't study, so I failed.", a:"if i had studied i would have passed", tr:"Çalışsaydım geçerdim.", hint:"had + V3 → would have + V3" }
    ],
    deduction:[
      { kind:"type", q:"Deduction: The ground is wet. (it / rain / last night)", a:"it must have rained", tr:"Gece yağmur yağmış olmalı.", hint:"must have + V3" },
      { kind:"type", q:"Deduction: She isn't answering. (she / leave / her phone)", a:"she must have left her phone", tr:"Telefonunu bırakmış olmalı.", hint:"must have + V3" }
    ],
    relative:[
      { kind:"type", q:"Combine: I met a woman. She speaks five languages.", a:"i met a woman who speaks five languages", tr:"Beş dil konuşan bir kadınla tanıştım.", hint:"who + fiil" },
      { kind:"type", q:"Combine: This is the house. Its roof is red.", a:"this is the house whose roof is red", tr:"Bu, çatısı kırmızı olan ev.", hint:"whose + isim" }
    ]
  };
  window.GRAMMAR.topics.forEach(t=>{ const arr=EXTRA[t.id]; if(arr) arr.forEach(d=>t.drills.push(d)); });
  window.GRAMMAR.extraCount=Object.values(EXTRA).reduce((a,x)=>a+x.length,0);
})();

/* ---- yeni konular: phrasal verbs · prepositions · passive reporting ---- */
(function(){
  const T=window.GRAMMAR.topics;
  T.push(
  {
    id:"phrasal", lvl:"B2", title:"Phrasal Verbs", titleEn:"Phrasal verbs",
    goal:"Fiil+edat kalıplarını ve ayrılabilir/ayrılamaz farkını oturt.",
    coach:"Zamir gelince ayrılır: turn it off. 'turn off it' yanlış. Kalıbı bütün ezberle.",
    rule:"Phrasal verb = fiil + edat/zarf; anlam çoğu zaman fiilden bağımsızdır. Ayrılabilir (separable) olanlar nesneyle bölünebilir: turn the TV off = turn off the TV. Ama ZAMİR gelince mutlaka ayrılır: turn it off (turn off it ✗). Ayrılamazlar (look after, put up with) nesneyle bölünmez.",
    examples:[
      { from:"turn off the TV", to:"turn the TV off", note:"separable" },
      { from:"turn off it ✗", to:"turn it off ✓", note:"zamir → ayrılır" },
      { from:"look ___ my sister", to:"after", note:"look after = bakmak" },
      { from:"look ___ the case", to:"into", note:"look into = araştırmak" },
      { from:"put ___ ___ the noise", to:"up with", note:"put up with = katlanmak" },
      { from:"come ___ ___ an idea", to:"up with", note:"come up with = (fikir) bulmak" }
    ],
    drills:[
      { kind:"type", q:"Zamirle: \u201cTurn off the TV.\u201d (TV = it)", a:"turn it off", hint:"zamir fiil ile edat arasına girer" },
      { kind:"choice", q:"Look ___ your little brother. (bakmak)", choices:["after","for","into"], correct:0, hint:"look after = bakmak" },
      { kind:"choice", q:"The police will look ___ the case. (araştırmak)", choices:["after","into","up"], correct:1, hint:"look into = araştırmak" },
      { kind:"type", q:"He ___ smoking last year. (give up)", a:"gave up", hint:"give up = bırakmak" },
      { kind:"choice", q:"I can't ___ this noise any longer. (katlanmak)", choices:["put up with","put with up","put after"], correct:0, hint:"put up with = katlanmak" },
      { kind:"choice", q:"We have ___ out of petrol. (tükendik)", choices:["run","ran","running"], correct:0, hint:"have + run out of" },
      { kind:"build", q:"She came up with a great idea.", a:"she came up with a great idea", hint:"come up with = (fikir) bulmak" },
      { kind:"choice", q:"It's cold \u2014 ___ your coat. (giymek)", choices:["put on","put off","put up"], correct:0, hint:"put on = giymek" }
    ]
  },
  {
    id:"prepositions", lvl:"B2", title:"Dependent Prepositions", titleEn:"Prepositions",
    goal:"Sıfat/fiillerin sabit edatlarını ezberle.",
    coach:"interested IN · good AT · afraid OF · depend ON · listen TO · arrive AT/IN · married TO. Mantık yok, kalıp var.",
    rule:"Bazı sıfat ve fiiller sabit bir edatla gelir: interested IN, good AT, afraid OF, depend ON, listen TO, married TO, proud OF, worried ABOUT. Yer edatları: arrive AT (nokta: the airport, the station) ama arrive IN (şehir/ülke: London, Turkey).",
    examples:[
      { from:"interested ___", to:"in", note:"interested in" },
      { from:"good ___ (bir işte)", to:"at", note:"good at" },
      { from:"afraid ___", to:"of", note:"afraid of" },
      { from:"depend ___", to:"on", note:"depend on" },
      { from:"arrive ___ the airport", to:"at", note:"nokta → at" },
      { from:"arrive ___ London", to:"in", note:"şehir → in" }
    ],
    drills:[
      { kind:"choice", q:"I'm interested ___ art.", choices:["on","in","at"], correct:1, hint:"interested in" },
      { kind:"choice", q:"She's very good ___ maths.", choices:["in","at","on"], correct:1, hint:"good at" },
      { kind:"choice", q:"He's afraid ___ spiders.", choices:["from","of","about"], correct:1, hint:"afraid of" },
      { kind:"choice", q:"It depends ___ the weather.", choices:["of","in","on"], correct:2, hint:"depend on" },
      { kind:"choice", q:"Listen ___ me carefully.", choices:["at","to","for"], correct:1, hint:"listen to" },
      { kind:"choice", q:"We arrived ___ the airport at six.", choices:["in","at","to"], correct:1, hint:"nokta → arrive at" },
      { kind:"choice", q:"They arrived ___ London yesterday.", choices:["at","in","to"], correct:1, hint:"şehir → arrive in" },
      { kind:"choice", q:"She's married ___ a doctor.", choices:["with","to","of"], correct:1, hint:"married to" }
    ]
  },
  {
    id:"passive-report", lvl:"C1", title:"Passive Reporting · It is said that…", titleEn:"Passive reporting",
    goal:"Duyum/dedikoduyu 'It is said that…' veya 'He is said to…' ile aktar.",
    coach:"People say → It is said that… / He is said to… Zaman 'to' ile taşınır: is said to be / is said to have + V3.",
    rule:"Duyum/görüş aktarımı: 'People say that he is rich.' → 'It is said that he is rich.' veya 'He is said to be rich.' Geçmiş için 'to have + V3': 'She is believed to have left.' Fiil: say/believe/think/consider/report.",
    examples:[
      { from:"People say he is rich.", to:"It is said that he is rich. / He is said to be rich.", note:"is said to be" },
      { from:"People believe she left.", to:"She is believed to have left.", note:"to have + V3" },
      { from:"They think he stole it.", to:"He is thought to have stolen it.", note:"is thought to have + V3" },
      { from:"People say the building is old.", to:"The building is said to be old.", note:"is said to be" }
    ],
    drills:[
      { kind:"choice", q:"People say he is rich. \u2192 It ___ that he is rich.", choices:["says","is said","said"], correct:1, hint:"It is said that…" },
      { kind:"choice", q:"People believe she left. \u2192 She is believed ___ left.", choices:["to have","have","to"], correct:0, hint:"is believed to have + V3" },
      { kind:"choice", q:"They think he stole the money. \u2192 He is thought ___ the money.", choices:["to steal","to have stolen","stealing"], correct:1, hint:"is thought to have + V3" },
      { kind:"choice", q:"People say the building is old. \u2192 The building ___ old.", choices:["is said be","is said to be","says to be"], correct:1, hint:"is said to be" },
      { kind:"choice", q:"People say he won the race. \u2192 He ___ to have won the race.", choices:["says","is said","said"], correct:1, hint:"He is said to have + V3" },
      { kind:"choice", q:"People think she is working. \u2192 She is thought ___ working.", choices:["to","be","to be"], correct:2, hint:"is thought to be + -ing" }
    ]
  }
  );
  window.GRAMMAR.newTopics=3;
})();

/* ---- Hata düzeltme drill'leri (kind:"fix") — yanlış cümleyi doğru yaz ---- */
(function(){
  const FIX={
    "rep-statements":[
      { kind:"fix", q:"He said he is tired.", a:"he said he was tired", hint:"aktarımda is → was" },
      { kind:"fix", q:"They said they will come.", a:"they said they would come", hint:"will → would" }
    ],
    "rep-questions":[
      { kind:"fix", q:"She asked where did I live.", a:"she asked where i lived", hint:"düz cümle sırası, did düşer" },
      { kind:"fix", q:"He asked if I was tired?", a:"he asked if i was tired", hint:"soru işareti kalkar" }
    ],
    "rep-commands":[
      { kind:"fix", q:"He told me close the door.", a:"he told me to close the door", hint:"tell + kişi + to" },
      { kind:"fix", q:"She asked me don't be late.", a:"she asked me not to be late", hint:"olumsuz → not to" }
    ],
    "passive":[
      { kind:"fix", q:"The house built in 1990.", a:"the house was built in 1990", hint:"be + V3" },
      { kind:"fix", q:"Cars are steal here.", a:"cars are stolen here", hint:"V3: stolen" }
    ],
    "conditionals":[
      { kind:"fix", q:"If I will study, I will pass.", a:"if i study i will pass", hint:"if + present, will" },
      { kind:"fix", q:"If I would have money, I would travel.", a:"if i had money i would travel", hint:"2. tip: if + past" }
    ],
    "articles":[
      { kind:"fix", q:"She is a honest woman.", a:"she is an honest woman", hint:"sessiz h → an" },
      { kind:"fix", q:"I love the music.", a:"i love music", hint:"genel → boş artikel" }
    ],
    "relative":[
      { kind:"fix", q:"The man which called me was my uncle.", a:"the man who called me was my uncle", hint:"kişi → who" },
      { kind:"fix", q:"This is the house who roof is red.", a:"this is the house whose roof is red", hint:"iyelik → whose" }
    ],
    "prepositions":[
      { kind:"fix", q:"I'm interested on art.", a:"i'm interested in art", hint:"interested in" },
      { kind:"fix", q:"It depends of the weather.", a:"it depends on the weather", hint:"depend on" }
    ],
    "inversion":[
      { kind:"fix", q:"Never I have seen this.", a:"never have i seen this", hint:"devrik: have I" },
      { kind:"fix", q:"Not only she sang, but she also danced.", a:"not only did she sing but she also danced", hint:"not only did she + fiil" }
    ]
  };
  window.GRAMMAR.topics.forEach(t=>{ const arr=FIX[t.id]; if(arr) arr.forEach(d=>t.drills.push(d)); });
  window.GRAMMAR.fixCount=Object.values(FIX).reduce((a,x)=>a+x.length,0);
})();

/* ================= GENİŞ MÜFREDAT: temel→ileri omurga (14 konu) ================= */
(function(){
  const T=window.GRAMMAR.topics;
  T.push(
  {
    id:"present-tenses", lvl:"A2", title:"Present Simple vs Continuous", titleEn:"Present tenses",
    goal:"Alışkanlık/simple ile 'şimdi'/continuous ayrımını oturt.",
    coach:"Her gün/usually → simple. now/at the moment → continuous. Düşünme, işaret sözcüğüne bak.",
    rule:"Present simple: alışkanlık, tekrar, genel gerçek (always, usually, every day). Present continuous: şu an olan, geçici durum, değişen şey (now, at the moment, this week).",
    examples:[
      { from:"She works in a bank.", to:"(alışkanlık)", note:"simple" },
      { from:"She is working from home this week.", to:"(geçici)", note:"continuous" },
      { from:"Water boils at 100°C.", to:"(genel gerçek)", note:"simple" }
    ],
    drills:[
      { kind:"choice", q:"I ___ coffee every morning.", choices:["drink","am drinking","drinks"], correct:0, hint:"every morning → simple" },
      { kind:"choice", q:"Be quiet — the baby ___ .", choices:["sleeps","is sleeping","sleep"], correct:1, hint:"şu an → continuous" },
      { kind:"choice", q:"She usually ___ to work by bus.", choices:["goes","is going","go"], correct:0, hint:"usually → simple" },
      { kind:"choice", q:"He ___ TV at the moment.", choices:["watches","is watching","watch"], correct:1, hint:"at the moment → continuous" },
      { kind:"type", q:"Water ___ (boil) at 100°C.", a:"boils", hint:"genel gerçek → simple" },
      { kind:"build", q:"I am meeting Tom tomorrow.", a:"i am meeting tom tomorrow", hint:"planlanmış → continuous" },
      { kind:"choice", q:"They ___ football every Sunday.", choices:["play","are playing","plays"], correct:0, hint:"every Sunday → simple" }
    ]
  },
  {
    id:"past-tenses", lvl:"A2", title:"Past Simple vs Continuous", titleEn:"Past tenses",
    goal:"Bitmiş eylem ile geçmişte süren eylemi ayır.",
    coach:"when + kısa eylem → simple. while + süren arka plan → continuous.",
    rule:"Past simple: bitmiş, sıralı eylemler (yesterday, last year). Past continuous: geçmişte bir an sürmekte olan arka plan; genelde while/when ile.",
    examples:[
      { from:"I was cooking when the phone rang.", to:"(arka plan + olay)", note:"continuous + simple" },
      { from:"She went to Paris last year.", to:"(bitmiş)", note:"simple" },
      { from:"While they were walking, it started to rain.", to:"(while)", note:"continuous" }
    ],
    drills:[
      { kind:"choice", q:"I ___ dinner when the phone rang.", choices:["cooked","was cooking","cook"], correct:1, hint:"arka plan → continuous" },
      { kind:"choice", q:"She ___ to Paris last year.", choices:["went","was going","goes"], correct:0, hint:"last year → simple" },
      { kind:"choice", q:"While they ___ , it started to rain.", choices:["walked","were walking","walk"], correct:1, hint:"while → continuous" },
      { kind:"choice", q:"He ___ his keys yesterday.", choices:["lost","was losing","loses"], correct:0, hint:"yesterday → simple" },
      { kind:"type", q:"We ___ (watch) TV when the lights went out.", a:"were watching", hint:"arka plan → continuous" },
      { kind:"choice", q:"It ___ heavily when we left.", choices:["rained","was raining","rains"], correct:1, hint:"when + arka plan" }
    ]
  },
  {
    id:"present-perfect", lvl:"B1", title:"Present Perfect vs Past Simple", titleEn:"Present perfect",
    goal:"Şimdiyi etkileyen geçmiş ile zamanı belli geçmişi ayır.",
    coach:"Zaman söylenmiyorsa (ever/just/yet/since/for) → have + V3. yesterday/ago/2019 → simple.",
    rule:"Present perfect (have/has + V3): geçmişte olup şimdiyi etkileyen, zamanı belirtilmeyen. Past simple: bitmiş, zamanı belli (yesterday, in 2019, ago).",
    examples:[
      { from:"I have lost my keys.", to:"(şimdi açamıyorum)", note:"present perfect" },
      { from:"She went to Italy in 2019.", to:"(zaman belli)", note:"past simple" },
      { from:"We have lived here since 2010.", to:"(since)", note:"present perfect" }
    ],
    drills:[
      { kind:"choice", q:"I ___ my keys. I can't open the door.", choices:["lost","have lost","lose"], correct:1, hint:"şimdiyi etkiliyor → perfect" },
      { kind:"choice", q:"She ___ to Italy in 2019.", choices:["has gone","went","goes"], correct:1, hint:"2019 → simple" },
      { kind:"choice", q:"Have you ever ___ sushi?", choices:["eat","ate","eaten"], correct:2, hint:"have + V3" },
      { kind:"choice", q:"We ___ here since 2010.", choices:["live","have lived","lived"], correct:1, hint:"since → perfect" },
      { kind:"type", q:"I ___ (finish) my homework already.", a:"have finished", hint:"already → perfect" },
      { kind:"choice", q:"He ___ me yesterday.", choices:["has called","called","calls"], correct:1, hint:"yesterday → simple" },
      { kind:"choice", q:"They ___ married for ten years.", choices:["are","have been","were"], correct:1, hint:"for + süre → perfect" }
    ]
  },
  {
    id:"past-perfect", lvl:"B1", title:"Past Perfect", titleEn:"Past perfect",
    goal:"Geçmişte bir andan önce olan eylemi kur.",
    coach:"İki geçmiş olaydan ÖNCE olan → had + V3. 'when / by the time' sıklıkla ipucu.",
    rule:"Past perfect (had + V3): geçmişteki bir andan ÖNCE gerçekleşen eylem. by the time / when / before / after ile sıralama kurulur.",
    examples:[
      { from:"When I arrived, the film had started.", to:"(film önce başladı)", note:"had + V3" },
      { from:"He realised he had lost his wallet.", to:"(kaybetme önce)", note:"had + V3" }
    ],
    drills:[
      { kind:"choice", q:"When I arrived, the film ___ .", choices:["started","had started","starts"], correct:1, hint:"önce başlamış" },
      { kind:"choice", q:"She ___ the email before the meeting began.", choices:["sent","had sent","sends"], correct:1, hint:"önce gönderdi" },
      { kind:"choice", q:"He realised he ___ his wallet.", choices:["lost","had lost","loses"], correct:1, hint:"kaybetme önce" },
      { kind:"type", q:"By the time we got there, they ___ (leave).", a:"had left", hint:"önce olan → had + V3" },
      { kind:"choice", q:"By the time he called, I ___ .", choices:["left","had left","leave"], correct:1, hint:"had + V3" },
      { kind:"build", q:"I had finished before he called.", a:"i had finished before he called", hint:"had + V3" }
    ]
  },
  {
    id:"future-forms", lvl:"B1", title:"Future Forms", titleEn:"Future forms",
    goal:"will / going to / present continuous farkını ayır.",
    coach:"Anlık karar-söz → will. Kanıt-plan → going to. Kesin randevu → present continuous. Tarife → simple.",
    rule:"will: anlık karar, tahmin, söz. going to: önceden planlanmış ya da kanıt var. Present continuous: kesinleşmiş plan/randevu. Present simple: program/tarife.",
    examples:[
      { from:"Look at those clouds — it is going to rain.", to:"(kanıt)", note:"going to" },
      { from:"I will help you, I promise.", to:"(söz)", note:"will" },
      { from:"The train leaves at 7:00.", to:"(tarife)", note:"simple" }
    ],
    drills:[
      { kind:"choice", q:"Look at those clouds — it ___ rain.", choices:["will","is going to","goes"], correct:1, hint:"kanıt → going to" },
      { kind:"choice", q:"I ___ you tomorrow, I promise.", choices:["am going to help","will help","help"], correct:1, hint:"söz → will" },
      { kind:"choice", q:"We ___ dinner with friends on Friday. (plan)", choices:["have","are having","will have"], correct:1, hint:"kesin plan → continuous" },
      { kind:"choice", q:"The train ___ at 7:00. (tarife)", choices:["leaves","is leaving","will leave"], correct:0, hint:"tarife → simple" },
      { kind:"type", q:"Wait — I ___ (get) the door.", a:"will get", hint:"anlık karar → will" },
      { kind:"choice", q:"She ___ study medicine next year. (karar)", choices:["is going to","is","goes"], correct:0, hint:"karar/plan → going to" },
      { kind:"build", q:"It is going to rain soon.", a:"it is going to rain soon", hint:"kanıt → going to" }
    ]
  },
  {
    id:"quantifiers", lvl:"A2", title:"Quantifiers · some/any/much/many", titleEn:"Quantifiers",
    goal:"some/any ve much/many/a few/a little seçimini oturt.",
    coach:"some olumlu, any olumsuz/soru. many sayılabilir, much sayılamaz. a few sayılabilir, a little sayılamaz.",
    rule:"some: olumlu cümle; any: olumsuz ve soru. many + sayılabilir çoğul; much + sayılamaz. a few + sayılabilir; a little + sayılamaz.",
    examples:[
      { from:"There are some eggs.", to:"(olumlu)", note:"some" },
      { from:"Do you have any money?", to:"(soru)", note:"any" },
      { from:"There isn't much time.", to:"(sayılamaz)", note:"much" }
    ],
    drills:[
      { kind:"choice", q:"There are ___ eggs in the fridge.", choices:["some","any","much"], correct:0, hint:"olumlu → some" },
      { kind:"choice", q:"Do you have ___ money?", choices:["some","any","many"], correct:1, hint:"soru → any" },
      { kind:"choice", q:"There isn't ___ time left.", choices:["many","much","a few"], correct:1, hint:"time sayılamaz → much" },
      { kind:"choice", q:"How ___ people came?", choices:["much","many","a little"], correct:1, hint:"people sayılabilir → many" },
      { kind:"choice", q:"I have ___ friends in London.", choices:["a little","a few","much"], correct:1, hint:"friends sayılabilir → a few" },
      { kind:"choice", q:"There's only ___ milk left.", choices:["a few","a little","many"], correct:1, hint:"milk sayılamaz → a little" },
      { kind:"choice", q:"We don't have ___ information.", choices:["many","much","a few"], correct:1, hint:"information sayılamaz → much" }
    ]
  },
  {
    id:"comparatives", lvl:"A2", title:"Comparatives & Superlatives", titleEn:"Comparatives",
    goal:"-er/-est ve more/most kurallarını + düzensizleri oturt.",
    coach:"Kısa sıfat: -er/-est. Uzun sıfat: more/most. good→better→best, bad→worse→worst.",
    rule:"Kısa sıfatlar -er (bigger) ve -est (biggest) alır. Uzun sıfatlar more / most ile. Düzensizler: good→better→best, bad→worse→worst, far→further.",
    examples:[
      { from:"This book is cheaper than that one.", to:"(kısa sıfat)", note:"-er + than" },
      { from:"She is the most intelligent student.", to:"(uzun sıfat)", note:"most" },
      { from:"This is the worst film.", to:"(düzensiz)", note:"worst" }
    ],
    drills:[
      { kind:"choice", q:"This book is ___ than that one.", choices:["cheaper","more cheap","cheapest"], correct:0, hint:"cheap → cheaper" },
      { kind:"choice", q:"She is the ___ student in the class.", choices:["cleverer","most clever","cleverest"], correct:2, hint:"clever → cleverest" },
      { kind:"choice", q:"Today is ___ than yesterday.", choices:["hotter","more hot","hottest"], correct:0, hint:"hot → hotter" },
      { kind:"choice", q:"This is the ___ film I've ever seen.", choices:["worse","worst","more bad"], correct:1, hint:"bad → worst" },
      { kind:"type", q:"My car is ___ (fast) than yours.", a:"faster", hint:"fast → faster" },
      { kind:"choice", q:"This exercise is ___ than the last one.", choices:["more difficult","difficulter","most difficult"], correct:0, hint:"uzun sıfat → more" },
      { kind:"build", q:"She is taller than her brother.", a:"she is taller than her brother", hint:"-er + than" }
    ]
  },
  {
    id:"modals-basic", lvl:"B1", title:"Modals · can/must/should", titleEn:"Modals",
    goal:"Yetenek, izin, zorunluluk, tavsiye modallarını ayır.",
    coach:"can yetenek/izin. must içsel zorunluluk. have to dış zorunluluk. should tavsiye. mustn't yasak, don't have to gerek yok.",
    rule:"can: yetenek/izin; could: geçmiş yetenek/rica. must: güçlü içsel zorunluluk; have to: dış zorunluluk. should: tavsiye. mustn't: yasak; don't have to: gerek yok.",
    examples:[
      { from:"I could swim when I was five.", to:"(geçmiş yetenek)", note:"could" },
      { from:"You mustn't smoke here.", to:"(yasak)", note:"mustn't" },
      { from:"You don't have to come.", to:"(gerek yok)", note:"don't have to" }
    ],
    drills:[
      { kind:"choice", q:"You ___ smoke here. It's forbidden.", choices:["mustn't","don't have to","shouldn't"], correct:0, hint:"yasak → mustn't" },
      { kind:"choice", q:"I ___ swim when I was five.", choices:["can","could","must"], correct:1, hint:"geçmiş yetenek → could" },
      { kind:"choice", q:"It's late — you ___ go to bed.", choices:["should","can","mustn't"], correct:0, hint:"tavsiye → should" },
      { kind:"choice", q:"I ___ work on Sundays. (gerek yok)", choices:["mustn't","don't have to","shouldn't"], correct:1, hint:"gerek yok → don't have to" },
      { kind:"choice", q:"You ___ wear a seatbelt. It's the law.", choices:["should","have to","can"], correct:1, hint:"dış zorunluluk → have to" },
      { kind:"type", q:"You look tired. You ___ (should/must) rest.", a:"should", hint:"tavsiye → should" },
      { kind:"build", q:"You must wear a helmet.", a:"you must wear a helmet", hint:"zorunluluk → must" }
    ]
  },
  {
    id:"agreement", lvl:"A2", title:"Subject–Verb Agreement", titleEn:"Subject-verb agreement",
    goal:"Özne ile fiilin uyumunu oturt.",
    coach:"Tekil → -s (he goes). çoğul/you/I → yalın. everyone/each → tekil. there is/are sonraki isme göre.",
    rule:"Tekil özne tekil fiil alır (he goes). Çoğul özne, I ve you yalın fiil alır (they go). everyone/everybody/someone/each tekil sayılır. There is + tekil, there are + çoğul.",
    examples:[
      { from:"She goes to school.", to:"(tekil → -s)", note:"goes" },
      { from:"The children are playing.", to:"(çoğul → are)", note:"are" },
      { from:"Everybody is here.", to:"(everybody tekil)", note:"is" }
    ],
    drills:[
      { kind:"choice", q:"She ___ to school every day.", choices:["go","goes","going"], correct:1, hint:"she → -s" },
      { kind:"choice", q:"The children ___ playing outside.", choices:["is","are","am"], correct:1, hint:"children çoğul → are" },
      { kind:"choice", q:"Everybody ___ here.", choices:["are","is","be"], correct:1, hint:"everybody tekil → is" },
      { kind:"choice", q:"There ___ a book on the table.", choices:["are","is","have"], correct:1, hint:"a book tekil → is" },
      { kind:"choice", q:"My friends ___ coming tonight.", choices:["is","are","was"], correct:1, hint:"friends çoğul → are" },
      { kind:"type", q:"He ___ (like) pizza.", a:"likes", hint:"he → -s" },
      { kind:"choice", q:"Each student ___ a book.", choices:["have","has","are"], correct:1, hint:"each → tekil has" }
    ]
  },
  {
    id:"questions", lvl:"A2", title:"Question Forms", titleEn:"Question forms",
    goal:"Yardımcı fiille soru kurmayı oturt.",
    coach:"Soru: yardımcı + özne + fiil. do/does/did gelince ana fiil yalın kalır. be fiili yer değiştirir.",
    rule:"Soru: yardımcı fiil + özne + fiil. do/does/did yardımcılarından sonra ana fiil yalın hâldedir. Wh- soruları başa gelir. 'be' fiilinde özne ile yer değiştirir (Are you...?).",
    examples:[
      { from:"Do you like tea?", to:"(do + özne + fiil)", note:"present" },
      { from:"Where does she live?", to:"(wh + does)", note:"wh-question" },
      { from:"Are they coming?", to:"(be yer değiştirir)", note:"be" }
    ],
    drills:[
      { kind:"choice", q:"___ you like tea?", choices:["Do","Are","Does"], correct:0, hint:"you → do" },
      { kind:"choice", q:"Where ___ she live?", choices:["do","does","is"], correct:1, hint:"she → does" },
      { kind:"choice", q:"___ he playing tennis?", choices:["Does","Is","Do"], correct:1, hint:"continuous → is" },
      { kind:"choice", q:"What time ___ you get up?", choices:["do","does","are"], correct:0, hint:"you → do" },
      { kind:"choice", q:"___ they go to the party yesterday?", choices:["Did","Do","Were"], correct:0, hint:"yesterday → did" },
      { kind:"type", q:"___ (do) she speak French?", a:"does", hint:"she → does" },
      { kind:"build", q:"Where are you going", a:"where are you going", hint:"wh + be + özne" }
    ]
  },
  {
    id:"connectors", lvl:"B1", title:"Connectors · Linking Words", titleEn:"Connectors",
    goal:"Sebep, sonuç, zıtlık, amaç bağlaçlarını ayır.",
    coach:"because sebeptir, so sonuç. although + cümle, despite + isim. Amaç: in order to / so as to.",
    rule:"Sebep: because, since, as. Sonuç: so, therefore. Zıtlık: but; although/even though + cümle; however (noktalama); despite/in spite of + isim veya -ing. Amaç: to / in order to / so as to.",
    examples:[
      { from:"Although it was raining, we went out.", to:"(zıtlık + cümle)", note:"although" },
      { from:"She was tired, so she went to bed.", to:"(sonuç)", note:"so" },
      { from:"Despite the bad weather, we enjoyed it.", to:"(zıtlık + isim)", note:"despite" }
    ],
    drills:[
      { kind:"choice", q:"___ it was raining, we went out.", choices:["Although","Because","So"], correct:0, hint:"zıtlık → although" },
      { kind:"choice", q:"She was tired, ___ she went to bed.", choices:["so","because","although"], correct:0, hint:"sonuç → so" },
      { kind:"choice", q:"I stayed home ___ I was ill.", choices:["so","because","although"], correct:1, hint:"sebep → because" },
      { kind:"choice", q:"___ the bad weather, we enjoyed the trip.", choices:["Although","Despite","Because"], correct:1, hint:"+ isim → despite" },
      { kind:"choice", q:"He studied hard; ___ , he passed.", choices:["because","therefore","although"], correct:1, hint:"sonuç → therefore" },
      { kind:"choice", q:"We left early ___ miss the train.", choices:["in order not to","in order to","so to"], correct:0, hint:"amaç olumsuz → in order not to" },
      { kind:"type", q:"___ (Because/Although) he was late, he missed the bus.", a:"because", hint:"sebep → because" }
    ]
  },
  {
    id:"used-to", lvl:"B1", title:"Used to · Past Habits", titleEn:"Used to",
    goal:"used to / be used to farkını oturt.",
    coach:"used to + fiil = geçmiş alışkanlık (artık değil). be used to + -ing = alışkın olmak.",
    rule:"used to + fiil: geçmişteki alışkanlık/durum (artık yok). Olumsuz/soru: didn't use to / Did you use to? 'be used to + -ing' = alışkın olmak — karıştırma.",
    examples:[
      { from:"I used to play tennis.", to:"(artık oynamıyorum)", note:"used to + fiil" },
      { from:"She didn't use to like coffee.", to:"(olumsuz)", note:"didn't use to" },
      { from:"He is used to getting up early.", to:"(alışkın)", note:"be used to + -ing" }
    ],
    drills:[
      { kind:"choice", q:"I ___ play tennis when I was young.", choices:["used to","use to","am used to"], correct:0, hint:"geçmiş alışkanlık → used to" },
      { kind:"choice", q:"She didn't ___ like coffee.", choices:["used to","use to","used"], correct:1, hint:"didn't use to" },
      { kind:"choice", q:"___ you use to live here?", choices:["Did","Do","Are"], correct:0, hint:"soru → Did ... use to" },
      { kind:"choice", q:"He is used to ___ up early.", choices:["get","getting","get up"], correct:1, hint:"be used to + -ing" },
      { kind:"build", q:"I used to have long hair.", a:"i used to have long hair", hint:"used to + fiil" },
      { kind:"choice", q:"There ___ a cinema here, but it closed.", choices:["used to be","used be","is used to"], correct:0, hint:"used to be" }
    ]
  },
  {
    id:"participles", lvl:"B2", title:"Participles & -ed/-ing Adjectives", titleEn:"Participles",
    goal:"-ing/-ed sıfat farkını ve participle clause'u oturt.",
    coach:"-ing = sebep/etki (boring). -ed = his (bored). Cümle başında -ing = while.",
    rule:"-ing sıfat bir etkiyi/sebebi anlatır (boring, interesting). -ed sıfat hissedilen durumu (bored, interested). Participle clause: 'Walking home, I saw...' = While I was walking.",
    examples:[
      { from:"The film was boring.", to:"(etki)", note:"-ing" },
      { from:"I was bored.", to:"(his)", note:"-ed" },
      { from:"Walking home, I met an old friend.", to:"(= while walking)", note:"participle clause" }
    ],
    drills:[
      { kind:"choice", q:"The film was ___ . I fell asleep.", choices:["bored","boring","bore"], correct:1, hint:"etki → -ing" },
      { kind:"choice", q:"I was ___ by the news.", choices:["shocking","shocked","shock"], correct:1, hint:"his → -ed" },
      { kind:"choice", q:"It's a really ___ book.", choices:["interested","interesting","interest"], correct:1, hint:"etki → -ing" },
      { kind:"choice", q:"___ home, I met an old friend.", choices:["Walk","Walking","Walked"], correct:1, hint:"participle clause → -ing" },
      { kind:"choice", q:"She felt ___ after the long trip.", choices:["tiring","tired","tire"], correct:1, hint:"his → -ed" },
      { kind:"type", q:"The lesson was ___ (confuse).", a:"confusing", hint:"etki → -ing" }
    ]
  },
  {
    id:"pronouns", lvl:"A2", title:"Pronouns & Reflexives", titleEn:"Pronouns",
    goal:"Özne/nesne/iyelik/dönüşlü zamirleri oturt.",
    coach:"Özne: I/he. Nesne: me/him. İyelik sıfatı: my/his. İyelik zamiri: mine/his. Dönüşlü: myself/himself.",
    rule:"Özne: I, you, he, she, it, we, they. Nesne: me, you, him, her, it, us, them. İyelik sıfatı: my, your, his... İyelik zamiri: mine, yours, his... Dönüşlü: myself, yourself, himself, herself, itself, ourselves, themselves.",
    examples:[
      { from:"This is my book.", to:"(iyelik sıfatı)", note:"my" },
      { from:"That bag is hers.", to:"(iyelik zamiri)", note:"hers" },
      { from:"She hurt herself.", to:"(dönüşlü)", note:"herself" }
    ],
    drills:[
      { kind:"choice", q:"This is ___ book. (benim)", choices:["me","my","mine"], correct:1, hint:"iyelik sıfatı → my" },
      { kind:"choice", q:"Can you help ___ ? (bana)", choices:["I","me","my"], correct:1, hint:"nesne → me" },
      { kind:"choice", q:"That bag is ___ . (onunki - iyelik zamiri)", choices:["her","hers","she"], correct:1, hint:"iyelik zamiri → hers" },
      { kind:"choice", q:"She hurt ___ .", choices:["herself","hers","her"], correct:0, hint:"dönüşlü → herself" },
      { kind:"choice", q:"We enjoyed ___ at the party.", choices:["ourself","ourselves","us"], correct:1, hint:"we → ourselves" },
      { kind:"choice", q:"___ is my brother. (o, erkek, özne)", choices:["Him","He","His"], correct:1, hint:"özne → He" },
      { kind:"build", q:"He gave me his phone.", a:"he gave me his phone", hint:"nesne: me" }
    ]
  }
  );
  window.GRAMMAR.expandedTopics=14;
})();

/* ================= İLERİ/TAMAMLAYICI KONULAR (6) ================= */
(function(){
  const T=window.GRAMMAR.topics;
  T.push(
  {
    id:"present-perfect-continuous", lvl:"B1", title:"Present Perfect Continuous", titleEn:"Present perfect continuous",
    goal:"have been + -ing ile süre/sonuç bildirmeyi oturt.",
    coach:"Süre veya görünür sonuç varsa → have been + -ing. Durum fiilleriyle (know/be) kullanılmaz.",
    rule:"have/has been + -ing: geçmişte başlayıp şu ana kadar SÜREN ya da yeni bitip etkisi görülen eylem. for/since/how long ile süre verilir. know/be/like gibi durum fiillerinde present perfect kullanılır.",
    examples:[
      { from:"I have been waiting for an hour.", to:"(hâlâ sürüyor)", note:"have been + -ing" },
      { from:"It has been raining all day.", to:"(sonuç: yerler ıslak)", note:"have been + -ing" },
      { from:"I have known him for years.", to:"(know durum fiili)", note:"present perfect" }
    ],
    drills:[
      { kind:"choice", q:"I ___ for you for an hour.", choices:["wait","have been waiting","am waiting"], correct:1, hint:"süre → have been + -ing" },
      { kind:"choice", q:"She ___ here since 2019.", choices:["works","has been working","is working"], correct:1, hint:"since → perfect continuous" },
      { kind:"choice", q:"It ___ all day.", choices:["rains","has been raining","is raining"], correct:1, hint:"sürüyor" },
      { kind:"choice", q:"How long ___ English?", choices:["do you learn","have you been learning","are you learning"], correct:1, hint:"how long → perfect continuous" },
      { kind:"type", q:"My eyes are red — I ___ (read) all night.", a:"have been reading", hint:"sonuç → have been + -ing" },
      { kind:"choice", q:"I ___ him for ten years.", choices:["have been knowing","have known","am knowing"], correct:1, hint:"know → present perfect" },
      { kind:"build", q:"I have been waiting for an hour.", a:"i have been waiting for an hour", hint:"have been + -ing" }
    ]
  },
  {
    id:"future-advanced", lvl:"B2", title:"Future Continuous & Perfect", titleEn:"Future continuous and perfect",
    goal:"Gelecekte 'sürüyor olacak' ve 'bitmiş olacak' yapılarını oturt.",
    coach:"Gelecekte o an sürüyor → will be + -ing. O andan önce bitmiş → will have + V3.",
    rule:"Future continuous (will be + -ing): gelecekte belirli bir anda sürmekte olacak eylem. Future perfect (will have + V3): gelecekte belirli bir andan ÖNCE tamamlanmış olacak eylem (by/by the time).",
    examples:[
      { from:"This time tomorrow I will be flying to Rome.", to:"(o an sürüyor)", note:"will be + -ing" },
      { from:"By 2030 they will have built the bridge.", to:"(önce bitecek)", note:"will have + V3" },
      { from:"Don't call at 8 — I will be having dinner.", to:"(o an)", note:"will be + -ing" }
    ],
    drills:[
      { kind:"choice", q:"This time tomorrow I ___ to Rome.", choices:["fly","will be flying","will have flown"], correct:1, hint:"o an sürüyor → will be + -ing" },
      { kind:"choice", q:"By 2030 they ___ the bridge.", choices:["will build","will be building","will have built"], correct:2, hint:"by + bitecek → will have + V3" },
      { kind:"choice", q:"Don't call at 8 — I ___ dinner.", choices:["have","will be having","will have"], correct:1, hint:"o an → will be + -ing" },
      { kind:"choice", q:"By next month she ___ the course.", choices:["will finish","will be finishing","will have finished"], correct:2, hint:"by → will have + V3" },
      { kind:"type", q:"At 9 tonight I ___ (watch) the match.", a:"will be watching", hint:"o an → will be + -ing" },
      { kind:"choice", q:"By the time you arrive, we ___ .", choices:["will eat","will be eating","will have eaten"], correct:2, hint:"önce bitecek → will have + V3" }
    ]
  },
  {
    id:"conditionals-advanced", lvl:"B2", title:"Mixed Conditionals & Wish", titleEn:"Mixed conditionals and wish",
    goal:"Karışık koşulları ve 'wish' pişmanlıklarını kur.",
    coach:"Geçmiş koşul + şimdiki sonuç: If I had studied, I would be... now. Wish + past = şimdi; wish + had V3 = geçmiş.",
    rule:"Mixed conditional: geçmişteki koşul + şimdiki sonuç (If I had studied, I would be a doctor now) ya da şimdiki koşul + geçmiş sonuç (If I were rich, I would have bought it). wish + past: şimdiki pişmanlık; wish + had + V3: geçmiş pişmanlık; wish + would: bir şeyin değişmesini isteme.",
    examples:[
      { from:"If I had studied, I would be a doctor now.", to:"(geçmiş → şimdi)", note:"mixed" },
      { from:"If I were rich, I would have bought it.", to:"(şimdi → geçmiş)", note:"mixed" },
      { from:"I wish I had listened.", to:"(geçmiş pişmanlık)", note:"wish + had + V3" }
    ],
    drills:[
      { kind:"choice", q:"If I had studied, I ___ a doctor now.", choices:["would be","would have been","am"], correct:0, hint:"geçmiş koşul → şimdiki sonuç" },
      { kind:"choice", q:"If I were rich, I ___ it yesterday.", choices:["would buy","would have bought","bought"], correct:1, hint:"şimdiki koşul → geçmiş sonuç" },
      { kind:"choice", q:"I wish I ___ more time.", choices:["have","had","would have"], correct:1, hint:"şimdiki pişmanlık → past" },
      { kind:"choice", q:"I wish I ___ to him.", choices:["listen","listened","had listened"], correct:2, hint:"geçmiş pişmanlık → had + V3" },
      { kind:"choice", q:"I wish it ___ raining.", choices:["stops","would stop","stopped"], correct:1, hint:"değişsin → would" },
      { kind:"type", q:"If I had known, I ___ (come) earlier.", a:"would have come", hint:"3. tip sonuç: would have + V3" },
      { kind:"build", q:"I wish I had listened.", a:"i wish i had listened", hint:"geçmiş pişmanlık" }
    ]
  },
  {
    id:"prep-time-place", lvl:"A2", title:"Prepositions of Time & Place", titleEn:"Prepositions of time and place",
    goal:"in/on/at ve hareket edatlarını sistematik oturt.",
    coach:"Zaman: at saat, on gün, in ay/yıl. Yer: at nokta, on yüzey, in kapalı alan. Hareket: to/into/onto.",
    rule:"Zaman: at + saat (at 7, at night); on + gün/tarih (on Monday); in + ay/yıl/mevsim/günün bölümü (in July, in 2020, in the morning). Yer: at + nokta (at the bus stop); on + yüzey (on the table); in + kapalı alan (in the box). Hareket: to (yön), into (içine), onto (üstüne).",
    examples:[
      { from:"at 7 o'clock · on Monday · in July", to:"zaman", note:"at/on/in" },
      { from:"at the stop · on the table · in the box", to:"yer", note:"at/on/in" },
      { from:"walk into the room · jump onto the bed", to:"hareket", note:"into/onto" }
    ],
    drills:[
      { kind:"choice", q:"I'll see you ___ Monday.", choices:["in","on","at"], correct:1, hint:"gün → on" },
      { kind:"choice", q:"We met ___ 7 o'clock.", choices:["in","on","at"], correct:2, hint:"saat → at" },
      { kind:"choice", q:"It's cold ___ winter.", choices:["on","at","in"], correct:2, hint:"mevsim → in" },
      { kind:"choice", q:"The keys are ___ the table.", choices:["in","on","at"], correct:1, hint:"yüzey → on" },
      { kind:"choice", q:"She's ___ the bus stop.", choices:["in","on","at"], correct:2, hint:"nokta → at" },
      { kind:"choice", q:"He walked ___ the room.", choices:["to","into","at"], correct:1, hint:"içine → into" },
      { kind:"type", q:"My birthday is ___ May. (in/on/at)", a:"in", hint:"ay → in" }
    ]
  },
  {
    id:"adverbs-order", lvl:"A2", title:"Adverbs & Word Order", titleEn:"Adverbs and word order",
    goal:"Sıklık zarflarının yerini oturt.",
    coach:"Sıklık zarfı ana fiilden ÖNCE, 'be' fiilinden SONRA. never/rarely olumsuzdur, 'not' ekleme.",
    rule:"Sıklık zarfları (always, usually, often, sometimes, rarely, never) ana fiilden ÖNCE, 'be' fiilinden SONRA gelir. never/rarely/hardly olumsuz anlam taşır; ayrıca 'not' eklenmez.",
    examples:[
      { from:"I always drink coffee.", to:"(ana fiilden önce)", note:"always + fiil" },
      { from:"She is always late.", to:"(be'den sonra)", note:"is always" },
      { from:"We never eat meat.", to:"(never = olumsuz)", note:"never" }
    ],
    drills:[
      { kind:"choice", q:"I ___ drink coffee in the morning.", choices:["always","am always","always am"], correct:0, hint:"fiilden önce → always" },
      { kind:"choice", q:"She ___ late. (her zaman)", choices:["always is","is always","always"], correct:1, hint:"be'den sonra → is always" },
      { kind:"choice", q:"We ___ eat meat.", choices:["never","don't never","not never"], correct:0, hint:"never olumsuzdur" },
      { kind:"choice", q:"He ___ goes out.", choices:["rarely","is rarely","rarely is"], correct:0, hint:"fiilden önce → rarely" },
      { kind:"choice", q:"They ___ tired after work.", choices:["usually are","are usually","usually"], correct:1, hint:"be'den sonra → are usually" },
      { kind:"type", q:"I ___ smoke. (never)", a:"never", hint:"never ana fiilden önce" },
      { kind:"build", q:"She always arrives early.", a:"she always arrives early", hint:"zarf + fiil" }
    ]
  },
  {
    id:"so-such", lvl:"B1", title:"So / Such / Too / Enough", titleEn:"So such too enough",
    goal:"so/such ve too/enough yapılarını doğru kur.",
    coach:"so + sıfat. such + a/an + sıfat + isim. too + sıfat (aşırı). enough: sıfattan sonra, isimden önce.",
    rule:"so + sıfat/zarf (so hot). such + (a/an) + sıfat + isim (such a hot day). too + sıfat = aşırı (too hot to drink). enough: sıfattan SONRA (old enough), isimden ÖNCE (enough time).",
    examples:[
      { from:"It was so hot.", to:"(so + sıfat)", note:"so" },
      { from:"It was such a hot day.", to:"(such a + sıfat+isim)", note:"such" },
      { from:"It's too hot to go out.", to:"(too + sıfat)", note:"too" },
      { from:"He isn't old enough.", to:"(sıfattan sonra enough)", note:"enough" }
    ],
    drills:[
      { kind:"choice", q:"It was ___ hot that we stayed inside.", choices:["such","so","too"], correct:1, hint:"so + sıfat" },
      { kind:"choice", q:"It was ___ a nice day.", choices:["so","such","too"], correct:1, hint:"such a + sıfat+isim" },
      { kind:"choice", q:"This coffee is ___ hot to drink.", choices:["so","such","too"], correct:2, hint:"aşırı → too" },
      { kind:"choice", q:"He isn't old ___ to drive.", choices:["too","enough","so"], correct:1, hint:"sıfattan sonra → enough" },
      { kind:"choice", q:"We have ___ time.", choices:["enough","enough of","too"], correct:0, hint:"isimden önce → enough" },
      { kind:"choice", q:"She's ___ a good teacher.", choices:["so","such","too"], correct:1, hint:"such a" },
      { kind:"type", q:"The box was ___ heavy to carry. (too/so)", a:"too", hint:"aşırı → too ... to" }
    ]
  }
  );
  window.GRAMMAR.finalTopics=6;
})();
