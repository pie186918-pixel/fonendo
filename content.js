// Contenuti iniziali di Fonendo.
// Servono per la modalità demo (senza Supabase) e per generare supabase/seed.sql.
// Formato dei passi:
//   learn: { t:'learn', h:'Titolo', b:'Testo. **grassetto**, paragrafi separati da riga vuota', img?, link? }
//   mc:    { t:'mc', q:'Domanda', o:['opz1','opz2',...], a:indiceGiusto, why:'Spiegazione', img?, link? }
//   tf:    { t:'tf', q:'Affermazione', a:true|false, why }
//   match: { t:'match', q:'Consegna', p:[['sinistra','destra'], ...] }
//   img:  { src:'url immagine', credit:'autore e licenza', href:'pagina originale' }
//   link: { label:'testo', url:'https://...' }
window.SEED_COURSES = [
 {
  "id": "vitali",
  "name": "Visita clinica",
  "color": "#d9403f",
  "description": "Parametri vitali, visita completa dalla testa alla coda ed esami di base: come si visita davvero un cane o un gatto.",
  "sources": [
   {
    "label": "Univ. of Guelph, VETM 3430 – Vital parameters",
    "url": "https://books.lib.uoguelph.ca/vetm3430/chapter/vital-parameters/"
   },
   {
    "label": "Manuale MSD Veterinario – Reference guides",
    "url": "https://www.msdvetmanual.com/reference-values-and-conversion-tables/reference-guides"
   },
   {
    "label": "ACVIM 2018 – Consensus sull'ipertensione nel cane e nel gatto",
    "url": "https://onlinelibrary.wiley.com/doi/10.1111/jvim.15331"
   },
   {
    "label": "WSAVA – Global Nutrition Guidelines (BCS e MCS)",
    "url": "https://wsava.org/global-guidelines/global-nutrition-guidelines/"
   },
   {
    "label": "WSAVA 2022 – Guidelines for the recognition, assessment and treatment of pain",
    "url": "https://wsava.org/global-guidelines/global-pain-council-guidelines/"
   },
   {
    "label": "Feline Grimace Scale",
    "url": "https://www.felinegrimacescale.com/"
   },
   {
    "label": "AAFP/ISFM 2022 – Cat Friendly Veterinary Interaction Guidelines",
    "url": "https://journals.sagepub.com/doi/10.1177/1098612X221128760"
   },
   {
    "label": "AAHA 2023 – Senior Care Guidelines for Dogs and Cats",
    "url": "https://www.aaha.org/resources/2023-aaha-senior-care-guidelines-for-dogs-and-cats/"
   },
   {
    "label": "WSAVA – Global Dental Guidelines",
    "url": "https://wsava.org/global-guidelines/global-dental-guidelines/"
   },
   {
    "label": "Manuale MSD Veterinario – Clinical pathology and procedures",
    "url": "https://www.msdvetmanual.com/clinical-pathology-and-procedures"
   }
  ],
  "lessons": [
   {
    "name": "Temperatura e frequenze",
    "steps": [
     {
      "t": "learn",
      "h": "Temperatura",
      "b": "La temperatura si misura per via **rettale** con un termometro digitale.\n\nValori normali indicativi: **cane 38,0–39,4 °C**, **gatto 38,0–39,2 °C**.\n\nAmbiente caldo, eccitazione e stress possono alzarla un po' anche in un animale sano."
     },
     {
      "t": "mc",
      "q": "Un cane a riposo ha 40,5 °C. Il valore è…",
      "o": [
       "Nel range normale",
       "Sopra il range normale",
       "Sotto il range normale"
      ],
      "a": 1,
      "why": "Il limite alto indicativo nel cane è circa 39,4 °C."
     },
     {
      "t": "learn",
      "h": "Frequenza cardiaca",
      "b": "Cane: **60–160 bpm** (le taglie grandi stanno più in basso). Gatto: **120–240 bpm**.\n\nTrucco: conta i battiti in **10 secondi × 6**. Il polso femorale deve corrispondere al battito cardiaco: se manca qualche battuta è un **deficit di polso**."
     },
     {
      "t": "mc",
      "q": "Conti 20 battiti in 10 secondi. Qual è la frequenza cardiaca?",
      "o": [
       "60 bpm",
       "100 bpm",
       "120 bpm",
       "200 bpm"
      ],
      "a": 2,
      "why": "20 × 6 = 120 battiti al minuto."
     },
     {
      "t": "tf",
      "q": "Normalmente il gatto ha una frequenza cardiaca più alta del cane.",
      "a": true,
      "why": "Gatto circa 120–240 bpm, cane circa 60–160 bpm."
     },
     {
      "t": "learn",
      "h": "Frequenza respiratoria",
      "b": "Un atto respiratorio è **un'inspirazione più un'espirazione**: guarda il torace che si alza e si abbassa.\n\nValori indicativi a riposo: **cane 10–30 atti/min**, **gatto 24–42 atti/min**. Un animale che dorme a casa sta di solito più in basso."
     },
     {
      "t": "match",
      "q": "Abbina il parametro al suo range",
      "p": [
       [
        "Temperatura cane",
        "38,0–39,4 °C"
       ],
       [
        "FC gatto",
        "120–240 bpm"
       ],
       [
        "FR cane",
        "10–30 /min"
       ],
       [
        "FR gatto",
        "24–42 /min"
       ]
      ]
     },
     {
      "t": "tf",
      "q": "Stress ed eccitazione in clinica possono alzare FC e FR anche senza malattia.",
      "a": true,
      "why": "Per questo i valori vanno sempre letti insieme al contesto."
     }
    ]
   },
   {
    "name": "Mucose e perfusione",
    "steps": [
     {
      "t": "learn",
      "h": "Colore delle mucose",
      "b": "Guarda le gengive. Normali: **rosa**.\n\n**Pallide**: anemia o scarsa perfusione. **Cianotiche** (bluastre): poco ossigeno. **Itteriche** (gialle): ittero. **Rosso acceso**: per esempio ipertermia o sepsi."
     },
     {
      "t": "mc",
      "q": "Mucose bluastre fanno pensare soprattutto a…",
      "o": [
       "Ittero",
       "Ipossia (poco ossigeno)",
       "Disidratazione lieve",
       "Nulla di anomalo"
      ],
      "a": 1,
      "why": "La cianosi indica che il sangue trasporta poco ossigeno."
     },
     {
      "t": "learn",
      "h": "Tempo di riempimento capillare (TRC)",
      "b": "Premi la gengiva finché diventa bianca, poi lascia e conta quanto ci mette a tornare rosa.\n\nNormale: **1–2 secondi**. Più di 2 secondi suggerisce **scarsa perfusione**, per esempio shock o disidratazione."
     },
     {
      "t": "tf",
      "q": "Un TRC di 4 secondi è normale.",
      "a": false,
      "why": "Oltre i 2 secondi la perfusione è probabilmente ridotta."
     },
     {
      "t": "match",
      "q": "Abbina il colore delle mucose",
      "p": [
       [
        "Rosa",
        "Normale"
       ],
       [
        "Pallide",
        "Anemia o shock"
       ],
       [
        "Gialle",
        "Ittero"
       ],
       [
        "Bluastre",
        "Ipossia"
       ]
      ]
     },
     {
      "t": "learn",
      "h": "Disidratazione",
      "b": "Segni da cercare: **plica cutanea** che torna giù lentamente, **mucose secche** o appiccicose, **occhi infossati**.\n\nLa plica è meno affidabile negli animali anziani o molto magri."
     },
     {
      "t": "mc",
      "q": "Quale segno NON fa pensare a disidratazione?",
      "o": [
       "Plica cutanea lenta",
       "Mucose appiccicose",
       "Occhi infossati",
       "Mucose rosa e umide"
      ],
      "a": 3,
      "why": "Mucose rosa e umide sono un segno di buona idratazione."
     }
    ]
   },
   {
    "name": "Polso e pressione arteriosa",
    "steps": [
     {
      "t": "learn",
      "h": "Il polso",
      "b": "Nel cane e nel gatto il polso si sente meglio sull'**arteria femorale**, all'interno della coscia.\n\nDel polso si valutano tre cose: **frequenza**, **ritmo** e **forza**. Un polso **debole e veloce**, insieme a mucose pallide, fa pensare allo **shock**."
     },
     {
      "t": "mc",
      "q": "Dove si palpa più spesso il polso in un cane?",
      "o": [
       "Sul collo, carotide",
       "All'interno della coscia, arteria femorale",
       "Sulla coda",
       "Sul petto"
      ],
      "a": 1,
      "why": "L'arteria femorale è grande e facile da raggiungere all'interno della coscia."
     },
     {
      "t": "learn",
      "h": "La pressione arteriosa",
      "b": "Si misura soprattutto la pressione **sistolica**. Secondo il consensus ACVIM 2018:\n\n**sotto 140 mmHg**: normale\n\n**140–159**: pre-ipertensione\n\n**160–179**: ipertensione\n\n**180 o più**: ipertensione grave, con alto rischio di danni a **occhi, reni, cervello e cuore** (gli \"organi bersaglio\")."
     },
     {
      "t": "mc",
      "q": "Un gatto anziano ha una sistolica di 185 mmHg, misurata più volte con calma. Come la classifichi?",
      "o": [
       "Normale",
       "Pre-ipertensione",
       "Ipertensione grave, a rischio per gli organi"
      ],
      "a": 2,
      "why": "Da 180 mmHg in su il rischio di danni agli organi bersaglio è alto."
     },
     {
      "t": "learn",
      "h": "Come si misura",
      "b": "Due metodi: il **doppler**, che misura la sistolica ed è molto usato nel gatto, e l'**oscillometrico**, l'apparecchio automatico.\n\nRegole: ambiente **tranquillo**, animale abituato qualche minuto, **più misure** di fila, bracciale largo circa il **30–40% della circonferenza** dell'arto. Un bracciale troppo stretto dà valori falsamente alti."
     },
     {
      "t": "tf",
      "q": "Lo stress della visita può alzare la pressione anche in un animale sano.",
      "a": true,
      "why": "Si chiama effetto \"camice bianco\": per questo si misura con calma e più volte."
     },
     {
      "t": "match",
      "q": "Abbina il valore di sistolica alla categoria",
      "p": [
       [
        "130 mmHg",
        "Normale"
       ],
       [
        "150 mmHg",
        "Pre-ipertensione"
       ],
       [
        "170 mmHg",
        "Ipertensione"
       ],
       [
        "190 mmHg",
        "Ipertensione grave"
       ]
      ]
     }
    ]
   },
   {
    "name": "Peso e condizione corporea",
    "steps": [
     {
      "t": "learn",
      "h": "Il BCS",
      "b": "Il **Body Condition Score** valuta il grasso corporeo con una scala da **1 a 9**.\n\n**1–3**: magro. **4–5**: ideale. **6–9**: sovrappeso fino a obeso.\n\nIndicativamente, ogni punto sopra il 5 corrisponde a circa il **10% di peso in più** rispetto all'ideale."
     },
     {
      "t": "learn",
      "h": "Come si valuta",
      "b": "Tre controlli:\n\n**Costole**: si sentono facilmente con un leggero strato di grasso sopra.\n\n**Vita**: guardando dall'alto si vede il punto vita dietro le costole.\n\n**Addome**: guardando di lato la pancia risale verso le zampe posteriori."
     },
     {
      "t": "mc",
      "q": "Costole che si sentono solo premendo forte, vita non visibile, pancia pendente. Che BCS è probabile?",
      "o": [
       "2",
       "5",
       "8"
      ],
      "a": 2,
      "why": "Costole difficili da sentire e niente vita indicano sovrappeso importante."
     },
     {
      "t": "tf",
      "q": "Un cane con BCS 7 pesa circa il 20% in più del suo peso ideale.",
      "a": true,
      "why": "Due punti sopra il 5, circa 10% ciascuno."
     },
     {
      "t": "learn",
      "h": "Massa muscolare",
      "b": "Il **Muscle Condition Score** è separato dal BCS: un animale può essere grasso e allo stesso tempo avere **poco muscolo**.\n\nSi palpano **colonna vertebrale, scapole, cranio e ali dell'ileo**. La perdita di muscolo si classifica come normale, lieve, moderata o grave ed è frequente negli anziani e nelle malattie croniche."
     },
     {
      "t": "mc",
      "q": "Dove si palpa per valutare la massa muscolare?",
      "o": [
       "Sulle zampe anteriori soltanto",
       "Su colonna, scapole, cranio e ali dell'ileo",
       "Sulla pancia"
      ],
      "a": 1,
      "why": "Sono i punti dove la perdita di muscolo si nota prima."
     },
     {
      "t": "match",
      "q": "Abbina il BCS alla descrizione",
      "p": [
       [
        "2",
        "Costole e ossa molto evidenti"
       ],
       [
        "5",
        "Peso ideale"
       ],
       [
        "8",
        "Obeso, costole difficili da sentire"
       ]
      ]
     }
    ]
   },
   {
    "name": "Riconoscere il dolore",
    "steps": [
     {
      "t": "learn",
      "h": "Perché usare una scala",
      "b": "Il dolore non si misura con un numero sul monitor: si **osserva**. Le scale validate rendono la valutazione più oggettiva e uguale tra persone diverse.\n\nSi usano prima e dopo un'operazione e ogni volta che si sospetta dolore."
     },
     {
      "t": "learn",
      "h": "Nel cane: Glasgow",
      "b": "La scala più usata è la **Glasgow Composite Measure Pain Scale, forma breve**. Valuta voce, attenzione alla ferita, movimento, reazione al tocco, comportamento e postura.\n\nSe il punteggio è **6 o più su 24** (oppure 5 su 20 se non si può valutare il movimento) serve **analgesia**."
     },
     {
      "t": "mc",
      "q": "Un cane dopo l'operazione ha 7 su 24 alla Glasgow forma breve. Cosa si fa?",
      "o": [
       "Niente, è normale",
       "Si dà analgesia e si rivaluta",
       "Lo si sveglia di più"
      ],
      "a": 1,
      "why": "Da 6 su 24 in su la scala indica che serve trattare il dolore."
     },
     {
      "t": "learn",
      "h": "Nel gatto: la Feline Grimace Scale",
      "b": "Guarda la faccia del gatto in **5 punti**: posizione delle **orecchie**, chiusura degli **occhi**, tensione del **muso**, posizione dei **baffi**, posizione della **testa**.\n\nOgni punto vale 0, 1 o 2. Se il totale è **4 o più su 10**, serve analgesia."
     },
     {
      "t": "match",
      "q": "Abbina la scala all'animale",
      "p": [
       [
        "Glasgow forma breve",
        "Cane"
       ],
       [
        "Feline Grimace Scale",
        "Gatto"
       ]
      ]
     },
     {
      "t": "tf",
      "q": "Un gatto che si nasconde e smette di pulirsi il pelo può avere dolore.",
      "a": true,
      "why": "Nel gatto il dolore si vede spesso da cambiamenti di comportamento, non da lamenti."
     },
     {
      "t": "mc",
      "q": "Quale di questi NON è uno dei 5 punti della Feline Grimace Scale?",
      "o": [
       "Orecchie",
       "Baffi",
       "Coda",
       "Posizione della testa"
      ],
      "a": 2,
      "why": "La scala guarda solo la faccia e la testa: orecchie, occhi, muso, baffi e testa."
     }
    ]
   },
   {
    "name": "Contenimento e animali spaventati",
    "steps": [
     {
      "t": "learn",
      "h": "Perché conta",
      "b": "Un animale spaventato è più difficile da visitare, i suoi parametri si alterano (frequenza, pressione, glicemia nel gatto) e può mordere o graffiare.\n\nL'obiettivo è il **contenimento minimo necessario**: meno costrizione, più calma, premi in cibo, tempi brevi."
     },
     {
      "t": "learn",
      "h": "Segnali di paura nel cane",
      "b": "Orecchie indietro, **coda bassa** o tra le zampe, **leccarsi le labbra**, **sbadigli**, corpo rigido, peso spostato indietro.\n\nL'**\"occhio di balena\"**: si vede il bianco dell'occhio mentre il cane gira la testa. Ringhio e denti scoperti sono avvertimenti: **non vanno puniti**, altrimenti il cane imparerà a mordere senza avvisare."
     },
     {
      "t": "learn",
      "h": "Segnali di paura nel gatto",
      "b": "**Pupille dilatate**, orecchie appiattite di lato, corpo raccolto, coda attorno al corpo, soffio.\n\nUn gatto **immobile** non è sempre calmo: spesso è **congelato** dalla paura."
     },
     {
      "t": "mc",
      "q": "Un cane in sala visita sbadiglia, si lecca le labbra e tiene la coda bassa. Cosa ti sta dicendo?",
      "o": [
       "È stanco",
       "È a disagio o ha paura",
       "Ha fame"
      ],
      "a": 1,
      "why": "Sono segnali di stress tipici: conviene rallentare e usare premi."
     },
     {
      "t": "learn",
      "h": "Come avvicinarsi",
      "b": "Avvicinati **di lato**, non frontalmente, senza fissarlo negli occhi e senza piegarti sopra di lui.\n\nLascia che **annusi** la mano, usa **premi in cibo** e accarezza prima zone tranquille (petto, collo).\n\nNel gatto: lascialo uscire dal trasportino da solo, oppure togli il coperchio del trasportino e visitalo lì dentro."
     },
     {
      "t": "learn",
      "h": "Strumenti",
      "b": "**Museruola a cestello**: il cane può ansimare e bere, si può tenere più a lungo.\n\n**Museruola stretta di stoffa**: solo per poco tempo, mai con caldo o difficoltà respiratoria.\n\nNel gatto si usa spesso un **asciugamano** avvolto attorno al corpo. Le linee guida AAFP/ISFM 2022 **sconsigliano di prendere il gatto per la collottola**."
     },
     {
      "t": "tf",
      "q": "Le linee guida feline attuali raccomandano di tenere il gatto per la collottola durante la visita.",
      "a": false,
      "why": "Le linee guida AAFP/ISFM 2022 sconsigliano la presa per la collottola: si preferiscono asciugamano e gestione calma."
     },
     {
      "t": "mc",
      "q": "Quale museruola permette al cane di ansimare e bere?",
      "o": [
       "A cestello",
       "Di stoffa stretta",
       "Nessuna"
      ],
      "a": 0,
      "why": "Il cestello lascia la bocca libera di aprirsi."
     },
     {
      "t": "tf",
      "q": "Se un cane ringhia durante la visita bisogna punirlo per insegnargli a non farlo.",
      "a": false,
      "why": "Il ringhio è un avvertimento: punirlo insegna al cane a mordere senza avvisare."
     },
     {
      "t": "match",
      "q": "Abbina il segnale all'animale",
      "p": [
       [
        "Occhio di balena",
        "Cane"
       ],
       [
        "Orecchie appiattite di lato e soffio",
        "Gatto"
       ],
       [
        "Leccarsi le labbra e sbadigliare",
        "Cane, segnali di stress"
       ]
      ]
     }
    ]
   },
   {
    "name": "La visita generale, dalla testa alla coda",
    "steps": [
     {
      "t": "learn",
      "h": "Prima di toccare",
      "b": "**Segnalamento**: specie, razza, età, sesso e se è sterilizzato.\n\n**Anamnesi**: cosa è successo e da quanto, poi alimentazione, vaccini, antiparassitari, farmaci, viaggi (per esempio in zone con leishmaniosi), altri animali in casa.\n\nMeglio fare **domande aperte** (\"Mi racconti cosa ha notato\") prima di quelle precise."
     },
     {
      "t": "learn",
      "h": "Guardare da lontano",
      "b": "Prima di avvicinarsi si osserva: **stato mentale**, postura, come **respira**, come **cammina**, se è magro o grasso.\n\nMolte informazioni si perdono se si mette subito l'animale sul tavolo."
     },
     {
      "t": "learn",
      "h": "Lo stato mentale",
      "b": "**Vigile**: attento e reattivo.\n\n**Depresso o ottuso**: risponde ma è lento e poco interessato.\n\n**Stuporoso**: risponde solo a stimoli forti, come il dolore.\n\n**Comatoso**: non risponde nemmeno al dolore."
     },
     {
      "t": "mc",
      "q": "Un cane risponde solo se gli pizzichi una zampa. Il suo stato mentale è…",
      "o": [
       "Vigile",
       "Ottuso",
       "Stuporoso",
       "Comatoso"
      ],
      "a": 2,
      "why": "Risponde solo a stimoli forti come il dolore: stupor."
     },
     {
      "t": "learn",
      "h": "Con metodo",
      "b": "Si segue **sempre lo stesso ordine**, così non si dimentica nulla. Per esempio:\n\ntesta (occhi, orecchie, naso, bocca) → linfonodi → collo → torace (cuore e polmoni) → addome → pelle e pelo → arti → genitali e zona perianale → parametri vitali.\n\nL'ordine preciso cambia da clinica a clinica; conta usarne uno e rispettarlo."
     },
     {
      "t": "learn",
      "h": "Palpare l'addome",
      "b": "Con **due mani**, dolcemente, da davanti verso dietro. Si cercano **dolore**, masse, organi ingrossati, vescica piena, anse intestinali dilatate o ispessite.\n\nUn addome teso con il cane che si mette \"a preghiera\" (davanti abbassato, sedere alzato) fa pensare a **dolore addominale**, per esempio pancreatite."
     },
     {
      "t": "mc",
      "q": "Un cane si mette spesso con le zampe anteriori a terra e il sedere alzato, e geme se gli tocchi la pancia. Cosa suggerisce?",
      "o": [
       "Gioco",
       "Dolore addominale",
       "Problema agli occhi"
      ],
      "a": 1,
      "why": "La posizione \"a preghiera\" con addome dolente è tipica del dolore addominale."
     },
     {
      "t": "tf",
      "q": "È meglio fare l'anamnesi solo dopo aver visitato l'animale.",
      "a": false,
      "why": "L'anamnesi orienta la visita: si fa prima."
     },
     {
      "t": "match",
      "q": "Abbina il termine al significato",
      "p": [
       [
        "Segnalamento",
        "Specie, razza, età, sesso"
       ],
       [
        "Anamnesi",
        "La storia raccontata dal proprietario"
       ],
       [
        "Esame a distanza",
        "Osservare prima di toccare"
       ]
      ]
     }
    ]
   },
   {
    "name": "Linfonodi",
    "steps": [
     {
      "t": "learn",
      "h": "A cosa servono",
      "b": "I linfonodi filtrano la linfa e contengono cellule del sistema immunitario. Si **ingrossano** quando reagiscono a un'infezione o un'infiammazione, oppure quando sono invasi da un tumore."
     },
     {
      "t": "learn",
      "h": "Quali si sentono nel cane",
      "b": "Normalmente si palpano:\n\n**Mandibolari**: sotto la mandibola.\n\n**Prescapolari** (cervicali superficiali): davanti alla spalla.\n\n**Poplitei**: dietro al ginocchio.\n\nA volte anche gli **ascellari** e gli **inguinali superficiali**, soprattutto in animali magri."
     },
     {
      "t": "mc",
      "q": "Dove si palpa il linfonodo popliteo?",
      "o": [
       "Sotto la mandibola",
       "Davanti alla spalla",
       "Dietro al ginocchio"
      ],
      "a": 2,
      "why": "Il popliteo si trova nella fossa dietro al ginocchio."
     },
     {
      "t": "learn",
      "h": "Come devono essere",
      "b": "Un linfonodo normale è **piccolo, mobile, morbido-elastico, non doloroso** e **uguale** a quello dell'altro lato.\n\nAttenzione: sotto la mandibola si sentono anche le **ghiandole salivari**, che sono più grandi e più profonde e non vanno scambiate per linfonodi."
     },
     {
      "t": "learn",
      "h": "Uno o tanti?",
      "b": "**Un solo linfonodo ingrossato**: spesso il problema è nella zona che drena, per esempio un ascesso, un'infezione a un dente o a una zampa, oppure un tumore locale.\n\n**Tutti ingrossati** (linfoadenopatia generalizzata): fa pensare a malattie sistemiche, come il **linfoma**, la **leishmaniosi** o infezioni diffuse."
     },
     {
      "t": "mc",
      "q": "Un Golden di 7 anni ha tutti i linfonodi palpabili molto ingrossati ma non dolenti. Quale sospetto va escluso per primo?",
      "o": [
       "Un ascesso a una zampa",
       "Linfoma",
       "Otite"
      ],
      "a": 1,
      "why": "Linfonodi ingrossati in modo generalizzato e non dolenti sono il quadro classico del linfoma."
     },
     {
      "t": "learn",
      "h": "Il passo successivo",
      "b": "Se un linfonodo è ingrossato si fa un **ago aspirato**: si preleva qualche cellula con un ago sottile e la si guarda al microscopio (**citologia**).\n\nÈ veloce, poco invasivo e spesso basta per distinguere reazione, infezione e tumore."
     },
     {
      "t": "tf",
      "q": "Il linfonodo mandibolare e la ghiandola salivare mandibolare sono la stessa cosa.",
      "a": false,
      "why": "Sono vicini ma diversi: la ghiandola salivare è più grande, più profonda e non va scambiata per un linfonodo ingrossato."
     },
     {
      "t": "match",
      "q": "Abbina il linfonodo alla posizione",
      "p": [
       [
        "Mandibolare",
        "Sotto la mandibola"
       ],
       [
        "Prescapolare",
        "Davanti alla spalla"
       ],
       [
        "Popliteo",
        "Dietro al ginocchio"
       ]
      ]
     }
    ]
   },
   {
    "name": "Auscultare il cuore",
    "steps": [
     {
      "t": "learn",
      "h": "Dove si ascolta",
      "b": "Il cuore si ascolta su **entrambi i lati** del torace, dietro al gomito.\n\nA **sinistra** si sentono meglio le valvole **polmonare, aortica e mitrale**, dalla base verso la punta del cuore (all'incirca dal 3° al 5° spazio intercostale). A **destra** si ascolta la **tricuspide**.\n\nLa **mitrale** si sente meglio sulla **punta del cuore**, a sinistra."
     },
     {
      "t": "learn",
      "h": "Ritmo normale",
      "b": "Nel **cane** è normale l'**aritmia sinusale respiratoria**: il cuore accelera quando inspira e rallenta quando espira. È un segno di buon tono vagale.\n\nNel **gatto in clinica** il ritmo di solito è regolare, perché lo stress alza il tono simpatico."
     },
     {
      "t": "tf",
      "q": "In un cane sano il battito che accelera con l'inspirazione e rallenta con l'espirazione è normale.",
      "a": true,
      "why": "È l'aritmia sinusale respiratoria, normale nel cane."
     },
     {
      "t": "learn",
      "h": "I soffi",
      "b": "Un **soffio** è un rumore in più causato da un flusso di sangue turbolento, per esempio da una valvola che non chiude bene.\n\nSi classifica da **1 a 6**: 1 si sente appena; **5** si sente forte e si percepisce anche **con la mano** (fremito); **6** si sente perfino con lo stetoscopio staccato dal torace.\n\nSi descrive anche **dove** si sente più forte."
     },
     {
      "t": "mc",
      "q": "Un soffio così forte da sentire una vibrazione appoggiando la mano sul torace è almeno di grado…",
      "o": [
       "2",
       "3",
       "5"
      ],
      "a": 2,
      "why": "Il fremito palpabile compare dal grado 5."
     },
     {
      "t": "learn",
      "h": "Il caso tipico",
      "b": "Un cane **anziano di piccola taglia** (per esempio Cavalier King Charles, barboncino, chihuahua) con un **soffio sistolico a sinistra sulla punta** fa pensare alla **malattia degenerativa della valvola mitrale**, la cardiopatia più comune nel cane."
     },
     {
      "t": "learn",
      "h": "Il ritmo di galoppo",
      "b": "Un **terzo suono** che fa sembrare il battito un galoppo di cavallo.\n\nNel **gatto** è un segnale importante di **cardiomiopatia**, anche se il gatto sembra sano."
     },
     {
      "t": "mc",
      "q": "Cavalier King Charles di 9 anni con soffio sistolico più forte sulla punta del cuore a sinistra. Valvola più probabilmente coinvolta?",
      "o": [
       "Mitrale",
       "Tricuspide",
       "Polmonare"
      ],
      "a": 0,
      "why": "Razza, età e sede del soffio indicano la valvola mitrale."
     },
     {
      "t": "tf",
      "q": "Un ritmo di galoppo in un gatto può indicare una cardiomiopatia anche se il gatto non ha sintomi.",
      "a": true,
      "why": "Il galoppo nel gatto merita sempre approfondimenti, di solito un'ecocardiografia."
     },
     {
      "t": "match",
      "q": "Abbina il reperto al significato",
      "p": [
       [
        "Aritmia sinusale respiratoria",
        "Normale nel cane"
       ],
       [
        "Soffio sistolico mitralico",
        "Valvola mitrale che non chiude bene"
       ],
       [
        "Ritmo di galoppo nel gatto",
        "Sospetta cardiomiopatia"
       ]
      ]
     }
    ]
   },
   {
    "name": "Auscultare i polmoni",
    "steps": [
     {
      "t": "learn",
      "h": "Come si fa",
      "b": "Si ascolta in più punti su **entrambi i lati**: in alto, in mezzo e in basso, davanti e dietro. Si confrontano i due lati.\n\nIn ambiente silenzioso, e se il cane ansima si prova a chiudergli delicatamente la bocca per qualche secondo."
     },
     {
      "t": "learn",
      "h": "I rumori",
      "b": "**Normali**: un fruscio leggero durante il respiro (rumori **broncovescicolari**).\n\n**Crepitii** (rantoli): scoppiettii, come capelli strofinati vicino all'orecchio. Indicano **liquido negli alveoli**, per esempio **edema** o **polmonite**.\n\n**Sibili**: fischi, soprattutto in espirazione. Indicano **vie aeree ristrette**, per esempio **asma felino** o bronchite."
     },
     {
      "t": "mc",
      "q": "Senti crepitii su tutti e due i lati in un cane con soffio mitralico grave che tossisce di notte. Cosa sospetti?",
      "o": [
       "Edema polmonare da insufficienza cardiaca",
       "Pneumotorace",
       "Torace normale"
      ],
      "a": 0,
      "why": "Crepitii più cardiopatia mitralica avanzata fanno pensare all'edema polmonare."
     },
     {
      "t": "learn",
      "h": "Rumori che si sentono senza stetoscopio",
      "b": "**Stridore**: suono acuto in **inspirazione**, dalla **laringe** o dalla trachea. Tipico della **paralisi laringea** nei cani anziani di grossa taglia e dei **brachicefali**.\n\n**Stertore**: un **russare** che viene da naso e faringe."
     },
     {
      "t": "learn",
      "h": "Il modo di respirare",
      "b": "**Fatica a inspirare**, respiro lento e rumoroso: problema delle **vie aeree alte**.\n\n**Fatica a espirare**, con spinta della pancia: problema delle **vie aeree basse**, come l'asma felino.\n\n**Respiro rapido e superficiale**: tipico dei problemi della **pleura** (versamento, pneumotorace)."
     },
     {
      "t": "learn",
      "h": "Allarme nel gatto",
      "b": "Un gatto che **respira a bocca aperta** è in seria difficoltà: è un'**emergenza**.\n\nVa maneggiato il meno possibile, messo in **ossigeno** e visitato con calma, perché lo stress può farlo crollare."
     },
     {
      "t": "tf",
      "q": "Un gatto che respira a bocca aperta dopo essere stato in auto per 5 minuti è sempre normale.",
      "a": false,
      "why": "Nel gatto la respirazione a bocca aperta va considerata un segnale d'allarme finché non si dimostra il contrario."
     },
     {
      "t": "mc",
      "q": "Gatto con fischi in espirazione e spinta addominale per buttare fuori l'aria. Sede probabile del problema?",
      "o": [
       "Laringe",
       "Vie aeree basse (bronchi)",
       "Pleura"
      ],
      "a": 1,
      "why": "Fatica espiratoria e sibili indicano bronchi ristretti, come nell'asma felino."
     },
     {
      "t": "match",
      "q": "Abbina il rumore alla causa tipica",
      "p": [
       [
        "Crepitii",
        "Liquido negli alveoli"
       ],
       [
        "Sibili",
        "Bronchi ristretti"
       ],
       [
        "Stridore",
        "Laringe, per esempio paralisi laringea"
       ],
       [
        "Stertore",
        "Naso e faringe"
       ]
      ]
     }
    ]
   },
   {
    "name": "Occhi e orecchie",
    "steps": [
     {
      "t": "learn",
      "h": "Pupille",
      "b": "Con una luce si controlla il **riflesso pupillare**: illuminando un occhio la pupilla si stringe (**diretto**) e si stringe anche quella dell'altro occhio (**consensuale**).\n\nPupille di **dimensione diversa** (anisocoria) vanno sempre approfondite."
     },
     {
      "t": "learn",
      "h": "La risposta alla minaccia",
      "b": "Si avvicina la mano verso l'occhio, senza toccare né spostare aria: l'animale **chiude le palpebre**.\n\nServe per valutare la **vista**. Non è un riflesso innato: i cuccioli la imparano verso le **10–12 settimane**, quindi prima può mancare anche se vedono."
     },
     {
      "t": "tf",
      "q": "In un cucciolo di 5 settimane l'assenza della risposta alla minaccia significa sicuramente che è cieco.",
      "a": false,
      "why": "La risposta alla minaccia si sviluppa verso le 10–12 settimane."
     },
     {
      "t": "learn",
      "h": "Tre test dell'occhio",
      "b": "**Test di Schirmer**: una striscia di carta misura le lacrime in un minuto. Nel cane un valore **sotto 10 mm/min** indica **occhio secco** (cheratocongiuntivite secca).\n\n**Fluoresceina**: un colorante verde che si attacca dove la cornea è lesionata: mostra le **ulcere**.\n\n**Tonometria**: misura la **pressione dell'occhio**; è alta nel **glaucoma**."
     },
     {
      "t": "mc",
      "q": "Quale test usi per vedere un'ulcera della cornea?",
      "o": [
       "Schirmer",
       "Fluoresceina",
       "Tonometria"
      ],
      "a": 1,
      "why": "La fluoresceina colora di verde la zona di cornea lesionata."
     },
     {
      "t": "learn",
      "h": "Il condotto uditivo",
      "b": "Il condotto del cane e del gatto ha forma a **L**: una parte **verticale** e una **orizzontale** che arriva al timpano.\n\nPer guardare con l'**otoscopio** si tira delicatamente il padiglione **in fuori e verso l'alto**, così il condotto si raddrizza."
     },
     {
      "t": "learn",
      "h": "Otite",
      "b": "Segni: **scuotere la testa**, grattarsi, odore cattivo, secrezione, condotto arrossato.\n\nSi fa una **citologia** del cerume per vedere **lieviti** (Malassezia) e **batteri**.\n\nPrima di mettere farmaci nell'orecchio si controlla che il **timpano sia integro**: alcuni prodotti sono tossici per l'orecchio interno."
     },
     {
      "t": "learn",
      "h": "Gli acari",
      "b": "**Otodectes cynotis**: acari dell'orecchio frequenti in **gattini e cuccioli**. Il cerume è **scuro e secco**, simile a **fondi di caffè**, con molto prurito.\n\nSono contagiosi tra gli animali di casa."
     },
     {
      "t": "mc",
      "q": "Gattino con tanto prurito alle orecchie e cerume nero e secco simile a fondi di caffè. Sospetto principale?",
      "o": [
       "Otodectes (acari)",
       "Lieviti",
       "Corpo estraneo"
      ],
      "a": 0,
      "why": "Cerume a fondi di caffè in un gattino è il quadro tipico degli acari."
     },
     {
      "t": "match",
      "q": "Abbina il test a cosa misura",
      "p": [
       [
        "Schirmer",
        "Produzione di lacrime"
       ],
       [
        "Fluoresceina",
        "Ulcere della cornea"
       ],
       [
        "Tonometria",
        "Pressione dell'occhio"
       ],
       [
        "Citologia del cerume",
        "Lieviti e batteri"
       ]
      ]
     }
    ]
   },
   {
    "name": "Bocca e denti",
    "steps": [
     {
      "t": "learn",
      "h": "Quanti denti",
      "b": "**Cane adulto: 42 denti**. Cucciolo: 28 da latte.\n\n**Gatto adulto: 30 denti**. Gattino: 26 da latte.\n\nI denti definitivi spuntano più o meno tra i **3 e i 7 mesi**."
     },
     {
      "t": "mc",
      "q": "Quanti denti ha un gatto adulto?",
      "o": [
       "26",
       "30",
       "42"
      ],
      "a": 1,
      "why": "Il gatto adulto ha 30 denti; 42 è il cane adulto."
     },
     {
      "t": "learn",
      "h": "Malattia parodontale",
      "b": "È la **malattia più comune** nei cani e gatti adulti.\n\nLa **placca** batterica si indurisce in **tartaro**. Prima c'è la **gengivite** (gengive rosse), che è **reversibile**. Poi la **parodontite**: si perdono l'attacco e l'osso intorno al dente, ed è **irreversibile**.\n\nSegni: alito cattivo, gengive rosse, sanguinamento, denti mobili."
     },
     {
      "t": "tf",
      "q": "La gengivite si può far regredire, la parodontite con perdita di osso no.",
      "a": true,
      "why": "La gengivite è reversibile; la perdita di attacco e di osso della parodontite no."
     },
     {
      "t": "learn",
      "h": "La pulizia dei denti",
      "b": "Una pulizia completa si fa **in anestesia generale, con il paziente intubato**: si puliscono anche **sotto la gengiva**, si sonda ogni dente e si fanno **radiografie dentali**, perché più di metà del dente è sotto la gengiva.\n\nLe linee guida WSAVA sconsigliano la \"pulizia senza anestesia\": toglie solo il tartaro visibile e lascia la malattia sotto."
     },
     {
      "t": "learn",
      "h": "Problemi tipici del gatto",
      "b": "**Lesioni da riassorbimento**: il dente viene \"mangiato\" dalle cellule dell'organismo, spesso vicino alla gengiva. Sono molto dolorose; il gatto può mangiare di lato o far cadere il cibo.\n\n**Gengivostomatite cronica**: infiammazione grave di gengive e bocca, molto dolorosa."
     },
     {
      "t": "learn",
      "h": "Denti da latte che restano",
      "b": "Nelle **razze toy** capita spesso che il **canino da latte** non cada quando spunta quello definitivo. I due denti stanno vicini, trattengono cibo e spostano il definitivo.\n\nDi solito si **estrae** il dente da latte persistente."
     },
     {
      "t": "mc",
      "q": "Chihuahua di 8 mesi con due canini vicini nello stesso punto. Cosa succede?",
      "o": [
       "Dente da latte persistente",
       "Dente in più normale",
       "Frattura"
      ],
      "a": 0,
      "why": "Il canino da latte non è caduto: è frequente nelle razze toy."
     },
     {
      "t": "mc",
      "q": "Perché la pulizia dentale si fa in anestesia con radiografie?",
      "o": [
       "Per fare prima",
       "Perché gran parte del dente e della malattia è sotto la gengiva",
       "Non serve l'anestesia"
      ],
      "a": 1,
      "why": "Senza anestesia non si pulisce sotto la gengiva e non si vede la radice."
     },
     {
      "t": "match",
      "q": "Abbina",
      "p": [
       [
        "Cane adulto",
        "42 denti"
       ],
       [
        "Gatto adulto",
        "30 denti"
       ],
       [
        "Cucciolo di cane",
        "28 denti da latte"
       ],
       [
        "Gattino",
        "26 denti da latte"
       ]
      ]
     }
    ]
   },
   {
    "name": "Pelle e pelo",
    "steps": [
     {
      "t": "learn",
      "h": "Guardare con ordine",
      "b": "Si nota se c'è **prurito** o no, **dove** sono le lesioni e **come** sono: zone senza pelo (alopecia), arrossamenti, croste, forfora, pustole.\n\nLa **distribuzione** delle lesioni è spesso l'indizio più utile."
     },
     {
      "t": "learn",
      "h": "Pulci",
      "b": "Si passa il **pettine a denti fitti** sul dorso. Quello che si raccoglie si mette su una **carta bianca bagnata**: le feci delle pulci si sciolgono e lasciano **aloni rosso-marroni**, perché contengono sangue.\n\nLa **dermatite allergica da pulci** colpisce soprattutto la zona **lombare e la base della coda**."
     },
     {
      "t": "mc",
      "q": "Puntini neri dal pelo che su carta bagnata diventano rossastri sono…",
      "o": [
       "Terra",
       "Feci di pulce",
       "Forfora"
      ],
      "a": 1,
      "why": "Le feci di pulce contengono sangue digerito e colorano la carta bagnata di rosso."
     },
     {
      "t": "learn",
      "h": "Raschiato cutaneo",
      "b": "Con una lama si raschia la pelle e si guarda al microscopio per cercare **acari**:\n\n**Demodex**: vive nei follicoli; raschiato **profondo** fino a far uscire un po' di sangue.\n\n**Sarcoptes** (rogna sarcoptica): raschiato **superficiale ma esteso**; spesso non si trova anche se c'è."
     },
     {
      "t": "learn",
      "h": "Rogna sarcoptica",
      "b": "Prurito **fortissimo**. Lesioni sui **margini delle orecchie**, **gomiti** e **garretti**.\n\nSe strofini il margine dell'orecchio, il cane muove la zampa posteriore come per grattarsi: **riflesso oto-podale**, molto suggestivo.\n\nÈ contagiosa e può dare prurito anche alle **persone**."
     },
     {
      "t": "mc",
      "q": "Cane con prurito intensissimo, croste sui margini delle orecchie e sui gomiti. Sospetto?",
      "o": [
       "Rogna sarcoptica",
       "Dermatite da pulci",
       "Ipotiroidismo"
      ],
      "a": 0,
      "why": "La distribuzione su orecchie, gomiti e garretti con prurito forte è tipica di Sarcoptes."
     },
     {
      "t": "learn",
      "h": "Tigna (dermatofitosi)",
      "b": "Funghi, soprattutto **Microsporum canis**. Chiazze rotonde senza pelo, con forfora; spesso **poco prurito**. Frequente in **gattini** e gatti a pelo lungo.\n\nLa **lampada di Wood** fa brillare di verde circa metà dei casi di Microsporum canis; la conferma si fa con la **coltura**. È una **zoonosi**: passa alle persone."
     },
     {
      "t": "tf",
      "q": "Se la lampada di Wood non fa brillare il pelo, la tigna è esclusa.",
      "a": false,
      "why": "Solo una parte dei casi fluoresce: per escluderla serve la coltura."
     },
     {
      "t": "match",
      "q": "Abbina il problema alla zona tipica",
      "p": [
       [
        "Dermatite da pulci",
        "Zona lombare e base della coda"
       ],
       [
        "Rogna sarcoptica",
        "Margini delle orecchie, gomiti, garretti"
       ],
       [
        "Tigna nel gattino",
        "Chiazze rotonde su testa e zampe"
       ]
      ]
     },
     {
      "t": "match",
      "q": "Abbina il test",
      "p": [
       [
        "Carta bagnata",
        "Feci di pulce"
       ],
       [
        "Raschiato profondo",
        "Demodex"
       ],
       [
        "Lampada di Wood",
        "Microsporum canis"
       ]
      ]
     }
    ]
   },
   {
    "name": "Esame ortopedico di base",
    "steps": [
     {
      "t": "learn",
      "h": "Prima si guarda camminare",
      "b": "Si osserva il cane **al passo e al trotto**, avanti e indietro e di lato, su un pavimento che non scivoli.\n\nIl trotto mette meglio in evidenza le zoppie lievi."
     },
     {
      "t": "learn",
      "h": "Quale zampa zoppica?",
      "b": "**Zoppia anteriore**: la **testa si alza** quando appoggia la zampa dolente e si abbassa quando appoggia quella sana. Il cane \"scarica\" il peso sulla zampa buona.\n\n**Zoppia posteriore**: si guarda il **bacino**, che si alza dal lato della zampa dolente quando questa appoggia."
     },
     {
      "t": "mc",
      "q": "Mentre trotta, il cane alza la testa ogni volta che appoggia l'anteriore destro. Quale zampa fa male?",
      "o": [
       "Anteriore destra",
       "Anteriore sinistra",
       "Posteriore destra"
      ],
      "a": 0,
      "why": "La testa si alza per scaricare il peso dalla zampa dolente, quando questa tocca terra."
     },
     {
      "t": "learn",
      "h": "La palpazione",
      "b": "Si parte dalle **dita** e si sale, articolazione per articolazione, **confrontando sempre con l'altro arto**.\n\nSi cercano dolore, gonfiore, calore, crepitii, instabilità e riduzione del movimento. La zampa che si sospetta dolente si visita per **ultima**."
     },
     {
      "t": "learn",
      "h": "Il ginocchio",
      "b": "**Rottura del legamento crociato craniale**: tra le cause più comuni di zoppia posteriore nel cane. Si verifica con il **test del cassetto** e il **test di compressione tibiale**: la tibia scivola in avanti rispetto al femore.\n\n**Lussazione della rotula**, di solito **mediale** e nelle **razze piccole**: la rotula esce dalla sua sede, il cane fa qualche passo saltellando poi riprende normalmente. Si classifica da 1 a 4."
     },
     {
      "t": "mc",
      "q": "Barboncino toy che ogni tanto corre per qualche passo con una zampa posteriore sollevata e poi riprende come niente fosse. Sospetto?",
      "o": [
       "Lussazione della rotula",
       "Rottura del crociato",
       "Frattura"
      ],
      "a": 0,
      "why": "Il \"saltello\" intermittente in una razza piccola è tipico della lussazione mediale della rotula."
     },
     {
      "t": "mc",
      "q": "Quale test valuta il legamento crociato craniale?",
      "o": [
       "Test del cassetto",
       "Riflesso patellare",
       "Test di Schirmer"
      ],
      "a": 0,
      "why": "Il cassetto mostra lo scivolamento in avanti della tibia."
     },
     {
      "t": "learn",
      "h": "L'anca nei cuccioli",
      "b": "Il **test di Ortolani** valuta la **lassità dell'anca**: si sente un \"clic\" quando la testa del femore rientra nell'acetabolo. Si fa di solito con il cucciolo sedato, nell'ambito dello screening della **displasia**."
     },
     {
      "t": "tf",
      "q": "Durante la visita ortopedica la zampa che si sospetta dolente si visita per prima.",
      "a": false,
      "why": "Si visita per ultima: se fa male, il cane poi non collabora più."
     },
     {
      "t": "match",
      "q": "Abbina il test",
      "p": [
       [
        "Cassetto",
        "Legamento crociato"
       ],
       [
        "Ortolani",
        "Lassità dell'anca"
       ],
       [
        "Spinta della rotula verso l'interno",
        "Lussazione mediale della rotula"
       ]
      ]
     }
    ]
   },
   {
    "name": "Esame neurologico di base",
    "steps": [
     {
      "t": "learn",
      "h": "Cosa si valuta",
      "b": "1. **Stato mentale** e comportamento.\n\n2. **Postura** (testa inclinata, schiena curva).\n\n3. **Andatura**: atassia (incoordinazione), **paresi** (debolezza), **plegia** (paralisi).\n\n4. **Reazioni posturali**, **riflessi spinali**, **nervi cranici**, dolore spinale e **sensibilità dolorifica profonda**."
     },
     {
      "t": "learn",
      "h": "Le reazioni posturali",
      "b": "Si gira la zampa in modo che il cane appoggi sul **dorso delle dita**: un cane normale la rimette subito a posto.\n\nSe la lascia così o ci mette molto, c'è un deficit di **propriocezione**: un segno precoce di malattia del midollo o del cervello."
     },
     {
      "t": "mc",
      "q": "Giri il piede posteriore del cane sul dorso e lui lo lascia così. Cosa indica?",
      "o": [
       "Normale",
       "Deficit di propriocezione",
       "Unghie troppo lunghe"
      ],
      "a": 1,
      "why": "Un cane normale corregge subito la posizione della zampa."
     },
     {
      "t": "learn",
      "h": "Riflessi spinali",
      "b": "**Patellare**: si batte sotto la rotula e la gamba si distende.\n\n**Flessorio** (di ritiro): si pizzica un dito e la zampa si ritira.\n\n**Perineale**: toccando l'ano, si contrae e la coda si abbassa."
     },
     {
      "t": "learn",
      "h": "Motoneurone superiore o inferiore",
      "b": "**Motoneurone superiore (MNS)**: lesione **sopra** il segmento di midollo che controlla quell'arto. Riflessi **normali o aumentati**, tono muscolare aumentato.\n\n**Motoneurone inferiore (MNI)**: lesione **nel** segmento o nei nervi dell'arto. Riflessi **ridotti o assenti**, tono basso, muscoli che si atrofizzano in fretta."
     },
     {
      "t": "learn",
      "h": "Localizzare la lesione",
      "b": "Il midollo si divide in 4 zone: **C1–C5**, **C6–T2**, **T3–L3**, **L4–S3**.\n\nEsempio: **anteriori normali** e **posteriori deboli con riflessi normali o aumentati** → lesione **T3–L3**. È la zona più frequente dell'**ernia del disco** nel cane."
     },
     {
      "t": "mc",
      "q": "Bassotto con anteriori normali, posteriori deboli e riflesso patellare aumentato. Dove è la lesione?",
      "o": [
       "C1–C5",
       "T3–L3",
       "L4–S3"
      ],
      "a": 1,
      "why": "Anteriori normali e posteriori di tipo MNS: lesione tra T3 e L3."
     },
     {
      "t": "tf",
      "q": "Una lesione di motoneurone inferiore dà riflessi aumentati.",
      "a": false,
      "why": "Il motoneurone inferiore dà riflessi ridotti o assenti."
     },
     {
      "t": "learn",
      "h": "Il dolore profondo",
      "b": "Se il cane non muove più le zampe, si pizzica forte un dito con una pinza e si guarda se **si accorge del dolore** (gira la testa, guaisce). Ritirare la zampa da solo non basta: è un riflesso.\n\nSe la **sensibilità dolorifica profonda manca**, la prognosi peggiora molto ed è un'urgenza."
     },
     {
      "t": "match",
      "q": "Abbina il termine",
      "p": [
       [
        "Paresi",
        "Debolezza, movimento ridotto"
       ],
       [
        "Plegia",
        "Nessun movimento volontario"
       ],
       [
        "Atassia",
        "Incoordinazione"
       ],
       [
        "Propriocezione",
        "Sapere dove si trova la zampa"
       ]
      ]
     }
    ]
   },
   {
    "name": "Cuccioli e neonati",
    "steps": [
     {
      "t": "learn",
      "h": "Neonati: valori diversi",
      "b": "Nelle **prime 2 settimane** cuccioli e gattini **non regolano bene la temperatura**: dipendono dalla mamma e dall'ambiente.\n\nNella prima settimana la temperatura rettale normale è **più bassa**, circa **35,5–37 °C**, e arriva verso i valori dell'adulto intorno alle **4 settimane**.\n\nIl cuore batte molto veloce, oltre **200 battiti al minuto**."
     },
     {
      "t": "tf",
      "q": "Un cucciolo di 3 giorni con 36 °C di temperatura rettale ha sicuramente l'ipotermia.",
      "a": false,
      "why": "Nella prima settimana valori intorno ai 35,5–37 °C sono normali."
     },
     {
      "t": "learn",
      "h": "La triade pericolosa",
      "b": "Nei neonati tre problemi si alimentano a vicenda: **ipotermia**, **ipoglicemia** e **disidratazione**.\n\nRegola importante: un neonato **freddo non va nutrito**. Prima si **riscalda gradualmente**, poi si alimenta: se è freddo l'intestino si ferma e il latte può finire nei polmoni."
     },
     {
      "t": "mc",
      "q": "Trovi un cucciolo neonato freddo e debole. Cosa fai prima?",
      "o": [
       "Gli dai subito il latte",
       "Lo riscaldi gradualmente, poi lo alimenti",
       "Lo lasci dormire da solo"
      ],
      "a": 1,
      "why": "Con l'ipotermia l'intestino non funziona: prima si riscalda."
     },
     {
      "t": "learn",
      "h": "Il colostro",
      "b": "Il primo latte della madre contiene **anticorpi**. Il cucciolo li assorbe solo nelle **prime 24 ore** circa, poi l'intestino non li fa più passare.\n\nPer questo è importante che i neonati poppino **subito dopo la nascita**."
     },
     {
      "t": "learn",
      "h": "Crescere ogni giorno",
      "b": "I neonati si **pesano ogni giorno** con una bilancia da cucina. Devono **aumentare di peso** quasi ogni giorno; nel cane il peso di nascita di solito **raddoppia in 10–14 giorni**.\n\nUn neonato che **non cresce** o perde peso è il primo segnale di problemi."
     },
     {
      "t": "learn",
      "h": "Le tappe",
      "b": "Gli **occhi** si aprono intorno ai **10–14 giorni**, poco dopo si aprono le orecchie.\n\nVerso le **3–4 settimane** iniziano a camminare bene, a esplorare e si comincia lo **svezzamento**."
     },
     {
      "t": "mc",
      "q": "Quale segnale è il primo indizio che un neonato non sta bene?",
      "o": [
       "Dorme molto",
       "Non aumenta di peso",
       "Ha gli occhi chiusi a 5 giorni"
      ],
      "a": 1,
      "why": "I neonati dormono molto e hanno gli occhi chiusi: il peso fermo invece è un campanello d'allarme."
     },
     {
      "t": "match",
      "q": "Abbina la tappa al tempo",
      "p": [
       [
        "Occhi aperti",
        "10–14 giorni"
       ],
       [
        "Assorbimento anticorpi del colostro",
        "Prime 24 ore circa"
       ],
       [
        "Inizio svezzamento",
        "3–4 settimane"
       ]
      ]
     }
    ]
   },
   {
    "name": "L'animale anziano",
    "steps": [
     {
      "t": "learn",
      "h": "Quando è anziano",
      "b": "Dipende dalla specie e dalla taglia. Le linee guida AAHA 2023 considerano \"senior\" un cane nell'**ultimo 25% della vita attesa** per la sua taglia: un cane gigante invecchia prima di uno piccolo.\n\nNel **gatto** le linee guida feline AAHA/AAFP considerano senior dopo i **10 anni**."
     },
     {
      "t": "learn",
      "h": "Visite più frequenti",
      "b": "Per gli anziani si consigliano visite **ogni 6 mesi**, con:\n\n**peso, BCS e massa muscolare**,\n\n**pressione arteriosa**,\n\n**esami del sangue e delle urine**,\n\ncontrollo di **denti**, **noduli** e **dolore**."
     },
     {
      "t": "mc",
      "q": "Ogni quanto si consiglia di visitare un animale anziano sano?",
      "o": [
       "Ogni 6 mesi",
       "Ogni 2 anni",
       "Solo quando sta male"
      ],
      "a": 0,
      "why": "Negli anziani le malattie progrediscono più in fretta: visite ogni 6 mesi."
     },
     {
      "t": "learn",
      "h": "Artrosi nascosta",
      "b": "Il **gatto** raramente zoppica in modo evidente. Segni di artrosi: **non salta più** su mobili e finestre, sporca fuori dalla lettiera (il bordo è troppo alto), si pulisce meno, dorme di più.\n\nIl proprietario spesso pensa che sia \"solo l'età\"."
     },
     {
      "t": "tf",
      "q": "Un gatto anziano che non salta più sul divano probabilmente sta solo invecchiando e non serve fare niente.",
      "a": false,
      "why": "Spesso è dolore da artrosi, che si può trattare."
     },
     {
      "t": "learn",
      "h": "Disfunzione cognitiva",
      "b": "È simile alla demenza. Si ricorda con le iniziali **DISHAA**:\n\n**D**isorientamento, alterate **I**nterazioni, cambi del ciclo **S**onno-veglia, **H**ouse soiling (sporcare in casa), cambi di **A**ttività, **A**nsia.\n\nPrima di dire \"è cognitiva\" si escludono altre malattie, come dolore, problemi alla vista o all'udito."
     },
     {
      "t": "learn",
      "h": "I noduli",
      "b": "Negli anziani compaiono spesso noduli sotto la pelle. Molti sono **lipomi** benigni, ma **non si può dire guardandoli**: anche un mastocitoma può sembrare un lipoma.\n\nRegola: ogni nodulo si **misura** e si fa un **ago aspirato**."
     },
     {
      "t": "mc",
      "q": "Un cane anziano ha un nodulo morbido sotto la pelle. Cosa si fa?",
      "o": [
       "Niente, è certamente un lipoma",
       "Si misura e si fa un ago aspirato",
       "Si toglie subito senza esami"
      ],
      "a": 1,
      "why": "Solo la citologia dice cos'è: alcuni tumori maligni sembrano lipomi."
     },
     {
      "t": "match",
      "q": "Abbina il segno alla lettera di DISHAA",
      "p": [
       [
        "Si perde in casa",
        "Disorientamento"
       ],
       [
        "Sveglio di notte, dorme di giorno",
        "Sonno-veglia"
       ],
       [
        "Fa pipì in casa",
        "House soiling"
       ],
       [
        "Non saluta più il proprietario",
        "Interazioni"
       ]
      ]
     }
    ]
   },
   {
    "name": "Leggere l'emocromo",
    "steps": [
     {
      "t": "learn",
      "h": "Cos'è",
      "b": "L'emocromo conta e descrive le cellule del sangue: **globuli rossi**, **globuli bianchi** e **piastrine**.\n\nI valori di riferimento cambiano un po' da laboratorio a laboratorio: si confronta sempre con gli intervalli **del proprio laboratorio**."
     },
     {
      "t": "learn",
      "h": "Globuli rossi",
      "b": "Il valore più usato è l'**ematocrito** (HCT o PCV): la percentuale di sangue fatta di globuli rossi. Indicativamente: **cane circa 37–55%**, **gatto circa 30–45%**.\n\nSotto il range c'è **anemia**. Un ematocrito alto spesso indica **disidratazione**."
     },
     {
      "t": "learn",
      "h": "Anemia rigenerativa o no",
      "b": "I **reticolociti** sono globuli rossi giovani.\n\n**Tanti reticolociti**: il midollo sta lavorando, l'anemia è **rigenerativa**. Le cause sono **perdita di sangue** o **distruzione** dei globuli rossi (emolisi).\n\n**Pochi reticolociti**: anemia **non rigenerativa**, il problema è nel midollo o è una malattia cronica, come la malattia renale.\n\nAttenzione: dopo un'emorragia acuta servono **3–5 giorni** perché i reticolociti salgano."
     },
     {
      "t": "mc",
      "q": "Cane anemico con molti reticolociti. Cosa è più probabile?",
      "o": [
       "Il midollo non funziona",
       "Perdita o distruzione di globuli rossi",
       "Disidratazione"
      ],
      "a": 1,
      "why": "Molti reticolociti significano che il midollo risponde: le cause sono emorragia o emolisi."
     },
     {
      "t": "learn",
      "h": "Globuli bianchi e stress",
      "b": "**Neutrofili alti**: infiammazione o infezione, ma anche stress e cortisonici.\n\nIl **\"leucogramma da stress\"** nel cane: neutrofili alti, **linfociti bassi**, eosinofili bassi, a volte monociti alti. Dipende dal cortisolo.\n\nNel **gatto spaventato** invece l'adrenalina può alzare i **linfociti**."
     },
     {
      "t": "tf",
      "q": "Un gatto molto spaventato durante il prelievo può avere i linfociti alti senza essere malato.",
      "a": true,
      "why": "L'adrenalina da paura acuta nel gatto può causare linfocitosi."
     },
     {
      "t": "learn",
      "h": "Piastrine",
      "b": "Servono per la coagulazione. Se sono molto basse ci possono essere **petecchie** (puntini rossi su pelle e gengive) e sanguinamenti.\n\nNel **gatto** le piastrine tendono ad **aggregarsi** nella provetta e la macchina le conta basse anche se non lo sono: si controlla sempre lo **striscio** al microscopio."
     },
     {
      "t": "mc",
      "q": "L'analizzatore dà piastrine basse in un gatto senza alcun sanguinamento. Primo passo?",
      "o": [
       "Trasfusione",
       "Controllare lo striscio per aggregati di piastrine",
       "Ripetere tra un anno"
      ],
      "a": 1,
      "why": "Gli aggregati abbassano falsamente il conteggio: lo striscio lo mostra."
     },
     {
      "t": "match",
      "q": "Abbina il risultato",
      "p": [
       [
        "Ematocrito alto",
        "Spesso disidratazione"
       ],
       [
        "Reticolociti alti",
        "Anemia rigenerativa"
       ],
       [
        "Neutrofili alti e linfociti bassi (cane)",
        "Leucogramma da stress"
       ],
       [
        "Piastrine molto basse",
        "Rischio di petecchie e sanguinamenti"
       ]
      ]
     }
    ]
   },
   {
    "name": "Biochimica e urine",
    "steps": [
     {
      "t": "learn",
      "h": "Reni",
      "b": "**Urea** e **creatinina** salgono quando i reni filtrano meno: si parla di **azotemia**.\n\nL'**SDMA** sale prima della creatinina e aiuta a vedere la malattia renale in anticipo.\n\nLa creatinina dipende anche dai **muscoli**: in un animale molto magro può sembrare \"normale\" anche se i reni non lo sono."
     },
     {
      "t": "learn",
      "h": "Fegato",
      "b": "**ALT**: sale quando le cellule del fegato sono **danneggiate**.\n\n**ALP**: sale con la **colestasi** (bile che non scorre). Nel **cane** sale anche con i **cortisonici** e nei **cuccioli** in crescita.\n\n**Bilirubina** alta: **ittero**."
     },
     {
      "t": "mc",
      "q": "Un cucciolo di 4 mesi sano ha l'ALP un po' alta. Cosa pensi?",
      "o": [
       "Grave malattia del fegato",
       "Può essere normale per la crescita delle ossa",
       "Errore del laboratorio sicuro"
      ],
      "a": 1,
      "why": "Nei giovani l'osso in crescita produce ALP."
     },
     {
      "t": "learn",
      "h": "Glicemia nel gatto",
      "b": "Nel gatto lo **stress** può far salire molto la glicemia, anche oltre il range, senza diabete.\n\nPer confermare il diabete si usa anche la **fruttosamina**, che riflette la glicemia delle ultime 1–2 settimane, e si cerca il **glucosio nelle urine**."
     },
     {
      "t": "learn",
      "h": "Il peso specifico delle urine",
      "b": "Dice quanto il rene sa **concentrare** le urine.\n\nUrine ben concentrate: **cane oltre 1.030**, **gatto oltre 1.035**.\n\nTra **1.008 e 1.012** l'urina ha la stessa concentrazione del plasma: si chiama **isostenuria**."
     },
     {
      "t": "learn",
      "h": "Mettere insieme i dati",
      "b": "Creatinina alta **e urine concentrate**: i reni funzionano ma ricevono poco sangue, per esempio per **disidratazione** (azotemia **prerenale**).\n\nCreatinina alta **e urine poco concentrate** in un animale disidratato: il problema è nei **reni** (azotemia **renale**).\n\nCreatinina alta con un **ostacolo all'uscita** dell'urina: azotemia **postrenale**, come nell'ostruzione uretrale."
     },
     {
      "t": "mc",
      "q": "Cane disidratato, creatinina alta, peso specifico urinario 1.010. Che azotemia è?",
      "o": [
       "Prerenale",
       "Renale",
       "Nessuna"
      ],
      "a": 1,
      "why": "Un rene sano concentrerebbe le urine in un animale disidratato: urine diluite indicano un problema renale."
     },
     {
      "t": "learn",
      "h": "Il sedimento",
      "b": "Al microscopio si cercano cellule, batteri e **cristalli**.\n\n**Struvite**: a forma di **coperchio di bara**.\n\n**Ossalato di calcio** diidrato: a forma di **busta da lettera**.\n\nPer la **coltura** si preferisce l'urina presa con la **cistocentesi** (ago nella vescica), che non si contamina."
     },
     {
      "t": "match",
      "q": "Abbina",
      "p": [
       [
        "ALT alta",
        "Danno alle cellule del fegato"
       ],
       [
        "Cristalli a coperchio di bara",
        "Struvite"
       ],
       [
        "Peso specifico 1.010",
        "Isostenuria"
       ],
       [
        "Fruttosamina",
        "Glicemia delle ultime settimane"
       ]
      ]
     }
    ]
   },
   {
    "name": "ECG di base",
    "steps": [
     {
      "t": "learn",
      "h": "Le onde",
      "b": "**P**: gli **atri** si contraggono.\n\n**QRS**: i **ventricoli** si contraggono.\n\n**T**: i ventricoli si \"ricaricano\" (ripolarizzazione).\n\nIn un ritmo normale ogni P è seguita da un QRS."
     },
     {
      "t": "learn",
      "h": "Come si registra",
      "b": "Di solito il paziente è **sdraiato sul fianco destro**, con elettrodi sugli arti. La derivazione più usata per il ritmo è la **II**.\n\nNel **cane** l'**aritmia sinusale** (ritmo che varia con il respiro) è normale."
     },
     {
      "t": "match",
      "q": "Abbina l'onda",
      "p": [
       [
        "P",
        "Contrazione degli atri"
       ],
       [
        "QRS",
        "Contrazione dei ventricoli"
       ],
       [
        "T",
        "Ripolarizzazione dei ventricoli"
       ]
      ]
     },
     {
      "t": "learn",
      "h": "Battiti prematuri ventricolari",
      "b": "Un **QRS largo e strano**, che arriva **in anticipo** e **senza onda P** davanti.\n\nPossono comparire con dolore, problemi alla milza, torsione gastrica, malattie del cuore. Se sono tanti o di fila possono diventare pericolosi."
     },
     {
      "t": "mc",
      "q": "Vedi ogni tanto un QRS largo e bizzarro, in anticipo, senza P prima. Che cos'è?",
      "o": [
       "Battito prematuro ventricolare",
       "Battito normale",
       "Onda T alta"
      ],
      "a": 0,
      "why": "Largo, anticipato e senza P: origine ventricolare."
     },
     {
      "t": "learn",
      "h": "Fibrillazione atriale",
      "b": "**Non ci sono onde P** e i QRS arrivano in modo **completamente irregolare** e spesso veloce.\n\nÈ tipica dei **cani di grossa taglia** con cuore dilatato."
     },
     {
      "t": "learn",
      "h": "Blocco atrioventricolare di 3° grado",
      "b": "Le **P** e i **QRS** vanno ognuno per conto loro: gli atri battono, ma il segnale non arriva ai ventricoli. I ventricoli battono **molto lentamente** per conto loro.\n\nIl cane può essere debole o svenire; spesso serve un **pacemaker**."
     },
     {
      "t": "learn",
      "h": "L'ECG del potassio alto",
      "b": "Con il **potassio alto** (iperkaliemia) le onde **T diventano alte e appuntite**, le P si appiattiscono fino a sparire e il cuore rallenta.\n\nSi vede per esempio nel **gatto con ostruzione uretrale** e nella **crisi di Addison**."
     },
     {
      "t": "mc",
      "q": "Gatto maschio ostruito, FC 110, onde T alte e appuntite, P quasi invisibili. Cosa sospetti?",
      "o": [
       "Iperkaliemia",
       "Ipotermia",
       "ECG normale"
      ],
      "a": 0,
      "why": "Bradicardia con T a punta e P piatte è il quadro dell'iperkaliemia."
     },
     {
      "t": "tf",
      "q": "Nella fibrillazione atriale si vedono onde P regolari davanti a ogni QRS.",
      "a": false,
      "why": "Nella fibrillazione atriale le P mancano e il ritmo è irregolare."
     }
    ]
   }
  ]
 },
 {
  "id": "farmaci",
  "name": "Farmaci e sicurezza",
  "color": "#6b4fd1",
  "description": "Farmaci umani pericolosi, razze sensibili e come si calcola un volume da somministrare.",
  "sources": [
   {
    "label": "Manuale MSD Veterinario – Toxicology",
    "url": "https://www.msdvetmanual.com/toxicology"
   },
   {
    "label": "EMA – Categorizzazione degli antibiotici (AMEG)",
    "url": "https://www.ema.europa.eu/en/news/categorisation-antibiotics-used-animals-promotes-responsible-use-protect-public-animal-health"
   },
   {
    "label": "WSAVA 2024 – Guidelines for the vaccination of dogs and cats",
    "url": "https://wsava.org/global-guidelines/vaccination-guidelines/"
   },
   {
    "label": "ESCCAP Italia – Linee guida sui parassiti",
    "url": "https://www.esccap.it/"
   },
   {
    "label": "ACVIM 2019 – Consensus sulla malattia mixomatosa della mitrale",
    "url": "https://onlinelibrary.wiley.com/doi/10.1111/jvim.15488"
   },
   {
    "label": "IVETF – Consensus sul trattamento dell'epilessia",
    "url": "https://www.ivetf.org/"
   },
   {
    "label": "AAHA 2024 – Fluid Therapy Guidelines for Dogs and Cats",
    "url": "https://www.aaha.org/resources/2024-aaha-fluid-therapy-guidelines-for-dogs-and-cats/"
   },
   {
    "label": "Ministero della Salute – Ricetta elettronica veterinaria",
    "url": "https://www.salute.gov.it/"
   }
  ],
  "lessons": [
   {
    "name": "Farmaci umani pericolosi",
    "steps": [
     {
      "t": "learn",
      "h": "Paracetamolo e gatto",
      "b": "Il gatto elimina male il paracetamolo perché ha poca capacità di **glucuronoconiugazione** nel fegato.\n\nAnche dosi piccole causano **metaemoglobinemia**: mucose color cioccolato, fiato corto, gonfiore del muso e delle zampe. Al gatto **non si dà mai**."
     },
     {
      "t": "mc",
      "q": "Perché il paracetamolo è così tossico per il gatto?",
      "o": [
       "Ha i reni troppo piccoli",
       "Metabolizza male il farmaco nel fegato",
       "Lo assorbe troppo in fretta",
       "Non è tossico"
      ],
      "a": 1,
      "why": "La scarsa glucuronoconiugazione fa accumulare metaboliti tossici."
     },
     {
      "t": "learn",
      "h": "FANS umani nel cane",
      "b": "Ibuprofene e naprossene nel cane possono dare **ulcere gastrointestinali** e **danno renale**.\n\nSi usano solo FANS veterinari, alla dose prescritta dal veterinario."
     },
     {
      "t": "tf",
      "q": "L'ibuprofene da banco è un antidolorifico sicuro da dare al cane a casa.",
      "a": false,
      "why": "Può causare ulcere e insufficienza renale: serve un FANS veterinario prescritto."
     },
     {
      "t": "learn",
      "h": "Permetrina e gatto",
      "b": "Molti antiparassitari spot-on **per cani** contengono permetrina.\n\nNel gatto causa **tremori, spasmi e convulsioni**, anche solo per contatto con un cane appena trattato."
     },
     {
      "t": "match",
      "q": "Abbina sostanza e rischio",
      "p": [
       [
        "Paracetamolo",
        "Gatto: metaemoglobinemia"
       ],
       [
        "Ibuprofene",
        "Cane: ulcere e reni"
       ],
       [
        "Permetrina",
        "Gatto: tremori e convulsioni"
       ]
      ]
     },
     {
      "t": "mc",
      "q": "Un proprietario vuole mettere al gatto lo spot-on del cane. Cosa rispondi?",
      "o": [
       "Va bene se dimezza la dose",
       "Va bene se il gatto è grande",
       "No: può contenere permetrina, tossica per il gatto"
      ],
      "a": 2,
      "why": "I prodotti per cani a base di permetrina non vanno mai usati sul gatto."
     }
    ]
   },
   {
    "name": "Razze sensibili e calcolo dosi",
    "steps": [
     {
      "t": "learn",
      "h": "Mutazione MDR1",
      "b": "Alcune razze da pastore (**Collie, Pastore australiano, Shetland** e altre) possono avere la mutazione **MDR1** (gene ABCB1).\n\nLa barriera ematoencefalica lascia passare farmaci come l'**ivermectina** ad alte dosi, con segni neurologici. Esiste un test genetico."
     },
     {
      "t": "mc",
      "q": "Quale razza è tipicamente associata alla mutazione MDR1?",
      "o": [
       "Labrador",
       "Collie",
       "Bulldog francese",
       "Chihuahua"
      ],
      "a": 1,
      "why": "Collie e altre razze da pastore sono quelle più colpite."
     },
     {
      "t": "learn",
      "h": "Dalla dose al volume",
      "b": "Due passaggi:\n\n1. **Dose totale (mg) = peso (kg) × dose (mg/kg)**\n\n2. **Volume (mL) = dose totale (mg) ÷ concentrazione (mg/mL)**\n\nEsempio di calcolo: 10 kg × 2 mg/kg = 20 mg. Con una soluzione da 10 mg/mL: 20 ÷ 10 = **2 mL**. I numeri sono solo un esercizio, non una dose reale."
     },
     {
      "t": "mc",
      "q": "Gatto di 5 kg, dose 4 mg/kg, soluzione da 20 mg/mL. Quanti mL?",
      "o": [
       "0,5 mL",
       "1 mL",
       "2 mL",
       "4 mL"
      ],
      "a": 1,
      "why": "5 × 4 = 20 mg; 20 ÷ 20 mg/mL = 1 mL."
     },
     {
      "t": "match",
      "q": "Abbina la sigla alla via di somministrazione",
      "p": [
       [
        "PO",
        "Per bocca"
       ],
       [
        "SC",
        "Sottocute"
       ],
       [
        "IM",
        "Intramuscolo"
       ],
       [
        "IV",
        "Endovena"
       ]
      ]
     },
     {
      "t": "mc",
      "q": "Cane di 20 kg, dose 0,5 mg/kg, soluzione da 5 mg/mL. Quanti mL?",
      "o": [
       "1 mL",
       "2 mL",
       "5 mL",
       "10 mL"
      ],
      "a": 1,
      "why": "20 × 0,5 = 10 mg; 10 ÷ 5 = 2 mL."
     }
    ]
   },
   {
    "name": "Tossici in casa",
    "steps": [
     {
      "t": "learn",
      "h": "Cioccolato",
      "b": "Contiene **teobromina** e caffeina. Più è **fondente** (e il cacao in polvere) più è pericoloso.\n\nSegni: vomito, agitazione, sete, **tachicardia**, tremori e nei casi gravi **convulsioni**."
     },
     {
      "t": "learn",
      "h": "Xilitolo",
      "b": "È un dolcificante di gomme da masticare, caramelle e alcuni burri di arachidi.\n\nNel **cane** fa liberare molta insulina: **ipoglicemia** in poco tempo e, a dosi più alte, **danno al fegato**."
     },
     {
      "t": "mc",
      "q": "Un cane ha mangiato un pacchetto di gomme senza zucchero. Qual è il rischio principale?",
      "o": [
       "Ipoglicemia per lo xilitolo",
       "Ipertermia",
       "Nessuno, sono senza zucchero"
      ],
      "a": 0,
      "why": "Senza zucchero spesso vuol dire con xilitolo, molto pericoloso per il cane."
     },
     {
      "t": "learn",
      "h": "Uva, cipolla e aglio",
      "b": "**Uva e uvetta**: nel cane possono causare **insufficienza renale acuta**, anche in piccole quantità e in modo imprevedibile.\n\n**Cipolla, aglio, porro** (genere Allium), anche cotti o in polvere: danneggiano i globuli rossi e causano **anemia emolitica**. Il gatto è ancora più sensibile del cane."
     },
     {
      "t": "learn",
      "h": "Antigelo e gigli",
      "b": "**Glicole etilenico** (antigelo): ha un sapore dolce che attira gli animali. Causa **insufficienza renale acuta**. L'antidoto funziona solo se dato **entro poche ore**.\n\n**Gigli** (Lilium e Hemerocallis): nel **gatto** bastano poche foglie, un po' di polline o l'acqua del vaso per causare **insufficienza renale**."
     },
     {
      "t": "match",
      "q": "Abbina il tossico al danno principale",
      "p": [
       [
        "Uva",
        "Reni (cane)"
       ],
       [
        "Cipolla",
        "Globuli rossi: anemia"
       ],
       [
        "Xilitolo",
        "Ipoglicemia (cane)"
       ],
       [
        "Gigli",
        "Reni (gatto)"
       ]
      ]
     },
     {
      "t": "tf",
      "q": "Il cioccolato al latte è più pericoloso di quello fondente.",
      "a": false,
      "why": "Il fondente e il cacao in polvere contengono molta più teobromina."
     },
     {
      "t": "mc",
      "q": "Perché con l'antigelo bisogna correre subito dal veterinario?",
      "o": [
       "Perché l'antidoto funziona solo nelle prime ore",
       "Perché l'animale si addormenta",
       "Non è urgente"
      ],
      "a": 0,
      "why": "Quando il danno renale è avvenuto l'antidoto non serve più."
     }
    ]
   },
   {
    "name": "Antibiotici usati bene",
    "steps": [
     {
      "t": "learn",
      "h": "Cosa fanno",
      "b": "Gli antibiotici agiscono sui **batteri**. **Non** funzionano contro i virus.\n\nAlcuni uccidono i batteri (**battericidi**), altri ne bloccano la crescita (**batteriostatici**) e lasciano al sistema immunitario il resto del lavoro."
     },
     {
      "t": "tf",
      "q": "Un antibiotico può curare un raffreddore causato da un virus.",
      "a": false,
      "why": "Gli antibiotici non hanno effetto sui virus."
     },
     {
      "t": "learn",
      "h": "Le classi principali",
      "b": "**Penicilline** (es. amoxicillina con acido clavulanico), **cefalosporine**, **fluorochinoloni** (es. enrofloxacina), **tetracicline** (es. doxiciclina), **sulfamidici** associati al trimetoprim.\n\nDue attenzioni nel gatto: l'**enrofloxacina** ad alte dosi può danneggiare la retina; la **doxiciclina** in compresse va sempre seguita da acqua o cibo perché può lesionare l'esofago."
     },
     {
      "t": "mc",
      "q": "Dopo una compressa di doxiciclina a un gatto, cosa bisogna fare?",
      "o": [
       "Niente",
       "Dargli acqua o cibo subito dopo",
       "Tenerlo a digiuno per un giorno"
      ],
      "a": 1,
      "why": "Se la compressa resta ferma nell'esofago può causare una lesione e poi un restringimento."
     },
     {
      "t": "learn",
      "h": "La resistenza",
      "b": "Ogni volta che si usa un antibiotico, i batteri resistenti hanno un vantaggio. Per questo:\n\nsi usa **solo quando serve**, meglio dopo **coltura e antibiogramma**;\n\nsi rispettano **dose e durata** prescritte;\n\nnon si usano gli **avanzi** di terapie vecchie.\n\nIn Europa l'EMA mette fluorochinoloni e cefalosporine di 3ª e 4ª generazione nella categoria **B, \"da limitare\"**: si usano solo quando altri antibiotici non vanno bene."
     },
     {
      "t": "match",
      "q": "Abbina l'antibiotico alla sua classe",
      "p": [
       [
        "Amoxicillina",
        "Penicilline"
       ],
       [
        "Enrofloxacina",
        "Fluorochinoloni"
       ],
       [
        "Doxiciclina",
        "Tetracicline"
       ]
      ]
     },
     {
      "t": "mc",
      "q": "A cosa serve l'antibiogramma?",
      "o": [
       "A capire quali antibiotici funzionano su quel batterio",
       "A misurare la febbre",
       "A fare il vaccino"
      ],
      "a": 0,
      "why": "Il laboratorio prova vari antibiotici sul batterio isolato e dice a quali è sensibile."
     }
    ]
   },
   {
    "name": "Dare le medicine",
    "steps": [
     {
      "t": "learn",
      "h": "Compresse",
      "b": "Il modo più semplice è nasconderla in un **bocconcino**, se il farmaco può essere dato col cibo.\n\nAltrimenti: apri la bocca tenendo la mascella superiore, metti la compressa **in fondo alla lingua**, chiudi la bocca e massaggia la gola finché deglutisce. Nel gatto, dopo, qualche mL di **acqua con una siringa**."
     },
     {
      "t": "learn",
      "h": "Iniezione sottocute (SC)",
      "b": "Si solleva una **plica di pelle** tra le scapole, a forma di tenda, e si inserisce l'ago alla base della tenda.\n\nPrima di iniettare si **aspira** un attimo: se entra sangue, si toglie l'ago e si riprova in un altro punto."
     },
     {
      "t": "learn",
      "h": "Iniezione intramuscolo (IM)",
      "b": "I muscoli più usati sono quelli **lombari** ai lati della colonna (epiassiali) e il **quadricipite** davanti alla coscia.\n\nSi evita la parte **posteriore della coscia** perché lì passa il **nervo sciatico**."
     },
     {
      "t": "mc",
      "q": "Perché è meglio evitare l'iniezione IM nella parte posteriore della coscia?",
      "o": [
       "Perché fa più male",
       "Perché lì passa il nervo sciatico",
       "Perché il muscolo è troppo piccolo"
      ],
      "a": 1,
      "why": "Un'iniezione sul nervo sciatico può danneggiarlo e causare zoppia."
     },
     {
      "t": "learn",
      "h": "Occhi e orecchie",
      "b": "**Collirio**: testa un po' alzata, la goccia cade sull'occhio **senza toccarlo** con il flacone. Se ci sono più colliri si aspettano alcuni minuti tra uno e l'altro.\n\n**Gocce auricolari**: si mettono nel condotto e si **massaggia la base dell'orecchio**, così il liquido scende in profondità."
     },
     {
      "t": "match",
      "q": "Abbina la via al punto tipico",
      "p": [
       [
        "Sottocute",
        "Plica tra le scapole"
       ],
       [
        "Intramuscolo",
        "Muscoli lombari o quadricipite"
       ],
       [
        "Auricolare",
        "Condotto, poi massaggio alla base"
       ]
      ]
     },
     {
      "t": "tf",
      "q": "Quando si mette un collirio, la punta del flacone deve toccare l'occhio.",
      "a": false,
      "why": "Toccare l'occhio può ferirlo e contamina il flacone."
     }
    ]
   },
   {
    "name": "Vaccini: essenziali e facoltativi",
    "steps": [
     {
      "t": "learn",
      "h": "Core e non core",
      "b": "Le linee guida WSAVA dividono i vaccini in:\n\n**Essenziali (core)**: proteggono da malattie gravi e diffuse, per **tutti** gli animali.\n\n**Facoltativi (non core)**: solo per chi è davvero a rischio, in base a dove vive e cosa fa."
     },
     {
      "t": "learn",
      "h": "Nel cane",
      "b": "**Core**: **cimurro**, **adenovirus** (protegge dall'epatite infettiva) e **parvovirus**.\n\nLa **rabbia** è obbligatoria per legge in molti paesi e per **viaggiare all'estero**.\n\n**Non core** in base al rischio: **leptospirosi** (spesso consigliata in Italia), **tosse dei canili** (Bordetella, parainfluenza), **leishmaniosi**."
     },
     {
      "t": "learn",
      "h": "Nel gatto",
      "b": "**Core**: **panleucopenia**, **herpesvirus** e **calicivirus** (gli ultimi due causano il \"raffreddore del gatto\").\n\n**FeLV** (leucemia felina): consigliato nei **gattini** e nei gatti che **escono** o vivono con gatti positivi."
     },
     {
      "t": "match",
      "q": "Abbina il vaccino",
      "p": [
       [
        "Cimurro",
        "Core nel cane"
       ],
       [
        "Panleucopenia",
        "Core nel gatto"
       ],
       [
        "Leptospirosi",
        "Non core nel cane, richiamo annuale"
       ],
       [
        "FeLV",
        "Gattini e gatti che escono"
       ]
      ]
     },
     {
      "t": "learn",
      "h": "Perché più dosi nel cucciolo",
      "b": "Gli **anticorpi della mamma** proteggono il cucciolo ma bloccano anche il vaccino. Non si sa quando spariscono, quindi si vaccina **più volte**:\n\nsi inizia a **6–8 settimane**, si ripete ogni **2–4 settimane** e l'ultima dose si fa a **16 settimane o più**.\n\nWSAVA consiglia poi un richiamo a **circa 6 mesi** di età."
     },
     {
      "t": "mc",
      "q": "Perché l'ultima dose della serie del cucciolo si fa a 16 settimane o dopo?",
      "o": [
       "Perché prima il cucciolo è troppo piccolo",
       "Perché gli anticorpi materni possono bloccare le dosi precedenti",
       "Per legge"
      ],
      "a": 1,
      "why": "A 16 settimane gli anticorpi della mamma sono quasi sempre spariti."
     },
     {
      "t": "learn",
      "h": "Ogni quanto",
      "b": "Dopo la serie iniziale e il primo richiamo, i vaccini core vivi attenuati proteggono a lungo: WSAVA consiglia di ripeterli **non più spesso di ogni 3 anni**.\n\nAlcuni vaccini, come la **leptospirosi**, vanno invece fatti **ogni anno**."
     },
     {
      "t": "tf",
      "q": "Il vaccino per la leptospirosi protegge per 3 anni come quelli core.",
      "a": false,
      "why": "La protezione dura meno: si ripete ogni anno."
     },
     {
      "t": "learn",
      "h": "Il sarcoma da inoculazione",
      "b": "Raramente nel **gatto** si sviluppa un tumore maligno nel punto di un'iniezione.\n\nPer questo i vaccini del gatto non si fanno tra le scapole ma in **parti basse delle zampe o della coda**, dove un eventuale tumore si può asportare più facilmente."
     },
     {
      "t": "mc",
      "q": "Dove si consiglia di vaccinare un gatto?",
      "o": [
       "Tra le scapole",
       "In basso su zampe o coda",
       "Nel collo"
      ],
      "a": 1,
      "why": "In caso di sarcoma da inoculazione, la chirurgia su un arto o la coda è più efficace."
     }
    ]
   },
   {
    "name": "Antiparassitari",
    "steps": [
     {
      "t": "learn",
      "h": "Le pulci vivono in casa",
      "b": "Le pulci adulte che vedi sull'animale sono solo una piccola parte: la maggior parte della popolazione è fatta di **uova, larve e pupe** nell'ambiente (tappeti, cucce, divani).\n\nPer questo si trattano **tutti gli animali di casa**, con regolarità, e si pulisce l'ambiente."
     },
     {
      "t": "learn",
      "h": "Isoxazoline",
      "b": "Fluralaner, afoxolaner, sarolaner e lotilaner sono **compresse** (o spot-on) che uccidono **pulci e zecche** per 1–3 mesi.\n\nSono molto usate; in rari casi sono state segnalate **convulsioni**, quindi si usano con cautela nei cani epilettici."
     },
     {
      "t": "learn",
      "h": "Zecche",
      "b": "Possono trasmettere **babesiosi**, **ehrlichiosi**, **anaplasmosi** e **borreliosi** (malattia di Lyme).\n\nSi tolgono con una **pinzetta** o un levazecche, prendendo la zecca vicino alla pelle e tirando con costanza, **senza schiacciarla**. Non si usano olio, alcol o fuoco."
     },
     {
      "t": "mc",
      "q": "Come si toglie una zecca?",
      "o": [
       "Con l'olio per farla soffocare",
       "Con una pinzetta vicino alla pelle, senza schiacciarla",
       "Bruciandola"
      ],
      "a": 1,
      "why": "Olio, alcol e fuoco possono far rigurgitare la zecca e aumentare il rischio di infezioni."
     },
     {
      "t": "learn",
      "h": "Filaria",
      "b": "**Dirofilaria immitis** è un verme trasmesso dalle **zanzare** che vive nel cuore e nelle arterie dei polmoni. La **Pianura Padana** è una zona dove è molto diffusa.\n\nSi previene con un farmaco **una volta al mese** nella stagione delle zanzare, più un mese dopo. Prima di iniziare si fa un **test**, per essere sicuri che il cane non sia già infetto."
     },
     {
      "t": "learn",
      "h": "Leishmaniosi",
      "b": "È trasmessa dai **pappataci** (flebotomi), attivi soprattutto al tramonto e di notte, nella stagione calda. È diffusa nel **centro-sud** e sempre più anche al **nord**.\n\nPrevenzione: **collari o spot-on repellenti**, che allontanano i pappataci, e il vaccino. Molti repellenti contengono **permetrina**: tossica per il gatto, quindi attenzione se in casa ci sono anche gatti."
     },
     {
      "t": "tf",
      "q": "Un collare antiparassitario per cani a base di permetrina si può usare anche su un gatto.",
      "a": false,
      "why": "La permetrina è tossica per il gatto."
     },
     {
      "t": "learn",
      "h": "Vermi intestinali",
      "b": "I cuccioli spesso nascono già con **Toxocara**, che passa anche dalla mamma col latte.\n\nSecondo ESCCAP si sverminano a partire dalle **2 settimane**, ogni **2 settimane** fino a 2 settimane dopo lo svezzamento.\n\nToxocara è una **zoonosi**: le uova nell'ambiente possono infettare le persone, soprattutto i bambini."
     },
     {
      "t": "match",
      "q": "Abbina il parassita a chi lo trasmette",
      "p": [
       [
        "Filaria",
        "Zanzare"
       ],
       [
        "Leishmaniosi",
        "Pappataci"
       ],
       [
        "Babesiosi",
        "Zecche"
       ],
       [
        "Toxocara nel cucciolo",
        "Mamma, anche col latte"
       ]
      ]
     },
     {
      "t": "mc",
      "q": "Prima di iniziare la prevenzione della filaria in un cane adulto mai trattato, cosa si fa?",
      "o": [
       "Niente",
       "Un test per la filaria",
       "Una radiografia"
      ],
      "a": 1,
      "why": "Se il cane è già infetto, alcuni preventivi possono dare reazioni gravi: prima si testa."
     }
    ]
   },
   {
    "name": "FANS e altri antidolorifici",
    "steps": [
     {
      "t": "learn",
      "h": "I FANS veterinari",
      "b": "Sono **antinfiammatori non steroidei** registrati per cani e gatti: per esempio **meloxicam**, **carprofen**, **robenacoxib**, **firocoxib**.\n\nRiducono **infiammazione e dolore**: si usano dopo le operazioni e nell'**artrosi**.\n\nIl **grapiprant** funziona in modo diverso (blocca un recettore delle prostaglandine), ma si usa anch'esso per l'artrosi del cane."
     },
     {
      "t": "learn",
      "h": "I rischi",
      "b": "**Stomaco e intestino**: vomito, ulcere, sangue nelle feci (feci nere).\n\n**Reni**: soprattutto se l'animale è **disidratato** o ha la **pressione bassa**, come durante un'anestesia.\n\n**Fegato**: raramente.\n\nSi usa sempre la **dose minima efficace** e si controllano gli esami nelle terapie lunghe."
     },
     {
      "t": "mc",
      "q": "Un cane in terapia con un FANS ha feci nere e vomito. Cosa sospetti?",
      "o": [
       "Ulcera gastrointestinale",
       "Effetto normale",
       "Pancreatite sicura"
      ],
      "a": 0,
      "why": "Feci nere indicano sangue digerito, spesso da un'ulcera."
     },
     {
      "t": "learn",
      "h": "Mai insieme",
      "b": "**Non** si danno **due FANS insieme** e **non** si associano a **cortisonici**: il rischio di ulcere sale moltissimo.\n\nQuando si passa da un FANS a un altro, o da cortisonico a FANS, si lascia un periodo **senza farmaci** (washout) di qualche giorno, secondo l'indicazione del veterinario."
     },
     {
      "t": "tf",
      "q": "Un FANS e un cortisonico insieme danno un effetto antidolorifico migliore e sono sicuri.",
      "a": false,
      "why": "Insieme aumentano molto il rischio di ulcere: non si associano."
     },
     {
      "t": "learn",
      "h": "Il gatto",
      "b": "Il gatto è più sensibile ai FANS. Ci sono FANS registrati per il gatto, come **meloxicam** e **robenacoxib**, da usare **solo** alle dosi per il gatto.\n\nI FANS per uso umano non si danno mai senza il veterinario, e il **paracetamolo** al gatto mai."
     },
     {
      "t": "learn",
      "h": "Altri antidolorifici",
      "b": "**Gabapentin**: utile nel **dolore neuropatico** e nell'artrosi; nel gatto si usa anche per ridurre l'**ansia prima della visita**.\n\n**Amantadina**: aiuta nel dolore cronico, insieme ad altri farmaci.\n\n**Anticorpi monoclonali anti-NGF** per l'artrosi: **bedinvetmab** nel cane e **frunevetmab** nel gatto, con un'**iniezione al mese**."
     },
     {
      "t": "mc",
      "q": "Un gatto molto ansioso deve venire in visita. Quale farmaco viene spesso usato a casa prima della visita?",
      "o": [
       "Gabapentin",
       "Carprofen",
       "Furosemide"
      ],
      "a": 0,
      "why": "Il gabapentin a casa, prima della visita, riduce la paura nel gatto."
     },
     {
      "t": "match",
      "q": "Abbina il farmaco al suo uso",
      "p": [
       [
        "Meloxicam",
        "FANS"
       ],
       [
        "Bedinvetmab",
        "Anti-NGF per l'artrosi del cane"
       ],
       [
        "Frunevetmab",
        "Anti-NGF per l'artrosi del gatto"
       ],
       [
        "Gabapentin",
        "Dolore neuropatico e ansia nel gatto"
       ]
      ]
     }
    ]
   },
   {
    "name": "Cortisonici",
    "steps": [
     {
      "t": "learn",
      "h": "Cosa sono",
      "b": "Sono farmaci simili al **cortisolo**, l'ormone prodotto dalle surrenali. A dosi basse sono **antinfiammatori**; a dosi più alte **sopprimono il sistema immunitario** (si usano nelle malattie autoimmuni).\n\nEsempi: **prednisolone**, **metilprednisolone**, **desametasone** (molto più potente e di lunga durata)."
     },
     {
      "t": "learn",
      "h": "Nel gatto: prednisolone",
      "b": "Il gatto trasforma poco il **prednisone** nella forma attiva. Per questo nel gatto si usa direttamente il **prednisolone**."
     },
     {
      "t": "mc",
      "q": "Perché nel gatto si preferisce il prednisolone al prednisone?",
      "o": [
       "Costa meno",
       "Il gatto attiva poco il prednisone",
       "Ha un sapore migliore"
      ],
      "a": 1,
      "why": "Il prednisone deve essere trasformato dal fegato e il gatto lo fa poco."
     },
     {
      "t": "learn",
      "h": "Effetti collaterali nel cane",
      "b": "Bere e urinare molto (**PU/PD**), **fame**, **ansimare**, aumento dell'**ALP**.\n\nNelle terapie lunghe: pelle sottile, infezioni, muscoli più deboli, un quadro simile alla **sindrome di Cushing** (Cushing iatrogeno)."
     },
     {
      "t": "learn",
      "h": "Nel gatto",
      "b": "Il gatto tollera meglio i cortisonici del cane, ma ci sono due rischi in più: il **diabete** e, con le iniezioni a lunga durata, lo **scompenso cardiaco** in gatti con il cuore già malato."
     },
     {
      "t": "learn",
      "h": "Non si smette di colpo",
      "b": "Con una terapia lunga le **surrenali si \"addormentano\"**: l'organismo smette di produrre il suo cortisolo.\n\nSe il farmaco si sospende di colpo può comparire una **crisi** simile all'Addison. La dose si **scala gradualmente**."
     },
     {
      "t": "tf",
      "q": "Dopo un mese di prednisolone ad alte dosi si può interrompere da un giorno all'altro.",
      "a": false,
      "why": "Le surrenali hanno bisogno di tempo per riprendere: si scala la dose."
     },
     {
      "t": "mc",
      "q": "Quale di questi è un effetto tipico dei cortisonici nel cane?",
      "o": [
       "Beve e urina di più",
       "Non ha mai fame",
       "Frequenza cardiaca bassissima"
      ],
      "a": 0,
      "why": "PU/PD e fame sono gli effetti più comuni."
     },
     {
      "t": "match",
      "q": "Abbina",
      "p": [
       [
        "Dose bassa",
        "Antinfiammatoria"
       ],
       [
        "Dose alta",
        "Immunosoppressiva"
       ],
       [
        "Desametasone",
        "Molto potente e lunga durata"
       ],
       [
        "Sospensione brusca",
        "Rischio di crisi surrenalica"
       ]
      ]
     }
    ]
   },
   {
    "name": "Antiemetici e protettori dello stomaco",
    "steps": [
     {
      "t": "learn",
      "h": "Prima: vomito o rigurgito?",
      "b": "**Vomito**: atto attivo, con contrazioni dell'addome e nausea (salivazione, leccarsi le labbra). Il cibo è digerito o con bile.\n\n**Rigurgito**: passivo, senza sforzo, il cibo esce **non digerito** spesso a forma di \"salsicciotto\". Fa pensare a un problema dell'**esofago**."
     },
     {
      "t": "mc",
      "q": "Il cane butta fuori cibo non digerito, senza sforzo, poco dopo aver mangiato. È…",
      "o": [
       "Vomito",
       "Rigurgito",
       "Tosse"
      ],
      "a": 1,
      "why": "Passivo e senza contrazioni addominali: rigurgito."
     },
     {
      "t": "learn",
      "h": "Antiemetici",
      "b": "**Maropitant**: blocca i recettori NK1, funziona sia sul vomito sia sul **mal d'auto**.\n\n**Ondansetron**: blocca i recettori della serotonina 5-HT3, utile per esempio nel vomito da chemioterapia.\n\n**Metoclopramide**: antiemetico e aiuta lo svuotamento dello stomaco; **non** si usa se c'è un'**ostruzione**."
     },
     {
      "t": "learn",
      "h": "Attenzione",
      "b": "Un antiemetico **toglie il sintomo, non la causa**. Prima di darlo si escludono problemi come **corpo estraneo**, ostruzione o pancreatite grave, che vanno trattati."
     },
     {
      "t": "tf",
      "q": "Se un cane vomita, si può dare subito un antiemetico senza indagare la causa.",
      "a": false,
      "why": "Si rischia di nascondere un corpo estraneo o un'ostruzione."
     },
     {
      "t": "learn",
      "h": "Protettori dello stomaco",
      "b": "**Inibitori di pompa protonica** (omeprazolo, pantoprazolo): riducono molto l'**acidità**. Sono più efficaci della famotidina.\n\n**Sucralfato**: forma uno strato protettivo sopra le ulcere. Può ridurre l'assorbimento di altri farmaci, quindi si dà **a distanza** di circa 2 ore."
     },
     {
      "t": "mc",
      "q": "Perché il sucralfato si dà distanziato dagli altri farmaci?",
      "o": [
       "Perché ne riduce l'assorbimento",
       "Perché fa vomitare",
       "Non serve distanziarlo"
      ],
      "a": 0,
      "why": "Lega altri farmaci nello stomaco e ne riduce l'assorbimento."
     },
     {
      "t": "match",
      "q": "Abbina il farmaco",
      "p": [
       [
        "Maropitant",
        "Vomito e mal d'auto"
       ],
       [
        "Omeprazolo",
        "Riduce l'acidità"
       ],
       [
        "Sucralfato",
        "Strato protettivo sulle ulcere"
       ],
       [
        "Metoclopramide",
        "Svuotamento dello stomaco, non in caso di ostruzione"
       ]
      ]
     }
    ]
   },
   {
    "name": "Farmaci per il prurito e le allergie",
    "steps": [
     {
      "t": "learn",
      "h": "Prima la causa",
      "b": "Prima di parlare di allergia si escludono le cause più comuni di prurito: **pulci**, **acari** (rogna), **infezioni** della pelle da batteri o lieviti.\n\nSolo dopo si pensa alla **dermatite atopica** (allergia ambientale) o all'**allergia alimentare**."
     },
     {
      "t": "learn",
      "h": "Allergia alimentare",
      "b": "Si diagnostica con una **dieta di eliminazione**: per circa **8 settimane** il cane mangia **solo** un cibo con proteine **idrolizzate** o mai mangiate prima, senza snack né altro.\n\nSe il prurito migliora, si reintroduce il vecchio cibo: se il prurito torna, è confermata."
     },
     {
      "t": "mc",
      "q": "Quanto dura in genere una dieta di eliminazione?",
      "o": [
       "3 giorni",
       "Circa 8 settimane",
       "1 anno"
      ],
      "a": 1,
      "why": "La pelle impiega settimane a migliorare: di solito si prova per circa 8 settimane."
     },
     {
      "t": "learn",
      "h": "Oclacitinib",
      "b": "È un **inibitore delle JAK**: blocca i segnali che causano il prurito. Agisce **in poche ore**.\n\nSi dà per bocca ed è registrato per cani di **almeno 12 mesi**."
     },
     {
      "t": "learn",
      "h": "Lokivetmab",
      "b": "È un **anticorpo monoclonale** che blocca l'**interleuchina 31**, una molecola chiave del prurito.\n\nSi fa con un'**iniezione**, che dura circa **un mese**."
     },
     {
      "t": "learn",
      "h": "Altre opzioni",
      "b": "**Ciclosporina**: efficace nella dermatite atopica ma agisce **lentamente**, in alcune settimane.\n\n**Cortisonici**: efficaci e veloci, ma con molti effetti collaterali se usati a lungo.\n\n**Immunoterapia** (vaccino per l'allergia): l'unico trattamento che agisce sulla causa, ma ci vogliono mesi.\n\nGli **antistaminici** nel cane funzionano poco."
     },
     {
      "t": "tf",
      "q": "Gli antistaminici sono il trattamento più efficace per la dermatite atopica del cane.",
      "a": false,
      "why": "Nel cane hanno un effetto debole: si preferiscono altri farmaci."
     },
     {
      "t": "match",
      "q": "Abbina il farmaco a come agisce",
      "p": [
       [
        "Oclacitinib",
        "Inibitore delle JAK, per bocca"
       ],
       [
        "Lokivetmab",
        "Anticorpo anti-IL-31, iniezione mensile"
       ],
       [
        "Ciclosporina",
        "Efficace ma lenta"
       ],
       [
        "Immunoterapia",
        "Agisce sulla causa, in mesi"
       ]
      ]
     },
     {
      "t": "mc",
      "q": "Un cane con prurito ha le pulci. Cosa si fa per prima cosa?",
      "o": [
       "Oclacitinib a vita",
       "Trattare le pulci su tutti gli animali di casa",
       "Dieta di eliminazione"
      ],
      "a": 1,
      "why": "Prima si toglie la causa più semplice e comune."
     }
    ]
   },
   {
    "name": "Farmaci per il cuore",
    "steps": [
     {
      "t": "learn",
      "h": "Gli stadi della mitrale",
      "b": "Per la malattia della valvola mitrale del cane (consensus ACVIM 2019):\n\n**B1**: soffio, cuore non ingrandito.\n\n**B2**: soffio e **cuore ingrandito**, ma senza sintomi.\n\n**C**: ha avuto o ha **insufficienza cardiaca** (edema polmonare).\n\n**D**: insufficienza che non risponde più alle terapie standard."
     },
     {
      "t": "learn",
      "h": "Pimobendan",
      "b": "Aumenta la forza del cuore e dilata i vasi (**inodilatatore**).\n\nNello stadio **B2** ritarda la comparsa dell'insufficienza cardiaca; negli stadi **C** e **D** fa parte della terapia standard."
     },
     {
      "t": "mc",
      "q": "Cane con soffio mitralico e cuore ingrandito alla lastra, nessun sintomo. Stadio e farmaco tipico?",
      "o": [
       "B1, nessun farmaco",
       "B2, pimobendan",
       "C, solo furosemide"
      ],
      "a": 1,
      "why": "Cuore ingrandito senza sintomi è B2, dove il pimobendan ritarda lo scompenso."
     },
     {
      "t": "learn",
      "h": "Diuretici",
      "b": "**Furosemide** (o **torasemide**): fanno urinare e tolgono il liquido dai polmoni. Sono essenziali quando c'è **edema polmonare** (stadio C).\n\nVanno controllati **reni** ed **elettroliti** (potassio), perché i diuretici possono disidratare."
     },
     {
      "t": "learn",
      "h": "Altri",
      "b": "**ACE-inibitori** (benazepril, enalapril) e **spironolattone**: riducono gli effetti dannosi degli ormoni che si attivano nello scompenso.\n\nNel **gatto con cardiomiopatia** si usa spesso il **clopidogrel** per ridurre il rischio di **trombi** (tromboembolismo aortico)."
     },
     {
      "t": "learn",
      "h": "Il controllo a casa",
      "b": "Il proprietario conta gli **atti respiratori mentre il cane dorme**. Nella maggior parte dei cani con cardiopatia sono **meno di 30 al minuto**.\n\nSe superano i 30 in modo stabile, può iniziare un edema: si chiama il veterinario."
     },
     {
      "t": "mc",
      "q": "Un cane cardiopatico dorme con 42 atti respiratori al minuto, più del solito. Cosa fa il proprietario?",
      "o": [
       "Niente, è normale",
       "Contatta il veterinario: può essere un edema in arrivo",
       "Gli dà da mangiare"
      ],
      "a": 1,
      "why": "Più di 30 atti al minuto nel sonno è un campanello d'allarme di edema polmonare."
     },
     {
      "t": "tf",
      "q": "Il clopidogrel si usa nel gatto con cardiomiopatia per prevenire i trombi.",
      "a": true,
      "why": "Riduce l'aggregazione delle piastrine e il rischio di tromboembolismo."
     },
     {
      "t": "match",
      "q": "Abbina il farmaco",
      "p": [
       [
        "Pimobendan",
        "Inodilatatore"
       ],
       [
        "Furosemide",
        "Diuretico contro l'edema"
       ],
       [
        "Benazepril",
        "ACE-inibitore"
       ],
       [
        "Clopidogrel",
        "Prevenzione dei trombi nel gatto"
       ]
      ]
     }
    ]
   },
   {
    "name": "Antiepilettici",
    "steps": [
     {
      "t": "learn",
      "h": "Quando iniziare la terapia",
      "b": "Secondo IVETF si consiglia di iniziare quando c'è almeno una di queste situazioni:\n\n**2 o più crisi in 6 mesi**,\n\nuno **stato epilettico** o **crisi a grappolo**,\n\nperiodi dopo la crisi molto lunghi o gravi (aggressività, cecità)."
     },
     {
      "t": "learn",
      "h": "Fenobarbitale",
      "b": "Uno dei farmaci di prima scelta nel cane. Effetti collaterali: **sonnolenza** all'inizio, fame, PU/PD.\n\nPuò danneggiare il **fegato**: si controllano **esami epatici** e **livelli del farmaco nel sangue**. Accelera anche il metabolismo di altri farmaci."
     },
     {
      "t": "learn",
      "h": "Altri antiepilettici",
      "b": "**Imepitoina**: per l'epilessia idiopatica del cane, ben tollerata.\n\n**Bromuro di potassio**: nel cane, spesso in aggiunta. **Non si usa nel gatto**, dove può causare problemi respiratori gravi.\n\n**Levetiracetam**: molto sicuro, usato come aggiunta e nelle emergenze."
     },
     {
      "t": "tf",
      "q": "Il bromuro di potassio è un buon antiepilettico per il gatto.",
      "a": false,
      "why": "Nel gatto può causare una grave malattia polmonare: non si usa."
     },
     {
      "t": "mc",
      "q": "Quali controlli servono con il fenobarbitale?",
      "o": [
       "Esami del fegato e livelli nel sangue",
       "Solo il peso",
       "Nessuno"
      ],
      "a": 0,
      "why": "Il fenobarbitale può danneggiare il fegato e la dose si regola sui livelli ematici."
     },
     {
      "t": "learn",
      "h": "Durante una crisi",
      "b": "Per fermare una crisi in corso si usano **benzodiazepine** (diazepam, midazolam), per via **rettale**, **nasale** o **endovena**.\n\nIl proprietario, durante una crisi, non deve mettere le mani in bocca al cane: non soffoca con la lingua e potrebbe mordere senza volerlo."
     },
     {
      "t": "learn",
      "h": "Regole per il proprietario",
      "b": "Tenere un **diario delle crisi** (data, durata, com'era).\n\nDare i farmaci **sempre agli stessi orari**.\n\n**Mai sospendere** la terapia di colpo: può scatenare crisi gravi."
     },
     {
      "t": "mc",
      "q": "Un proprietario vuole smettere il fenobarbitale perché il cane non ha crisi da 3 mesi. Cosa gli dici?",
      "o": [
       "Va bene, smetta pure oggi",
       "Non va sospeso di colpo: si decide col veterinario ed eventualmente si scala",
       "Raddoppi la dose"
      ],
      "a": 1,
      "why": "La sospensione brusca può scatenare crisi, anche uno stato epilettico."
     },
     {
      "t": "match",
      "q": "Abbina il farmaco",
      "p": [
       [
        "Fenobarbitale",
        "Prima scelta, controllare fegato e livelli"
       ],
       [
        "Bromuro di potassio",
        "Solo cane, mai gatto"
       ],
       [
        "Levetiracetam",
        "Molto sicuro, anche in emergenza"
       ],
       [
        "Midazolam",
        "Fermare una crisi in corso"
       ]
      ]
     }
    ]
   },
   {
    "name": "Farmaci per gli ormoni",
    "steps": [
     {
      "t": "learn",
      "h": "Insulina",
      "b": "Nei diabetici si fa per **iniezione sottocute**, di solito **due volte al giorno** dopo il pasto.\n\nSi conserva in **frigorifero** e si mescola prima dell'uso **come dice il foglietto**: alcune insuline vanno agitate, altre solo rotolate delicatamente tra le mani."
     },
     {
      "t": "learn",
      "h": "L'errore delle siringhe",
      "b": "Le insuline esistono in concentrazioni diverse, per esempio **U-40** e **U-100**, e ognuna ha le **sue siringhe**.\n\nUsare la siringa sbagliata fa dare una dose **molto diversa**: è un errore pericoloso, che può causare ipoglicemia grave."
     },
     {
      "t": "mc",
      "q": "Un proprietario ha finito le siringhe U-40 e vuole usare quelle U-100 che ha in casa. Cosa gli dici?",
      "o": [
       "Va bene, sono uguali",
       "No: deve usare siringhe adatte alla sua insulina",
       "Basta riempirle a metà"
      ],
      "a": 1,
      "why": "Siringa e insulina devono avere la stessa concentrazione, altrimenti la dose è sbagliata."
     },
     {
      "t": "learn",
      "h": "Il controllo",
      "b": "Si controlla la glicemia con **curve glicemiche** (più misurazioni in una giornata) o con **sensori** applicati sulla pelle che misurano il glucosio per circa due settimane.\n\nNel **gatto** il diabete può andare in **remissione** se si tratta presto, con insulina e una dieta povera di carboidrati."
     },
     {
      "t": "tf",
      "q": "Nel gatto diabetico la remissione è possibile, soprattutto se il trattamento inizia presto.",
      "a": true,
      "why": "Una buona parte dei gatti trattati bene e presto smette di avere bisogno dell'insulina."
     },
     {
      "t": "learn",
      "h": "Ipertiroidismo del gatto",
      "b": "Si tratta con **tiamazolo** (metimazolo) per bocca o in gel sull'orecchio, una **dieta povera di iodio**, l'**iodio radioattivo** o la chirurgia.\n\nAttenzione: l'ipertiroidismo aumenta il flusso ai reni. Trattandolo, può venire fuori una **malattia renale** che prima era nascosta."
     },
     {
      "t": "learn",
      "h": "Cushing e ipotiroidismo nel cane",
      "b": "**Cushing** (troppo cortisolo): si tratta con **trilostano**, che riduce la produzione di cortisolo. Servono controlli regolari perché una dose eccessiva può portare a un quadro simile all'**Addison**.\n\n**Ipotiroidismo**: si integra l'ormone con la **levotiroxina**."
     },
     {
      "t": "mc",
      "q": "Perché dopo aver curato l'ipertiroidismo di un gatto si ricontrollano i reni?",
      "o": [
       "Perché il farmaco li colora",
       "Perché può emergere una malattia renale prima nascosta",
       "Non serve"
      ],
      "a": 1,
      "why": "L'ipertiroidismo aumenta la filtrazione e può mascherare la malattia renale."
     },
     {
      "t": "match",
      "q": "Abbina il farmaco alla malattia",
      "p": [
       [
        "Insulina",
        "Diabete"
       ],
       [
        "Tiamazolo",
        "Ipertiroidismo del gatto"
       ],
       [
        "Trilostano",
        "Cushing del cane"
       ],
       [
        "Levotiroxina",
        "Ipotiroidismo del cane"
       ]
      ]
     }
    ]
   },
   {
    "name": "Fluidoterapia",
    "steps": [
     {
      "t": "learn",
      "h": "Perché si danno fluidi",
      "b": "Per tre motivi:\n\n**Shock**: riportare in fretta volume nei vasi.\n\n**Disidratazione**: rimettere l'acqua persa nei tessuti, più lentamente.\n\n**Mantenimento**: coprire il fabbisogno di un animale che non beve o non mangia."
     },
     {
      "t": "learn",
      "h": "Quali fluidi",
      "b": "**Cristalloidi isotonici** (Ringer lattato, soluzione fisiologica 0,9%): i più usati per shock e disidratazione.\n\n**Soluzioni ipotoniche** (come il glucosio 5%): **non** si usano per lo shock, perché escono subito dai vasi.\n\nI **colloidi** sintetici oggi si usano molto meno, per i rischi su reni e coagulazione."
     },
     {
      "t": "mc",
      "q": "Quale fluido NON si usa per trattare lo shock?",
      "o": [
       "Ringer lattato",
       "Fisiologica 0,9%",
       "Glucosio 5%"
      ],
      "a": 2,
      "why": "Il glucosio 5% si comporta come acqua libera e non resta nei vasi."
     },
     {
      "t": "learn",
      "h": "Calcolare il deficit",
      "b": "**Deficit (litri) = peso (kg) × percentuale di disidratazione**.\n\nEsempio di calcolo: cane di 10 kg disidratato all'8% → 10 × 0,08 = **0,8 litri**, cioè 800 mL, che si reintegrano in genere in **più ore**.\n\nA questo si aggiungono il **mantenimento** e le **perdite in corso** (vomito, diarrea)."
     },
     {
      "t": "mc",
      "q": "Gatto di 4 kg disidratato al 5%. Qual è il deficit?",
      "o": [
       "50 mL",
       "200 mL",
       "400 mL"
      ],
      "a": 1,
      "why": "4 × 0,05 = 0,2 litri, cioè 200 mL."
     },
     {
      "t": "learn",
      "h": "Il mantenimento",
      "b": "Indicativamente un cane o un gatto ha bisogno di circa **40–60 mL per kg al giorno**. Le formule precise (linee guida AAHA) tengono conto che gli animali piccoli hanno bisogno di più acqua per kg di quelli grandi.\n\nEsempio: 10 kg × 50 mL = **500 mL al giorno**, circa 21 mL all'ora."
     },
     {
      "t": "learn",
      "h": "Troppo liquido",
      "b": "Il **sovraccarico** è pericoloso, soprattutto nel **gatto** e nei cardiopatici.\n\nSegni: **aumento di peso** rapido, **respiro più veloce**, **crepitii** ai polmoni, secrezione nasale chiara, gonfiore sotto la pelle.\n\nPer questo si **pesa** il paziente più volte al giorno e si controllano respiro e polmoni."
     },
     {
      "t": "tf",
      "q": "Un gatto in fluidoterapia che aumenta di peso e respira più veloce potrebbe ricevere troppi liquidi.",
      "a": true,
      "why": "Sono segni precoci di sovraccarico."
     },
     {
      "t": "match",
      "q": "Abbina",
      "p": [
       [
        "Shock",
        "Volume veloce nei vasi"
       ],
       [
        "Disidratazione",
        "Reintegro in più ore"
       ],
       [
        "Mantenimento",
        "Circa 40–60 mL/kg al giorno"
       ],
       [
        "Sovraccarico",
        "Peso in aumento e crepitii"
       ]
      ]
     }
    ]
   },
   {
    "name": "Infusioni continue: calcolare la velocità",
    "steps": [
     {
      "t": "learn",
      "h": "Cos'è una CRI",
      "b": "Una **infusione a velocità costante** (CRI) dà un farmaco in modo continuo, con una **pompa** a siringa o volumetrica. Si usa per analgesici, sedativi, farmaci per il cuore.\n\nIn questa lezione i numeri sono **esempi di calcolo**: le dosi vere le decide il veterinario."
     },
     {
      "t": "learn",
      "h": "Prima: le unità",
      "b": "**1 mg = 1000 mcg** (microgrammi).\n\nLe dosi possono essere in **mcg/kg/min** oppure **mg/kg/h**. Prima di fare il calcolo si porta tutto nelle **stesse unità**."
     },
     {
      "t": "mc",
      "q": "Quanti microgrammi ci sono in 2,5 mg?",
      "o": [
       "25",
       "250",
       "2500"
      ],
      "a": 2,
      "why": "2,5 × 1000 = 2500 mcg."
     },
     {
      "t": "learn",
      "h": "Formula con mg/kg/h",
      "b": "**mL/h = dose (mg/kg/h) × peso (kg) ÷ concentrazione (mg/mL)**\n\nEsempio: dose 0,1 mg/kg/h, cane di 20 kg, farmaco a 2 mg/mL → 0,1 × 20 ÷ 2 = **1 mL/h**."
     },
     {
      "t": "mc",
      "q": "Dose 0,2 mg/kg/h, gatto di 5 kg, farmaco a 1 mg/mL. Quanti mL/h?",
      "o": [
       "0,5 mL/h",
       "1 mL/h",
       "2 mL/h"
      ],
      "a": 1,
      "why": "0,2 × 5 = 1 mg/h; 1 mg/h ÷ 1 mg/mL = 1 mL/h."
     },
     {
      "t": "learn",
      "h": "Formula con mcg/kg/min",
      "b": "Si moltiplica per **60** per passare dai minuti alle ore:\n\n**mL/h = dose (mcg/kg/min) × peso (kg) × 60 ÷ concentrazione (mcg/mL)**\n\nEsempio: 5 mcg/kg/min, cane di 10 kg, farmaco a 1000 mcg/mL (cioè 1 mg/mL) → 5 × 10 × 60 ÷ 1000 = **3 mL/h**."
     },
     {
      "t": "mc",
      "q": "Dose 2 mcg/kg/min, cane di 15 kg, farmaco a 500 mcg/mL. Quanti mL/h?",
      "o": [
       "1,8 mL/h",
       "3,6 mL/h",
       "6 mL/h"
      ],
      "a": 1,
      "why": "2 × 15 × 60 = 1800 mcg/h; 1800 ÷ 500 = 3,6 mL/h."
     },
     {
      "t": "learn",
      "h": "Controlli di sicurezza",
      "b": "Si scrive sulla siringa **farmaco, concentrazione e velocità**.\n\nSi fa **ricontrollare il calcolo** da un collega.\n\nSi controlla che la pompa sia impostata nelle **unità giuste** (mL/h)."
     },
     {
      "t": "tf",
      "q": "Nella formula con mcg/kg/min si moltiplica per 60 per ottenere i mL all'ora.",
      "a": true,
      "why": "Un'ora ha 60 minuti: si passa da \"al minuto\" ad \"all'ora\"."
     }
    ]
   },
   {
    "name": "Pazienti speciali: reni, fegato, gravidanza",
    "steps": [
     {
      "t": "learn",
      "h": "Reni malati",
      "b": "Molti farmaci escono dal corpo con l'urina. Se i reni funzionano poco, il farmaco si **accumula**: spesso si **riduce la dose** o si **allunga l'intervallo**.\n\nAlcuni farmaci **danneggiano i reni** e si evitano: per esempio gli **aminoglicosidi** (come la gentamicina) e i **FANS** se il paziente è disidratato o instabile."
     },
     {
      "t": "learn",
      "h": "Fegato malato",
      "b": "Il fegato trasforma molti farmaci. Se non funziona bene, alcuni farmaci durano **molto più a lungo**, come certi sedativi e anestetici.\n\nNei pazienti con **encefalopatia epatica** (sintomi neurologici da fegato) si evitano le **benzodiazepine**."
     },
     {
      "t": "mc",
      "q": "Perché la gentamicina si evita in un cane con malattia renale?",
      "o": [
       "Perché è un antibiotico debole",
       "Perché è tossica per i reni",
       "Perché non si assorbe"
      ],
      "a": 1,
      "why": "Gli aminoglicosidi sono nefrotossici."
     },
     {
      "t": "learn",
      "h": "Gravidanza",
      "b": "Molti farmaci passano la placenta. Alcuni esempi da evitare:\n\n**Tetracicline**: macchiano i denti e disturbano le ossa dei cuccioli.\n\n**Fluorochinoloni**: possono danneggiare le cartilagini in crescita.\n\n**Griseofulvina** (antifungino): causa malformazioni.\n\n**Cortisonici ad alte dosi**: in fine gravidanza possono provocare il parto prematuro."
     },
     {
      "t": "tf",
      "q": "I fluorochinoloni sono una buona scelta nei cuccioli di cane in crescita.",
      "a": false,
      "why": "Possono danneggiare le cartilagini articolari in crescita."
     },
     {
      "t": "learn",
      "h": "Cuccioli e anziani",
      "b": "**Cuccioli**: fegato e reni ancora immaturi, più acqua corporea; molti farmaci si comportano diversamente.\n\n**Anziani**: spesso prendono **tanti farmaci insieme** (politerapia): aumentano le **interazioni** e gli errori. Si rivede periodicamente l'elenco dei farmaci."
     },
     {
      "t": "mc",
      "q": "Un antifungino noto per causare malformazioni nei feti è…",
      "o": [
       "Griseofulvina",
       "Omeprazolo",
       "Maropitant"
      ],
      "a": 0,
      "why": "La griseofulvina è teratogena: vietata in gravidanza."
     },
     {
      "t": "match",
      "q": "Abbina il paziente all'attenzione",
      "p": [
       [
        "Malattia renale",
        "Ridurre dose o allungare intervallo"
       ],
       [
        "Encefalopatia epatica",
        "Evitare le benzodiazepine"
       ],
       [
        "Gravidanza",
        "Evitare tetracicline e griseofulvina"
       ],
       [
        "Anziano con tanti farmaci",
        "Controllare le interazioni"
       ]
      ]
     }
    ]
   },
   {
    "name": "Interazioni e controindicazioni",
    "steps": [
     {
      "t": "learn",
      "h": "FANS e cortisonici",
      "b": "Insieme aumentano moltissimo il rischio di **ulcere** e perforazioni. È l'interazione più importante da ricordare."
     },
     {
      "t": "learn",
      "h": "I tre nemici del rene",
      "b": "**FANS + ACE-inibitore + diuretico** insieme riducono molto il flusso di sangue ai reni e possono causare un **danno renale acuto**, soprattutto in un animale disidratato.\n\nQuando servono insieme, si controllano spesso reni e idratazione."
     },
     {
      "t": "mc",
      "q": "Quale combinazione è particolarmente pericolosa per i reni?",
      "o": [
       "FANS + ACE-inibitore + diuretico",
       "Vitamina + probiotico",
       "Antiparassitario + vaccino"
      ],
      "a": 0,
      "why": "Insieme riducono il flusso di sangue al rene."
     },
     {
      "t": "learn",
      "h": "Farmaci che accelerano o rallentano altri",
      "b": "Il **fenobarbitale** \"accende\" gli enzimi del fegato: altri farmaci vengono eliminati **più in fretta** e funzionano meno.\n\nAl contrario, il **ketoconazolo** rallenta quegli enzimi: altri farmaci restano più a lungo e possono diventare tossici."
     },
     {
      "t": "learn",
      "h": "Sindrome serotoninergica",
      "b": "Più farmaci che aumentano la **serotonina** insieme, per esempio **tramadolo** con **fluoxetina** o altri antidepressivi, possono causare: agitazione, tremori, temperatura alta, frequenza cardiaca alta."
     },
     {
      "t": "tf",
      "q": "Tramadolo e fluoxetina insieme possono causare una sindrome serotoninergica.",
      "a": true,
      "why": "Entrambi aumentano la serotonina."
     },
     {
      "t": "learn",
      "h": "Controindicazioni da ricordare",
      "b": "**Metoclopramide** se c'è un'ostruzione intestinale.\n\n**Bario** se si sospetta una perforazione.\n\n**Permetrina** nel gatto.\n\n**Isoxazoline** con cautela nei cani con convulsioni.\n\n**Ivermectina** ad alte dosi nei cani con mutazione MDR1."
     },
     {
      "t": "mc",
      "q": "Un cane in terapia con fenobarbitale prende un altro farmaco che funziona meno del previsto. Perché?",
      "o": [
       "Il fenobarbitale accelera il suo smaltimento dal fegato",
       "È una coincidenza",
       "Il cane è allergico"
      ],
      "a": 0,
      "why": "Il fenobarbitale induce gli enzimi epatici."
     },
     {
      "t": "match",
      "q": "Abbina la combinazione al rischio",
      "p": [
       [
        "FANS + cortisonico",
        "Ulcere"
       ],
       [
        "Tramadolo + fluoxetina",
        "Sindrome serotoninergica"
       ],
       [
        "Fenobarbitale + altro farmaco",
        "Altro farmaco meno efficace"
       ],
       [
        "FANS + ACE-inibitore + diuretico",
        "Danno renale"
       ]
      ]
     }
    ]
   },
   {
    "name": "Antidoti principali",
    "steps": [
     {
      "t": "learn",
      "h": "Antagonisti",
      "b": "Alcuni farmaci hanno un \"antidoto\" specifico:\n\n**Oppioidi** → **naloxone**.\n\n**Benzodiazepine** → **flumazenil**.\n\n**Alfa-2 agonisti** → **atipamezolo**.\n\n**Rodenticidi anticoagulanti** → **vitamina K1**."
     },
     {
      "t": "learn",
      "h": "Paracetamolo e antigelo",
      "b": "**Paracetamolo** (soprattutto nel gatto): **N-acetilcisteina**, che aiuta il fegato a smaltire i metaboliti tossici.\n\n**Glicole etilenico**: **fomepizolo** oppure **etanolo**, che bloccano la sua trasformazione in sostanze tossiche. Funzionano solo nelle **prime ore**."
     },
     {
      "t": "mc",
      "q": "Antidoto per l'intossicazione da paracetamolo nel gatto?",
      "o": [
       "Vitamina K1",
       "N-acetilcisteina",
       "Naloxone"
      ],
      "a": 1,
      "why": "La N-acetilcisteina sostiene la detossificazione."
     },
     {
      "t": "learn",
      "h": "Pesticidi",
      "b": "**Organofosfati e carbammati**: salivazione, lacrimazione, diarrea, tremori, pupille piccole. Si usa **atropina**.\n\n**Metaldeide** (lumachicidi): tremori e convulsioni gravi, temperatura altissima. **Non c'è un antidoto**: si controllano le convulsioni e si raffredda.\n\n**Permetrina** nel gatto: si lava il gatto con acqua tiepida e sapone delicato, si controllano i tremori e spesso si usa l'**emulsione lipidica**."
     },
     {
      "t": "tf",
      "q": "La metaldeide dei lumachicidi ha un antidoto specifico.",
      "a": false,
      "why": "Non esiste antidoto: si fa terapia di supporto contro convulsioni e ipertermia."
     },
     {
      "t": "learn",
      "h": "Far vomitare: quando sì e quando no",
      "b": "Il veterinario può indurre il vomito con farmaci (per esempio **apomorfina** nel cane) se l'ingestione è **recente**.\n\n**Non** si fa vomitare se ha ingerito **sostanze caustiche** o **derivati del petrolio**, o se l'animale **non è ben sveglio** o ha convulsioni.\n\nA casa **non** si usano sale o altri rimedi: sono pericolosi."
     },
     {
      "t": "mc",
      "q": "Un cane ha appena bevuto un detergente caustico. Si induce il vomito?",
      "o": [
       "Sì, subito",
       "No: i caustici ripassando bruciano di nuovo l'esofago",
       "Sì, con il sale"
      ],
      "a": 1,
      "why": "Con i caustici il vomito aumenta il danno."
     },
     {
      "t": "learn",
      "h": "Carbone attivo",
      "b": "Lega molti tossici nell'intestino e ne riduce l'assorbimento. Non funziona bene con alcune sostanze, come **metalli** e **xilitolo**, e non si usa se l'animale rischia di inalarlo."
     },
     {
      "t": "match",
      "q": "Abbina il tossico al trattamento",
      "p": [
       [
        "Oppioidi",
        "Naloxone"
       ],
       [
        "Organofosfati",
        "Atropina"
       ],
       [
        "Glicole etilenico",
        "Fomepizolo o etanolo"
       ],
       [
        "Rodenticidi anticoagulanti",
        "Vitamina K1"
       ]
      ]
     }
    ]
   },
   {
    "name": "Ricetta e farmaci controllati in Italia",
    "steps": [
     {
      "t": "learn",
      "h": "La ricetta elettronica",
      "b": "In Italia dal **16 aprile 2019** la **Ricetta Elettronica Veterinaria (REV)** è obbligatoria per prescrivere i farmaci veterinari che richiedono ricetta.\n\nPermette di **tracciare** ogni farmaco, soprattutto gli antibiotici negli animali da reddito."
     },
     {
      "t": "learn",
      "h": "L'uso in deroga (la \"cascata\")",
      "b": "Il veterinario deve usare prima un farmaco **registrato per quella specie e quella malattia**.\n\nSe non esiste, può usare, in ordine: un farmaco veterinario registrato per **un'altra specie o un'altra malattia**, poi un farmaco **per uso umano**, e così via. Questo percorso è previsto dal **Regolamento europeo 2019/6**."
     },
     {
      "t": "mc",
      "q": "Un farmaco per uso umano si può prescrivere a un cane…",
      "o": [
       "Sempre, è uguale",
       "Solo se non c'è un farmaco veterinario adatto, seguendo la cascata",
       "Mai"
      ],
      "a": 1,
      "why": "L'uso in deroga è possibile, ma solo seguendo l'ordine previsto."
     },
     {
      "t": "learn",
      "h": "Gli stupefacenti",
      "b": "Farmaci come **oppioidi**, **ketamina** e **benzodiazepine** sono **sostanze controllate** (DPR 309/1990).\n\nVanno conservati in un **armadio chiuso a chiave** e ogni movimento si scrive in un **registro di carico e scarico**."
     },
     {
      "t": "tf",
      "q": "La ketamina si può tenere su uno scaffale aperto in sala visita.",
      "a": false,
      "why": "È una sostanza controllata: va custodita sotto chiave e registrata."
     },
     {
      "t": "learn",
      "h": "Conservazione",
      "b": "**Vaccini** e **insuline**: in frigorifero tra **2 e 8 °C**.\n\nI **flaconi multidose**, una volta aperti, hanno una **scadenza più breve** di quella stampata: si scrive sul flacone la data di apertura.\n\nI farmaci scaduti non si usano e si smaltiscono negli appositi contenitori."
     },
     {
      "t": "learn",
      "h": "Farmacovigilanza",
      "b": "Se un animale ha una **reazione avversa** a un farmaco, il veterinario la **segnala** alle autorità. Così si scoprono effetti collaterali rari che non erano emersi negli studi."
     },
     {
      "t": "mc",
      "q": "A che temperatura si conservano i vaccini?",
      "o": [
       "A temperatura ambiente",
       "In frigorifero tra 2 e 8 °C",
       "Nel congelatore"
      ],
      "a": 1,
      "why": "Il caldo e il congelamento li rovinano."
     },
     {
      "t": "match",
      "q": "Abbina",
      "p": [
       [
        "REV",
        "Ricetta elettronica veterinaria"
       ],
       [
        "Cascata",
        "Ordine per l'uso in deroga"
       ],
       [
        "Registro di carico e scarico",
        "Sostanze stupefacenti"
       ],
       [
        "Farmacovigilanza",
        "Segnalare reazioni avverse"
       ]
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "anestesia",
  "name": "Anestesia",
  "color": "#0f8a6c",
  "description": "Fasi dell'anestesia, cosa fanno i farmaci, i valori da tenere d'occhio sul monitor e cosa fare quando escono dal range.",
  "sources": [
   {
    "label": "AAHA 2020 Anesthesia and Monitoring Guidelines for Dogs and Cats",
    "url": "https://www.aaha.org/resources/2020-aaha-anesthesia-and-monitoring-guidelines-for-dogs-and-cats/"
   },
   {
    "label": "AAHA – linee guida in PDF",
    "url": "https://www.aaha.org/globalassets/02-guidelines/2020-anesthesia/anesthesia_and_monitoring_guidelines_final.pdf"
   },
   {
    "label": "ASA – Physical Status Classification",
    "url": "https://www.asahq.org/standards-and-practice-parameters/statement-on-asa-physical-status-classification-system"
   },
   {
    "label": "RECOVER Initiative – Linee guida per la rianimazione cardiopolmonare veterinaria",
    "url": "https://recoverinitiative.org/"
   },
   {
    "label": "AAHA 2024 – Fluid Therapy Guidelines for Dogs and Cats",
    "url": "https://www.aaha.org/resources/2024-aaha-fluid-therapy-guidelines-for-dogs-and-cats/"
   },
   {
    "label": "WSAVA 2022 – Guidelines on pain",
    "url": "https://wsava.org/global-guidelines/global-pain-council-guidelines/"
   }
  ],
  "lessons": [
   {
    "name": "Le fasi",
    "steps": [
     {
      "t": "learn",
      "h": "Quattro fasi",
      "b": "1. **Premedicazione**: sedazione e analgesia prima di tutto, così servono meno farmaci dopo.\n\n2. **Induzione**: l'animale perde coscienza e si intuba.\n\n3. **Mantenimento**: di solito con un gas (isoflurano o sevoflurano) in ossigeno.\n\n4. **Risveglio**: è la fase in cui avvengono molte complicazioni, quindi il monitoraggio continua."
     },
     {
      "t": "match",
      "q": "Abbina la fase a cosa succede",
      "p": [
       [
        "Premedicazione",
        "Sedazione e analgesia"
       ],
       [
        "Induzione",
        "Perdita di coscienza e intubazione"
       ],
       [
        "Mantenimento",
        "Gas anestetico in ossigeno"
       ],
       [
        "Risveglio",
        "Estubazione e osservazione"
       ]
      ]
     },
     {
      "t": "tf",
      "q": "Una volta finita la chirurgia, il monitoraggio si può interrompere.",
      "a": false,
      "why": "Il risveglio è un momento a rischio: il monitoraggio continua finché l'animale è stabile."
     },
     {
      "t": "learn",
      "h": "Profondità dell'anestesia",
      "b": "Segni che si guardano: **riflesso palpebrale**, **tono della mandibola**, **posizione dell'occhio**.\n\nNel cane, in piano chirurgico l'occhio di solito **ruota in basso** (ventromediale). Se torna centrale con pupilla dilatata e senza riflessi, l'anestesia può essere **troppo profonda**."
     },
     {
      "t": "mc",
      "q": "Occhio centrale, pupilla dilatata, nessun riflesso palpebrale. Cosa sospetti?",
      "o": [
       "Animale che si sta svegliando",
       "Anestesia troppo profonda",
       "Piano chirurgico perfetto"
      ],
      "a": 1,
      "why": "Occhio centrale senza riflessi e pupilla dilatata sono segni di piano troppo profondo."
     }
    ]
   },
   {
    "name": "Il monitor",
    "steps": [
     {
      "t": "learn",
      "h": "SpO2",
      "b": "Il **pulsossimetro** misura la saturazione di ossigeno dell'emoglobina.\n\nIn anestesia, con ossigeno al 100%, si vuole **SpO2 ≥ 95%**. Sotto il 90% c'è ipossiemia importante."
     },
     {
      "t": "learn",
      "h": "EtCO2",
      "b": "Il **capnografo** misura la CO2 alla fine dell'espirazione e dice come respira l'animale.\n\nRange obiettivo: **35–45 mmHg**. Alta = **ipoventilazione** (respira troppo poco). Bassa = iperventilazione, oppure tubo spostato o calo della circolazione."
     },
     {
      "t": "mc",
      "q": "EtCO2 a 60 mmHg. Cosa vuol dire?",
      "o": [
       "Iperventilazione",
       "Ipoventilazione: l'animale respira troppo poco",
       "Valore normale"
      ],
      "a": 1,
      "why": "Sopra 45 mmHg la CO2 si accumula: serve aiutare la ventilazione."
     },
     {
      "t": "learn",
      "h": "Pressione arteriosa",
      "b": "La pressione media (**PAM**) deve stare **almeno a 60–70 mmHg**, la sistolica **almeno a 90 mmHg**, per far arrivare abbastanza sangue a reni e cervello.\n\nL'**ipotensione** è una delle complicazioni più frequenti in anestesia."
     },
     {
      "t": "match",
      "q": "Abbina il parametro al valore obiettivo",
      "p": [
       [
        "SpO2",
        "≥ 95%"
       ],
       [
        "EtCO2",
        "35–45 mmHg"
       ],
       [
        "PAM",
        "≥ 60–70 mmHg"
       ],
       [
        "Sistolica",
        "≥ 90 mmHg"
       ]
      ]
     },
     {
      "t": "tf",
      "q": "Una SpO2 del 97% con ossigeno al 100% è accettabile.",
      "a": true,
      "why": "Sopra il 95% la saturazione è buona."
     },
     {
      "t": "learn",
      "h": "Temperatura",
      "b": "Quasi tutti gli animali in anestesia perdono calore: **l'ipotermia** rallenta il risveglio e il metabolismo dei farmaci.\n\nPer questo si usano tappetini riscaldanti, coperte ad aria calda e fluidi scaldati."
     },
     {
      "t": "mc",
      "q": "Perché si scalda il paziente in anestesia?",
      "o": [
       "Per farlo sudare",
       "Perché l'ipotermia è frequente e rallenta il risveglio",
       "Non serve scaldarlo"
      ],
      "a": 1,
      "why": "L'anestesia riduce la termoregolazione: l'ipotermia è molto comune."
     }
    ]
   },
   {
    "name": "Cosa fanno i farmaci",
    "steps": [
     {
      "t": "learn",
      "h": "Oppioidi",
      "b": "Esempi: **metadone, buprenorfina, fentanyl**. Danno **analgesia**: sono la base contro il dolore.\n\nPossono rallentare respiro e cuore. Si antagonizzano con il **naloxone**."
     },
     {
      "t": "learn",
      "h": "Alfa-2 agonisti",
      "b": "Esempio: **dexmedetomidina**. Sedazione profonda e un po' di analgesia.\n\nEffetti tipici: **bradicardia** e vasocostrizione (mucose pallide). Si antagonizzano con l'**atipamezolo**."
     },
     {
      "t": "learn",
      "h": "Acepromazina",
      "b": "Tranquillante. Causa **vasodilatazione** e quindi può dare **ipotensione**.\n\nNon ha un antagonista e **non dà analgesia**."
     },
     {
      "t": "match",
      "q": "Abbina il farmaco al suo antagonista",
      "p": [
       [
        "Oppioidi",
        "Naloxone"
       ],
       [
        "Dexmedetomidina",
        "Atipamezolo"
       ],
       [
        "Benzodiazepine",
        "Flumazenil"
       ]
      ]
     },
     {
      "t": "learn",
      "h": "Induzione e mantenimento",
      "b": "**Propofol** e **alfaxalone**: induzione rapida, ma possono dare **apnea** se iniettati troppo in fretta.\n\n**Ketamina**: anestetico dissociativo, tende ad aumentare la frequenza cardiaca. Spesso si associa a una benzodiazepina.\n\n**Isoflurano** e **sevoflurano**: gas per il mantenimento. Più gas = più vasodilatazione e depressione respiratoria."
     },
     {
      "t": "mc",
      "q": "Dopo la dexmedetomidina il cane ha FC 50 bpm e mucose pallide. È…",
      "o": [
       "Un effetto atteso del farmaco",
       "Una reazione allergica",
       "Impossibile"
      ],
      "a": 0,
      "why": "Bradicardia e vasocostrizione sono effetti tipici degli alfa-2 agonisti."
     },
     {
      "t": "tf",
      "q": "L'acepromazina è un buon analgesico.",
      "a": false,
      "why": "Tranquillizza ma non toglie il dolore: va associata a un analgesico."
     },
     {
      "t": "mc",
      "q": "In anestesia con isoflurano la pressione scende. Qual è una delle prime cose da valutare?",
      "o": [
       "Aumentare l'isoflurano",
       "Ridurre l'isoflurano se possibile",
       "Spegnere il monitor"
      ],
      "a": 1,
      "why": "Il gas causa vasodilatazione: ridurlo, se il piano lo permette, è uno dei primi passi insieme a fluidi e valutazione del veterinario."
     }
    ]
   },
   {
    "name": "Prima dell'anestesia",
    "steps": [
     {
      "t": "learn",
      "h": "La classificazione ASA",
      "b": "Prima di ogni anestesia si dà al paziente una classe di rischio:\n\n**ASA 1**: sano.\n\n**ASA 2**: malattia lieve e controllata.\n\n**ASA 3**: malattia grave.\n\n**ASA 4**: malattia grave che mette in pericolo la vita.\n\n**ASA 5**: moribondo, potrebbe non sopravvivere senza intervento.\n\nSe è un'urgenza si aggiunge una **E**, per esempio ASA 3E."
     },
     {
      "t": "mc",
      "q": "Cane di 3 anni, sano, per una castrazione. Che classe ASA?",
      "o": [
       "ASA 1",
       "ASA 3",
       "ASA 5"
      ],
      "a": 0,
      "why": "Animale sano senza malattie: ASA 1."
     },
     {
      "t": "mc",
      "q": "Cane con torsione gastrica, in shock, da operare subito. Quale classe è più adatta?",
      "o": [
       "ASA 1",
       "ASA 2",
       "ASA 4E"
      ],
      "a": 2,
      "why": "Malattia grave che mette in pericolo la vita, ed è un'urgenza: la E."
     },
     {
      "t": "learn",
      "h": "Il digiuno",
      "b": "Il digiuno riduce il rischio di **rigurgito** durante l'anestesia.\n\nSecondo AAHA 2020 per un adulto sano spesso bastano **4–6 ore** senza cibo; l'**acqua di solito non si toglie**.\n\n**Cuccioli, gattini e diabetici** fanno digiuni più brevi, per evitare l'ipoglicemia. Le indicazioni precise le decide il veterinario."
     },
     {
      "t": "tf",
      "q": "Ai cuccioli molto giovani si fa un digiuno più lungo degli adulti.",
      "a": false,
      "why": "È il contrario: digiuni brevi perché rischiano l'ipoglicemia."
     },
     {
      "t": "learn",
      "h": "Gli esami prima",
      "b": "Visita clinica sempre. In base a età e salute, **esami del sangue** (emocromo e biochimica) e altri esami.\n\nPoi si mette un **catetere venoso**: serve per fluidi e farmaci e per intervenire in fretta se qualcosa va storto. Il proprietario firma il **consenso informato**."
     },
     {
      "t": "match",
      "q": "Abbina la classe ASA",
      "p": [
       [
        "ASA 1",
        "Sano"
       ],
       [
        "ASA 2",
        "Malattia lieve"
       ],
       [
        "ASA 3",
        "Malattia grave"
       ],
       [
        "ASA 5",
        "Moribondo"
       ]
      ]
     }
    ]
   },
   {
    "name": "Intubazione e circuito",
    "steps": [
     {
      "t": "learn",
      "h": "Il tubo endotracheale",
      "b": "Il tubo va nella **trachea** e protegge le vie aeree: porta gas e ossigeno e impedisce che liquidi finiscano nei polmoni.\n\nLa lunghezza giusta arriva circa **dalla punta del naso all'ingresso del torace**: un tubo troppo lungo può entrare in un bronco solo."
     },
     {
      "t": "learn",
      "h": "La cuffia",
      "b": "La cuffia è il palloncino vicino alla punta del tubo. Si gonfia **quanto basta per non avere perdite** quando si dà un respiro con la pressione di circa 20 cmH2O.\n\nTroppo gonfia può **danneggiare la trachea**, e il gatto è il più a rischio."
     },
     {
      "t": "learn",
      "h": "Il gatto e la laringe",
      "b": "Nel gatto la laringe si chiude facilmente se toccata (**laringospasmo**).\n\nPer questo prima di intubare si spruzza un po' di **lidocaina** sulla laringe e si aspetta qualche secondo."
     },
     {
      "t": "mc",
      "q": "Come si controlla che il tubo sia in trachea e non nell'esofago?",
      "o": [
       "Con il capnografo, che mostra la curva della CO2",
       "Guardando il colore del tubo",
       "Non si può controllare"
      ],
      "a": 0,
      "why": "Se c'è una curva di CO2 regolare, il tubo è nelle vie aeree. Aiutano anche la condensa nel tubo e la palpazione del collo."
     },
     {
      "t": "learn",
      "h": "Due tipi di circuito",
      "b": "**Circuito con reinspirazione** (circuito chiuso, \"circle\"): la CO2 viene assorbita dalla **calce sodata** e il gas si riusa. Si usa nei pazienti più grandi.\n\n**Circuito senza reinspirazione** (Bain, Jackson-Rees): niente calce sodata, serve un **flusso di gas alto**. Si usa nei pazienti piccoli, di solito sotto i 5–7 kg."
     },
     {
      "t": "match",
      "q": "Abbina il circuito",
      "p": [
       [
        "Circle con calce sodata",
        "Pazienti più grandi"
       ],
       [
        "Bain o Jackson-Rees",
        "Pazienti piccoli, flusso alto"
       ]
      ]
     },
     {
      "t": "tf",
      "q": "Una cuffia gonfiata il più possibile è più sicura.",
      "a": false,
      "why": "Troppa pressione danneggia la trachea: si gonfia solo quanto basta a non avere perdite."
     }
    ]
   },
   {
    "name": "Risveglio e dolore dopo l'operazione",
    "steps": [
     {
      "t": "learn",
      "h": "Quando togliere il tubo",
      "b": "Prima si **sgonfia la cuffia**.\n\n**Cane**: si estuba quando inizia a **deglutire**.\n\n**Gatto**: di solito un po' prima, ai primi segni di risveglio (riflesso palpebrale, movimenti delle orecchie), per ridurre il rischio di laringospasmo.\n\n**Brachicefali** (bulldog, carlino): si estubano **tardi**, quando sono ben svegli e tengono su la testa, perché le vie aeree sono strette."
     },
     {
      "t": "mc",
      "q": "Un bulldog francese si sta svegliando. Quando lo estubi?",
      "o": [
       "Il prima possibile",
       "Tardi, quando è ben sveglio e tiene la testa",
       "Quando lo dice il proprietario"
      ],
      "a": 1,
      "why": "Nei brachicefali le vie aeree si possono ostruire: il tubo resta finché sono ben svegli."
     },
     {
      "t": "tf",
      "q": "Prima di togliere il tubo bisogna sgonfiare la cuffia.",
      "a": true,
      "why": "Altrimenti la cuffia gonfia ferisce la trachea e la laringe."
     },
     {
      "t": "learn",
      "h": "Cosa controllare",
      "b": "Il monitoraggio continua: **frequenza cardiaca e respiratoria, colore delle mucose, temperatura**.\n\nIl paziente resta osservato almeno finché sta **in decubito sternale**, cioè sdraiato sul petto da solo. L'**ipotermia** va corretta scaldandolo."
     },
     {
      "t": "learn",
      "h": "Dolore o agitazione?",
      "b": "Un animale agitato al risveglio può avere **dolore** oppure **disforia** (agitazione causata dai farmaci).\n\nPer capirlo si usano le **scale del dolore**: se il punteggio indica dolore si dà analgesia, altrimenti il veterinario valuta un sedativo."
     },
     {
      "t": "mc",
      "q": "Fino a quando si osserva da vicino il paziente?",
      "o": [
       "Finché è in decubito sternale e i parametri sono stabili",
       "Solo fino all'estubazione",
       "Non serve osservarlo"
      ],
      "a": 0,
      "why": "Molte complicazioni avvengono nel risveglio: l'osservazione continua finché è stabile."
     },
     {
      "t": "match",
      "q": "Abbina il paziente al momento dell'estubazione",
      "p": [
       [
        "Cane",
        "Quando deglutisce"
       ],
       [
        "Gatto",
        "Ai primi segni di risveglio"
       ],
       [
        "Brachicefalo",
        "Tardi, ben sveglio"
       ]
      ]
     }
    ]
   },
   {
    "name": "Sedazione per procedure brevi",
    "steps": [
     {
      "t": "learn",
      "h": "Sedazione o anestesia?",
      "b": "Con la **sedazione** l'animale è calmo e sonnolento ma di solito **respira da solo** e mantiene in parte i riflessi.\n\nCon l'**anestesia generale** perde coscienza e riflessi, e le vie aeree si proteggono con il **tubo**.\n\nUna sedazione profonda può però scivolare verso l'anestesia: il confine non è netto."
     },
     {
      "t": "learn",
      "h": "Le combinazioni tipiche",
      "b": "Per lastre, medicazioni, piccole procedure si usano spesso combinazioni, per esempio un **oppioide** (come butorfanolo o metadone) con un **alfa-2 agonista** (dexmedetomidina).\n\nNel gatto si usano anche combinazioni intramuscolo con **ketamina** o **alfaxalone**.\n\nCombinare farmaci permette **dosi più basse** di ciascuno."
     },
     {
      "t": "learn",
      "h": "Anche se è \"solo\" una sedazione",
      "b": "Servono comunque:\n\n**ossigeno** pronto e **tubi** con laringoscopio a portata di mano,\n\n**monitoraggio**: almeno frequenza, respiro, mucose e possibilmente SpO2,\n\nmeglio un **catetere venoso**,\n\n**digiuno** se possibile, perché il rischio di rigurgito c'è anche in sedazione."
     },
     {
      "t": "mc",
      "q": "Un cane sedato per una lastra respira sempre più lentamente e le mucose diventano bluastre. Cosa fai?",
      "o": [
       "Aspetti che si svegli",
       "Ossigeno, valuti vie aeree e intubazione, avvisi il veterinario",
       "Gli dai da bere"
      ],
      "a": 1,
      "why": "È un'ipoventilazione con ipossia: servono subito ossigeno e controllo delle vie aeree."
     },
     {
      "t": "tf",
      "q": "Per una sedazione breve non serve avere i tubi endotracheali pronti.",
      "a": false,
      "why": "La sedazione può diventare più profonda del previsto: tutto il materiale per intubare va tenuto pronto."
     },
     {
      "t": "learn",
      "h": "Alla fine",
      "b": "Se si è usato un **alfa-2 agonista**, alla fine della procedura il veterinario può dare l'**atipamezolo** per svegliare l'animale più in fretta.\n\nL'animale resta sorvegliato finché è **sveglio e stabile**, come dopo un'anestesia."
     },
     {
      "t": "learn",
      "h": "Chi è più a rischio",
      "b": "**Brachicefali**: le vie aeree si ostruiscono facilmente anche solo con la sedazione.\n\n**Cardiopatici, anziani, animali in shock**: reagiscono di più ai farmaci.\n\nIn questi pazienti a volte è **più sicura un'anestesia** con tubo che una sedazione profonda senza protezione delle vie aeree."
     },
     {
      "t": "mc",
      "q": "Perché in un bulldog si valuta spesso un'anestesia con intubazione invece di una sedazione profonda?",
      "o": [
       "Perché costa meno",
       "Perché con le vie aeree protette dal tubo è più sicuro",
       "Perché il bulldog non si addormenta"
      ],
      "a": 1,
      "why": "Nei brachicefali la sedazione profonda senza tubo può ostruire le vie aeree."
     },
     {
      "t": "match",
      "q": "Abbina",
      "p": [
       [
        "Sedazione",
        "Respira da solo, riflessi in parte presenti"
       ],
       [
        "Anestesia generale",
        "Nessun riflesso, vie aeree protette dal tubo"
       ],
       [
        "Atipamezolo",
        "Antagonista degli alfa-2 a fine procedura"
       ]
      ]
     }
    ]
   },
   {
    "name": "Fluidi durante l'anestesia",
    "steps": [
     {
      "t": "learn",
      "h": "Perché si danno",
      "b": "Gli anestetici **dilatano i vasi** e riducono la pressione; durante la chirurgia si perdono anche liquidi e sangue.\n\nI fluidi in vena aiutano a mantenere la **circolazione** e tengono aperto l'accesso venoso per i farmaci di emergenza."
     },
     {
      "t": "learn",
      "h": "Quanto",
      "b": "Le linee guida AAHA hanno ridotto le velocità usate un tempo. Come punto di partenza spesso citato: circa **5 mL/kg/h nel cane** e **3 mL/kg/h nel gatto**, poi si adatta al paziente.\n\nPiù fluidi **non** è sempre meglio."
     },
     {
      "t": "mc",
      "q": "Punto di partenza tipico per i fluidi in anestesia in un gatto sano?",
      "o": [
       "Circa 3 mL/kg/h",
       "Circa 30 mL/kg/h",
       "Nessun fluido"
      ],
      "a": 0,
      "why": "Nel gatto si parte da velocità basse per evitare il sovraccarico."
     },
     {
      "t": "learn",
      "h": "Il limite dei fluidi",
      "b": "Se la pressione è bassa perché i vasi sono **dilatati** dall'anestetico, dare tanti fluidi serve poco: il problema non è che manca liquido.\n\nTroppi fluidi possono causare **edema**, **diluire il sangue** (meno globuli rossi e proteine) e, nel gatto e nei cardiopatici, **sovraccarico**."
     },
     {
      "t": "tf",
      "q": "Se la pressione scende in anestesia, la soluzione è sempre aumentare molto i fluidi.",
      "a": false,
      "why": "Spesso la causa è la vasodilatazione da anestetico: prima si valuta la profondità e la causa."
     },
     {
      "t": "learn",
      "h": "Il bolo",
      "b": "Se il paziente è davvero **ipovolemico** (per esempio ha perso sangue), si può dare un **bolo**: una quantità di cristalloide in pochi minuti, poi si rivaluta la risposta (pressione, frequenza, mucose).\n\nNel gatto i boli sono **più piccoli** che nel cane."
     },
     {
      "t": "learn",
      "h": "La perdita di sangue",
      "b": "Si stima contando le **garze** sporche e misurando il sangue aspirato.\n\nSe la perdita è importante, possono servire **plasma** o **sangue**: i cristalloidi da soli non portano ossigeno."
     },
     {
      "t": "mc",
      "q": "Dopo un bolo di fluidi, cosa si fa?",
      "o": [
       "Si ripete subito senza guardare",
       "Si rivaluta pressione, frequenza e mucose",
       "Si interrompe il monitoraggio"
      ],
      "a": 1,
      "why": "Il bolo è un test: si controlla se il paziente ha risposto."
     },
     {
      "t": "match",
      "q": "Abbina",
      "p": [
       [
        "Fluidi di mantenimento",
        "Circa 5 mL/kg/h nel cane"
       ],
       [
        "Bolo",
        "Volume rapido se ipovolemico"
       ],
       [
        "Grande perdita di sangue",
        "Plasma o sangue"
       ],
       [
        "Troppi fluidi",
        "Edema e sovraccarico"
       ]
      ]
     }
    ]
   },
   {
    "name": "Ipotensione: cause e cosa fare",
    "steps": [
     {
      "t": "learn",
      "h": "Quattro cause",
      "b": "Pensa alla pressione come al risultato di:\n\n**1. Profondità**: troppo anestetico dilata i vasi.\n\n**2. Volume**: poco sangue (emorragia, disidratazione).\n\n**3. Frequenza**: un cuore troppo lento.\n\n**4. Forza del cuore** e **tono dei vasi**: cuore debole o vasi molto dilatati."
     },
     {
      "t": "learn",
      "h": "Passo 1: la misura è vera?",
      "b": "Prima di trattare si controlla la misura: **bracciale** della misura giusta, posizionato bene, arto all'altezza del cuore, nessun movimento.\n\nUn bracciale troppo largo dà valori **falsamente bassi**."
     },
     {
      "t": "mc",
      "q": "Primo passo davanti a una pressione bassa sul monitor?",
      "o": [
       "Dare subito un vasopressore",
       "Controllare che la misura sia corretta",
       "Svegliare il paziente"
      ],
      "a": 1,
      "why": "Una misura sbagliata porta a trattamenti inutili o dannosi."
     },
     {
      "t": "learn",
      "h": "Passo 2: la profondità",
      "b": "Se il paziente è **troppo profondo** (occhio centrale, nessun riflesso), si **riduce il gas anestetico**, aiutandosi con analgesia adeguata, così non si sveglia per il dolore."
     },
     {
      "t": "learn",
      "h": "Passo 3: la frequenza",
      "b": "Se c'è **bradicardia** con ipotensione, il veterinario può usare un **anticolinergico** (atropina o glicopirrolato).\n\nAttenzione: se la bradicardia è dovuta a un **alfa-2 agonista**, gli anticolinergici di solito **non** si usano, perché i vasi sono già chiusi e la pressione può salire troppo."
     },
     {
      "t": "learn",
      "h": "Passo 4: volume e farmaci",
      "b": "Se c'è **ipovolemia**: **bolo** di fluidi.\n\nSe i vasi sono molto **dilatati**: **vasopressori** come noradrenalina.\n\nSe il cuore è **debole**: **inotropi** come dobutamina o dopamina, in infusione."
     },
     {
      "t": "mc",
      "q": "Cane in anestesia, PAM 50 mmHg, FC 45 bpm, nessun alfa-2 usato, profondità adeguata. Cosa valuta il veterinario?",
      "o": [
       "Un anticolinergico per la bradicardia",
       "Più isoflurano",
       "Niente"
      ],
      "a": 0,
      "why": "Con frequenza molto bassa e ipotensione si tratta la bradicardia."
     },
     {
      "t": "tf",
      "q": "Un bracciale troppo largo dà valori di pressione falsamente bassi.",
      "a": true,
      "why": "Il bracciale troppo largo sottostima la pressione; quello troppo stretto la sovrastima."
     },
     {
      "t": "match",
      "q": "Abbina la causa al rimedio",
      "p": [
       [
        "Troppo anestetico",
        "Ridurre il gas"
       ],
       [
        "Bradicardia (non da alfa-2)",
        "Anticolinergico"
       ],
       [
        "Ipovolemia",
        "Bolo di fluidi"
       ],
       [
        "Vasi molto dilatati",
        "Vasopressore"
       ]
      ]
     }
    ]
   },
   {
    "name": "Ipotermia",
    "steps": [
     {
      "t": "learn",
      "h": "Perché succede",
      "b": "Gli anestetici **bloccano la termoregolazione** e dilatano i vasi della pelle, così il calore si disperde.\n\nSi aggiungono: tavolo freddo, pelo tosato, pelle bagnata dal disinfettante, **addome aperto**, fluidi e gas freddi.\n\nLa temperatura scende di più nella **prima ora**."
     },
     {
      "t": "learn",
      "h": "Chi si raffredda di più",
      "b": "I **piccoli** (gatti, cani toy, cuccioli) hanno molta superficie rispetto al peso e si raffreddano **molto più in fretta**.\n\nAnche i pazienti **magri** e le procedure **lunghe** sono a rischio."
     },
     {
      "t": "learn",
      "h": "Perché è un problema",
      "b": "L'ipotermia **rallenta il risveglio** (i farmaci vengono eliminati più lentamente), causa **bradicardia**, peggiora la **coagulazione**, aumenta le **infezioni della ferita**.\n\nAl risveglio i **brividi** fanno consumare molto ossigeno."
     },
     {
      "t": "mc",
      "q": "Quale di questi è un effetto dell'ipotermia in anestesia?",
      "o": [
       "Risveglio più veloce",
       "Risveglio più lento",
       "Pressione sempre più alta"
      ],
      "a": 1,
      "why": "Con il freddo i farmaci vengono metabolizzati più lentamente."
     },
     {
      "t": "learn",
      "h": "Prevenire",
      "b": "Si inizia a scaldare **prima** dell'induzione e si continua fino al risveglio:\n\n**coperte ad aria calda**, **tappetini a circolazione d'acqua**, fluidi **riscaldati**, zampe e coda coperte, procedure più brevi possibile.\n\nPrevenire è molto più efficace che riscaldare dopo."
     },
     {
      "t": "learn",
      "h": "Attenzione alle ustioni",
      "b": "Un paziente anestetizzato **non sente** e **non si sposta**. Borse dell'acqua calda, guanti riempiti d'acqua calda o termofori elettrici non adatti a contatto con la pelle possono causare **ustioni gravi**.\n\nSi usano solo dispositivi pensati per l'uso veterinario."
     },
     {
      "t": "tf",
      "q": "Un guanto riempito d'acqua bollente appoggiato sul paziente anestetizzato è un modo sicuro per scaldarlo.",
      "a": false,
      "why": "Può ustionare: il paziente non sente e non si sposta."
     },
     {
      "t": "mc",
      "q": "Quando conviene iniziare a scaldare il paziente?",
      "o": [
       "Solo quando la temperatura è già bassa",
       "Prima dell'induzione, e poi per tutta la procedura",
       "Solo al risveglio"
      ],
      "a": 1,
      "why": "Prevenire la perdita di calore è più efficace che recuperarla."
     },
     {
      "t": "match",
      "q": "Abbina",
      "p": [
       [
        "Gatto o cane toy",
        "Si raffredda più in fretta"
       ],
       [
        "Coperta ad aria calda",
        "Prevenzione sicura"
       ],
       [
        "Brividi al risveglio",
        "Grande consumo di ossigeno"
       ],
       [
        "Borsa d'acqua bollente",
        "Rischio di ustioni"
       ]
      ]
     }
    ]
   },
   {
    "name": "Ventilare il paziente",
    "steps": [
     {
      "t": "learn",
      "h": "Quando serve",
      "b": "Si aiuta il paziente a respirare (**ventilazione a pressione positiva**) quando:\n\nl'**EtCO2** è alta (ipoventilazione),\n\nc'è **apnea**,\n\nil **torace è aperto** (il polmone non si espande da solo),\n\nsi usano **bloccanti neuromuscolari**, oppure il paziente è molto obeso."
     },
     {
      "t": "learn",
      "h": "Ventilazione manuale",
      "b": "Si chiude parzialmente la **valvola APL** (la valvola di scarico del circuito) e si **schiaccia il pallone**, guardando il manometro.\n\nIn polmoni sani la pressione di picco resta di solito **sotto i 20 cmH2O**. Si danno circa **8–12 respiri al minuto**."
     },
     {
      "t": "learn",
      "h": "L'errore più pericoloso",
      "b": "Dopo aver ventilato, la **valvola APL va riaperta**.\n\nSe resta chiusa, il gas continua a entrare, la pressione nel circuito e nei polmoni **sale** e può causare **barotrauma** (rottura del polmone, pneumotorace) e crollo della pressione arteriosa."
     },
     {
      "t": "tf",
      "q": "Dopo aver dato qualche respiro manuale, la valvola APL si lascia chiusa così il paziente resta gonfio.",
      "a": false,
      "why": "La valvola va sempre riaperta: chiusa fa salire la pressione nei polmoni fino al barotrauma."
     },
     {
      "t": "learn",
      "h": "Il ventilatore",
      "b": "Il ventilatore meccanico dà respiri regolari. Si imposta un **volume corrente** (come punto di partenza circa **10 mL/kg**), una **frequenza** e si controllano **pressione** ed **EtCO2**.\n\nSi regola la ventilazione per tenere l'EtCO2 nel range **35–45 mmHg**."
     },
     {
      "t": "learn",
      "h": "Effetti sulla circolazione",
      "b": "Una pressione nel torace troppo alta **ostacola il ritorno del sangue al cuore**: la pressione arteriosa può **scendere**.\n\nPer questo si usano le pressioni più basse che bastano a ventilare."
     },
     {
      "t": "mc",
      "q": "Con il ventilatore l'EtCO2 è 28 mmHg. Cosa significa?",
      "o": [
       "Il paziente è ventilato troppo",
       "Il paziente è ventilato troppo poco",
       "Valore perfetto"
      ],
      "a": 0,
      "why": "Sotto 35 mmHg c'è iperventilazione: si riduce frequenza o volume."
     },
     {
      "t": "mc",
      "q": "Perché in una toracotomia serve sempre la ventilazione?",
      "o": [
       "Perché a torace aperto i polmoni non si espandono da soli",
       "Per il dolore",
       "Non serve"
      ],
      "a": 0,
      "why": "Aprendo il torace si perde la pressione negativa che fa gonfiare i polmoni."
     },
     {
      "t": "match",
      "q": "Abbina",
      "p": [
       [
        "Valvola APL chiusa e dimenticata",
        "Barotrauma"
       ],
       [
        "Torace aperto",
        "Ventilazione obbligatoria"
       ],
       [
        "EtCO2 alta",
        "Ventilare di più"
       ],
       [
        "Pressione nel torace troppo alta",
        "Meno ritorno venoso, ipotensione"
       ]
      ]
     }
    ]
   },
   {
    "name": "Leggere le curve del capnografo",
    "steps": [
     {
      "t": "learn",
      "h": "La curva normale",
      "b": "Il capnogramma normale è un **rettangolo** che si ripete:\n\nla linea di base a **zero** durante l'inspirazione,\n\nuna **salita** rapida quando inizia l'espirazione,\n\nun **plateau** quasi piatto (aria degli alveoli),\n\nil valore **alla fine del plateau** è l'EtCO2,\n\npoi una **discesa** rapida a zero con la nuova inspirazione."
     },
     {
      "t": "learn",
      "h": "La linea di base non torna a zero",
      "b": "Il paziente **respira di nuovo CO2**.\n\nCause tipiche: **calce sodata esaurita**, **valvole unidirezionali** del circuito che non chiudono, **flusso di gas troppo basso** in un circuito senza reinspirazione."
     },
     {
      "t": "mc",
      "q": "Nel circuito circle la linea di base del capnogramma resta a 8 mmHg invece che a zero. Prima cosa da controllare?",
      "o": [
       "La calce sodata e le valvole",
       "Il bracciale della pressione",
       "La temperatura"
      ],
      "a": 0,
      "why": "Una base sopra zero indica reinspirazione di CO2: calce esaurita o valvole difettose."
     },
     {
      "t": "learn",
      "h": "La \"pinna di squalo\"",
      "b": "La salita diventa **lenta e inclinata**, la curva sembra una pinna di squalo.\n\nIndica che l'aria **fa fatica a uscire**: **broncospasmo**, tubo **piegato** od ostruito da secrezioni."
     },
     {
      "t": "learn",
      "h": "La curva scompare",
      "b": "Se la curva va **improvvisamente a zero**: il tubo si è **staccato** o è uscito dalla trachea, il circuito è **disconnesso**, c'è **apnea**, oppure, nel caso peggiore, **arresto cardiaco**.\n\nSi controlla subito il paziente, non solo il monitor."
     },
     {
      "t": "mc",
      "q": "La curva della CO2 sparisce di colpo. Cosa fai?",
      "o": [
       "Pensi che il monitor sia rotto e continui",
       "Controlli subito tubo, circuito, respiro e polso del paziente",
       "Aumenti il gas anestetico"
      ],
      "a": 1,
      "why": "Può essere una disconnessione, un'estubazione, un'apnea o un arresto: si guarda il paziente."
     },
     {
      "t": "learn",
      "h": "Altri segnali",
      "b": "**EtCO2 che cala gradualmente** mentre la ventilazione è uguale: può indicare **meno sangue che arriva ai polmoni** (calo della gittata cardiaca, ipotensione) o ipotermia.\n\nUna **tacca** nel plateau durante la ventilazione meccanica: il paziente prova a **respirare da solo**, spesso perché l'anestesia si sta alleggerendo."
     },
     {
      "t": "tf",
      "q": "Una curva a pinna di squalo fa pensare a una difficoltà dell'aria a uscire, come un broncospasmo.",
      "a": true,
      "why": "La salita lenta indica ostruzione all'espirazione."
     },
     {
      "t": "match",
      "q": "Abbina la curva al problema",
      "p": [
       [
        "Base sopra zero",
        "Reinspirazione di CO2"
       ],
       [
        "Pinna di squalo",
        "Ostruzione o broncospasmo"
       ],
       [
        "Curva a zero di colpo",
        "Disconnessione, estubazione o arresto"
       ],
       [
        "Tacca nel plateau",
        "Respiri spontanei del paziente"
       ]
      ]
     }
    ]
   },
   {
    "name": "Aritmie in anestesia",
    "steps": [
     {
      "t": "learn",
      "h": "Bradicardia",
      "b": "Cuore lento. Cause frequenti in anestesia: **oppioidi**, **alfa-2 agonisti**, stimolazione del **vago** (per esempio tirando organi o premendo sugli occhi), **ipotermia**, **potassio alto**, anestesia troppo profonda.\n\nSi tratta se causa **ipotensione** o è molto marcata."
     },
     {
      "t": "learn",
      "h": "Blocco AV di 2° grado",
      "b": "Alcune **onde P non sono seguite dal QRS**: il segnale degli atri ogni tanto non passa ai ventricoli.\n\nIn anestesia si vede spesso dopo **alfa-2 agonisti** od **oppioidi**. Se è sporadico e la pressione è buona, spesso si osserva soltanto."
     },
     {
      "t": "mc",
      "q": "Dopo la dexmedetomidina l'ECG mostra ogni tanto una P senza QRS. Che cos'è?",
      "o": [
       "Blocco AV di 2° grado",
       "Fibrillazione atriale",
       "Battiti prematuri ventricolari"
      ],
      "a": 0,
      "why": "P non seguita da QRS: blocco atrioventricolare di 2° grado, comune con gli alfa-2."
     },
     {
      "t": "learn",
      "h": "Tachicardia sinusale",
      "b": "Cuore veloce con ritmo regolare. Prima di tutto si cerca la causa:\n\n**dolore** o anestesia **troppo leggera**,\n\n**ipovolemia** (emorragia),\n\n**ipercapnia** (CO2 alta), **ipossia**, ipertermia, farmaci."
     },
     {
      "t": "learn",
      "h": "Battiti ventricolari",
      "b": "**Battiti prematuri ventricolari** e, peggio, **tachicardia ventricolare** (tanti di fila).\n\nCause: **ipossia**, **ipercapnia**, dolore, squilibri di elettroliti, chirurgie come **torsione gastrica** o **splenectomia**.\n\nSe la tachicardia ventricolare è sostenuta e abbassa la pressione, il veterinario può usare la **lidocaina** in vena nel cane."
     },
     {
      "t": "mc",
      "q": "Durante un intervento per torsione gastrica compaiono molti battiti ventricolari di fila con pressione che scende. Farmaco che il veterinario può usare nel cane?",
      "o": [
       "Lidocaina",
       "Furosemide",
       "Atipamezolo"
      ],
      "a": 0,
      "why": "La lidocaina è l'antiaritmico di prima scelta per la tachicardia ventricolare nel cane."
     },
     {
      "t": "learn",
      "h": "La regola d'oro",
      "b": "Davanti a un'aritmia, prima di dare farmaci si controllano le cose semplici: **ossigenazione**, **CO2**, **profondità**, **dolore**, **temperatura**, **elettroliti**.\n\nSpesso correggendo la causa l'aritmia sparisce."
     },
     {
      "t": "tf",
      "q": "Una tachicardia durante la chirurgia può essere dovuta a un'anestesia troppo leggera.",
      "a": true,
      "why": "Il dolore e il risveglio parziale aumentano la frequenza."
     },
     {
      "t": "match",
      "q": "Abbina l'aritmia alla causa tipica",
      "p": [
       [
        "Bradicardia",
        "Oppioidi e alfa-2, vago, ipotermia"
       ],
       [
        "Blocco AV di 2° grado",
        "Alfa-2 agonisti"
       ],
       [
        "Tachicardia sinusale",
        "Dolore o anestesia leggera"
       ],
       [
        "Tachicardia ventricolare",
        "Ipossia, torsione gastrica, splenectomia"
       ]
      ]
     }
    ]
   },
   {
    "name": "Anestesia locale e blocchi nervosi",
    "steps": [
     {
      "t": "learn",
      "h": "Perché usarla",
      "b": "Un anestetico locale **blocca il segnale del dolore** prima che arrivi al midollo e al cervello.\n\nRiduce la quantità di anestetico generale e di oppioidi necessari, e dà **analgesia anche dopo** l'operazione."
     },
     {
      "t": "learn",
      "h": "Lidocaina e bupivacaina",
      "b": "**Lidocaina**: agisce **in pochi minuti**, dura circa **1–2 ore**.\n\n**Bupivacaina**: agisce più lentamente ma dura **molte ore**. È **tossica per il cuore** e **non si inietta mai in vena**.\n\nSi calcola sempre la **dose massima** per il peso, sommando tutte le iniezioni."
     },
     {
      "t": "mc",
      "q": "Quale anestetico locale non si deve mai iniettare in vena?",
      "o": [
       "Bupivacaina",
       "Lidocaina",
       "Nessuno dei due"
      ],
      "a": 0,
      "why": "La bupivacaina in vena è molto cardiotossica."
     },
     {
      "t": "learn",
      "h": "Segni di tossicità",
      "b": "Se la dose è troppa o il farmaco finisce in vena:\n\nprima segni **neurologici**: tremori, contrazioni muscolari, **convulsioni**;\n\npoi segni **cardiovascolari**: aritmie, ipotensione, arresto.\n\nIl **gatto** è più sensibile del cane."
     },
     {
      "t": "learn",
      "h": "I blocchi più comuni",
      "b": "**Epidurale**: nello spazio **lombosacrale**, per chirurgie di **arti posteriori**, bacino e addome caudale.\n\n**Blocchi dentali**: infraorbitario, mascellare, mandibolare, mentoniero, per estrazioni.\n\n**Intratesticolare** nella castrazione.\n\n**Infiltrazione** della linea di incisione.\n\nCon l'**ecografo** si fanno blocchi più precisi, come il TAP block per la parete addominale."
     },
     {
      "t": "mc",
      "q": "Quale blocco si usa spesso per un'operazione all'arto posteriore?",
      "o": [
       "Epidurale lombosacrale",
       "Blocco infraorbitario",
       "Blocco mentoniero"
      ],
      "a": 0,
      "why": "L'epidurale lombosacrale copre arti posteriori e bacino."
     },
     {
      "t": "tf",
      "q": "Il gatto è più sensibile del cane alla tossicità degli anestetici locali.",
      "a": true,
      "why": "Per questo nel gatto le dosi massime sono più basse."
     },
     {
      "t": "learn",
      "h": "Prima di iniettare",
      "b": "Si **aspira** sempre prima di iniettare: se entra sangue, l'ago è in un vaso e va riposizionato.\n\nSi inietta **lentamente**."
     },
     {
      "t": "match",
      "q": "Abbina",
      "p": [
       [
        "Lidocaina",
        "Rapida, dura 1–2 ore"
       ],
       [
        "Bupivacaina",
        "Lenta, dura molte ore, mai in vena"
       ],
       [
        "Blocco infraorbitario",
        "Estrazioni dentali"
       ],
       [
        "Convulsioni dopo un blocco",
        "Possibile tossicità"
       ]
      ]
     }
    ]
   },
   {
    "name": "Analgesia multimodale e infusioni",
    "steps": [
     {
      "t": "learn",
      "h": "Il percorso del dolore",
      "b": "Il dolore segue un percorso: **trasduzione** (il recettore nel tessuto lo rileva), **trasmissione** (il nervo lo porta), **modulazione** (nel midollo spinale viene amplificato o ridotto), **percezione** (il cervello lo sente).\n\nOgni classe di farmaci agisce su punti diversi."
     },
     {
      "t": "learn",
      "h": "Multimodale",
      "b": "**Analgesia multimodale** significa combinare farmaci che agiscono in **punti diversi** del percorso: per esempio un anestetico locale, un oppioide, un FANS e la ketamina.\n\nCosì si ottiene più effetto con **dosi più basse** di ciascuno, e quindi **meno effetti collaterali**."
     },
     {
      "t": "match",
      "q": "Abbina il farmaco al punto del percorso del dolore",
      "p": [
       [
        "Anestetico locale",
        "Blocca la trasmissione nel nervo"
       ],
       [
        "FANS",
        "Riduce la trasduzione nel tessuto infiammato"
       ],
       [
        "Ketamina",
        "Modulazione nel midollo spinale"
       ],
       [
        "Oppioide",
        "Modulazione e percezione"
       ]
      ]
     },
     {
      "t": "learn",
      "h": "Prevenire il dolore",
      "b": "Il dolore che non viene trattato \"allena\" il sistema nervoso a sentire di più (**sensibilizzazione**, il fenomeno del \"wind-up\").\n\nPer questo l'analgesia si dà **prima** del dolore: in premedicazione e prima dell'incisione.\n\nLa **ketamina a basse dosi** aiuta a prevenire la sensibilizzazione."
     },
     {
      "t": "tf",
      "q": "È meglio dare l'analgesia solo quando l'animale si sveglia e mostra dolore.",
      "a": false,
      "why": "Prevenire il dolore è più efficace: si dà prima dello stimolo doloroso."
     },
     {
      "t": "learn",
      "h": "Le infusioni",
      "b": "Nelle chirurgie dolorose si usano **infusioni continue** di analgesici: per esempio un **oppioide** come il fentanyl, o nel cane la combinazione **morfina–lidocaina–ketamina** (MLK).\n\nNel **gatto** la lidocaina in infusione durante l'anestesia in genere **si evita**, perché deprime il sistema cardiovascolare."
     },
     {
      "t": "mc",
      "q": "La combinazione MLK in infusione si usa soprattutto…",
      "o": [
       "Nel cane",
       "Nel gatto",
       "In nessuno dei due"
      ],
      "a": 0,
      "why": "Nel gatto la lidocaina in infusione si evita per gli effetti cardiovascolari."
     },
     {
      "t": "learn",
      "h": "Dopo l'intervento",
      "b": "Il **FANS** si dà quando il paziente è **stabile**: pressione buona e idratato.\n\nL'analgesia si **rivaluta regolarmente** con le **scale del dolore** e si adatta, invece di dare dosi fisse a orario senza guardare il paziente."
     },
     {
      "t": "mc",
      "q": "Quando si dà il FANS a un paziente operato?",
      "o": [
       "Durante un'ipotensione",
       "Quando è stabile e ben idratato",
       "Mai"
      ],
      "a": 1,
      "why": "Con ipotensione o disidratazione il FANS rischia di danneggiare i reni."
     }
    ]
   },
   {
    "name": "Il gatto in anestesia",
    "steps": [
     {
      "t": "learn",
      "h": "Più a rischio del cane",
      "b": "Negli studi il rischio di morte legato all'anestesia è **più alto nel gatto** che nel cane.\n\nUna parte importante dei decessi avviene **nel risveglio**, spesso nelle **prime ore** dopo la fine dell'anestesia, quando il monitoraggio si riduce."
     },
     {
      "t": "tf",
      "q": "La maggior parte dei problemi anestetici del gatto avviene solo durante l'induzione.",
      "a": false,
      "why": "Molti decessi avvengono nel risveglio: il monitoraggio deve continuare."
     },
     {
      "t": "learn",
      "h": "Piccolo e delicato",
      "b": "Il gatto è **piccolo**: si raffredda in fretta e va in **sovraccarico** di fluidi facilmente.\n\nI farmaci si calcolano con precisione: con pesi bassi un piccolo errore è una grande percentuale della dose."
     },
     {
      "t": "learn",
      "h": "Vie aeree",
      "b": "Oltre al **laringospasmo** (si spruzza lidocaina sulla laringe prima di intubare):\n\nla **trachea** del gatto si lesiona facilmente. Si evita di gonfiare troppo la cuffia e si **stacca il tubo dal circuito** prima di girare il gatto, così il tubo non ruota nella trachea."
     },
     {
      "t": "mc",
      "q": "Prima di girare un gatto intubato da un fianco all'altro, cosa si fa?",
      "o": [
       "Si stacca il tubo dal circuito",
       "Si gonfia di più la cuffia",
       "Niente di particolare"
      ],
      "a": 0,
      "why": "Se il tubo ruota con la cuffia gonfia può lacerare la trachea."
     },
     {
      "t": "learn",
      "h": "Gli apribocca",
      "b": "Gli **apribocca a molla**, che tengono la bocca spalancata, nel gatto possono **comprimere le arterie** che portano sangue alla retina e al cervello.\n\nSono stati descritti casi di **cecità** dopo procedure dentali. Si evitano o si usano aperture minime e per poco tempo."
     },
     {
      "t": "tf",
      "q": "Gli apribocca a molla possono contribuire alla cecità nel gatto.",
      "a": true,
      "why": "Riducono il flusso di sangue alla retina e al cervello."
     },
     {
      "t": "learn",
      "h": "Gestione gentile",
      "b": "Lo **stress** aumenta le dosi necessarie e i rischi. Aiutano: gabapentin a casa prima della visita, ambiente tranquillo senza cani, asciugamano, trasportino apribile dall'alto."
     },
     {
      "t": "mc",
      "q": "Quando avviene una parte importante dei decessi anestetici nel gatto?",
      "o": [
       "Prima della premedicazione",
       "Nel risveglio, spesso nelle prime ore",
       "Durante la tosatura"
      ],
      "a": 1,
      "why": "Il risveglio è la fase più critica nel gatto."
     }
    ]
   },
   {
    "name": "Il brachicefalo",
    "steps": [
     {
      "t": "learn",
      "h": "Vie aeree strette",
      "b": "Bulldog, carlini, bulldog francesi e simili hanno spesso la **sindrome ostruttiva delle vie aeree dei brachicefali** (BOAS):\n\n**narici strette**, **palato molle lungo**, **sacculi laringei** estroflessi, a volte **trachea piccola**.\n\nRespirano con fatica già da svegli."
     },
     {
      "t": "learn",
      "h": "Rigurgito e stomaco",
      "b": "Molti brachicefali hanno anche **rigurgito** e problemi digestivi. Prima dell'anestesia il veterinario può dare **antiemetici** e **protettori dello stomaco** per ridurre il rischio che il contenuto dello stomaco finisca nei polmoni."
     },
     {
      "t": "learn",
      "h": "Prima dell'induzione",
      "b": "**Preossigenazione**: si fa respirare ossigeno per qualche minuto prima dell'induzione, se il paziente lo tollera.\n\nSi preparano **tubi più piccoli** del previsto (la trachea può essere stretta), laringoscopio e aspiratore.\n\nL'induzione deve essere **rapida** e l'intubazione **veloce**."
     },
     {
      "t": "mc",
      "q": "Perché si preparano tubi più piccoli per un bulldog inglese?",
      "o": [
       "Per risparmiare",
       "Perché la trachea può essere più stretta del previsto",
       "Perché il collo è corto"
      ],
      "a": 1,
      "why": "Nei brachicefali la trachea ipoplastica è frequente."
     },
     {
      "t": "tf",
      "q": "La preossigenazione prima dell'induzione aiuta a guadagnare tempo se l'intubazione è difficile.",
      "a": true,
      "why": "I polmoni pieni di ossigeno danno più minuti prima che la saturazione scenda."
     },
     {
      "t": "learn",
      "h": "Il risveglio",
      "b": "Il tubo si toglie **tardi**, quando il cane è ben sveglio.\n\nDopo: posizione **sul petto**, testa **un po' sollevata e distesa**, lingua tirata fuori se serve, ossigeno disponibile e **sorveglianza continua** per ore.\n\nSi tiene pronto il materiale per **reintubare**."
     },
     {
      "t": "learn",
      "h": "Attenzione alle sedazioni",
      "b": "Una sedazione profonda **senza tubo** in un brachicefalo può far collassare le vie aeree. Spesso è più sicura un'anestesia breve **con intubazione**."
     },
     {
      "t": "mc",
      "q": "Dopo l'estubazione, un carlino russa forte e le mucose diventano grigiastre. Cosa si fa?",
      "o": [
       "Si aspetta",
       "Ossigeno, posizione corretta, si valuta subito la reintubazione",
       "Gli si dà da mangiare"
      ],
      "a": 1,
      "why": "È un'ostruzione delle vie aeree: serve intervenire subito."
     },
     {
      "t": "match",
      "q": "Abbina la parte della BOAS",
      "p": [
       [
        "Narici",
        "Strette"
       ],
       [
        "Palato molle",
        "Troppo lungo"
       ],
       [
        "Sacculi laringei",
        "Estroflessi"
       ],
       [
        "Trachea",
        "A volte troppo piccola"
       ]
      ]
     }
    ]
   },
   {
    "name": "Anziani e cardiopatici",
    "steps": [
     {
      "t": "learn",
      "h": "Meno riserve",
      "b": "L'anziano non è \"malato\" solo per l'età, ma ha **meno riserve**: cuore, reni e fegato reagiscono meno bene agli stress.\n\nPrima dell'anestesia si fa una visita accurata, **esami del sangue e delle urine**, la **pressione** e, se c'è un soffio, spesso un'**ecocardiografia**."
     },
     {
      "t": "learn",
      "h": "Dosi",
      "b": "Negli anziani spesso servono **dosi più basse**, date **piano** e \"a effetto\": si inietta un po' alla volta finché si ottiene l'effetto voluto.\n\nIl risveglio può essere più lungo."
     },
     {
      "t": "mc",
      "q": "Come si danno spesso i farmaci di induzione in un paziente anziano?",
      "o": [
       "Tutta la dose in un colpo",
       "Lentamente, a effetto",
       "Doppia dose"
      ],
      "a": 1,
      "why": "Gli anziani possono aver bisogno di meno farmaco: si titola a effetto."
     },
     {
      "t": "learn",
      "h": "I reni",
      "b": "Nei pazienti con **malattia renale** l'obiettivo principale è mantenere una buona **pressione** durante tutta l'anestesia, perché l'ipotensione riduce il sangue che arriva ai reni.\n\nI FANS si valutano con molta cautela."
     },
     {
      "t": "learn",
      "h": "Cane con valvola mitrale",
      "b": "Nella malattia della mitrale si cerca di mantenere una **frequenza normale** e di **non chiudere troppo i vasi**, così più sangue va avanti e meno torna indietro attraverso la valvola.\n\nPer questo spesso si evitano **dosi alte di alfa-2 agonisti**, che aumentano la resistenza dei vasi."
     },
     {
      "t": "learn",
      "h": "Gatto con cardiomiopatia ipertrofica",
      "b": "Il cuore ha pareti spesse e si riempie male: una frequenza troppo **alta** peggiora il riempimento.\n\nSi evitano i farmaci che **aumentano molto la frequenza**, come la **ketamina** in molti protocolli, e si sta attenti ai **fluidi**, perché il gatto cardiopatico va in edema facilmente."
     },
     {
      "t": "mc",
      "q": "Nel gatto con cardiomiopatia ipertrofica, cosa si cerca di evitare?",
      "o": [
       "Una frequenza cardiaca troppo alta",
       "Una frequenza normale",
       "Il monitoraggio"
      ],
      "a": 0,
      "why": "Con la tachicardia il cuore ispessito si riempie ancora meno."
     },
     {
      "t": "tf",
      "q": "In un cane con malattia renale l'obiettivo principale in anestesia è mantenere una buona pressione arteriosa.",
      "a": true,
      "why": "L'ipotensione riduce il flusso ai reni e può peggiorare la malattia."
     },
     {
      "t": "match",
      "q": "Abbina il paziente all'attenzione principale",
      "p": [
       [
        "Malattia renale",
        "Evitare l'ipotensione"
       ],
       [
        "Malattia mitralica",
        "Frequenza normale, non chiudere troppo i vasi"
       ],
       [
        "Cardiomiopatia ipertrofica felina",
        "Evitare la tachicardia e i troppi fluidi"
       ],
       [
        "Anziano",
        "Dosi basse, a effetto"
       ]
      ]
     }
    ]
   },
   {
    "name": "Cuccioli e cesareo",
    "steps": [
     {
      "t": "learn",
      "h": "Il paziente pediatrico",
      "b": "Sotto le **12 settimane** circa:\n\n**digiuno breve** (rischio di ipoglicemia),\n\nsi raffreddano molto in fretta,\n\nfegato e reni ancora **immaturi**: alcuni farmaci durano di più,\n\nla gittata del cuore dipende soprattutto dalla **frequenza**: una **bradicardia** abbassa subito la pressione."
     },
     {
      "t": "mc",
      "q": "Perché la bradicardia è particolarmente pericolosa in un cucciolo anestetizzato?",
      "o": [
       "Perché la sua gittata dipende molto dalla frequenza",
       "Perché i cuccioli non hanno il vago",
       "Non è pericolosa"
      ],
      "a": 0,
      "why": "Nel cucciolo il cuore aumenta poco la forza: la pressione dipende dalla frequenza."
     },
     {
      "t": "learn",
      "h": "Il cesareo: due pazienti",
      "b": "Nel taglio cesareo si anestetizzano **la madre e i cuccioli**: quasi tutti i farmaci **passano la placenta**.\n\nSi scelgono farmaci **rapidi** e, quando possibile, **reversibili**. Si prepara tutto **prima** dell'induzione (anche la tosatura e la disinfezione) per ridurre il tempo tra induzione ed estrazione dei cuccioli."
     },
     {
      "t": "learn",
      "h": "Farmaci nel cesareo",
      "b": "Per l'induzione si usano spesso **propofol** o **alfaxalone**.\n\nUn **blocco locale** della linea di incisione riduce il dolore e la quantità di anestetico.\n\nGli **alfa-2 agonisti** si evitano prima dell'estrazione dei cuccioli; gli **oppioidi** più forti spesso si danno **dopo** che i cuccioli sono usciti."
     },
     {
      "t": "tf",
      "q": "Prima di indurre l'anestesia per un cesareo si prepara già tutto, compresa la disinfezione dell'addome.",
      "a": true,
      "why": "Meno tempo passa tra induzione ed estrazione, meno anestetico arriva ai cuccioli."
     },
     {
      "t": "learn",
      "h": "Rianimare i neonati",
      "b": "Appena estratto: si **liberano bocca e naso** dalle membrane e dai liquidi, si **asciuga e strofina** il neonato per stimolare il respiro, lo si tiene **al caldo**.\n\nSe la madre ha ricevuto **oppioidi**, il veterinario può dare al neonato una piccola dose di **naloxone** (anche sotto la lingua) per invertirne l'effetto."
     },
     {
      "t": "mc",
      "q": "Un cucciolo appena nato dal cesareo respira poco; la madre ha ricevuto un oppioide. Cosa può usare il veterinario?",
      "o": [
       "Naloxone",
       "Atropina in dose da adulto",
       "Furosemide"
      ],
      "a": 0,
      "why": "Il naloxone inverte l'effetto dell'oppioide passato attraverso la placenta."
     },
     {
      "t": "learn",
      "h": "Dopo",
      "b": "La madre deve essere **sveglia** e attenta il prima possibile per accudire i cuccioli. I cuccioli si attaccano al **colostro** appena la madre è stabile, sotto sorveglianza."
     },
     {
      "t": "match",
      "q": "Abbina",
      "p": [
       [
        "Cucciolo sotto 12 settimane",
        "Digiuno breve, rischio di ipoglicemia"
       ],
       [
        "Cesareo",
        "Farmaci rapidi e reversibili"
       ],
       [
        "Neonato depresso da oppioidi",
        "Naloxone"
       ],
       [
        "Neonato appena estratto",
        "Liberare vie aeree, asciugare, scaldare"
       ]
      ]
     }
    ]
   },
   {
    "name": "Emogas di base",
    "steps": [
     {
      "t": "learn",
      "h": "Cosa misura",
      "b": "L'**emogasanalisi** misura nel sangue:\n\n**pH**: acido o basico. Normale circa **7,35–7,45**.\n\n**PaCO2** (o PvCO2): quanta CO2, dipende dalla **ventilazione**.\n\n**PaO2**: quanto ossigeno, solo su sangue **arterioso**.\n\n**Bicarbonato (HCO3)** e **lattato**."
     },
     {
      "t": "learn",
      "h": "Acidosi e alcalosi",
      "b": "**Acidosi respiratoria**: CO2 **alta** perché il paziente respira poco (ipoventilazione, anestesia profonda).\n\n**Acidosi metabolica**: bicarbonato **basso**. Cause: **lattato** alto, chetoacidosi, malattia renale.\n\n**Alcalosi metabolica**: bicarbonato **alto**, per esempio dopo **vomito** di succo gastrico, che porta via acido."
     },
     {
      "t": "mc",
      "q": "pH 7,22 e PaCO2 65 mmHg in un paziente anestetizzato. Cosa c'è?",
      "o": [
       "Acidosi respiratoria da ipoventilazione",
       "Alcalosi metabolica",
       "Valori normali"
      ],
      "a": 0,
      "why": "pH basso con CO2 alta: acidosi respiratoria."
     },
     {
      "t": "learn",
      "h": "Il lattato",
      "b": "Il lattato sale quando i tessuti ricevono **poco ossigeno**, per esempio nello **shock**.\n\nValori sopra circa **2–2,5 mmol/L** indicano un problema; la cosa più utile è vedere se **scende** con la terapia."
     },
     {
      "t": "learn",
      "h": "L'ossigeno",
      "b": "In aria ambiente una PaO2 normale è circa **80–100 mmHg**. Sotto **60 mmHg** c'è un'**ipossiemia grave**.\n\nCon **ossigeno al 100%** in anestesia la PaO2 dovrebbe essere molto più alta: come regola veloce, circa **5 volte la percentuale di ossigeno inspirata** (quindi circa 500 mmHg)."
     },
     {
      "t": "mc",
      "q": "Un paziente in anestesia con ossigeno al 100% ha PaO2 di 120 mmHg. Cosa pensi?",
      "o": [
       "Perfetto",
       "È molto più bassa dell'atteso: i polmoni non scambiano bene",
       "È troppo alta"
      ],
      "a": 1,
      "why": "Con il 100% di ossigeno ci si aspetterebbe circa 500 mmHg."
     },
     {
      "t": "tf",
      "q": "Il vomito ripetuto di succo gastrico può causare alcalosi metabolica.",
      "a": true,
      "why": "Con il vomito si perde acido cloridrico e il bicarbonato sale."
     },
     {
      "t": "learn",
      "h": "Sangue venoso o arterioso?",
      "b": "Per **pH**, **CO2**, **bicarbonato** e **lattato** va bene anche il sangue **venoso**, più facile da prelevare.\n\nPer valutare l'**ossigenazione** serve il sangue **arterioso**."
     },
     {
      "t": "match",
      "q": "Abbina il quadro alla causa",
      "p": [
       [
        "CO2 alta, pH basso",
        "Ipoventilazione"
       ],
       [
        "Bicarbonato basso, lattato alto",
        "Shock"
       ],
       [
        "Bicarbonato alto dopo vomito",
        "Perdita di acido gastrico"
       ],
       [
        "PaO2 sotto 60 in aria",
        "Ipossiemia grave"
       ]
      ]
     }
    ]
   },
   {
    "name": "Arresto cardiaco: la rianimazione",
    "steps": [
     {
      "t": "learn",
      "h": "Riconoscerlo",
      "b": "Paziente **che non risponde**, **non respira** (o fa solo boccheggi), **senza polso**. Sul capnografo la curva crolla.\n\nNon si perde tempo a cercare il polso più di qualche secondo: se il dubbio c'è, **si inizia la rianimazione**. Le linee guida veterinarie sono quelle del progetto **RECOVER**."
     },
     {
      "t": "learn",
      "h": "Le compressioni",
      "b": "Si comprime il torace **100–120 volte al minuto**, schiacciando di **un terzo–metà** della larghezza del torace, e si lascia **riespandere** del tutto tra una compressione e l'altra.\n\nSi fanno **cicli di 2 minuti** senza interruzioni, poi si **cambia chi comprime**, perché ci si stanca e le compressioni peggiorano."
     },
     {
      "t": "mc",
      "q": "A che ritmo si fanno le compressioni toraciche?",
      "o": [
       "30–40 al minuto",
       "100–120 al minuto",
       "200 al minuto"
      ],
      "a": 1,
      "why": "RECOVER raccomanda 100–120 compressioni al minuto."
     },
     {
      "t": "learn",
      "h": "Dove comprimere",
      "b": "Il paziente è **sdraiato sul fianco**:\n\n**cani grandi con torace rotondo** (labrador): nel punto **più largo** del torace;\n\n**cani con torace stretto e profondo** (levrieri): **direttamente sopra il cuore**;\n\n**gatti e cani piccoli**: sopra il cuore, anche con **una mano** che avvolge il torace.\n\nNei cani con torace **piatto** (bulldog) si può comprimere sullo **sterno**, con il cane sdraiato sulla schiena."
     },
     {
      "t": "learn",
      "h": "La ventilazione",
      "b": "Se il paziente è **intubato**: **10 respiri al minuto**, **senza fermare** le compressioni.\n\nSe non si può intubare: **30 compressioni e 2 respiri** bocca-naso, tenendo la bocca chiusa.\n\nNon si iperventila: troppi respiri riducono il ritorno del sangue al cuore."
     },
     {
      "t": "tf",
      "q": "In un cane intubato si interrompono le compressioni ogni volta che si dà un respiro.",
      "a": false,
      "why": "Con il paziente intubato si ventila 10 volte al minuto mentre le compressioni continuano."
     },
     {
      "t": "learn",
      "h": "Monitor, farmaci e defibrillazione",
      "b": "Ogni 2 minuti, al cambio, si guarda **brevemente l'ECG**.\n\n**Fibrillazione ventricolare** o tachicardia ventricolare senza polso: si **defibrilla**.\n\nPer gli altri ritmi di arresto si usano **adrenalina**, ripetuta più o meno **ogni due cicli**, e in alcuni casi **atropina**.\n\nSe ci sono farmaci da invertire (oppioidi, alfa-2), si danno gli **antagonisti**."
     },
     {
      "t": "learn",
      "h": "Il capnografo nella RCP",
      "b": "L'EtCO2 mostra se le compressioni fanno **circolare il sangue**: più è alta, migliori sono le compressioni.\n\nSe il cuore riparte, l'EtCO2 **sale bruscamente**: è uno dei primi segni di ritorno della circolazione."
     },
     {
      "t": "mc",
      "q": "Durante la rianimazione l'EtCO2 passa di colpo da 15 a 40 mmHg. Cosa può significare?",
      "o": [
       "Il cuore è ripartito",
       "Il capnografo è rotto",
       "Le compressioni sono peggiorate"
      ],
      "a": 0,
      "why": "Un aumento brusco dell'EtCO2 è un segno precoce di ritorno della circolazione spontanea."
     },
     {
      "t": "match",
      "q": "Abbina",
      "p": [
       [
        "Compressioni",
        "100–120 al minuto, cicli di 2 minuti"
       ],
       [
        "Paziente intubato",
        "10 respiri al minuto senza fermarsi"
       ],
       [
        "Fibrillazione ventricolare",
        "Defibrillazione"
       ],
       [
        "Torace rotondo di un labrador",
        "Comprimere nel punto più largo"
       ]
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "diagnosi",
  "name": "Diagnosi al volo",
  "color": "#e06a00",
  "description": "Arriva un paziente con certi sintomi: cosa potrebbe essere? Casi clinici di cani e gatti.",
  "sources": [
   {
    "label": "Manuale MSD Veterinario – Emergency medicine",
    "url": "https://www.msdvetmanual.com/emergency-medicine-and-critical-care"
   },
   {
    "label": "IVETF – International Veterinary Epilepsy Task Force",
    "url": "https://www.ivetf.org/"
   },
   {
    "label": "Manuale MSD Veterinario – Nervous system / Endocrine system",
    "url": "https://www.msdvetmanual.com/"
   },
   {
    "label": "IRIS – Staging of CKD (2023)",
    "url": "http://www.iris-kidney.com/guidelines/staging.html"
   },
   {
    "label": "LeishVet – Linee guida sulla leishmaniosi",
    "url": "https://www.leishvet.org/"
   },
   {
    "label": "ABCD – European Advisory Board on Cat Diseases (FIV, FeLV, FIP)",
    "url": "https://www.abcdcatsvets.org/"
   }
  ],
  "lessons": [
   {
    "name": "Emergenze addominali",
    "steps": [
     {
      "t": "learn",
      "h": "Torsione gastrica (GDV)",
      "b": "Tipica dei **cani di grossa taglia a torace profondo** (Alano, Pastore tedesco).\n\nSegni: **conati senza vomito**, addome gonfio, salivazione, agitazione, poi shock.\n\nLa lastra laterale destra mostra lo stomaco diviso in compartimenti (**\"doppia bolla\"**). È un'emergenza chirurgica.",
      "link": {
       "label": "Guarda una lastra di GDV (Manuale MSD)",
       "url": "https://www.msdvetmanual.com/multimedia/image/gastric-dilation-and-volvulus-abdominal-radiograph-right-lateral-view-dog"
      }
     },
     {
      "t": "mc",
      "q": "Alano di 6 anni, prova a vomitare ma non esce niente, addome gonfio e duro. Prima ipotesi?",
      "o": [
       "Gastrite",
       "Torsione gastrica (GDV)",
       "Pancreatite",
       "Indigestione"
      ],
      "a": 1,
      "why": "Grossa taglia, torace profondo, conati improduttivi e addome disteso: quadro classico di GDV."
     },
     {
      "t": "learn",
      "h": "Piometra",
      "b": "Infezione dell'utero piena di pus in una **femmina non sterilizzata**, di solito **qualche settimana dopo il calore**.\n\nSegni: beve e urina tanto, apatia, a volte febbre e vomito. **Aperta**: c'è scolo vaginale. **Chiusa**: niente scolo, ed è più pericolosa.\n\nSi conferma con l'**ecografia**. Il trattamento di solito è chirurgico (ovarioisterectomia)."
     },
     {
      "t": "mc",
      "q": "Cagna di 9 anni non sterilizzata, calore un mese fa, beve tantissimo, abbattuta. Cosa sospetti?",
      "o": [
       "Piometra",
       "Torsione gastrica",
       "Corpo estraneo",
       "Gravidanza normale"
      ],
      "a": 0,
      "why": "Femmina intera dopo il calore con poliuria e polidipsia: la piometra va esclusa subito."
     },
     {
      "t": "tf",
      "q": "Nella piometra chiusa si vede sempre lo scolo vaginale.",
      "a": false,
      "why": "Nella forma chiusa la cervice è chiusa e il pus resta dentro: per questo è più pericolosa."
     },
     {
      "t": "learn",
      "h": "Ostruzione uretrale nel gatto maschio",
      "b": "Il gatto va spesso nella lettiera, **spinge ma esce poco o niente**, si lecca i genitali, miagola.\n\nLa vescica è **grande e dura**. Dopo poche ore il **potassio sale** e il cuore rallenta: è un'emergenza."
     },
     {
      "t": "mc",
      "q": "Gatto maschio, da ieri va in lettiera ogni 10 minuti ma non urina. Vescica grande e dura. Cosa sospetti?",
      "o": [
       "Cistite semplice, si aspetta",
       "Ostruzione uretrale: emergenza",
       "Stitichezza"
      ],
      "a": 1,
      "why": "Vescica piena e dura con sforzi inutili in un maschio è un'ostruzione fino a prova contraria."
     },
     {
      "t": "match",
      "q": "Abbina il paziente al sospetto",
      "p": [
       [
        "Alano con conati a vuoto",
        "GDV"
       ],
       [
        "Cagna intera dopo il calore, beve tanto",
        "Piometra"
       ],
       [
        "Gatto maschio che non urina",
        "Ostruzione uretrale"
       ],
       [
        "Gatto con un filo sotto la lingua che vomita",
        "Corpo estraneo lineare"
       ]
      ]
     }
    ]
   },
   {
    "name": "Torace e respiro",
    "steps": [
     {
      "t": "learn",
      "h": "Versamento pleurico",
      "b": "Liquido tra polmoni e parete del torace. L'animale respira **veloce e superficiale**.\n\nAll'auscultazione i suoni sono **ovattati in basso** (il liquido va giù). Si conferma con ecografia o lastra e si toglie con la **toracocentesi**."
     },
     {
      "t": "learn",
      "h": "Pneumotorace",
      "b": "Aria nel torace, spesso dopo un **trauma** (investimento).\n\nSuoni polmonari **ridotti in alto** (l'aria sale). Anche qui la toracocentesi può salvare la vita."
     },
     {
      "t": "mc",
      "q": "Cane investito, respiro difficile, suoni polmonari ridotti nella parte alta del torace. Sospetto?",
      "o": [
       "Pneumotorace",
       "Asma",
       "Polmonite",
       "Versamento pleurico"
      ],
      "a": 0,
      "why": "Trauma più suoni ridotti dorsalmente: l'aria si raccoglie in alto."
     },
     {
      "t": "match",
      "q": "Dove sono ridotti i suoni?",
      "p": [
       [
        "Versamento pleurico",
        "In basso (ventrale)"
       ],
       [
        "Pneumotorace",
        "In alto (dorsale)"
       ]
      ]
     },
     {
      "t": "learn",
      "h": "Tromboembolismo aortico nel gatto",
      "b": "Un trombo, spesso da una **cardiomiopatia**, blocca l'aorta dove si divide verso le zampe posteriori.\n\nSegni (le \"5 P\"): **paralisi** improvvisa delle posteriori, **dolore** forte, zampe **fredde** e cuscinetti pallidi, **polsi femorali assenti**."
     },
     {
      "t": "mc",
      "q": "Gatto che urla, all'improvviso non muove le zampe dietro, fredde, senza polso femorale. Sospetto?",
      "o": [
       "Frattura del bacino",
       "Tromboembolismo aortico",
       "Ernia del disco"
      ],
      "a": 1,
      "why": "Paralisi acuta con zampe fredde e senza polso è il quadro tipico del tromboembolismo."
     },
     {
      "t": "learn",
      "h": "Rodenticidi anticoagulanti",
      "b": "Bloccano la vitamina K e quindi la coagulazione. I sintomi compaiono **dopo 3–5 giorni**: emorragie, lividi, respiro difficile per sangue nel torace.\n\nL'antidoto è la **vitamina K1**."
     },
     {
      "t": "tf",
      "q": "Dopo aver mangiato un rodenticida anticoagulante il cane sanguina subito, nel giro di pochi minuti.",
      "a": false,
      "why": "L'effetto arriva dopo alcuni giorni, quando finiscono i fattori della coagulazione già presenti."
     }
    ]
   },
   {
    "name": "Neurologia",
    "steps": [
     {
      "t": "learn",
      "h": "Convulsioni",
      "b": "L'**epilessia idiopatica** nel cane inizia di solito tra **6 mesi e 6 anni**.\n\nSe le crisi iniziano prima o dopo, si cercano di più altre cause: **ipoglicemia**, **tossici**, malattie del **fegato** (es. shunt portosistemico), tumori cerebrali."
     },
     {
      "t": "learn",
      "h": "Stato epilettico",
      "b": "Una crisi che dura **più di 5 minuti**, oppure più crisi una dopo l'altra **senza riprendersi** tra una e l'altra, è uno **stato epilettico**.\n\nÈ un'**emergenza**: le crisi lunghe fanno salire la temperatura e danneggiano il cervello."
     },
     {
      "t": "mc",
      "q": "Un cane ha una crisi che dura da 7 minuti. Cosa si fa?",
      "o": [
       "Si aspetta che passi",
       "È uno stato epilettico: emergenza",
       "Gli si dà da mangiare"
      ],
      "a": 1,
      "why": "Oltre i 5 minuti si parla di stato epilettico e va trattato subito."
     },
     {
      "t": "learn",
      "h": "Ernia del disco",
      "b": "Tipica delle razze **condrodistrofiche** (bassotto, bulldog francese, Shih Tzu).\n\nSegni: **dolore alla schiena**, schiena curva, difficoltà o incapacità a muovere le zampe posteriori.\n\nSi controlla la **sensibilità dolorifica profonda**: se manca, la prognosi peggiora ed è urgente."
     },
     {
      "t": "mc",
      "q": "Bassotto di 5 anni, urla se lo prendi in braccio e trascina le zampe dietro. Sospetto?",
      "o": [
       "Ernia del disco",
       "Otite",
       "Displasia dell'anca"
      ],
      "a": 0,
      "why": "Razza condrodistrofica, dolore alla schiena e paresi posteriore: quadro tipico."
     },
     {
      "t": "learn",
      "h": "Testa inclinata",
      "b": "Testa piegata da un lato, equilibrio perso, occhi che si muovono a scatti (**nistagmo**): è una **sindrome vestibolare**.\n\nNel **cane anziano** è spesso **idiopatica** e migliora da sola in giorni o settimane. Altre cause sono l'**otite media o interna** e, più raramente, problemi nel cervello."
     },
     {
      "t": "match",
      "q": "Abbina il segno al problema",
      "p": [
       [
        "Crisi di oltre 5 minuti",
        "Stato epilettico"
       ],
       [
        "Bassotto con dolore alla schiena",
        "Ernia del disco"
       ],
       [
        "Testa inclinata e nistagmo",
        "Sindrome vestibolare"
       ]
      ]
     }
    ]
   },
   {
    "name": "Ormoni e metabolismo",
    "steps": [
     {
      "t": "learn",
      "h": "Chetoacidosi diabetica",
      "b": "Un animale **diabetico** beve e urina molto. Se il diabete non è controllato può arrivare alla **chetoacidosi**: vomito, abbattimento, disidratazione, a volte **alito che sa di acetone**.\n\nÈ un'**emergenza**."
     },
     {
      "t": "mc",
      "q": "Gatto diabetico, da due giorni vomita, non mangia ed è molto abbattuto. Cosa sospetti?",
      "o": [
       "Chetoacidosi diabetica",
       "Ipertiroidismo",
       "Tutto normale"
      ],
      "a": 0,
      "why": "Un diabetico che peggiora con vomito e abbattimento fa pensare alla chetoacidosi."
     },
     {
      "t": "learn",
      "h": "Morbo di Addison",
      "b": "È l'**ipoadrenocorticismo**: le surrenali non producono abbastanza ormoni. Colpisce soprattutto **cani giovani o di mezza età**, più spesso femmine.\n\nSintomi vaghi che **vanno e vengono** (vomito, debolezza). Nella **crisi** c'è shock con **bradicardia**, causata dal **potassio alto**. Agli esami il rapporto sodio/potassio è basso."
     },
     {
      "t": "tf",
      "q": "Nella crisi di Addison il cane in shock ha spesso la frequenza cardiaca bassa.",
      "a": true,
      "why": "Il potassio alto rallenta il cuore: uno shock con bradicardia è un indizio importante."
     },
     {
      "t": "learn",
      "h": "Ipoglicemia",
      "b": "Zucchero basso nel sangue: **tremori, debolezza, disorientamento, convulsioni**.\n\nCause: **cuccioli di razza toy** che saltano i pasti, **troppa insulina** in un diabetico, **xilitolo**, tumori del pancreas (**insulinoma**).\n\nSe l'animale è cosciente, come primo aiuto si può strofinare un po' di sciroppo zuccherato sulle **gengive**, poi subito dal veterinario."
     },
     {
      "t": "learn",
      "h": "Ipertiroidismo nel gatto",
      "b": "Tipico del **gatto anziano**: **dimagrisce pur mangiando tantissimo**, è agitato, beve di più, ha il cuore veloce.\n\nSi conferma misurando l'ormone tiroideo (T4) nel sangue."
     },
     {
      "t": "match",
      "q": "Abbina il paziente al sospetto",
      "p": [
       [
        "Gatto anziano che mangia tanto e dimagrisce",
        "Ipertiroidismo"
       ],
       [
        "Cane giovane in shock con bradicardia",
        "Addison"
       ],
       [
        "Chihuahua cucciolo che trema e barcolla",
        "Ipoglicemia"
       ],
       [
        "Diabetico che vomita, alito di acetone",
        "Chetoacidosi"
       ]
      ]
     }
    ]
   },
   {
    "name": "Caldo e traumi",
    "steps": [
     {
      "t": "learn",
      "h": "Colpo di calore",
      "b": "Succede in **auto chiusa**, con **esercizio** al caldo, e molto più facilmente nei **brachicefali** e negli obesi.\n\nSegni: respiro affannoso, salivazione, debolezza, collasso. La temperatura spesso supera i **41 °C**."
     },
     {
      "t": "learn",
      "h": "Come raffreddarlo",
      "b": "Si bagna con acqua **fresca, non ghiacciata**, e si fa aria con un ventilatore.\n\nSi **smette di raffreddare a circa 39,5 °C**, per non andare in ipotermia. Poi **subito dal veterinario**: il colpo di calore può danneggiare reni e coagulazione anche ore dopo."
     },
     {
      "t": "mc",
      "q": "Perché non si usa acqua ghiacciata nel colpo di calore?",
      "o": [
       "Perché costa di più",
       "Perché stringe i vasi della pelle e rallenta la dispersione del calore",
       "Perché non serve raffreddarlo"
      ],
      "a": 1,
      "why": "Il ghiaccio fa chiudere i vasi superficiali e il calore esce meno."
     },
     {
      "t": "learn",
      "h": "Shock",
      "b": "Nel **cane** in shock: cuore **veloce**, mucose **pallide**, TRC lungo, polso **debole**, zampe fredde.\n\nIl **gatto** è diverso: in shock ha spesso **bradicardia, ipotermia e ipotensione** insieme."
     },
     {
      "t": "tf",
      "q": "Un gatto in shock ha sempre la frequenza cardiaca alta, come il cane.",
      "a": false,
      "why": "Nel gatto lo shock si presenta spesso con bradicardia e ipotermia."
     },
     {
      "t": "learn",
      "h": "Dopo un trauma: l'ordine ABC",
      "b": "Prima le **vie aeree** (A, airway), poi il **respiro** (B, breathing), poi la **circolazione** (C, circulation).\n\nUn'emorragia esterna si ferma con la **compressione diretta**. Un gatto **caduto dall'alto** ha spesso traumi al **torace**, alla **mandibola** e al palato."
     },
     {
      "t": "match",
      "q": "Abbina la lettera al passaggio",
      "p": [
       [
        "A",
        "Vie aeree"
       ],
       [
        "B",
        "Respiro"
       ],
       [
        "C",
        "Circolazione"
       ]
      ]
     }
    ]
   },
   {
    "name": "Vomito e diarrea acuti, parvovirosi",
    "steps": [
     {
      "t": "learn",
      "h": "Quando preoccuparsi",
      "b": "Molte gastroenteriti passano in pochi giorni. Sono **campanelli d'allarme**:\n\nvomito **ripetuto** o con **sangue**, animale **abbattuto**, **dolore** addominale, **disidratazione**, **cucciolo non vaccinato**, sospetto di aver ingerito un **oggetto**."
     },
     {
      "t": "learn",
      "h": "Intestino tenue o crasso?",
      "b": "**Tenue**: feci **abbondanti**, poche volte al giorno, **dimagrimento**, a volte **feci nere** (sangue digerito).\n\n**Crasso**: **poche feci tante volte**, sforzo (**tenesmo**), **muco** e **sangue rosso vivo**, di solito senza dimagrimento."
     },
     {
      "t": "mc",
      "q": "Cane che va di corpo 8 volte al giorno, poche feci con muco e sangue rosso, si sforza molto. Quale tratto è coinvolto?",
      "o": [
       "Intestino tenue",
       "Intestino crasso",
       "Stomaco"
      ],
      "a": 1,
      "why": "Feci piccole e frequenti con muco, sangue rosso e tenesmo sono tipiche del colon."
     },
     {
      "t": "learn",
      "h": "La parvovirosi",
      "b": "Colpisce soprattutto **cuccioli tra 6 settimane e 6 mesi non vaccinati** (o con vaccinazione incompleta).\n\nSegni: abbattimento, **vomito**, **diarrea con sangue**, molto puzzolente, disidratazione rapida. Agli esami i **globuli bianchi** (neutrofili) sono spesso **bassissimi**."
     },
     {
      "t": "learn",
      "h": "Diagnosi e terapia",
      "b": "Si fa un **test rapido** sulle feci che cerca l'antigene del virus. Attenzione: pochi giorni dopo un **vaccino vivo** il test può risultare debolmente positivo.\n\nNon esiste un farmaco che uccide il virus: la terapia è di **supporto** (fluidi, antiemetici, antibiotici per le infezioni secondarie, nutrizione) e funziona bene se iniziata presto."
     },
     {
      "t": "learn",
      "h": "Un virus durissimo",
      "b": "Il parvovirus resiste nell'ambiente per **mesi**. Molti disinfettanti comuni non lo uccidono: si usa l'**ipoclorito** (candeggina diluita) o altri disinfettanti specifici.\n\nIl cucciolo si tiene in **isolamento**, con camice e guanti dedicati."
     },
     {
      "t": "tf",
      "q": "Il parvovirus muore in pochi giorni nell'ambiente, quindi non serve disinfettare.",
      "a": false,
      "why": "Resiste per mesi: serve un disinfettante efficace e l'isolamento."
     },
     {
      "t": "mc",
      "q": "Cucciolo di 3 mesi non vaccinato, vomito, diarrea emorragica, globuli bianchi molto bassi. Sospetto principale?",
      "o": [
       "Parvovirosi",
       "Indigestione",
       "Allergia alimentare"
      ],
      "a": 0,
      "why": "Età, vaccinazione assente, diarrea emorragica e leucopenia: quadro tipico."
     },
     {
      "t": "learn",
      "h": "Nel gatto",
      "b": "Il gatto ha una malattia molto simile, la **panleucopenia**, causata da un parvovirus felino. Si previene con il vaccino core."
     },
     {
      "t": "match",
      "q": "Abbina il segno al tratto intestinale",
      "p": [
       [
        "Feci nere",
        "Sangue digerito: intestino tenue"
       ],
       [
        "Sangue rosso vivo e muco",
        "Colon"
       ],
       [
        "Feci abbondanti e dimagrimento",
        "Tipico del tenue"
       ],
       [
        "Tenesmo",
        "Sforzo tipico del crasso"
       ]
      ]
     }
    ]
   },
   {
    "name": "Beve e urina tanto: come ragionare",
    "steps": [
     {
      "t": "learn",
      "h": "Prima: è vero?",
      "b": "Il proprietario dice \"beve tanto\". Prima si **misura**: si annota quanta acqua beve in 24 ore.\n\nSi parla di polidipsia quando beve più di circa **100 mL per kg al giorno**."
     },
     {
      "t": "mc",
      "q": "Un cane di 10 kg beve 1,5 litri al giorno. È polidipsia?",
      "o": [
       "Sì, supera 100 mL/kg",
       "No, è normale",
       "Non si può dire"
      ],
      "a": 0,
      "why": "10 kg × 100 mL = 1 litro: 1,5 litri sono di più."
     },
     {
      "t": "learn",
      "h": "Le cause principali",
      "b": "**Diabete mellito**, **malattia renale**, **Cushing** (cane), **ipertiroidismo** (gatto), **piometra**, **ipercalcemia**, malattie del **fegato**, **Addison**, **diabete insipido** (raro).\n\nE non dimenticare i **farmaci**: cortisonici, diuretici, fenobarbitale."
     },
     {
      "t": "tf",
      "q": "Un cane in terapia con prednisolone che beve tanto potrebbe semplicemente avere un effetto del farmaco.",
      "a": true,
      "why": "I cortisonici causano spesso PU/PD."
     },
     {
      "t": "learn",
      "h": "Gli esami nell'ordine",
      "b": "1. **Esame delle urine**: peso specifico, **glucosio**, sedimento, proteine.\n\n2. **Esami del sangue**: glicemia, creatinina, calcio, enzimi epatici.\n\n3. Nel gatto anziano il **T4** (tiroide).\n\n4. In una femmina intera, pensare alla **piometra** (ecografia).\n\n5. Test specifici per Cushing o Addison se il quadro lo suggerisce."
     },
     {
      "t": "mc",
      "q": "Gatto di 13 anni, beve tanto, dimagrisce ma mangia moltissimo. Quale esame aggiungi?",
      "o": [
       "T4 per la tiroide",
       "Test della rogna",
       "Radiografia di una zampa"
      ],
      "a": 0,
      "why": "Il quadro fa pensare all'ipertiroidismo."
     },
     {
      "t": "learn",
      "h": "Glucosio nelle urine",
      "b": "Se c'è **glucosio nelle urine** con **glicemia alta**, il sospetto è il **diabete mellito**.\n\nNel gatto lo stress alza la glicemia, ma di solito non abbastanza a lungo da far comparire glucosio nelle urine: per questo l'esame delle urine aiuta."
     },
     {
      "t": "mc",
      "q": "Cagna di 8 anni non sterilizzata, calore 5 settimane fa, beve tanto. Cosa escludi subito?",
      "o": [
       "Piometra",
       "Otite",
       "Displasia"
      ],
      "a": 0,
      "why": "Femmina intera dopo il calore con PU/PD: la piometra va esclusa subito."
     },
     {
      "t": "match",
      "q": "Abbina il paziente alla causa più probabile",
      "p": [
       [
        "Gatto anziano che mangia tanto e dimagrisce",
        "Ipertiroidismo"
       ],
       [
        "Glucosio nelle urine e glicemia alta",
        "Diabete mellito"
       ],
       [
        "Cane con pancia pendente, pelle sottile e fame",
        "Cushing"
       ],
       [
        "Cagna intera dopo il calore",
        "Piometra"
       ]
      ]
     }
    ]
   },
   {
    "name": "La zoppia",
    "steps": [
     {
      "t": "learn",
      "h": "Età e taglia aiutano",
      "b": "**Cucciolo di razza grande**: problemi della crescita (panosteite, osteocondrosi, displasia di gomito e anca).\n\n**Adulto**: traumi, **rottura del crociato**.\n\n**Anziano**: **artrosi**, ma anche **tumori ossei**.\n\n**Razze piccole**: **lussazione della rotula**."
     },
     {
      "t": "learn",
      "h": "La panosteite",
      "b": "Colpisce cani di **razza grande tra 5 e 18 mesi**. La zoppia **si sposta** da una zampa all'altra nel giro di settimane.\n\nIl cane sente **dolore premendo al centro delle ossa lunghe**. Di solito guarisce da sola con la crescita, con antidolorifici."
     },
     {
      "t": "mc",
      "q": "Pastore tedesco di 8 mesi, zoppica prima davanti a destra, poi dopo qualche settimana dietro a sinistra. Dolore premendo sul centro dell'osso. Sospetto?",
      "o": [
       "Panosteite",
       "Artrosi",
       "Lussazione della rotula"
      ],
      "a": 0,
      "why": "Giovane razza grande con zoppia che si sposta e dolore alla diafisi: tipica panosteite."
     },
     {
      "t": "learn",
      "h": "I forasacchi",
      "b": "Le **spighe** di graminacee (forasacchi) in estate si infilano nella pelle, tra le dita, nelle **orecchie**, nel **naso** e negli occhi.\n\nTra le dita causano gonfiore, leccamento insistente e **zoppia**; possono migrare sotto la pelle e formare fistole."
     },
     {
      "t": "tf",
      "q": "In estate un cane che si lecca molto una zampa gonfia tra le dita può avere un forasacco.",
      "a": true,
      "why": "È una causa frequentissima in Italia nei mesi estivi."
     },
     {
      "t": "learn",
      "h": "Il gatto che zoppica",
      "b": "Una zoppia **improvvisa** con **gonfiore**, **febbre** e un gatto che esce di casa fa pensare a un **ascesso da morso** di un altro gatto.\n\nSpesso si trovano due piccoli fori. Si drena e si medica."
     },
     {
      "t": "mc",
      "q": "Gatto maschio intero che esce, zoppia improvvisa, zampa gonfia e calda, febbre. Sospetto?",
      "o": [
       "Ascesso da morso",
       "Displasia dell'anca",
       "Artrosi"
      ],
      "a": 0,
      "why": "I gatti che litigano si mordono: gli ascessi sono molto frequenti."
     },
     {
      "t": "learn",
      "h": "Quando fare la lastra",
      "b": "La radiografia è indicata quando la zoppia è **grave**, **non migliora** in pochi giorni, c'è un **trauma**, gonfiore osseo o un sospetto di **tumore**.\n\nIn un cane anziano di grossa taglia con zoppia e gonfiore vicino a un'articolazione si fa sempre la lastra."
     },
     {
      "t": "match",
      "q": "Abbina il paziente al sospetto",
      "p": [
       [
        "Razza grande, 8 mesi, zoppia che si sposta",
        "Panosteite"
       ],
       [
        "Barboncino che saltella ogni tanto",
        "Lussazione della rotula"
       ],
       [
        "Labrador di 6 anni, zoppia dopo una corsa",
        "Rottura del crociato"
       ],
       [
        "Gatto che esce, zampa gonfia e febbre",
        "Ascesso da morso"
       ]
      ]
     }
    ]
   },
   {
    "name": "Prurito: come ragionare",
    "steps": [
     {
      "t": "learn",
      "h": "Un ordine preciso",
      "b": "Davanti a un animale con prurito si procede in ordine:\n\n1. **Parassiti**: pulci, acari (rogna, Otodectes).\n\n2. **Infezioni** secondarie: batteri (**piodermite**) e lieviti (**Malassezia**).\n\n3. **Allergia alimentare**: dieta di eliminazione.\n\n4. **Dermatite atopica**: si diagnostica **escludendo** tutto il resto."
     },
     {
      "t": "tf",
      "q": "La dermatite atopica si diagnostica con un unico esame del sangue.",
      "a": false,
      "why": "È una diagnosi di esclusione: si arriva eliminando le altre cause. I test allergici servono per scegliere l'immunoterapia."
     },
     {
      "t": "learn",
      "h": "La dermatite atopica",
      "b": "Inizia di solito tra **6 mesi e 3 anni**. Colpisce **muso**, **orecchie** (otiti ricorrenti), **zampe** (si lecca, il pelo diventa marrone per la saliva), **ascelle**, **inguine** e pancia.\n\nPuò peggiorare in certe stagioni se l'allergia è ai pollini."
     },
     {
      "t": "mc",
      "q": "Cane di 2 anni con otiti ricorrenti, si lecca le zampe (pelo marroncino) e si gratta ascelle e pancia. Nessun parassita. Sospetto?",
      "o": [
       "Dermatite atopica",
       "Rogna sarcoptica",
       "Ipotiroidismo"
      ],
      "a": 0,
      "why": "Età, distribuzione e otiti ricorrenti sono tipiche dell'atopia."
     },
     {
      "t": "learn",
      "h": "Le infezioni secondarie",
      "b": "Il grattarsi rovina la pelle e favorisce **batteri** (pustole, croste, collaretti di forfora) e **lieviti** (pelle grassa, odore rancido, pelle scura).\n\nSi trovano con la **citologia** e vanno trattate: spesso da sole fanno gran parte del prurito."
     },
     {
      "t": "learn",
      "h": "Nel gatto",
      "b": "Il gatto mostra l'allergia in modi particolari:\n\n**alopecia da leccamento** simmetrica (pancia, cosce): il gatto si lecca via il pelo, spesso di nascosto;\n\n**dermatite miliare**: tante piccole croste sulla schiena;\n\nlesioni del **complesso granuloma eosinofilico** (per esempio sul labbro)."
     },
     {
      "t": "mc",
      "q": "Gatta con pancia e cosce senza pelo in modo simmetrico, peli rotti, il proprietario non la vede mai leccarsi. Cosa pensi?",
      "o": [
       "Si lecca di nascosto, spesso per allergia o pulci",
       "È una malattia ormonale sicura",
       "È normale"
      ],
      "a": 0,
      "why": "Molti gatti si leccano quando sono soli: i peli rotti lo confermano."
     },
     {
      "t": "tf",
      "q": "Trattare la piodermite secondaria può ridurre molto il prurito.",
      "a": true,
      "why": "Le infezioni secondarie da sole causano molto prurito."
     },
     {
      "t": "match",
      "q": "Abbina il segno alla causa",
      "p": [
       [
        "Pelo marroncino sulle zampe",
        "Leccamento cronico (saliva)"
       ],
       [
        "Pelle grassa con odore rancido",
        "Lieviti (Malassezia)"
       ],
       [
        "Pustole e collaretti di forfora",
        "Piodermite batterica"
       ],
       [
        "Tante piccole croste sulla schiena del gatto",
        "Dermatite miliare"
       ]
      ]
     }
    ]
   },
   {
    "name": "Occhio rosso: ulcera e glaucoma",
    "steps": [
     {
      "t": "learn",
      "h": "Un occhio rosso non è sempre congiuntivite",
      "b": "Le cause vanno da banali a **emergenze** che fanno perdere la vista in poche ore. Si guarda: **dolore** (occhio socchiuso), **pupilla** (grande o piccola), **cornea** (trasparente o opaca), **secrezione**, e si misurano **pressione** e **lacrime**."
     },
     {
      "t": "learn",
      "h": "Ulcera della cornea",
      "b": "Occhio **chiuso** e lacrimante, molto **dolore**. Si vede con la **fluoresceina**.\n\nUn'ulcera che diventa **gelatinosa** o molle (**\"melting\"**) o profonda è un'**emergenza**: la cornea può perforarsi.\n\nNel **Boxer** e nei cani anziani esistono ulcere superficiali che **non guariscono** (ulcere indolenti) e richiedono trattamenti specifici."
     },
     {
      "t": "learn",
      "h": "Glaucoma",
      "b": "**Pressione dell'occhio alta**. Segni: occhio rosso e doloroso, **pupilla dilatata**, cornea **bluastra** (edema), vista ridotta.\n\nÈ un'**emergenza**: può rendere **cieco** l'occhio in poche ore. Alcune razze sono predisposte al glaucoma primario, come cocker spaniel, basset hound, husky."
     },
     {
      "t": "learn",
      "h": "Uveite",
      "b": "Infiammazione dentro l'occhio. Segni: occhio rosso e dolente, **pupilla piccola**, pressione **bassa**, a volte l'occhio torbido.\n\nSpesso dipende da malattie **sistemiche**: nel gatto FIP, FeLV, FIV, toxoplasma; nel cane per esempio leishmaniosi o ehrlichiosi. Si cerca sempre la causa."
     },
     {
      "t": "mc",
      "q": "Occhio rosso e dolente, pupilla dilatata, cornea azzurrina, pressione 50 mmHg. Diagnosi?",
      "o": [
       "Glaucoma",
       "Uveite",
       "Congiuntivite semplice"
      ],
      "a": 0,
      "why": "Pressione alta con pupilla dilatata ed edema corneale: glaucoma."
     },
     {
      "t": "mc",
      "q": "Gatto con occhio rosso, pupilla molto piccola e pressione bassa. Cosa sospetti?",
      "o": [
       "Uveite, da indagare con malattie sistemiche",
       "Glaucoma",
       "Tutto normale"
      ],
      "a": 0,
      "why": "Pupilla stretta e pressione bassa sono tipiche dell'uveite."
     },
     {
      "t": "learn",
      "h": "Altre cause",
      "b": "**Congiuntivite** nel gatto: spesso da **herpesvirus**, con starnuti.\n\n**Occhio secco** (cheratocongiuntivite secca): secrezione densa, cornea opaca; Schirmer basso.\n\n**Proptosi**: nei **brachicefali** l'occhio può uscire dall'orbita dopo un trauma, anche lieve. Emergenza: si tiene **umido** e si va subito dal veterinario."
     },
     {
      "t": "tf",
      "q": "In un carlino con l'occhio uscito dall'orbita si può aspettare il giorno dopo.",
      "a": false,
      "why": "La proptosi è un'emergenza: l'occhio va tenuto umido e riposizionato al più presto."
     },
     {
      "t": "match",
      "q": "Abbina il quadro",
      "p": [
       [
        "Pressione alta, pupilla grande",
        "Glaucoma"
       ],
       [
        "Pressione bassa, pupilla piccola",
        "Uveite"
       ],
       [
        "Fluoresceina positiva",
        "Ulcera corneale"
       ],
       [
        "Schirmer basso, secrezione densa",
        "Occhio secco"
       ]
      ]
     }
    ]
   },
   {
    "name": "La tosse nel cane",
    "steps": [
     {
      "t": "learn",
      "h": "Tosse dei canili",
      "b": "Infezione respiratoria contagiosa (Bordetella, virus della parainfluenza e altri). Tosse **secca e forte**, spesso con un conato alla fine, comparsa qualche giorno dopo **pensione, asilo, mostre o parchi**.\n\nIl cane di solito **sta bene** e mangia. Guarisce in genere in 1–3 settimane; se compare febbre o abbattimento può essere polmonite."
     },
     {
      "t": "learn",
      "h": "Collasso tracheale",
      "b": "Tipico delle razze **toy** (Yorkshire, Pomerania, chihuahua) di mezza età. Tosse che suona come il **verso di un'oca**, che peggiora con **eccitazione**, **tirare al guinzaglio**, bere.\n\nAiuta usare la **pettorina** invece del collare e controllare il peso."
     },
     {
      "t": "mc",
      "q": "Yorkshire di 9 anni, tosse \"a verso d'oca\" quando è eccitato e tira al guinzaglio. Sospetto?",
      "o": [
       "Collasso tracheale",
       "Tosse dei canili",
       "Polmonite"
      ],
      "a": 0,
      "why": "Razza toy e tosse honking con eccitazione: tipico collasso tracheale."
     },
     {
      "t": "learn",
      "h": "Tosse e cuore",
      "b": "Nei cani con **malattia della mitrale** la tosse può venire dall'**atrio sinistro ingrandito** che preme sui bronchi, oppure dall'**edema polmonare**.\n\nIl segnale più importante dell'edema è la **frequenza respiratoria a riposo alta**, non la tosse in sé."
     },
     {
      "t": "learn",
      "h": "Polmonite ab ingestis",
      "b": "Quando cibo, vomito o liquidi finiscono nei **polmoni**. Succede dopo **vomito**, **rigurgito** (per esempio con **megaesofago**), anestesia, o nei cani con **paralisi laringea**.\n\nSegni: tosse umida, **febbre**, respiro veloce, abbattimento."
     },
     {
      "t": "learn",
      "h": "Il verme del polmone",
      "b": "**Angiostrongylus vasorum**: un verme che il cane prende mangiando **lumache** o chiocciole (o le loro tracce).\n\nCausa tosse, difficoltà respiratoria e, in modo caratteristico, **problemi di coagulazione** (emorragie). Si diagnostica con un test rapido o con l'esame delle feci specifico."
     },
     {
      "t": "mc",
      "q": "Cane giovane che mangia lumache in giardino, tosse e ha piccole emorragie sulle gengive. Sospetto?",
      "o": [
       "Angiostrongylus vasorum",
       "Collasso tracheale",
       "Tosse dei canili"
      ],
      "a": 0,
      "why": "Lumache, tosse e disturbi della coagulazione sono tipici di Angiostrongylus."
     },
     {
      "t": "tf",
      "q": "Un cane con tosse dei canili tipica di solito mangia e resta vivace.",
      "a": true,
      "why": "Nella forma semplice il cane sta bene; febbre e abbattimento fanno pensare a complicazioni."
     },
     {
      "t": "match",
      "q": "Abbina il cane alla causa di tosse",
      "p": [
       [
        "Dopo la pensione, sta bene",
        "Tosse dei canili"
       ],
       [
        "Razza toy, tosse a verso d'oca",
        "Collasso tracheale"
       ],
       [
        "Megaesofago con febbre",
        "Polmonite ab ingestis"
       ],
       [
        "Mangia lumache, emorragie",
        "Angiostrongylus"
       ]
      ]
     }
    ]
   },
   {
    "name": "Il gatto che non mangia",
    "steps": [
     {
      "t": "learn",
      "h": "Non è mai banale",
      "b": "Un gatto che **non mangia per più di 2–3 giorni** va visitato. Nel gatto il digiuno può causare da solo una malattia grave del fegato: la **lipidosi epatica**."
     },
     {
      "t": "learn",
      "h": "La lipidosi epatica",
      "b": "Succede soprattutto nei gatti **in sovrappeso** che smettono di mangiare, per una malattia o anche solo per **stress** (trasloco, nuovo animale, pensione).\n\nIl corpo manda tanto grasso al fegato, che non riesce a smaltirlo. Segni: abbattimento, vomito, **ittero**."
     },
     {
      "t": "mc",
      "q": "Gatto obeso che non mangia da una settimana dopo un trasloco, ora ha le mucose gialle. Sospetto?",
      "o": [
       "Lipidosi epatica",
       "Ipertiroidismo",
       "Otite"
      ],
      "a": 0,
      "why": "Obesità, digiuno prolungato e ittero: quadro classico di lipidosi epatica."
     },
     {
      "t": "learn",
      "h": "La cura: nutrire",
      "b": "La terapia principale è **dare da mangiare**. Spesso si mette un **sondino** (per esempio nell'esofago, dal collo), attraverso cui si dà cibo per settimane, finché il gatto torna a mangiare da solo.\n\nNon si **forza** il gatto a mangiare con la siringa in bocca: può sviluppare un'**avversione** al cibo."
     },
     {
      "t": "tf",
      "q": "Imboccare a forza un gatto anoressico è il modo migliore per nutrirlo.",
      "a": false,
      "why": "Può creare avversione al cibo e rischio di aspirazione: si preferisce il sondino."
     },
     {
      "t": "learn",
      "h": "Cercare la causa",
      "b": "Il gatto smette di mangiare per tanti motivi: **dolore ai denti**, **nausea**, malattia renale, **pancreatite**, corpo estraneo, febbre, stress.\n\nLa lipidosi è spesso la **conseguenza** di un altro problema: bisogna trovarlo e trattarlo."
     },
     {
      "t": "learn",
      "h": "Stimolare l'appetito",
      "b": "Il veterinario può usare **stimolanti dell'appetito**, come la **mirtazapina** (anche in pomata sull'orecchio) o la **capromorelina**, e **antinausea**.\n\nAiutano anche cibo **tiepido** e profumato, ambiente tranquillo, ciotole basse e larghe."
     },
     {
      "t": "mc",
      "q": "Un gatto non mangia per un forte dolore ai denti. La lipidosi in questo caso è…",
      "o": [
       "La causa",
       "La conseguenza del digiuno",
       "Impossibile"
      ],
      "a": 1,
      "why": "Il digiuno causato da un altro problema porta alla lipidosi."
     },
     {
      "t": "match",
      "q": "Abbina",
      "p": [
       [
        "Gatto obeso a digiuno",
        "Rischio di lipidosi epatica"
       ],
       [
        "Sondino esofageo",
        "Nutrire per settimane"
       ],
       [
        "Mirtazapina",
        "Stimolante dell'appetito"
       ],
       [
        "Imboccare a forza",
        "Rischio di avversione al cibo"
       ]
      ]
     }
    ]
   },
   {
    "name": "Ittero",
    "steps": [
     {
      "t": "learn",
      "h": "Cos'è",
      "b": "L'**ittero** è il colore giallo di mucose, pelle e sclera dovuto a troppa **bilirubina**. La bilirubina deriva dalla distruzione dei globuli rossi e viene eliminata dal **fegato** con la **bile**.\n\nIl problema può quindi essere **prima**, **dentro** o **dopo** il fegato."
     },
     {
      "t": "learn",
      "h": "Pre-epatico: emolisi",
      "b": "Si distruggono troppi **globuli rossi**: il fegato non riesce a smaltire tutta la bilirubina.\n\nIndizio chiave: **anemia** importante.\n\nCause: **anemia emolitica immunomediata**, **Babesia**, intossicazione da **cipolla**, nel gatto **Mycoplasma haemofelis**."
     },
     {
      "t": "learn",
      "h": "Epatico",
      "b": "È il **fegato** che non funziona: **epatite**, **lipidosi** nel gatto, **colangite** (infiammazione delle vie biliari, frequente nel gatto), tossici, **leptospirosi**.\n\nDi solito gli **enzimi del fegato** sono alti e non c'è un'anemia grave."
     },
     {
      "t": "learn",
      "h": "Post-epatico: ostruzione",
      "b": "La bile **non riesce a uscire** verso l'intestino.\n\nCause: **pancreatite** che comprime il dotto biliare, **tumori**, **mucocele** della colecisti, calcoli.\n\nL'**ecografia** è l'esame chiave per vederla."
     },
     {
      "t": "mc",
      "q": "Cane con ittero ed ematocrito del 12%, enzimi epatici poco alterati. Da dove viene probabilmente l'ittero?",
      "o": [
       "Pre-epatico (emolisi)",
       "Post-epatico",
       "Non è ittero"
      ],
      "a": 0,
      "why": "Anemia grave con ittero fa pensare alla distruzione dei globuli rossi."
     },
     {
      "t": "learn",
      "h": "Attenzione: leptospirosi",
      "b": "La **leptospirosi** può causare ittero e insufficienza **renale** acuta. È una **zoonosi**: si trasmette con l'**urina**.\n\nSe si sospetta, si usano **guanti** e si evita il contatto con l'urina del paziente."
     },
     {
      "t": "tf",
      "q": "Un cane con sospetta leptospirosi si maneggia con i guanti perché l'urina può contagiare le persone.",
      "a": true,
      "why": "La leptospirosi è una zoonosi trasmessa con l'urina."
     },
     {
      "t": "mc",
      "q": "Quale esame è più utile per vedere un'ostruzione delle vie biliari?",
      "o": [
       "Ecografia addominale",
       "Test di Schirmer",
       "Radiografia della zampa"
      ],
      "a": 0,
      "why": "L'ecografia mostra colecisti, dotti biliari e pancreas."
     },
     {
      "t": "match",
      "q": "Abbina la causa al tipo di ittero",
      "p": [
       [
        "Anemia emolitica immunomediata",
        "Pre-epatico"
       ],
       [
        "Lipidosi epatica del gatto",
        "Epatico"
       ],
       [
        "Mucocele della colecisti",
        "Post-epatico"
       ]
      ]
     }
    ]
   },
   {
    "name": "Anemia",
    "steps": [
     {
      "t": "learn",
      "h": "Come si presenta",
      "b": "**Mucose pallide**, debolezza, stanchezza, **frequenza cardiaca e respiratoria alte**, a volte un **soffio** che dipende dal sangue \"diluito\".\n\nSe l'anemia arriva **lentamente**, l'animale si adatta e può sembrare quasi normale anche con valori molto bassi."
     },
     {
      "t": "learn",
      "h": "Emolisi immunomediata",
      "b": "Il sistema immunitario **distrugge i globuli rossi**. Più frequente nei cani di media età, alcune razze come il **cocker spaniel**.\n\nIndizi: **ittero**, urine scure, **sferociti** allo striscio, **autoagglutinazione** (i globuli rossi si attaccano tra loro su un vetrino con fisiologica).\n\nUna complicazione temuta è la **trombosi**."
     },
     {
      "t": "mc",
      "q": "Mettendo una goccia di sangue con fisiologica su un vetrino vedi grumi rossi che non si separano. Cosa suggerisce?",
      "o": [
       "Autoagglutinazione: anemia immunomediata",
       "Sangue normale",
       "Disidratazione"
      ],
      "a": 0,
      "why": "L'autoagglutinazione indica anticorpi sui globuli rossi."
     },
     {
      "t": "learn",
      "h": "Perdita di sangue",
      "b": "**Acuta**: trauma, rottura di un tumore della **milza** (emangiosarcoma) con sangue in addome, rodenticidi.\n\n**Cronica**: **ulcere** gastrointestinali, tumori intestinali, parassiti come **pulci** o **anchilostomi** nei cuccioli e gattini. Nel tempo si perde ferro e l'anemia diventa da carenza di ferro."
     },
     {
      "t": "learn",
      "h": "Anemie non rigenerative",
      "b": "Il midollo produce poco: **malattia renale cronica** (manca l'eritropoietina), **malattie croniche** e infiammatorie, problemi del midollo, **FeLV** nel gatto."
     },
     {
      "t": "learn",
      "h": "La trasfusione e i gruppi sanguigni",
      "b": "Nel **gatto** ci sono gruppi A, B e AB e i gatti hanno **anticorpi naturali**: un gatto di gruppo B che riceve sangue A può avere una reazione **mortale** anche alla **prima** trasfusione. Si fa sempre la **tipizzazione** (e la prova crociata).\n\nNel **cane** il gruppo principale è il **DEA 1**; la prima trasfusione è più tollerata, ma si tipizza comunque."
     },
     {
      "t": "tf",
      "q": "In un gatto la prima trasfusione non può mai dare reazioni gravi, quindi non serve tipizzare.",
      "a": false,
      "why": "I gatti hanno anticorpi naturali: anche la prima trasfusione incompatibile può essere mortale."
     },
     {
      "t": "mc",
      "q": "Pastore tedesco di 10 anni collassato, mucose pallide, addome gonfio pieno di sangue. Sospetto?",
      "o": [
       "Rottura di un tumore della milza",
       "Anemia da pulci",
       "Malattia renale"
      ],
      "a": 0,
      "why": "Cane anziano di grossa taglia con emoaddome: tipica rottura di emangiosarcoma splenico."
     },
     {
      "t": "match",
      "q": "Abbina la causa all'indizio",
      "p": [
       [
        "Anemia immunomediata",
        "Sferociti e autoagglutinazione"
       ],
       [
        "Malattia renale cronica",
        "Anemia non rigenerativa"
       ],
       [
        "Pulci in un gattino",
        "Perdita di sangue cronica"
       ],
       [
        "Gatto gruppo B",
        "Reazione grave a sangue A"
       ]
      ]
     }
    ]
   },
   {
    "name": "Sanguinamenti e coagulazione",
    "steps": [
     {
      "t": "learn",
      "h": "Due tipi di problema",
      "b": "**Emostasi primaria** (piastrine e fattore di von Willebrand): **petecchie** (puntini rossi), **ecchimosi**, sangue dal **naso**, dalle **gengive**, sanguinamento prolungato dopo un prelievo.\n\n**Emostasi secondaria** (fattori della coagulazione): **ematomi** profondi, sangue nelle **articolazioni**, sangue in **torace** o **addome**."
     },
     {
      "t": "mc",
      "q": "Cane con tanti puntini rossi su gengive e pancia. Quale parte della coagulazione è probabilmente coinvolta?",
      "o": [
       "Emostasi primaria (piastrine)",
       "Emostasi secondaria (fattori)",
       "Nessuna"
      ],
      "a": 0,
      "why": "Le petecchie sono tipiche dei problemi di piastrine."
     },
     {
      "t": "learn",
      "h": "Gli esami",
      "b": "**Conta delle piastrine** (sempre con lo striscio).\n\n**Tempo di sanguinamento della mucosa** orale: valuta l'emostasi primaria.\n\n**PT** e **aPTT**: valutano i fattori della coagulazione."
     },
     {
      "t": "learn",
      "h": "Rodenticidi e PT",
      "b": "Nei **rodenticidi anticoagulanti** il primo esame ad allungarsi è il **PT**, perché il fattore VII, che misura, dura meno degli altri nel sangue.\n\nUn PT lungo in un cane con emorragie fa pensare subito ai rodenticidi."
     },
     {
      "t": "learn",
      "h": "Malattie ereditarie",
      "b": "**Malattia di von Willebrand**: la più comune; il fattore di von Willebrand è basso. Frequente nel **Dobermann**. Le piastrine sono normali ma l'emostasi primaria non funziona.\n\n**Emofilia A**: manca il fattore VIII, più spesso nei **maschi**; aPTT allungato."
     },
     {
      "t": "tf",
      "q": "Prima di una chirurgia in un Dobermann può essere utile controllare il fattore di von Willebrand.",
      "a": true,
      "why": "Il Dobermann è predisposto alla malattia di von Willebrand."
     },
     {
      "t": "learn",
      "h": "Altre cause",
      "b": "**Trombocitopenia immunomediata**: piastrine distrutte dal sistema immunitario.\n\nMalattie trasmesse dalle zecche, come **ehrlichiosi**, abbassano le piastrine.\n\n**Angiostrongylus vasorum** causa disturbi della coagulazione.\n\nLa **CID** (coagulazione intravascolare disseminata) complica malattie gravi come sepsi, tumori e colpo di calore."
     },
     {
      "t": "mc",
      "q": "Cane con emorragie, PT molto allungato, piastrine normali, accesso al garage. Primo sospetto?",
      "o": [
       "Rodenticidi anticoagulanti",
       "Von Willebrand",
       "Trombocitopenia immunomediata"
      ],
      "a": 0,
      "why": "PT allungato con piastrine normali è tipico dei rodenticidi."
     },
     {
      "t": "match",
      "q": "Abbina",
      "p": [
       [
        "Petecchie",
        "Problema di piastrine"
       ],
       [
        "Sangue nelle articolazioni",
        "Problema di fattori"
       ],
       [
        "PT allungato per primo",
        "Rodenticidi"
       ],
       [
        "Dobermann",
        "Von Willebrand"
       ]
      ]
     }
    ]
   },
   {
    "name": "Malattia renale cronica",
    "steps": [
     {
      "t": "learn",
      "h": "Cos'è",
      "b": "I reni perdono funzione **lentamente** e in modo **irreversibile**. È molto frequente nei **gatti anziani**.\n\nSegni: **beve e urina tanto**, dimagrisce, appetito scarso, **vomito**, alito cattivo (uremico), pelo spento."
     },
     {
      "t": "learn",
      "h": "Gli stadi IRIS",
      "b": "Si classifica in **4 stadi** in base alla **creatinina** (e all'SDMA), con l'animale **stabile e idratato**:\n\n**Gatto**: stadio 1 sotto 1,6 mg/dL; stadio 2 da 1,6 a 2,8; stadio 3 da 2,9 a 5,0; stadio 4 sopra 5,0.\n\n**Cane**: stadio 1 sotto 1,4; stadio 2 da 1,4 a 2,8; stadio 3 da 2,9 a 5,0; stadio 4 sopra 5,0."
     },
     {
      "t": "mc",
      "q": "Gatto stabile con creatinina 3,4 mg/dL. Stadio IRIS?",
      "o": [
       "Stadio 2",
       "Stadio 3",
       "Stadio 4"
      ],
      "a": 1,
      "why": "Nel gatto lo stadio 3 va da 2,9 a 5,0 mg/dL."
     },
     {
      "t": "learn",
      "h": "Sottostadi",
      "b": "Ogni stadio si completa con due misure:\n\n**proteinuria** (rapporto proteine/creatinina urinario, UPC),\n\n**pressione arteriosa**.\n\nProteinuria e ipertensione peggiorano la malattia e vanno trattate."
     },
     {
      "t": "learn",
      "h": "Cosa si fa",
      "b": "**Dieta renale** (povera di fosforo): è il trattamento che ha dimostrato di **allungare la vita**.\n\nSempre **acqua fresca**, eventualmente fluidi sottocute.\n\nTrattare **ipertensione** e **proteinuria** (per esempio con telmisartan o benazepril), **nausea**, **anemia**, potassio basso nel gatto."
     },
     {
      "t": "tf",
      "q": "La dieta renale povera di fosforo può allungare la vita dei gatti con malattia renale cronica.",
      "a": true,
      "why": "È uno degli interventi con le prove più solide."
     },
     {
      "t": "learn",
      "h": "Attenzione alla creatinina",
      "b": "Per dare lo stadio la creatinina va misurata in un animale **idratato**: la **disidratazione** la fa salire (componente prerenale).\n\nAnche il peso specifico delle urine aiuta: un gatto con malattia renale spesso ha urine poco concentrate."
     },
     {
      "t": "mc",
      "q": "Quale di questi è un sottostadio della classificazione IRIS?",
      "o": [
       "Proteinuria",
       "Colore del pelo",
       "Età"
      ],
      "a": 0,
      "why": "I sottostadi IRIS sono proteinuria e pressione arteriosa."
     },
     {
      "t": "match",
      "q": "Abbina",
      "p": [
       [
        "Dieta povera di fosforo",
        "Allunga la vita"
       ],
       [
        "UPC alto",
        "Proteinuria"
       ],
       [
        "Creatinina misurata da disidratato",
        "Può sembrare più grave"
       ],
       [
        "Gatto stadio 4",
        "Creatinina sopra 5,0 mg/dL"
       ]
      ]
     }
    ]
   },
   {
    "name": "Il cuore: mitrale e cardiomiopatia",
    "steps": [
     {
      "t": "learn",
      "h": "Segni di cardiopatia",
      "b": "**Respiro veloce a riposo**, fatica a respirare, **intolleranza all'esercizio**, **tosse** (nel cane), **svenimenti** (sincopi), **addome gonfio** di liquido nelle malattie del cuore destro.\n\nIl gatto cardiopatico **raramente tossisce**."
     },
     {
      "t": "learn",
      "h": "Svenimento o convulsione?",
      "b": "**Sincope**: crollo improvviso, spesso durante lo sforzo o l'eccitazione, si riprende in pochi secondi **senza confusione** dopo.\n\n**Crisi epilettica**: spesso a riposo, movimenti ritmici, salivazione, pipì, e dopo un periodo di **confusione**."
     },
     {
      "t": "mc",
      "q": "Cane che corre, crolla di colpo e dopo 10 secondi si rialza normale. È più probabilmente…",
      "o": [
       "Una sincope",
       "Una crisi epilettica",
       "Un colpo di sonno"
      ],
      "a": 0,
      "why": "Crollo durante lo sforzo con recupero rapido e senza confusione: tipico della sincope."
     },
     {
      "t": "learn",
      "h": "Esami per il cuore",
      "b": "**Radiografia** del torace: dimensioni del cuore (VHS) ed edema.\n\n**Ecocardiografia**: l'esame chiave per vedere valvole, pareti e cavità.\n\n**ECG** per le aritmie.\n\n**NT-proBNP**: un esame del sangue che sale quando il cuore è sotto sforzo."
     },
     {
      "t": "learn",
      "h": "La cardiomiopatia dilatativa",
      "b": "Il cuore si **dilata** e si contrae poco. Colpisce cani di **grossa taglia**, come Dobermann, alano, boxer. Spesso ci sono **aritmie** (fibrillazione atriale, battiti ventricolari) e a volte **morte improvvisa**."
     },
     {
      "t": "learn",
      "h": "La cardiomiopatia ipertrofica del gatto",
      "b": "La cardiopatia più comune del gatto: le pareti del ventricolo si **ispessiscono**. Razze predisposte: **Maine Coon**, **Ragdoll**, ma colpisce anche i gatti comuni.\n\nMolti gatti **non hanno soffio** né sintomi finché non arriva una **crisi**: difficoltà respiratoria acuta (edema o versamento) o **tromboembolismo**."
     },
     {
      "t": "tf",
      "q": "Un gatto senza soffio non può avere una cardiomiopatia ipertrofica.",
      "a": false,
      "why": "Molti gatti con cardiomiopatia non hanno soffio: serve l'ecocardiografia."
     },
     {
      "t": "learn",
      "h": "Non sempre è il cuore",
      "b": "Nel gatto anche l'**ipertiroidismo** e l'**ipertensione** possono ispessire le pareti del cuore. Per questo nei gatti anziani con cuore ispessito si controllano **T4** e **pressione**."
     },
     {
      "t": "mc",
      "q": "Gatto di 14 anni con pareti del cuore ispessite all'ecografia. Cosa si controlla prima di dire \"cardiomiopatia\"?",
      "o": [
       "T4 e pressione arteriosa",
       "Solo il peso",
       "Niente"
      ],
      "a": 0,
      "why": "Ipertiroidismo e ipertensione possono causare lo stesso ispessimento."
     },
     {
      "t": "match",
      "q": "Abbina",
      "p": [
       [
        "Dobermann con aritmie",
        "Cardiomiopatia dilatativa"
       ],
       [
        "Maine Coon senza soffio in crisi respiratoria",
        "Cardiomiopatia ipertrofica"
       ],
       [
        "Esame chiave per il cuore",
        "Ecocardiografia"
       ],
       [
        "NT-proBNP",
        "Esame del sangue per lo stress del cuore"
       ]
      ]
     }
    ]
   },
   {
    "name": "Parto difficile",
    "steps": [
     {
      "t": "learn",
      "h": "Quando arriva il parto",
      "b": "La gravidanza dura circa **63 giorni** dal concepimento, sia nel cane sia nel gatto. Contando dall'accoppiamento le date possono variare di qualche giorno.\n\nNella cagna, circa **12–24 ore prima del parto** la temperatura rettale **scende** di circa 1 °C, spesso sotto i 37,5 °C."
     },
     {
      "t": "learn",
      "h": "Le fasi",
      "b": "**Fase 1** (6–12 ore, a volte di più): irrequietezza, fa il nido, ansima, non mangia. Le contrazioni non si vedono ancora.\n\n**Fase 2**: contrazioni visibili e uscita dei cuccioli.\n\n**Fase 3**: espulsione delle placente, che si alterna alla fase 2."
     },
     {
      "t": "learn",
      "h": "Quando chiamare il veterinario",
      "b": "**Contrazioni forti** per più di **30 minuti** senza che esca un cucciolo.\n\nPiù di **2–4 ore** tra un cucciolo e l'altro con contrazioni deboli.\n\n**Scolo verde scuro** prima che sia nato il primo cucciolo (la placenta si sta staccando).\n\nUn cucciolo **visibile** e bloccato per più di 15 minuti, febbre, abbattimento, gravidanza molto oltre la data prevista."
     },
     {
      "t": "mc",
      "q": "Cagna con contrazioni forti da 45 minuti e nessun cucciolo uscito. Cosa si fa?",
      "o": [
       "Si aspetta domani",
       "Si chiama subito il veterinario: possibile distocia",
       "Le si dà da mangiare"
      ],
      "a": 1,
      "why": "Più di 30 minuti di contrazioni forti senza cucciolo indica un problema."
     },
     {
      "t": "learn",
      "h": "Ossitocina sì o no",
      "b": "L'**ossitocina** aumenta le contrazioni. Si usa **solo** se non c'è un'**ostruzione** (cucciolo troppo grande o malposizionato, bacino stretto).\n\nPrima si fa una **radiografia** o un'ecografia: con un'ostruzione l'ossitocina può far **rompere l'utero**. In quel caso si fa il **cesareo**."
     },
     {
      "t": "tf",
      "q": "L'ossitocina si può dare sempre, anche se un cucciolo è bloccato nel bacino.",
      "a": false,
      "why": "Con un'ostruzione può causare la rottura dell'utero."
     },
     {
      "t": "learn",
      "h": "Eclampsia",
      "b": "**Calcio basso** nel sangue, di solito **1–4 settimane dopo il parto**, nelle cagne di **piccola taglia** con tanti cuccioli.\n\nSegni: agitazione, **ansimare**, **tremori**, rigidità, febbre alta, **convulsioni**. È un'**emergenza**: il veterinario dà **calcio in vena lentamente** controllando il cuore."
     },
     {
      "t": "mc",
      "q": "Chihuahua che allatta 6 cuccioli da 2 settimane, trema, ansima ed è rigida. Sospetto?",
      "o": [
       "Eclampsia (calcio basso)",
       "Normale stanchezza",
       "Mastite"
      ],
      "a": 0,
      "why": "Piccola taglia, allattamento di tanti cuccioli e tremori: tipica eclampsia."
     },
     {
      "t": "match",
      "q": "Abbina",
      "p": [
       [
        "Calo di temperatura",
        "12–24 ore prima del parto"
       ],
       [
        "Scolo verde prima del primo cucciolo",
        "Distacco di placenta: chiamare il veterinario"
       ],
       [
        "Ostruzione",
        "Cesareo, non ossitocina"
       ],
       [
        "Tremori durante l'allattamento",
        "Eclampsia"
       ]
      ]
     }
    ]
   },
   {
    "name": "Malattie infettive: leishmaniosi, FIV/FeLV, FIP",
    "steps": [
     {
      "t": "learn",
      "h": "Leishmaniosi: i segni",
      "b": "Nel cane i segni sono molto vari: **dimagrimento**, **lesioni della pelle** (forfora, pelo perso intorno agli occhi a \"occhiali\"), **unghie molto lunghe**, **linfonodi ingrossati**, sangue dal naso, lesioni oculari.\n\nLa complicazione più grave è il **danno renale** con **proteinuria**, che è la principale causa di morte."
     },
     {
      "t": "learn",
      "h": "Leishmaniosi: diagnosi",
      "b": "Si usano la **sierologia** (anticorpi, per esempio IFAT o ELISA quantitativi), la **PCR** e la **citologia** di linfonodo o midollo.\n\nUn cane malato si **stadia** (linee guida LeishVet) con esami del sangue e delle urine, controllando soprattutto **proteinuria** e reni."
     },
     {
      "t": "mc",
      "q": "Qual è la complicazione più grave della leishmaniosi nel cane?",
      "o": [
       "Il danno renale con proteinuria",
       "La forfora",
       "Le unghie lunghe"
      ],
      "a": 0,
      "why": "Il danno renale è la principale causa di morte nei cani con leishmaniosi."
     },
     {
      "t": "learn",
      "h": "FIV",
      "b": "Il virus dell'**immunodeficienza felina** si trasmette soprattutto con i **morsi**: è più frequente nei **maschi interi** che escono e litigano.\n\nMolti gatti FIV positivi vivono **a lungo e bene**, con controlli più frequenti e trattando presto le infezioni."
     },
     {
      "t": "learn",
      "h": "FeLV",
      "b": "Il virus della **leucemia felina** si trasmette con **saliva** e contatto stretto (leccarsi, ciotole in comune) e dalla madre ai gattini.\n\nNei gatti infetti in modo persistente può causare **anemia**, **linfoma** e immunodepressione. Esiste il **vaccino**.\n\nUn test rapido spesso cerca **FIV e FeLV insieme**."
     },
     {
      "t": "tf",
      "q": "Un gatto FIV positivo ha sempre una vita breve e va soppresso.",
      "a": false,
      "why": "Molti gatti FIV positivi vivono a lungo con una buona qualità di vita."
     },
     {
      "t": "learn",
      "h": "FIP",
      "b": "La **peritonite infettiva felina** nasce da una **mutazione** del coronavirus intestinale felino. Colpisce soprattutto gatti **giovani** (sotto i 2 anni) e gatti di **gattili** e allevamenti.\n\n**Forma umida**: liquido **giallo**, denso e filante, ricco di proteine nell'addome o nel torace. **Forma secca**: lesioni a organi, occhi, sistema nervoso.\n\nUn tempo era sempre mortale; oggi esistono **antivirali** efficaci, la cui disponibilità dipende dal paese."
     },
     {
      "t": "mc",
      "q": "Gattino di 9 mesi da gattile, addome gonfio pieno di liquido giallo e filante, febbre che non passa. Sospetto?",
      "o": [
       "FIP forma umida",
       "Lipidosi epatica",
       "Panleucopenia"
      ],
      "a": 0,
      "why": "Giovane età, gattile e versamento giallo ricco di proteine sono tipici della FIP."
     },
     {
      "t": "match",
      "q": "Abbina il virus alla trasmissione principale",
      "p": [
       [
        "FIV",
        "Morsi"
       ],
       [
        "FeLV",
        "Saliva e contatto stretto"
       ],
       [
        "Leishmaniosi",
        "Pappataci"
       ],
       [
        "FIP",
        "Mutazione del coronavirus intestinale"
       ]
      ]
     }
    ]
   },
   {
    "name": "Tumori comuni: mastocitoma, linfoma e altri",
    "steps": [
     {
      "t": "learn",
      "h": "Mastocitoma",
      "b": "È il **tumore maligno della pelle più comune nel cane**. Può sembrare qualsiasi cosa (anche un lipoma): lo chiamano \"il grande imitatore\".\n\nSe lo si **manipola** può arrossarsi e gonfiarsi (**segno di Darier**), perché libera **istamina**, che può anche causare **ulcere** allo stomaco.\n\nRazze predisposte: boxer, labrador, carlino e altre."
     },
     {
      "t": "mc",
      "q": "Un nodulo sulla pelle di un boxer si arrossa e si gonfia dopo averlo toccato. Cosa sospetti?",
      "o": [
       "Mastocitoma",
       "Lipoma",
       "Verruca"
      ],
      "a": 0,
      "why": "Il gonfiore dopo la manipolazione (segno di Darier) è tipico del mastocitoma."
     },
     {
      "t": "learn",
      "h": "Linfoma",
      "b": "Nel **cane** la forma più comune è quella **multicentrica**: **tutti i linfonodi ingrossati**, non dolenti. Può causare **calcio alto** nel sangue (PU/PD).\n\nSi conferma con citologia o biopsia. La **chemioterapia** spesso porta a una remissione per mesi, con buona qualità di vita.\n\nNel **gatto** è frequente la forma **intestinale**: dimagrimento, vomito, diarrea."
     },
     {
      "t": "tf",
      "q": "Nel cane con linfoma la chemioterapia ha di solito effetti collaterali molto più leggeri che nelle persone.",
      "a": true,
      "why": "In veterinaria si usano dosi pensate per mantenere una buona qualità di vita."
     },
     {
      "t": "learn",
      "h": "Tumori mammari",
      "b": "Nella **cagna** sono frequenti nelle femmine **non sterilizzate**. La **sterilizzazione prima del primo calore** riduce **molto** il rischio; il beneficio diminuisce con ogni calore.\n\nNella **gatta** i tumori mammari sono quasi sempre **maligni** e aggressivi: ogni nodulo mammario va tolto in fretta."
     },
     {
      "t": "mc",
      "q": "Nella gatta un nodulo mammario è…",
      "o": [
       "Quasi sempre benigno",
       "Spesso maligno: va affrontato subito",
       "Normale"
      ],
      "a": 1,
      "why": "Nella gatta la gran parte dei tumori mammari è maligna."
     },
     {
      "t": "learn",
      "h": "Emangiosarcoma",
      "b": "Tumore maligno dei vasi, spesso nella **milza** o nel **cuore**, in cani di **grossa taglia** (pastore tedesco, golden retriever).\n\nSpesso si scopre quando **sanguina**: il cane **collassa**, mucose pallide, addome pieno di sangue."
     },
     {
      "t": "learn",
      "h": "La regola dei noduli",
      "b": "Ogni nodulo si **misura**, si annota dove si trova e si fa un **ago aspirato**. Non si aspetta \"per vedere se cresce\" senza sapere cos'è.\n\nCon una diagnosi presto, la chirurgia è più semplice e spesso risolutiva."
     },
     {
      "t": "match",
      "q": "Abbina il tumore all'indizio",
      "p": [
       [
        "Mastocitoma",
        "Segno di Darier"
       ],
       [
        "Linfoma multicentrico",
        "Tutti i linfonodi ingrossati"
       ],
       [
        "Emangiosarcoma",
        "Collasso con sangue in addome"
       ],
       [
        "Tumore mammario della gatta",
        "Quasi sempre maligno"
       ]
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "radiografia",
  "name": "Radiografia",
  "color": "#3c4a5e",
  "description": "Come si legge una lastra: proiezioni, opacità, addome e torace, con lastre vere da guardare.",
  "sources": [
   {
    "label": "Wellcome Collection – lastre del Royal Veterinary College (CC BY-NC 4.0)",
    "url": "https://wellcomecollection.org/works/d5x5s954"
   },
   {
    "label": "Univ. of Illinois – Atlante di anatomia radiografica",
    "url": "https://vetmed.illinois.edu/imaging_anatomy/"
   },
   {
    "label": "Manuale MSD Veterinario – Diagnostic imaging",
    "url": "https://www.msdvetmanual.com/clinical-pathology-and-procedures/diagnostic-imaging"
   },
   {
    "label": "FCI – Displasia dell'anca",
    "url": "https://www.fci.be/en/Hip-and-Elbow-Dysplasia-162.html"
   },
   {
    "label": "Wikimedia Commons – Veterinary radiology (lastre con licenza libera, crediti sotto ogni immagine)",
    "url": "https://commons.wikimedia.org/wiki/Category:Veterinary_radiology"
   }
  ],
  "lessons": [
   {
    "name": "Le basi",
    "steps": [
     {
      "t": "learn",
      "h": "Cinque opacità",
      "b": "Dal più scuro al più chiaro: **gas** (nero), **grasso**, **tessuto molle / liquido**, **osso**, **metallo** (bianco).\n\nTessuti molli e liquidi hanno la **stessa opacità**: sulla lastra non si distinguono tra loro."
     },
     {
      "t": "mc",
      "q": "Quale è più bianco in una lastra?",
      "o": [
       "Gas",
       "Grasso",
       "Osso",
       "Liquido"
      ],
      "a": 2,
      "why": "Tra questi l'osso assorbe più raggi; solo il metallo è più bianco."
     },
     {
      "t": "match",
      "q": "Metti in ordine: abbina ogni opacità al suo colore",
      "p": [
       [
        "Gas",
        "Nero"
       ],
       [
        "Grasso",
        "Grigio scuro"
       ],
       [
        "Tessuto molle",
        "Grigio"
       ],
       [
        "Osso",
        "Bianco"
       ],
       [
        "Metallo",
        "Bianco pieno"
       ]
      ]
     },
     {
      "t": "learn",
      "h": "Proiezioni",
      "b": "Si fanno sempre **almeno due proiezioni perpendicolari**: una **laterale** (destra o sinistra) e una **ventrodorsale** o **dorsoventrale**. Una sola lastra può nascondere una lesione.\n\nIl nome dice da dove entra il raggio e dove esce: ventrodorsale = entra dalla pancia, esce dalla schiena.",
      "img": {
       "src": "https://iiif.wellcomecollection.org/image/A0000042/full/800%2C/0/default.jpg",
       "credit": "Royal Veterinary College, Wellcome Collection, CC BY-NC 4.0",
       "href": "https://wellcomecollection.org/works/kvx7mzga"
      }
     },
     {
      "t": "mc",
      "q": "Questa è una lastra del bacino. Che proiezione è?",
      "o": [
       "Laterale",
       "Ventrodorsale",
       "Obliqua"
      ],
      "a": 1,
      "why": "Il cane è sdraiato sulla schiena e vedi entrambe le anche simmetriche: è una ventrodorsale.",
      "img": {
       "src": "https://iiif.wellcomecollection.org/image/A0000042/full/800%2C/0/default.jpg",
       "credit": "Royal Veterinary College, Wellcome Collection, CC BY-NC 4.0",
       "href": "https://wellcomecollection.org/works/kvx7mzga"
      }
     },
     {
      "t": "tf",
      "q": "Per valutare bene una lesione basta una sola proiezione.",
      "a": false,
      "why": "Servono almeno due proiezioni perpendicolari."
     },
     {
      "t": "learn",
      "h": "Torace in inspirazione, addome in espirazione",
      "b": "Il **torace** si fotografa a fine **inspirazione**: polmoni pieni d'aria, più contrasto.\n\nL'**addome** a fine **espirazione**: il diaframma va avanti e gli organi non sono schiacciati."
     }
    ]
   },
   {
    "name": "Addome",
    "steps": [
     {
      "t": "learn",
      "h": "Addome normale",
      "b": "In laterale si riconoscono **fegato** (dietro al diaframma), **stomaco**, **reni**, **milza** e **vescica**.\n\nIl **grasso** intorno agli organi è quello che li rende visibili: dà contrasto con i tessuti molli.",
      "img": {
       "src": "https://iiif.wellcomecollection.org/image/A0000433/full/800%2C/0/default.jpg",
       "credit": "Royal Veterinary College, Wellcome Collection, CC BY-NC 4.0",
       "href": "https://content.www.wellcomecollection.org/works/k7smnyt6"
      }
     },
     {
      "t": "tf",
      "q": "In un cane molto magro o in un cucciolo i bordi degli organi addominali si vedono peggio.",
      "a": true,
      "why": "Hanno poco grasso addominale, quindi c'è meno contrasto. Lo stesso succede con un versamento."
     },
     {
      "t": "learn",
      "h": "Perdita del dettaglio sieroso",
      "b": "Se l'addome appare **\"sfumato\"** e i bordi degli organi spariscono, le cause più comuni sono: **versamento addominale**, poco grasso (**cucciolo** o animale **magro**), **peritonite**."
     },
     {
      "t": "learn",
      "h": "Reni e intestino: due misure",
      "b": "**Reni**: si confrontano con la lunghezza della vertebra **L2**. Cane circa **2,5–3,5 volte L2**, gatto circa **2–3 volte**.\n\n**Intestino tenue nel cane**: se il diametro supera circa **1,6 volte l'altezza del corpo di L5**, si sospetta un'**ostruzione**. Nel gatto un tenue oltre circa **12 mm** è sospetto."
     },
     {
      "t": "mc",
      "q": "Cane con vomito, anse del tenue larghe 2,2 volte l'altezza di L5. Cosa sospetti?",
      "o": [
       "Normale",
       "Ostruzione intestinale",
       "Reni piccoli"
      ],
      "a": 1,
      "why": "Oltre circa 1,6 volte L5 il tenue è troppo dilatato: si sospetta un'ostruzione."
     },
     {
      "t": "learn",
      "h": "GDV sulla lastra",
      "b": "In **laterale destra** lo stomaco pieno di gas appare diviso da una banda di tessuto: la **\"doppia bolla\"** o \"braccio di Braccio di Ferro\". Il piloro si sposta **in alto e a sinistra**.",
      "link": {
       "label": "Guarda la doppia bolla (Manuale MSD)",
       "url": "https://www.msdvetmanual.com/multimedia/image/double-bubble-radiograph-ventrodorsal-view-dog"
      }
     },
     {
      "t": "learn",
      "h": "Calcoli urinari",
      "b": "**Struvite** e **ossalato di calcio** sono di solito **radiopachi**: si vedono come sassolini bianchi in vescica.\n\nI calcoli di **urato** e **cistina** spesso sono poco visibili: serve l'ecografia."
     },
     {
      "t": "match",
      "q": "Abbina il reperto al sospetto",
      "p": [
       [
        "Stomaco a doppia bolla",
        "GDV"
       ],
       [
        "Anse del tenue molto dilatate",
        "Ostruzione"
       ],
       [
        "Addome sfumato",
        "Versamento"
       ],
       [
        "Sassolini bianchi in vescica",
        "Calcoli di struvite o ossalato"
       ]
      ]
     }
    ]
   },
   {
    "name": "Torace",
    "steps": [
     {
      "t": "learn",
      "h": "Torace normale",
      "b": "I polmoni pieni d'aria sono **scuri** e fanno da sfondo a cuore e vasi, che sono **tessuto molle**.\n\nPer questo il torace ha un ottimo contrasto naturale.",
      "img": {
       "src": "https://iiif.wellcomecollection.org/image/A0000431/full/800%2C/0/default.jpg",
       "credit": "Royal Veterinary College, Wellcome Collection, CC BY-NC 4.0",
       "href": "https://wellcomecollection.org/works/d5x5s954"
      }
     },
     {
      "t": "mc",
      "q": "Questa lastra di torace che proiezione è?",
      "o": [
       "Laterale",
       "Ventrodorsale",
       "Dorsoventrale"
      ],
      "a": 0,
      "why": "Vedi la colonna in alto, lo sterno in basso e il cuore di profilo: è una laterale.",
      "img": {
       "src": "https://iiif.wellcomecollection.org/image/A0000431/full/800%2C/0/default.jpg",
       "credit": "Royal Veterinary College, Wellcome Collection, CC BY-NC 4.0",
       "href": "https://wellcomecollection.org/works/d5x5s954"
      }
     },
     {
      "t": "learn",
      "h": "Quanto è grande il cuore? Il VHS",
      "b": "Il **Vertebral Heart Score** misura asse lungo e asse corto del cuore e li converte in numero di vertebre, partendo da T4.\n\nCane: circa **8,7–10,7** (dipende molto dalla razza). Gatto: circa **6,7–8,1**. Valori alti fanno pensare a un cuore ingrandito."
     },
     {
      "t": "mc",
      "q": "Un gatto ha VHS 9,5. Cosa pensi?",
      "o": [
       "Normale",
       "Cuore probabilmente ingrandito",
       "Cuore piccolo"
      ],
      "a": 1,
      "why": "Nel gatto il limite alto è circa 8,1."
     },
     {
      "t": "learn",
      "h": "Pattern polmonari",
      "b": "**Alveolare**: zone bianche con dentro i bronchi neri (**broncogrammi aerei**). Per esempio polmonite o edema.\n\n**Bronchiale**: \"**ciambelle**\" e \"**binari**\", pareti dei bronchi ispessite. Per esempio asma felino o bronchite.\n\n**Interstiziale**: velatura diffusa, sfuma i vasi.\n\n**Vascolare**: vasi troppo grandi o troppo piccoli."
     },
     {
      "t": "match",
      "q": "Abbina il pattern al segno",
      "p": [
       [
        "Alveolare",
        "Broncogrammi aerei"
       ],
       [
        "Bronchiale",
        "Ciambelle e binari"
       ],
       [
        "Interstiziale",
        "Velatura diffusa"
       ]
      ]
     },
     {
      "t": "learn",
      "h": "Versamento pleurico sulla lastra",
      "b": "Si vedono le **scissure interlobari** (linee bianche tra i lobi), i lobi si staccano dalla parete e il **cuore non si vede bene** perché è coperto dal liquido.",
      "link": {
       "label": "Atlante di anatomia radiografica del torace (Univ. of Illinois)",
       "url": "https://vetmed.illinois.edu/imaging_anatomy/canine/thorax/ex01/thorax01.html"
      }
     },
     {
      "t": "tf",
      "q": "Nel versamento pleurico il profilo del cuore diventa più netto.",
      "a": false,
      "why": "Il liquido ha la stessa opacità del cuore e ne cancella i bordi (segno della silhouette)."
     }
    ]
   },
   {
    "name": "Scheletro",
    "steps": [
     {
      "t": "learn",
      "h": "Descrivere una frattura",
      "b": "Si dice **quale osso**, **dove** (diafisi = parte centrale, metafisi, epifisi = estremità) e **di che tipo**: trasversa, obliqua, a spirale, **comminuta** (in più frammenti).\n\nSi dice anche se è **chiusa** o **esposta**, cioè con una ferita che comunica con l'osso."
     },
     {
      "t": "mc",
      "q": "Una frattura con l'osso rotto in molti frammenti si chiama…",
      "o": [
       "Trasversa",
       "Comminuta",
       "A spirale"
      ],
      "a": 1,
      "why": "Comminuta significa in più di due frammenti."
     },
     {
      "t": "learn",
      "h": "Attenzione nei cuccioli",
      "b": "Nei cuccioli ci sono le **fisi**, le linee di accrescimento vicino alle estremità delle ossa. Sulla lastra sembrano linee scure e **non vanno scambiate per fratture**.\n\nLe fratture che passano per la fisi si chiamano **Salter-Harris** e possono disturbare la crescita."
     },
     {
      "t": "tf",
      "q": "Per la lastra di un osso lungo bisogna includere anche le articolazioni sopra e sotto.",
      "a": true,
      "why": "Così si vedono bene l'allineamento e le eventuali lesioni articolari."
     },
     {
      "t": "learn",
      "h": "Displasia dell'anca",
      "b": "La testa del femore non combacia bene con l'acetabolo.\n\nPer la valutazione ufficiale si fa una lastra **ventrodorsale con gli arti posteriori estesi** e paralleli, di solito con l'animale **sedato** per avere una posizione perfetta."
     },
     {
      "t": "learn",
      "h": "Osteosarcoma",
      "b": "Tumore osseo tipico dei **cani di grossa taglia**. Colpisce soprattutto le **metafisi** delle ossa lunghe: si dice \"lontano dal gomito, vicino al ginocchio\".\n\nSulla lastra si vede **distruzione dell'osso** insieme a **osso nuovo irregolare**."
     },
     {
      "t": "mc",
      "q": "Rottweiler di 8 anni zoppica; la lastra mostra osso distrutto e nuovo osso irregolare vicino al polso. Sospetto principale?",
      "o": [
       "Frattura semplice",
       "Osteosarcoma",
       "Displasia"
      ],
      "a": 1,
      "why": "Grossa taglia, metafisi di un osso lungo, lisi e proliferazione: quadro tipico."
     }
    ]
   },
   {
    "name": "Corpi estranei e contrasto",
    "steps": [
     {
      "t": "learn",
      "h": "Cosa si vede e cosa no",
      "b": "Si vedono bene gli oggetti **radiopachi**: metallo, sassi, ossa.\n\nStoffa, plastica, gomma e molti giocattoli sono quasi **invisibili**. Si cercano allora i **segni indiretti**: anse intestinali dilatate, gas accumulato prima del punto bloccato."
     },
     {
      "t": "mc",
      "q": "Un cane ha ingoiato un calzino. Sulla lastra…",
      "o": [
       "Si vede sempre benissimo",
       "Spesso non si vede, si cercano i segni indiretti",
       "Si vede bianco come il metallo"
      ],
      "a": 1,
      "why": "La stoffa ha un'opacità simile ai tessuti molli."
     },
     {
      "t": "learn",
      "h": "Il corpo estraneo lineare",
      "b": "Fili, spago, nastri, collant. Un capo resta bloccato (spesso **sotto la lingua nel gatto** o nello stomaco) e l'intestino si arriccia lungo il filo.\n\nSulla lastra le anse appaiono **raggrinzite, a fisarmonica**, con piccole bolle di gas a forma di virgola. È un caso **chirurgico**."
     },
     {
      "t": "tf",
      "q": "Nel gatto con sospetto corpo estraneo lineare bisogna guardare sotto la lingua.",
      "a": true,
      "why": "Il filo spesso è ancorato intorno alla base della lingua."
     },
     {
      "t": "learn",
      "h": "Il mezzo di contrasto",
      "b": "Il **solfato di bario** si dà per bocca e rende visibile stomaco e intestino.\n\n**Non si usa se si sospetta una perforazione**: il bario fuori dall'intestino causa una grave infiammazione. In quel caso si usa un contrasto **iodato**."
     },
     {
      "t": "mc",
      "q": "Sospetti una perforazione intestinale. Quale contrasto usi?",
      "o": [
       "Bario",
       "Iodato",
       "Nessuno è adatto"
      ],
      "a": 1,
      "why": "Il bario nell'addome è dannoso: con sospetta perforazione si usa un mezzo iodato."
     },
     {
      "t": "match",
      "q": "Abbina l'oggetto a come appare sulla lastra",
      "p": [
       [
        "Moneta",
        "Visibile: è metallo"
       ],
       [
        "Calzino",
        "Quasi invisibile: è stoffa"
       ],
       [
        "Sasso",
        "Visibile: è minerale"
       ],
       [
        "Pallina di gomma",
        "Quasi invisibile: è gomma"
       ]
      ]
     }
    ]
   },
   {
    "name": "Posizionamento e protezione",
    "steps": [
     {
      "t": "learn",
      "h": "Il principio ALARA",
      "b": "Le radiazioni si tengono **più basse possibile** (As Low As Reasonably Achievable). Tre regole:\n\n**Tempo**: stare esposti il meno possibile.\n\n**Distanza**: più ci si allontana, meno radiazioni si ricevono.\n\n**Schermatura**: grembiule, collare per la tiroide e guanti piombati."
     },
     {
      "t": "match",
      "q": "Abbina la regola all'esempio",
      "p": [
       [
        "Tempo",
        "Poche esposizioni, niente lastre ripetute"
       ],
       [
        "Distanza",
        "Allontanarsi dal fascio"
       ],
       [
        "Schermatura",
        "Grembiule e collare piombati"
       ]
      ]
     },
     {
      "t": "tf",
      "q": "Con i guanti piombati si possono mettere le mani nel fascio principale.",
      "a": false,
      "why": "I guanti proteggono solo dalla radiazione diffusa: le mani non vanno mai nel fascio."
     },
     {
      "t": "learn",
      "h": "Chi non deve tenere l'animale",
      "b": "Per le lastre si preferiscono **sedazione**, sacchetti di sabbia e supporti, così nessuno deve tenere l'animale.\n\nIn Italia **minorenni e donne in gravidanza** non devono essere esposti alle radiazioni durante le lastre. Chi lavora in radiologia porta un **dosimetro** che misura la dose ricevuta."
     },
     {
      "t": "learn",
      "h": "Una buona lastra",
      "b": "Il fascio va **centrato** sulla zona da studiare e **collimato**, cioè ristretto solo a quella zona: meno radiazione diffusa e immagine più nitida.\n\nSi mette sempre il **marker destra/sinistra** sulla lastra."
     },
     {
      "t": "mc",
      "q": "Perché si collima il fascio?",
      "o": [
       "Per fare la lastra più grande",
       "Per ridurre la radiazione diffusa e migliorare l'immagine",
       "Non serve"
      ],
      "a": 1,
      "why": "Un fascio ristretto irradia meno e dà un'immagine più nitida."
     },
     {
      "t": "mc",
      "q": "Chi NON dovrebbe aiutare a tenere un cane durante una lastra?",
      "o": [
       "Un veterinario con il grembiule",
       "Una ragazza di 16 anni in tirocinio",
       "Un tecnico con dosimetro"
      ],
      "a": 1,
      "why": "I minorenni non devono essere esposti alle radiazioni."
     }
    ]
   },
   {
    "name": "Leggere una lastra con metodo",
    "steps": [
     {
      "t": "learn",
      "h": "Prima di guardare l'organo",
      "b": "1. **Identità**: è il paziente giusto, la data giusta?\n\n2. **Marker destra/sinistra** e **proiezione**: laterale destra, sinistra, ventrodorsale?\n\n3. **Qualità**: esposizione giusta (né troppo chiara né troppo scura), posizionamento dritto, momento del respiro corretto.\n\nUna lastra di cattiva qualità può simulare malattie che non ci sono.",
      "img": {
       "src": "https://iiif.wellcomecollection.org/image/A0000431/full/800%2C/0/default.jpg",
       "credit": "Royal Veterinary College, Wellcome Collection, CC BY-NC 4.0",
       "href": "https://wellcomecollection.org/works/d5x5s954"
      }
     },
     {
      "t": "learn",
      "h": "Guardare tutta la lastra",
      "b": "L'errore più comune: trovare una cosa e **smettere di cercare**. Si chiama \"soddisfazione della ricerca\".\n\nSi guarda **tutta** l'immagine, anche **bordi e angoli**: colonna, costole, tessuti molli, la parte di addome che compare in una lastra del torace."
     },
     {
      "t": "mc",
      "q": "Hai trovato un calcolo in vescica. Cosa fai poi?",
      "o": [
       "Finisci lì la lettura",
       "Continui a guardare tutta la lastra con lo stesso metodo",
       "Rifai la lastra"
      ],
      "a": 1,
      "why": "Fermarsi alla prima scoperta fa perdere altre lesioni importanti."
     },
     {
      "t": "learn",
      "h": "I segni di Roentgen",
      "b": "Ogni struttura si descrive con **6 caratteristiche**:\n\n**numero**, **dimensione**, **forma**, **posizione**, **margini** (netti o sfumati) e **opacità**.\n\nPrima si **descrive**, poi si fa l'elenco delle possibili cause (diagnosi differenziali)."
     },
     {
      "t": "match",
      "q": "Abbina la domanda al segno di Roentgen",
      "p": [
       [
        "Quanti sono?",
        "Numero"
       ],
       [
        "È più grande del normale?",
        "Dimensione"
       ],
       [
        "È spostato?",
        "Posizione"
       ],
       [
        "È più bianco o più scuro?",
        "Opacità"
       ]
      ]
     },
     {
      "t": "learn",
      "h": "Confrontare",
      "b": "Se esistono **lastre precedenti**, si confrontano: un nodulo che c'era già da 2 anni e non è cambiato ha un significato molto diverso da uno nuovo.\n\nSi confrontano anche le **due proiezioni** tra loro."
     },
     {
      "t": "tf",
      "q": "Una lastra con esposizione sbagliata può far sembrare malati polmoni sani.",
      "a": true,
      "why": "Una lastra troppo chiara, per esempio, può simulare un pattern interstiziale."
     },
     {
      "t": "mc",
      "q": "Qual è il primo controllo su una lastra appena fatta?",
      "o": [
       "Paziente, marker e proiezione",
       "Diagnosi finale",
       "Colore del pelo"
      ],
      "a": 0,
      "why": "Prima di interpretare si verifica che la lastra sia quella giusta e fatta bene."
     }
    ]
   },
   {
    "name": "Il cuore sulla lastra: il VHS in pratica",
    "steps": [
     {
      "t": "learn",
      "h": "Come si misura",
      "b": "Si usa una **laterale** del torace.\n\n1. **Asse lungo**: dalla **carina** (dove la trachea si divide) fino all'**apice** del cuore.\n\n2. **Asse corto**: perpendicolare al primo, nel punto dove il cuore è **più largo**.\n\n3. Si riportano le due misure sulla colonna partendo dall'inizio della **4ª vertebra toracica** (T4) e si contano le vertebre, con i decimali.\n\n4. Si **sommano**: quello è il VHS."
     },
     {
      "t": "mc",
      "q": "Asse lungo 5,6 vertebre, asse corto 4,4 vertebre. Quanto vale il VHS?",
      "o": [
       "1,2",
       "10,0",
       "24,6"
      ],
      "a": 1,
      "why": "5,6 + 4,4 = 10,0."
     },
     {
      "t": "learn",
      "h": "Un caso vero",
      "b": "Questa lastra è di un cane con **malattia della valvola mitrale**. Le frecce rosse mostrano i due assi del cuore riportati sulla colonna: il **VHS è 13,1**.\n\nSi vedono anche l'**atrio sinistro dilatato** (la gobba in alto dietro al cuore) e l'**edema polmonare**.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Fig9%20VHS.png?width=1000",
       "credit": "griotceleste, Wikimedia Commons, pubblico dominio",
       "href": "https://commons.wikimedia.org/wiki/File:Fig9_VHS.png"
      }
     },
     {
      "t": "mc",
      "q": "Nel cane il VHS è di solito intorno a 8,7–10,7. Un VHS di 13,1 indica…",
      "o": [
       "Cuore normale",
       "Cuore ingrandito (cardiomegalia)",
       "Cuore piccolo"
      ],
      "a": 1,
      "why": "13,1 è molto oltre il range normale: cardiomegalia.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Fig9%20VHS.png?width=1000",
       "credit": "griotceleste, Wikimedia Commons, pubblico dominio",
       "href": "https://commons.wikimedia.org/wiki/File:Fig9_VHS.png"
      }
     },
     {
      "t": "learn",
      "h": "L'atrio sinistro grande",
      "b": "Quando l'atrio sinistro si ingrandisce, nella laterale:\n\nil **margine dorsale e caudale** del cuore diventa una gobba,\n\nla **trachea** viene sollevata verso la colonna,\n\ni **bronchi principali** si divaricano (a volte detto segno delle \"gambe da cowboy\" nella ventrodorsale)."
     },
     {
      "t": "tf",
      "q": "Un atrio sinistro ingrandito può sollevare la trachea verso la colonna.",
      "a": true,
      "why": "L'atrio sinistro si trova sotto la biforcazione della trachea e la spinge in alto."
     },
     {
      "t": "learn",
      "h": "Attenzione alle razze",
      "b": "Il VHS normale **cambia con la razza**: alcune razze, come il boxer o i cani a torace profondo, hanno valori diversi dalla media.\n\nIl VHS è uno strumento utile ma **non sostituisce l'ecocardiografia**."
     },
     {
      "t": "mc",
      "q": "Da quale vertebra si parte per contare le misure del VHS?",
      "o": [
       "Dall'inizio di T4",
       "Da L1",
       "Dall'atlante (C1)"
      ],
      "a": 0,
      "why": "Il metodo standard parte dal margine craniale di T4."
     }
    ]
   },
   {
    "name": "Colonna vertebrale",
    "steps": [
     {
      "t": "learn",
      "h": "Cosa si vede e cosa no",
      "b": "La lastra mostra **le ossa** delle vertebre e gli **spazi** tra loro, ma **non il midollo spinale** né il disco in sé (a meno che non sia mineralizzato).\n\nPer vedere il midollo servono **TC** o **risonanza magnetica**."
     },
     {
      "t": "learn",
      "h": "Spondilosi deformante",
      "b": "**Ponti di osso** (osteofiti) che si formano sotto le vertebre, tra una e l'altra, a forma di becco.\n\nÈ molto frequente nei **cani anziani** e spesso **non dà sintomi**: è una scoperta casuale e non va confusa con la causa del dolore."
     },
     {
      "t": "tf",
      "q": "La spondilosi trovata in una lastra di un cane anziano è sempre la causa del suo mal di schiena.",
      "a": false,
      "why": "Spesso è un reperto casuale senza sintomi: si cercano altre cause."
     },
     {
      "t": "learn",
      "h": "Segni di problema al disco",
      "b": "Nelle razze **condrodistrofiche** (bassotto) si possono vedere:\n\n**dischi mineralizzati** (bianchi) tra le vertebre,\n\nuno **spazio intervertebrale più stretto** degli altri,\n\nil **forame intervertebrale** più opaco.\n\nSono indizi, ma la conferma e la localizzazione esatta per la chirurgia arrivano da **TC o risonanza**."
     },
     {
      "t": "mc",
      "q": "Bassotto paralizzato dietro. La lastra mostra uno spazio tra due vertebre più stretto. Cosa serve prima della chirurgia?",
      "o": [
       "Niente, basta la lastra",
       "TC o risonanza per vedere midollo e materiale del disco",
       "Un'ecografia della vescica"
      ],
      "a": 1,
      "why": "La lastra dà indizi, ma il chirurgo deve vedere esattamente dove è il disco."
     },
     {
      "t": "learn",
      "h": "Discospondilite",
      "b": "**Infezione** del disco e delle vertebre vicine. Sulla lastra i **margini delle vertebre** che si guardano sono **erosi**, irregolari, con osso nuovo intorno.\n\nIl cane ha **dolore** alla schiena e spesso febbre. All'inizio la lastra può essere ancora normale."
     },
     {
      "t": "learn",
      "h": "Vertebre malformate",
      "b": "Nelle razze con la coda arricciata (**bulldog francese**, **carlino**, bulldog inglese) sono frequenti le **emivertebre**: vertebre a forma di cuneo che deviano la colonna.\n\nSpesso sono senza sintomi, a volte comprimono il midollo."
     },
     {
      "t": "match",
      "q": "Abbina il reperto",
      "p": [
       [
        "Ponti di osso sotto le vertebre",
        "Spondilosi deformante"
       ],
       [
        "Margini vertebrali erosi con febbre",
        "Discospondilite"
       ],
       [
        "Vertebra a cuneo nel bulldog francese",
        "Emivertebra"
       ],
       [
        "Disco bianco nel bassotto",
        "Disco mineralizzato"
       ]
      ]
     }
    ]
   },
   {
    "name": "Cranio e denti",
    "steps": [
     {
      "t": "learn",
      "h": "Il cranio è difficile",
      "b": "Nel cranio tante ossa si **sovrappongono**: in una lastra normale è difficile vedere bene naso, orecchie e articolazioni della mandibola.\n\nSi usano **proiezioni speciali** (per esempio a bocca aperta per le bolle timpaniche) oppure, sempre più spesso, la **TC**."
     },
     {
      "t": "learn",
      "h": "Le radiografie dentali",
      "b": "Per i denti si usano **lastre o sensori piccoli** messi **dentro la bocca**, in anestesia. Così ogni dente si vede bene, compresa la **radice**, che è sotto la gengiva.\n\nUna lastra del cranio intero non basta per studiare i denti."
     },
     {
      "t": "learn",
      "h": "Un dente di gatto vero",
      "b": "Questa è una radiografia dentale della **mandibola sinistra di un gatto**. Il dente indicato come 307 (terzo premolare inferiore sinistro) ha una **lesione da riassorbimento**: la struttura del dente è stata erosa e in parte sostituita da osso.\n\nIl dente è stato **estratto**.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Feline%20tooth%20resorption%20-%20dental%20radiograph%20of%20the%20left%20mandibular%20third%20premolar%20(307).png?width=1000",
       "credit": "Corak80, Wikimedia Commons, CC BY-SA 4.0",
       "href": "https://commons.wikimedia.org/wiki/File:Feline_tooth_resorption_-_dental_radiograph_of_the_left_mandibular_third_premolar_(307).png"
      }
     },
     {
      "t": "mc",
      "q": "Perché per le lesioni da riassorbimento del gatto la radiografia dentale è indispensabile?",
      "o": [
       "Perché gran parte del danno è nella radice, sotto la gengiva",
       "Perché il gatto non apre la bocca",
       "Non è indispensabile"
      ],
      "a": 0,
      "why": "Spesso la corona sembra quasi normale mentre la radice è già distrutta.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Feline%20tooth%20resorption%20-%20dental%20radiograph%20of%20the%20left%20mandibular%20third%20premolar%20(307).png?width=1000",
       "credit": "Corak80, Wikimedia Commons, CC BY-SA 4.0",
       "href": "https://commons.wikimedia.org/wiki/File:Feline_tooth_resorption_-_dental_radiograph_of_the_left_mandibular_third_premolar_(307).png"
      }
     },
     {
      "t": "learn",
      "h": "Bolle timpaniche",
      "b": "Le **bolle timpaniche** sono le \"casse\" ossee dell'orecchio medio. Normalmente sono piene d'aria (scure).\n\nSe sono **opache** (bianche) o con parete ispessita, fa pensare a **otite media**. Nel gatto giovane una causa tipica è il **polipo nasofaringeo**."
     },
     {
      "t": "mc",
      "q": "Bolla timpanica opaca invece che scura. Cosa suggerisce?",
      "o": [
       "Otite media",
       "Orecchio normale",
       "Frattura del naso"
      ],
      "a": 0,
      "why": "Una bolla normale contiene aria; se è opaca contiene liquido o tessuto."
     },
     {
      "t": "tf",
      "q": "Nel gatto le fratture della mandibola dopo una caduta dall'alto sono frequenti, soprattutto alla sinfisi (il punto dove si uniscono le due metà).",
      "a": true,
      "why": "Nella sindrome da caduta dall'alto il gatto batte spesso il mento."
     }
    ]
   },
   {
    "name": "Ecografia: cosa vede in più",
    "steps": [
     {
      "t": "learn",
      "h": "Un altro modo di guardare",
      "b": "L'**ecografia** usa **ultrasuoni**, non radiazioni. Mostra la **struttura interna** degli organi (fegato, milza, reni, intestino, vescica, utero) e il **movimento** in tempo reale.\n\nLa radiografia invece mostra bene **forma, dimensioni e posizione** e soprattutto **ossa e polmoni**."
     },
     {
      "t": "learn",
      "h": "I limiti",
      "b": "Gli ultrasuoni **non passano** attraverso **aria** e **osso**: per questo l'ecografia vede poco i polmoni pieni d'aria e niente dentro le ossa.\n\nDipende molto dall'**esperienza** di chi la fa."
     },
     {
      "t": "mc",
      "q": "Quale organo l'ecografia studia male perché pieno d'aria?",
      "o": [
       "Polmone",
       "Fegato",
       "Vescica"
      ],
      "a": 0,
      "why": "L'aria riflette gli ultrasuoni e blocca l'immagine."
     },
     {
      "t": "learn",
      "h": "Liquidi",
      "b": "L'ecografia trova anche **piccole quantità di liquido** libero in addome o torace, che sulla lastra non si vedono.\n\nIn emergenza si fa un'ecografia rapida in pochi punti (**FAST**) per cercare **sangue in addome** dopo un trauma o liquido intorno al cuore."
     },
     {
      "t": "learn",
      "h": "Gravidanza",
      "b": "Con l'ecografia la gravidanza si vede **presto**, intorno ai **25 giorni**, e si vede il **battito del cuore** dei feti, cioè se sono vivi.\n\nLa radiografia vede i feti solo quando lo scheletro diventa osso, dopo circa **42–45 giorni**, ma è migliore per **contarli**."
     },
     {
      "t": "match",
      "q": "Quale esame scegli?",
      "p": [
       [
        "Battito dei feti",
        "Ecografia: movimento in tempo reale"
       ],
       [
        "Contare i feti a fine gravidanza",
        "Radiografia: scheletri visibili"
       ],
       [
        "Frattura di un osso",
        "Radiografia: l'osso si vede bene"
       ],
       [
        "Poco liquido libero in addome",
        "Ecografia: vede anche poco liquido"
       ]
      ]
     },
     {
      "t": "learn",
      "h": "Calcoli e utero",
      "b": "Con l'ecografia si vedono anche i **calcoli invisibili** alla lastra (come gli urati) e lo **spessore della parete** della vescica.\n\nÈ l'esame chiave per la **piometra**: utero pieno di liquido."
     },
     {
      "t": "tf",
      "q": "L'ecografia usa radiazioni come la radiografia.",
      "a": false,
      "why": "Usa ultrasuoni: non ci sono radiazioni ionizzanti."
     }
    ]
   },
   {
    "name": "Casi veri: torsione gastrica",
    "steps": [
     {
      "t": "learn",
      "h": "Ripasso veloce",
      "b": "Nella **torsione gastrica** (GDV) lo stomaco si riempie di gas e **ruota su se stesso**. La proiezione migliore è la **laterale destra** (cane sdraiato sul fianco destro)."
     },
     {
      "t": "learn",
      "h": "Guardiamo una lastra con le etichette",
      "b": "Cane di grossa taglia, laterale. La grande zona **scura** è lo **stomaco pieno di gas**.\n\nIl **piloro** e il **duodeno** si trovano in una posizione **anomala**, davanti al corpo dello stomaco, separati da una **piega**: è la compartimentazione tipica della torsione.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/GDV%20x-ray.JPG?width=1000",
       "credit": "Joel Mills, Wikimedia Commons, CC BY-SA 3.0",
       "href": "https://commons.wikimedia.org/wiki/File:GDV_x-ray.JPG"
      }
     },
     {
      "t": "mc",
      "q": "In questa lastra, qual è la grande area scura nell'addome?",
      "o": [
       "Stomaco pieno di gas",
       "Polmone",
       "Vescica piena di urina"
      ],
      "a": 0,
      "why": "Il gas è nero sulla lastra: lo stomaco disteso ne è pieno.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/GDV%20x-ray.JPG?width=1000",
       "credit": "Joel Mills, Wikimedia Commons, CC BY-SA 3.0",
       "href": "https://commons.wikimedia.org/wiki/File:GDV_x-ray.JPG"
      }
     },
     {
      "t": "learn",
      "h": "Dilatazione o torsione?",
      "b": "**Dilatazione semplice**: stomaco pieno di gas ma nella **posizione normale**.\n\n**Torsione**: il **piloro si sposta** in alto e verso sinistra, e una **banda di tessuto** divide lo stomaco in due \"bolle\".\n\nLa distinzione conta, ma in un cane in shock con addome gonfio si **stabilizza e si decomprime** subito."
     },
     {
      "t": "mc",
      "q": "Questa è una laterale destra di un cane con addome gonfio. Cosa vedi?",
      "o": [
       "Stomaco enormemente disteso dal gas, compatibile con dilatazione-torsione",
       "Addome normale",
       "Vescica piena"
      ],
      "a": 0,
      "why": "Lo stomaco disteso occupa gran parte dell'addome: in un cane con quei sintomi è un'emergenza chirurgica.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Gdv2.jpg?width=1000",
       "credit": "Cokehabit, Wikimedia Commons, CC BY-SA 3.0",
       "href": "https://commons.wikimedia.org/wiki/File:Gdv2.jpg"
      }
     },
     {
      "t": "learn",
      "h": "Dopo la lastra",
      "b": "Il cane va **stabilizzato** (fluidi, decompressione dello stomaco con sonda o ago) e poi **operato**: si riporta lo stomaco in posizione e lo si fissa alla parete (**gastropessi**) per evitare che ruoti di nuovo."
     },
     {
      "t": "tf",
      "q": "La gastropessi serve a fissare lo stomaco alla parete per evitare nuove torsioni.",
      "a": true,
      "why": "Riduce molto il rischio di recidiva."
     },
     {
      "t": "match",
      "q": "Abbina",
      "p": [
       [
        "Proiezione migliore per la GDV",
        "Laterale destra"
       ],
       [
        "Piloro spostato e banda di tessuto",
        "Torsione"
       ],
       [
        "Stomaco con gas in posizione normale",
        "Dilatazione semplice"
       ],
       [
        "Fissare lo stomaco alla parete",
        "Gastropessi"
       ]
      ]
     }
    ]
   },
   {
    "name": "Casi veri: calcoli in vescica",
    "steps": [
     {
      "t": "learn",
      "h": "Una lastra vera",
      "b": "Laterale dell'addome caudale di un **gatto**. La freccia indica un **calcolo di struvite** in vescica: una piccola struttura **bianca**, più opaca dei tessuti intorno.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/BladderStone.jpg?width=1000",
       "credit": "Bludwar, Wikimedia Commons, pubblico dominio",
       "href": "https://commons.wikimedia.org/wiki/File:BladderStone.jpg"
      }
     },
     {
      "t": "mc",
      "q": "Cosa indica la freccia?",
      "o": [
       "Un calcolo in vescica",
       "Un rene",
       "Una vertebra"
      ],
      "a": 0,
      "why": "È una struttura minerale bianca nella vescica: un calcolo.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/BladderStone.jpg?width=1000",
       "credit": "Bludwar, Wikimedia Commons, pubblico dominio",
       "href": "https://commons.wikimedia.org/wiki/File:BladderStone.jpg"
      }
     },
     {
      "t": "learn",
      "h": "Quali calcoli si vedono",
      "b": "Ben visibili: **struvite** e **ossalato di calcio**.\n\nPoco visibili o invisibili: **urati** e **cistina**. Anche i calcoli **molto piccoli** possono sfuggire.\n\nPer questo, se il sospetto c'è e la lastra è negativa, si fa l'**ecografia**."
     },
     {
      "t": "tf",
      "q": "Una lastra senza calcoli visibili esclude sempre i calcoli.",
      "a": false,
      "why": "Urati, cistina e calcoli piccoli possono non vedersi: serve l'ecografia."
     },
     {
      "t": "learn",
      "h": "Non dimenticare l'uretra",
      "b": "Nel **cane maschio** i calcoli si fermano spesso nell'**uretra**, dietro all'osso del pene.\n\nLa lastra deve includere **tutta l'uretra**: si fa anche una laterale con le **zampe posteriori tirate in avanti**, così l'uretra non è coperta dalle ossa delle cosce."
     },
     {
      "t": "mc",
      "q": "Cane maschio che non riesce a urinare. Dove guardi con attenzione sulla lastra?",
      "o": [
       "Tutta l'uretra, anche dietro all'osso del pene",
       "Solo i reni",
       "Solo il torace"
      ],
      "a": 0,
      "why": "Nel maschio i calcoli si bloccano spesso nell'uretra."
     },
     {
      "t": "learn",
      "h": "Con il contrasto",
      "b": "Se serve vedere meglio la vescica e i calcoli piccoli si può fare una **cistografia a doppio contrasto**: si mette un po' di contrasto e aria in vescica con un catetere.\n\nOggi l'**ecografia** spesso basta."
     },
     {
      "t": "match",
      "q": "Abbina il calcolo a come si vede in lastra",
      "p": [
       [
        "Struvite",
        "Ben visibile"
       ],
       [
        "Urato",
        "Spesso invisibile"
       ],
       [
        "Ossalato di calcio",
        "Molto visibile"
       ],
       [
        "Calcolo di 1 mm",
        "Può sfuggire"
       ]
      ]
     }
    ]
   },
   {
    "name": "Casi veri: gravidanza e conta dei feti",
    "steps": [
     {
      "t": "learn",
      "h": "Quando si vedono",
      "b": "I feti diventano visibili alla lastra quando lo **scheletro si mineralizza**, dopo circa **42–45 giorni** di gravidanza.\n\nPrima la lastra mostra solo un utero ingrossato, simile ad altri problemi dell'utero."
     },
     {
      "t": "learn",
      "h": "Lastra vera di una cagna",
      "b": "Laterale dell'addome di una **cagna gravida**. Nell'addome si riconoscono tanti piccoli **scheletri**: crani, colonne, costole dei cuccioli.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Radio%20gestation.jpg?width=1000",
       "credit": "Fourrure (boulesdefourrure.fr), Wikimedia Commons, CC BY-SA 2.0",
       "href": "https://commons.wikimedia.org/wiki/File:Radio_gestation.jpg"
      }
     },
     {
      "t": "mc",
      "q": "Cosa sono le piccole strutture ossee nell'addome di questa cagna?",
      "o": [
       "Scheletri di feti",
       "Calcoli",
       "Pezzi di osso mangiati"
      ],
      "a": 0,
      "why": "Si riconoscono crani, colonne e costole: sono feti.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Radio%20gestation.jpg?width=1000",
       "credit": "Fourrure (boulesdefourrure.fr), Wikimedia Commons, CC BY-SA 2.0",
       "href": "https://commons.wikimedia.org/wiki/File:Radio_gestation.jpg"
      }
     },
     {
      "t": "learn",
      "h": "Come si contano",
      "b": "Si contano i **crani** e le **colonne vertebrali**, che sono le parti più visibili. Si usano anche due proiezioni.\n\nNelle cucciolate grandi si può **sbagliare di uno o due**, perché i feti si sovrappongono. Serve comunque per sapere quanti cuccioli aspettarsi al parto."
     },
     {
      "t": "mc",
      "q": "Questa è una ventrodorsale di una gatta gravida di circa un mese e mezzo. Secondo chi l'ha pubblicata, quanti feti ci sono?",
      "o": [
       "2",
       "5",
       "9"
      ],
      "a": 1,
      "why": "Contando crani e colonne si trovano cinque feti di dimensioni simili.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Radiography%20of%20a%20pregnant%20cat.jpg?width=1000",
       "credit": "Santamarcanda, Wikimedia Commons, CC BY-SA 4.0",
       "href": "https://commons.wikimedia.org/wiki/File:Radiography_of_a_pregnant_cat.jpg"
      }
     },
     {
      "t": "learn",
      "h": "Feti morti",
      "b": "Segni sulla lastra che fanno pensare a un feto **morto**:\n\n**gas** dentro o intorno al feto,\n\n**ossa del cranio sovrapposte** o collassate,\n\nposizione molto anomala, scheletro \"accartocciato\"."
     },
     {
      "t": "tf",
      "q": "Il gas all'interno di un feto sulla lastra è un segno che il feto può essere morto.",
      "a": true,
      "why": "Il gas compare con la decomposizione."
     },
     {
      "t": "match",
      "q": "Abbina",
      "p": [
       [
        "Prima di circa 42 giorni",
        "Feti non visibili alla lastra"
       ],
       [
        "Contare i cuccioli",
        "Crani e colonne"
       ],
       [
        "Gas nel feto",
        "Possibile morte fetale"
       ],
       [
        "Vedere il battito",
        "Ecografia"
       ]
      ]
     }
    ]
   },
   {
    "name": "Casi veri: versamento ed emotorace",
    "steps": [
     {
      "t": "learn",
      "h": "Una lastra vera",
      "b": "Laterale del torace di un cane con **emotorace**: sangue tra polmoni e parete, dopo un'intossicazione da **rodenticidi anticoagulanti**.\n\nIl liquido occupa la parte **bassa** del torace: i polmoni sono **sollevati e retratti** verso la colonna e il **profilo del cuore non si vede** più.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/H%C3%A9mothorax.jpg?width=1000",
       "credit": "Fourrure (boulesdefourrure.fr), Wikimedia Commons, CC BY-SA 2.0",
       "href": "https://commons.wikimedia.org/wiki/File:H%C3%A9mothorax.jpg"
      }
     },
     {
      "t": "mc",
      "q": "In questa lastra, perché il profilo del cuore non si vede?",
      "o": [
       "Il liquido ha la stessa opacità del cuore e ne cancella i bordi",
       "Il cuore manca",
       "La lastra è troppo scura"
      ],
      "a": 0,
      "why": "È il segno della silhouette: liquido e cuore hanno la stessa opacità.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/H%C3%A9mothorax.jpg?width=1000",
       "credit": "Fourrure (boulesdefourrure.fr), Wikimedia Commons, CC BY-SA 2.0",
       "href": "https://commons.wikimedia.org/wiki/File:H%C3%A9mothorax.jpg"
      }
     },
     {
      "t": "learn",
      "h": "Quale liquido?",
      "b": "La lastra dice che **c'è liquido**, ma non **che tipo**: sangue, pus (piotorace), chilo (linfa), trasudato.\n\nPer saperlo si fa la **toracocentesi** e si analizza il liquido."
     },
     {
      "t": "tf",
      "q": "Dalla lastra si capisce se il liquido nel torace è sangue o pus.",
      "a": false,
      "why": "Tutti i liquidi hanno la stessa opacità: serve analizzarli."
     },
     {
      "t": "learn",
      "h": "Prima il paziente",
      "b": "Un animale con versamento grave **respira male**: metterlo sul fianco per la lastra può farlo peggiorare.\n\nSpesso prima si fa un'**ecografia rapida** del torace e la **toracocentesi**, con il paziente in posizione comoda e in ossigeno; la lastra si fa quando è più stabile."
     },
     {
      "t": "mc",
      "q": "Gatto con grave difficoltà respiratoria e sospetto versamento. Cosa si fa per prima cosa?",
      "o": [
       "Lastra laterale subito, tenendolo fermo sul fianco",
       "Ossigeno, ecografia rapida e toracocentesi se c'è liquido",
       "Lo si manda a casa"
      ],
      "a": 1,
      "why": "Lo stress della lastra può essere fatale: prima si stabilizza."
     },
     {
      "t": "learn",
      "h": "Collegare con la clinica",
      "b": "In questo caso il versamento era sangue da **rodenticidi**: il PT sarebbe allungato e la cura è la **vitamina K1**, oltre al supporto.\n\nUna lastra è sempre più utile quando si mette insieme alla storia e agli esami."
     },
     {
      "t": "match",
      "q": "Abbina il liquido al nome",
      "p": [
       [
        "Sangue",
        "Emotorace"
       ],
       [
        "Pus",
        "Piotorace"
       ],
       [
        "Linfa",
        "Chilotorace"
       ],
       [
        "Aria",
        "Pneumotorace"
       ]
      ]
     }
    ]
   },
   {
    "name": "Casi veri: metastasi nei polmoni",
    "steps": [
     {
      "t": "learn",
      "h": "Perché si cercano",
      "b": "Molti tumori maligni (per esempio **carcinoma mammario**, **osteosarcoma**, emangiosarcoma) si diffondono ai **polmoni**.\n\nPrima di una chirurgia importante si fa sempre una lastra del torace per cercare **metastasi**: cambia la prognosi e le scelte."
     },
     {
      "t": "learn",
      "h": "Tre proiezioni",
      "b": "Per cercare metastasi si fanno **tre proiezioni**: **laterale destra**, **laterale sinistra** e **ventrodorsale** (o dorsoventrale).\n\nIl polmone che sta **in alto** si gonfia di più e mostra meglio i noduli: con una sola laterale se ne perdono molti."
     },
     {
      "t": "mc",
      "q": "Perché per cercare metastasi si fanno entrambe le laterali?",
      "o": [
       "Il polmone in alto è più aerato e mostra meglio i noduli",
       "Per fare più lastre",
       "Non serve"
      ],
      "a": 0,
      "why": "Il lato in basso si sgonfia e nasconde i noduli."
     },
     {
      "t": "learn",
      "h": "Una lastra vera",
      "b": "Torace di una cagna con **carcinoma mammario metastatico**. I polmoni sono pieni di **innumerevoli piccoli noduli** in tutti i lobi: un quadro chiamato **miliare**.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Carcinome%20mammaire%20m%C3%A9tastatique.jpg?width=1000",
       "credit": "Fourrure (boulesdefourrure.fr), Wikimedia Commons, CC BY-SA 2.0",
       "href": "https://commons.wikimedia.org/wiki/File:Carcinome_mammaire_m%C3%A9tastatique.jpg"
      }
     },
     {
      "t": "mc",
      "q": "Come descriveresti il quadro polmonare di questa cagna con tumore mammario?",
      "o": [
       "Polmoni normali",
       "Tantissimi piccoli noduli diffusi: metastasi",
       "Pneumotorace"
      ],
      "a": 1,
      "why": "I noduli diffusi in tutto il polmone in una cagna con tumore mammario sono metastasi.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Carcinome%20mammaire%20m%C3%A9tastatique.jpg?width=1000",
       "credit": "Fourrure (boulesdefourrure.fr), Wikimedia Commons, CC BY-SA 2.0",
       "href": "https://commons.wikimedia.org/wiki/File:Carcinome_mammaire_m%C3%A9tastatique.jpg"
      }
     },
     {
      "t": "learn",
      "h": "Non tutti i puntini sono metastasi",
      "b": "Nei cani **anziani** si trovano spesso degli **osteomi polmonari**: puntini **piccolissimi, molto bianchi e con margini netti**, come granelli di sabbia. Sono **benigni**, non danno problemi.\n\nAnche un **vaso visto di punta** sembra un nodulo: è vicino a un altro vaso dello stesso calibro.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Pulmosteon2.JPG?width=1000",
       "credit": "Uwe Gille, Wikimedia Commons, CC BY-SA 3.0",
       "href": "https://commons.wikimedia.org/wiki/File:Pulmosteon2.JPG"
      }
     },
     {
      "t": "tf",
      "q": "I puntini molto piccoli, bianchissimi e netti indicati dalle frecce sono più probabilmente osteomi polmonari benigni.",
      "a": true,
      "why": "Gli osteomi sono minerali, molto opachi e piccoli; le metastasi di solito sono più grandi, di opacità tessuto molle.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Pulmosteon2.JPG?width=1000",
       "credit": "Uwe Gille, Wikimedia Commons, CC BY-SA 3.0",
       "href": "https://commons.wikimedia.org/wiki/File:Pulmosteon2.JPG"
      }
     },
     {
      "t": "learn",
      "h": "I limiti della lastra",
      "b": "Un nodulo si vede alla lastra solo quando è di circa **qualche millimetro** (spesso intorno ai 5 mm). La **TC** è molto più sensibile.\n\nUna lastra negativa **riduce** il rischio ma non esclude piccole metastasi."
     }
    ]
   },
   {
    "name": "Casi veri: malattie dei bronchi",
    "steps": [
     {
      "t": "learn",
      "h": "Ripasso",
      "b": "Nel **pattern bronchiale** le pareti dei bronchi sono ispessite: di lato sembrano **binari**, di punta **ciambelle**. Nel **pattern interstiziale** c'è una velatura diffusa che sfuma i vasi."
     },
     {
      "t": "learn",
      "h": "Una lastra vera",
      "b": "Laterale del torace di un cane con **broncopneumopatia eosinofilica**, una malattia infiammatoria dei bronchi.\n\nLe **frecce rosse** indicano le alterazioni **bronchiali**, quelle **gialle** le alterazioni **interstiziali**. I segni qui sono **lievi**.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Eosinophilic%20Bronchopneumopathy.jpg?width=1000",
       "credit": "Kalumet, Wikimedia Commons, CC BY-SA 4.0",
       "href": "https://commons.wikimedia.org/wiki/File:Eosinophilic_Bronchopneumopathy.jpg"
      }
     },
     {
      "t": "mc",
      "q": "Cosa indicano le frecce rosse in questa lastra?",
      "o": [
       "Alterazioni bronchiali",
       "Fratture delle costole",
       "Il cuore"
      ],
      "a": 0,
      "why": "Le frecce rosse segnano pareti bronchiali ispessite.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Eosinophilic%20Bronchopneumopathy.jpg?width=1000",
       "credit": "Kalumet, Wikimedia Commons, CC BY-SA 4.0",
       "href": "https://commons.wikimedia.org/wiki/File:Eosinophilic_Bronchopneumopathy.jpg"
      }
     },
     {
      "t": "learn",
      "h": "L'asma del gatto",
      "b": "Nel gatto con **asma** si vedono spesso:\n\n**pattern bronchiale**,\n\npolmoni **iperespansi** (diaframma appiattito e spostato indietro, per l'aria intrappolata),\n\na volte il **lobo medio destro collassato** (più opaco), per un tappo di muco."
     },
     {
      "t": "tf",
      "q": "Nel gatto asmatico il diaframma può apparire appiattito perché l'aria resta intrappolata nei polmoni.",
      "a": true,
      "why": "I bronchi ristretti fanno uscire male l'aria: i polmoni restano più gonfi."
     },
     {
      "t": "learn",
      "h": "Lastra normale non vuol dire bronchi sani",
      "b": "Nelle malattie dei bronchi la lastra può essere **quasi normale** anche quando l'animale tossisce molto.\n\nLa diagnosi si completa con il **lavaggio broncoalveolare** (si analizzano le cellule nei bronchi) e, se serve, la broncoscopia o la TC."
     },
     {
      "t": "mc",
      "q": "Un cane tossisce da mesi ma la lastra è quasi normale. Come si può proseguire?",
      "o": [
       "Concludere che non ha niente",
       "Lavaggio broncoalveolare o broncoscopia",
       "Ripetere la lastra ogni giorno"
      ],
      "a": 1,
      "why": "Le malattie dei bronchi possono dare lastre poco alterate: servono esami diretti."
     },
     {
      "t": "match",
      "q": "Abbina il segno al quadro",
      "p": [
       [
        "Binari e ciambelle",
        "Pattern bronchiale"
       ],
       [
        "Diaframma appiattito",
        "Iperespansione"
       ],
       [
        "Lobo medio destro opaco nel gatto",
        "Collasso da tappo di muco"
       ],
       [
        "Velatura diffusa",
        "Pattern interstiziale"
       ]
      ]
     }
    ]
   },
   {
    "name": "Casi veri: fratture e guarigione",
    "steps": [
     {
      "t": "learn",
      "h": "Due proiezioni, sempre",
      "b": "Ecco una frattura vera vista in **due proiezioni perpendicolari**: a sinistra una, a destra l'altra. È la gamba posteriore di un **cucciolo**: si vedono **tibia e fibula fratturate** con una grossa **scheggia**.\n\nIn una sola proiezione lo spostamento dei frammenti si capisce molto meno.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Fracture%20tibia%2Bfibula.jpg?width=1000",
       "credit": "Fourrure (boulesdefourrure.fr), Wikimedia Commons, CC BY-SA 2.0",
       "href": "https://commons.wikimedia.org/wiki/File:Fracture_tibia%2Bfibula.jpg"
      }
     },
     {
      "t": "mc",
      "q": "Quali ossa sono fratturate in questo cucciolo?",
      "o": [
       "Tibia e fibula",
       "Radio e ulna",
       "Femore"
      ],
      "a": 0,
      "why": "È la gamba posteriore sotto il ginocchio: tibia e fibula.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Fracture%20tibia%2Bfibula.jpg?width=1000",
       "credit": "Fourrure (boulesdefourrure.fr), Wikimedia Commons, CC BY-SA 2.0",
       "href": "https://commons.wikimedia.org/wiki/File:Fracture_tibia%2Bfibula.jpg"
      }
     },
     {
      "t": "tf",
      "q": "In un cucciolo, le linee scure vicino alle estremità delle ossa sono sempre fratture.",
      "a": false,
      "why": "Sono le fisi, le linee di accrescimento: normali nei giovani."
     },
     {
      "t": "learn",
      "h": "Dopo la riduzione",
      "b": "La stessa frattura **dopo la riduzione**: i frammenti sono stati riallineati e l'arto è stato immobilizzato con un **bendaggio di Robert Jones**.\n\nSi fa sempre una lastra **dopo** la riduzione per controllare l'allineamento.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Fracture%20tibia%2Bfibula%20r%C3%A9duite.jpg?width=1000",
       "credit": "Fourrure (boulesdefourrure.fr), Wikimedia Commons, CC BY-SA 2.0",
       "href": "https://commons.wikimedia.org/wiki/File:Fracture_tibia%2Bfibula_r%C3%A9duite.jpg"
      }
     },
     {
      "t": "learn",
      "h": "La guarigione",
      "b": "Le ossa guariscono formando un **callo osseo**: all'inizio è una \"nuvola\" di osso nuovo intorno alla frattura, poi si **rimodella**.\n\nNei **giovani** il callo compare in poche settimane; negli adulti ci vuole di più. Una frattura che dopo mesi non mostra callo e ha margini arrotondati può essere una **non-unione**."
     },
     {
      "t": "learn",
      "h": "Impianti sulla lastra",
      "b": "Viti, placche e chiodi sono **metallo**: bianchissimi. Questa lastra mostra un ginocchio dopo una **TPLO**, un intervento per la **rottura del crociato**: si taglia e ruota la parte alta della tibia e la si fissa con una **placca e viti**.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Tplo%20roentgen%2001.jpg?width=1000",
       "credit": "Dr. Helmut Steger, Wikimedia Commons, CC BY-SA 3.0",
       "href": "https://commons.wikimedia.org/wiki/File:Tplo_roentgen_01.jpg"
      }
     },
     {
      "t": "mc",
      "q": "Cosa è la struttura bianchissima su questa tibia?",
      "o": [
       "Una placca con viti dopo un intervento al crociato (TPLO)",
       "Un tumore",
       "Un calcolo"
      ],
      "a": 0,
      "why": "Il metallo è la struttura più opaca: è l'impianto della TPLO.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Tplo%20roentgen%2001.jpg?width=1000",
       "credit": "Dr. Helmut Steger, Wikimedia Commons, CC BY-SA 3.0",
       "href": "https://commons.wikimedia.org/wiki/File:Tplo_roentgen_01.jpg"
      }
     },
     {
      "t": "match",
      "q": "Abbina",
      "p": [
       [
        "Nuvola di osso nuovo intorno alla frattura",
        "Callo osseo"
       ],
       [
        "Nessun callo dopo mesi",
        "Possibile non-unione"
       ],
       [
        "Placca e viti sulla tibia",
        "TPLO"
       ],
       [
        "Lastra dopo il riallineamento",
        "Controllo della riduzione"
       ]
      ]
     }
    ]
   },
   {
    "name": "Casi veri: displasia dell'anca",
    "steps": [
     {
      "t": "learn",
      "h": "L'angolo di Norberg",
      "b": "Sulla ventrodorsale con arti estesi si trova il **centro della testa di ogni femore** e si uniscono con una linea. Da ogni centro si traccia una linea fino al **bordo anteriore dell'acetabolo**.\n\nL'angolo tra le due linee è l'**angolo di Norberg**. Secondo i criteri FCI un'anca normale ha un angolo di **105° o più**."
     },
     {
      "t": "learn",
      "h": "Un caso vero",
      "b": "Bacino di un **rottweiler**. In **giallo** il valore di riferimento (105°), in **blu** gli angoli misurati: **97° e 95°**. Le teste dei femori non sono ben coperte dall'acetabolo.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Hueftgelenksdysplasie%20Norberg.jpg?width=1000",
       "credit": "Kalumet, Wikimedia Commons, CC BY-SA 3.0",
       "href": "https://commons.wikimedia.org/wiki/File:Hueftgelenksdysplasie_Norberg.jpg"
      }
     },
     {
      "t": "mc",
      "q": "Angoli di Norberg di 97° e 95°. Cosa indicano?",
      "o": [
       "Anche normali",
       "Lassità e displasia dell'anca",
       "Fratture del bacino"
      ],
      "a": 1,
      "why": "Sotto 105° le teste femorali non sono ben contenute: displasia.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Hueftgelenksdysplasie%20Norberg.jpg?width=1000",
       "credit": "Kalumet, Wikimedia Commons, CC BY-SA 3.0",
       "href": "https://commons.wikimedia.org/wiki/File:Hueftgelenksdysplasie_Norberg.jpg"
      }
     },
     {
      "t": "learn",
      "h": "La linea di Morgan",
      "b": "Uno dei **primi segni di artrosi** nella displasia: una sottile linea di **osso nuovo** sul collo del femore (indicata dalla freccia).\n\nCompare quando l'articolazione lavora male da tempo.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Morgan-Linie.jpg?width=1000",
       "credit": "Uwe Gille, Wikimedia Commons, CC BY-SA 3.0",
       "href": "https://commons.wikimedia.org/wiki/File:Morgan-Linie.jpg"
      }
     },
     {
      "t": "tf",
      "q": "La linea di Morgan è un segno precoce di artrosi dell'anca.",
      "a": true,
      "why": "È osso nuovo sul collo del femore dovuto all'instabilità dell'articolazione.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Morgan-Linie.jpg?width=1000",
       "credit": "Uwe Gille, Wikimedia Commons, CC BY-SA 3.0",
       "href": "https://commons.wikimedia.org/wiki/File:Morgan-Linie.jpg"
      }
     },
     {
      "t": "learn",
      "h": "La valutazione ufficiale",
      "b": "Per la valutazione ufficiale FCI i cani devono avere un'**età minima** (in genere **12 mesi**, di più per alcune razze grandi) e la lastra si fa in **sedazione**.\n\nIl risultato va da **A** (nessun segno di displasia) a **E** (displasia grave). Serve per scegliere i riproduttori."
     },
     {
      "t": "mc",
      "q": "Perché la lastra ufficiale per la displasia si fa in sedazione?",
      "o": [
       "Per un posizionamento perfetto e muscoli rilassati",
       "Per far dormire il proprietario",
       "Non si fa in sedazione"
      ],
      "a": 0,
      "why": "Un posizionamento storto o muscoli tesi falsano la valutazione."
     },
     {
      "t": "match",
      "q": "Abbina",
      "p": [
       [
        "Angolo di Norberg 105° o più",
        "Normale secondo FCI"
       ],
       [
        "Grado A",
        "Nessun segno di displasia"
       ],
       [
        "Grado E",
        "Displasia grave"
       ],
       [
        "Linea di Morgan",
        "Segno precoce di artrosi"
       ]
      ]
     }
    ]
   },
   {
    "name": "Casi veri: osteosarcoma",
    "steps": [
     {
      "t": "learn",
      "h": "Una lastra vera",
      "b": "Arto posteriore di un cane con **osteosarcoma** vicino al **ginocchio**.\n\nL'osso normale è sostituito da una zona **disordinata**: parti **distrutte** (lisi) e **osso nuovo irregolare** che cresce verso l'esterno, con i tessuti molli intorno gonfi.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Ost%C3%A9osarcome.jpg?width=1000",
       "credit": "Fourrure (boulesdefourrure.fr), Wikimedia Commons, CC BY-SA 2.0",
       "href": "https://commons.wikimedia.org/wiki/File:Ost%C3%A9osarcome.jpg"
      }
     },
     {
      "t": "mc",
      "q": "Quali due cose si vedono insieme in questa lesione?",
      "o": [
       "Distruzione dell'osso e osso nuovo irregolare",
       "Solo una frattura netta",
       "Osso perfettamente normale"
      ],
      "a": 0,
      "why": "Lisi e proliferazione insieme sono tipiche di una lesione aggressiva come l'osteosarcoma.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Ost%C3%A9osarcome.jpg?width=1000",
       "credit": "Fourrure (boulesdefourrure.fr), Wikimedia Commons, CC BY-SA 2.0",
       "href": "https://commons.wikimedia.org/wiki/File:Ost%C3%A9osarcome.jpg"
      }
     },
     {
      "t": "learn",
      "h": "Lesione aggressiva o no",
      "b": "Segni di **aggressività**:\n\nmargini **sfumati** tra osso sano e malato,\n\ndistruzione della **corticale**,\n\nosso nuovo a **raggi di sole** o il **triangolo di Codman** (il periostio sollevato ai bordi),\n\ncrescita **veloce** tra una lastra e l'altra.\n\nUna lesione **benigna** ha invece margini netti e una corticale integra."
     },
     {
      "t": "tf",
      "q": "Margini netti e corticale integra fanno pensare a una lesione aggressiva.",
      "a": false,
      "why": "Sono segni di una lesione non aggressiva."
     },
     {
      "t": "learn",
      "h": "Non solo tumore",
      "b": "Anche alcune **infezioni dell'osso** (osteomieliti batteriche o da funghi) possono sembrare aggressive.\n\nLa diagnosi si conferma con un **ago aspirato** o una **biopsia** dell'osso."
     },
     {
      "t": "learn",
      "h": "Sempre il torace",
      "b": "Quando si sospetta un osteosarcoma si fa subito la lastra del **torace in tre proiezioni** per cercare **metastasi polmonari**, perché cambiano la prognosi e le scelte."
     },
     {
      "t": "mc",
      "q": "Dopo aver visto questa lesione, quale altro esame è indispensabile?",
      "o": [
       "Lastre del torace in tre proiezioni",
       "Esame delle feci",
       "Test di Schirmer"
      ],
      "a": 0,
      "why": "L'osteosarcoma dà spesso metastasi ai polmoni.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Ost%C3%A9osarcome.jpg?width=1000",
       "credit": "Fourrure (boulesdefourrure.fr), Wikimedia Commons, CC BY-SA 2.0",
       "href": "https://commons.wikimedia.org/wiki/File:Ost%C3%A9osarcome.jpg"
      }
     },
     {
      "t": "match",
      "q": "Abbina",
      "p": [
       [
        "Triangolo di Codman",
        "Segno di aggressività"
       ],
       [
        "Corticale integra e margini netti",
        "Lesione non aggressiva"
       ],
       [
        "Conferma della diagnosi",
        "Biopsia o ago aspirato"
       ],
       [
        "Ricerca di metastasi",
        "Torace in tre proiezioni"
       ]
      ]
     }
    ]
   },
   {
    "name": "Esame finale: lastre da diagnosticare",
    "steps": [
     {
      "t": "learn",
      "h": "Come funziona",
      "b": "In questa lezione ci sono **solo lastre**, una dopo l'altra. Usa il metodo: controlla la proiezione, guarda tutta l'immagine, descrivi, poi scegli.\n\nAlcune le hai già viste, altre sono nuove."
     },
     {
      "t": "mc",
      "q": "Lastra di un cane che ha ingoiato qualcosa. Cosa vedi nello stomaco?",
      "o": [
       "Un oggetto rotondo radiopaco: un corpo estraneo (un tappo di bottiglia)",
       "Un calcolo renale",
       "Un feto"
      ],
      "a": 0,
      "why": "Un oggetto con forma regolare e bordi bianchi nello stomaco è un corpo estraneo. In questo caso era il tappo di una bottiglia di ketchup.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Bottle%20top%20swallowed%20by%20dog%202.JPG?width=1000",
       "credit": "Joel Mills, Wikimedia Commons, CC BY-SA 3.0",
       "href": "https://commons.wikimedia.org/wiki/File:Bottle_top_swallowed_by_dog_2.JPG"
      }
     },
     {
      "t": "mc",
      "q": "Laterale destra dell'addome di un cane. Diagnosi più probabile?",
      "o": [
       "Dilatazione-torsione gastrica",
       "Gravidanza",
       "Calcoli"
      ],
      "a": 0,
      "why": "Stomaco enormemente pieno di gas con quei sintomi: GDV.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Gdv2.jpg?width=1000",
       "credit": "Cokehabit, Wikimedia Commons, CC BY-SA 3.0",
       "href": "https://commons.wikimedia.org/wiki/File:Gdv2.jpg"
      }
     },
     {
      "t": "mc",
      "q": "Lastra laterale dell'addome di un gatto. Cosa indica la freccia?",
      "o": [
       "Calcolo in vescica",
       "Feci nel colon",
       "Rene normale"
      ],
      "a": 0,
      "why": "È un calcolo di struvite in vescica.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/BladderStone.jpg?width=1000",
       "credit": "Bludwar, Wikimedia Commons, pubblico dominio",
       "href": "https://commons.wikimedia.org/wiki/File:BladderStone.jpg"
      }
     },
     {
      "t": "mc",
      "q": "Torace di una cagna intossicata da veleno per topi anticoagulante. Cosa vedi?",
      "o": [
       "Versamento: il liquido nasconde il cuore e solleva i polmoni",
       "Torace normale",
       "Pneumotorace"
      ],
      "a": 0,
      "why": "È un emotorace da rodenticidi anticoagulanti.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/H%C3%A9mothorax.jpg?width=1000",
       "credit": "Fourrure (boulesdefourrure.fr), Wikimedia Commons, CC BY-SA 2.0",
       "href": "https://commons.wikimedia.org/wiki/File:H%C3%A9mothorax.jpg"
      }
     },
     {
      "t": "mc",
      "q": "Bacino di un rottweiler: gli angoli indicati in blu sono 97° e 95°. Diagnosi?",
      "o": [
       "Displasia dell'anca",
       "Lussazione della rotula",
       "Anche normali"
      ],
      "a": 0,
      "why": "Angoli di Norberg sotto 105°.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Hueftgelenksdysplasie%20Norberg.jpg?width=1000",
       "credit": "Kalumet, Wikimedia Commons, CC BY-SA 3.0",
       "href": "https://commons.wikimedia.org/wiki/File:Hueftgelenksdysplasie_Norberg.jpg"
      }
     },
     {
      "t": "mc",
      "q": "Lastra del torace di un cane. Cosa sono più probabilmente i puntini piccolissimi e bianchissimi indicati dalle frecce?",
      "o": [
       "Osteomi polmonari benigni",
       "Metastasi grandi",
       "Fratture costali"
      ],
      "a": 0,
      "why": "Sono minerali piccolissimi e netti: osteomi.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Pulmosteon2.JPG?width=1000",
       "credit": "Uwe Gille, Wikimedia Commons, CC BY-SA 3.0",
       "href": "https://commons.wikimedia.org/wiki/File:Pulmosteon2.JPG"
      }
     },
     {
      "t": "mc",
      "q": "Cagna con tumore mammario. Cosa mostrano i polmoni?",
      "o": [
       "Metastasi diffuse",
       "Edema da cuore",
       "Polmoni normali"
      ],
      "a": 0,
      "why": "Innumerevoli noduli in tutti i lobi in una cagna con carcinoma mammario.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Carcinome%20mammaire%20m%C3%A9tastatique.jpg?width=1000",
       "credit": "Fourrure (boulesdefourrure.fr), Wikimedia Commons, CC BY-SA 2.0",
       "href": "https://commons.wikimedia.org/wiki/File:Carcinome_mammaire_m%C3%A9tastatique.jpg"
      }
     },
     {
      "t": "mc",
      "q": "Ventrodorsale dell'addome di una gatta. Cosa mostra la lastra?",
      "o": [
       "Gravidanza con più feti",
       "Ascite",
       "Obesità"
      ],
      "a": 0,
      "why": "Si vedono gli scheletri di cinque feti.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Radiography%20of%20a%20pregnant%20cat.jpg?width=1000",
       "credit": "Santamarcanda, Wikimedia Commons, CC BY-SA 4.0",
       "href": "https://commons.wikimedia.org/wiki/File:Radiography_of_a_pregnant_cat.jpg"
      }
     },
     {
      "t": "mc",
      "q": "Ginocchio di un cane operato. Cosa vedi?",
      "o": [
       "Placca e viti di una TPLO",
       "Osteosarcoma",
       "Frattura non trattata"
      ],
      "a": 0,
      "why": "L'impianto metallico della TPLO.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Tplo%20roentgen%2001.jpg?width=1000",
       "credit": "Dr. Helmut Steger, Wikimedia Commons, CC BY-SA 3.0",
       "href": "https://commons.wikimedia.org/wiki/File:Tplo_roentgen_01.jpg"
      }
     },
     {
      "t": "mc",
      "q": "Arto posteriore di un cane: lesione vicino al ginocchio con distruzione dell'osso e osso nuovo irregolare. Cosa sospetti?",
      "o": [
       "Osteosarcoma",
       "Displasia dell'anca",
       "Panosteite"
      ],
      "a": 0,
      "why": "Lisi e proliferazione irregolare vicino al ginocchio sono il quadro tipico dell'osteosarcoma.",
      "img": {
       "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Ost%C3%A9osarcome.jpg?width=1000",
       "credit": "Fourrure (boulesdefourrure.fr), Wikimedia Commons, CC BY-SA 2.0",
       "href": "https://commons.wikimedia.org/wiki/File:Ost%C3%A9osarcome.jpg"
      }
     }
    ]
   }
  ]
 },
 {
  "id": "suture",
  "name": "Chirurgia e suture",
  "color": "#0d64c4",
  "description": "Strumenti, sterilità, ferite, bendaggi e suture: le basi della chirurgia dei piccoli animali.",
  "sources": [
   {
    "label": "Manuale MSD Veterinario – Wound management",
    "url": "https://www.msdvetmanual.com/emergency-medicine-and-critical-care/wound-management/wound-management-in-small-animals"
   },
   {
    "label": "OMS – Linee guida per la prevenzione delle infezioni del sito chirurgico",
    "url": "https://www.who.int/publications/i/item/9789241550475"
   }
  ],
  "lessons": [
   {
    "name": "Come si classificano",
    "steps": [
     {
      "t": "learn",
      "h": "Riassorbibile o no",
      "b": "**Riassorbibili**: l'organismo li degrada nel tempo. Si usano soprattutto dentro il corpo (sottocute, muscoli, visceri).\n\n**Non riassorbibili**: restano finché non si tolgono. Tipici sulla pelle, dove i punti si rimuovono dopo circa **10–14 giorni**."
     },
     {
      "t": "tf",
      "q": "I punti sulla pelle sono spesso fatti con filo non riassorbibile e poi rimossi.",
      "a": true,
      "why": "Di solito si tolgono dopo circa 10–14 giorni."
     },
     {
      "t": "learn",
      "h": "Monofilamento o intrecciato",
      "b": "**Monofilamento**: un solo filo liscio. Scorre bene nei tessuti e trattiene meno batteri, ma i nodi sono meno sicuri e ha più \"memoria\".\n\n**Multifilamento** (intrecciato): più morbido e facile da annodare, ma per capillarità può trattenere batteri."
     },
     {
      "t": "mc",
      "q": "Quale vantaggio ha il monofilamento rispetto all'intrecciato?",
      "o": [
       "Nodi più sicuri",
       "Trattiene meno batteri",
       "È più morbido da maneggiare",
       "Non si riassorbe mai"
      ],
      "a": 1,
      "why": "Senza intreccio non ci sono interstizi dove i batteri si annidano."
     },
     {
      "t": "learn",
      "h": "Calibro USP",
      "b": "Il calibro si scrive tipo **2-0, 3-0, 4-0**.\n\nRegola: **più zeri = filo più sottile**. Un 4-0 è più sottile di un 2-0. Dopo lo 0 si sale: 1 e 2 sono fili spessi."
     },
     {
      "t": "mc",
      "q": "Quale filo è il più sottile?",
      "o": [
       "2-0",
       "0",
       "4-0",
       "1"
      ],
      "a": 2,
      "why": "Più zeri ha, più è sottile: 4-0."
     },
     {
      "t": "tf",
      "q": "Un filo 1 è più sottile di un 3-0.",
      "a": false,
      "why": "Il filo 1 è più spesso dello 0, che è più spesso del 3-0."
     }
    ]
   },
   {
    "name": "I fili più comuni",
    "steps": [
     {
      "t": "learn",
      "h": "Riassorbibili",
      "b": "**Polidiossanone** (es. PDS): monofilamento, tiene a lungo. Utile dove la guarigione è lenta, come la linea alba.\n\n**Poliglactina 910** (es. Vicryl): intrecciato, molto maneggevole.\n\n**Poliglecaprone 25** (es. Monocryl): monofilamento, si riassorbe in fretta. Comodo nel sottocute e nelle suture intradermiche."
     },
     {
      "t": "match",
      "q": "Abbina il filo alla sua struttura",
      "p": [
       [
        "Polidiossanone",
        "Monofilamento, lunga durata"
       ],
       [
        "Poliglactina 910",
        "Intrecciato"
       ],
       [
        "Poliglecaprone 25",
        "Monofilamento, rapido"
       ]
      ]
     },
     {
      "t": "learn",
      "h": "Non riassorbibili",
      "b": "**Nylon** (poliammide): monofilamento, molto usato per la pelle.\n\n**Polipropilene**: monofilamento, molto poco reattivo.\n\n**Seta**: intrecciata, morbida e facile da annodare, ma reattiva nei tessuti."
     },
     {
      "t": "mc",
      "q": "Quale filo è non riassorbibile?",
      "o": [
       "Poliglecaprone 25",
       "Polidiossanone",
       "Nylon",
       "Poliglactina 910"
      ],
      "a": 2,
      "why": "Il nylon resta finché non viene rimosso."
     },
     {
      "t": "mc",
      "q": "Per chiudere la linea alba serve un filo che tenga a lungo. Quale scegli?",
      "o": [
       "Poliglecaprone 25",
       "Polidiossanone",
       "Seta"
      ],
      "a": 1,
      "why": "Il polidiossanone mantiene la resistenza più a lungo tra i riassorbibili comuni."
     },
     {
      "t": "tf",
      "q": "La seta è un monofilamento.",
      "a": false,
      "why": "La seta è intrecciata (multifilamento)."
     }
    ]
   },
   {
    "name": "Gli aghi",
    "steps": [
     {
      "t": "learn",
      "h": "Ago atraumatico",
      "b": "Quasi tutti i fili oggi sono **già montati** sull'ago: il filo esce dalla base dell'ago senza \"occhiello\". Così il passaggio nei tessuti è più liscio e fa meno danni."
     },
     {
      "t": "learn",
      "h": "Cilindrico o tagliente",
      "b": "**Ago cilindrico** (a punta tonda): allarga i tessuti senza tagliarli. Per tessuti **morbidi e delicati**: intestino, vasi, sottocute.\n\n**Ago tagliente**: ha bordi che tagliano. Per tessuti **duri** come la **pelle**.\n\nIl **tagliente inverso** ha il bordo tagliente sul lato esterno della curva: rischia meno che il filo strappi il tessuto."
     },
     {
      "t": "mc",
      "q": "Per suturare l'intestino quale ago scegli?",
      "o": [
       "Cilindrico",
       "Tagliente",
       "Qualsiasi"
      ],
      "a": 0,
      "why": "Un ago cilindrico non taglia la parete intestinale e lascia un foro più piccolo."
     },
     {
      "t": "mc",
      "q": "Per la pelle di un cane quale ago è più adatto?",
      "o": [
       "Cilindrico",
       "Tagliente o tagliente inverso"
      ],
      "a": 1,
      "why": "La pelle è un tessuto duro: serve un ago che tagli."
     },
     {
      "t": "learn",
      "h": "Curvatura",
      "b": "Si indica come frazione di cerchio.\n\n**3/8 di cerchio**: il più usato sulla pelle e nelle zone superficiali.\n\n**1/2 cerchio**: per spazi **profondi** e stretti, dove serve ruotare di più l'ago."
     },
     {
      "t": "learn",
      "h": "Come si tiene",
      "b": "Il porta-aghi afferra l'ago a circa **un terzo o metà della sua lunghezza, partendo dalla base**. Mai sulla punta, che si rovina."
     },
     {
      "t": "match",
      "q": "Abbina l'ago all'uso",
      "p": [
       [
        "Cilindrico",
        "Intestino e vasi"
       ],
       [
        "Tagliente",
        "Pelle"
       ],
       [
        "1/2 cerchio",
        "Spazi profondi"
       ],
       [
        "3/8 di cerchio",
        "Zone superficiali"
       ]
      ]
     }
    ]
   },
   {
    "name": "Nodi e punti",
    "steps": [
     {
      "t": "learn",
      "h": "Il nodo",
      "b": "La base è il **nodo piano** (quadrato): due semi-nodi in direzioni opposte.\n\nIl **nodo chirurgico** ha un **doppio giro** nel primo lancio: tiene meglio mentre si fa il secondo.\n\nI **monofilamenti** sono scivolosi e richiedono **più lanci** degli intrecciati."
     },
     {
      "t": "tf",
      "q": "Un filo monofilamento richiede in genere più lanci di uno intrecciato.",
      "a": true,
      "why": "È più liscio e i nodi scivolano più facilmente."
     },
     {
      "t": "learn",
      "h": "Punto staccato semplice",
      "b": "Ogni punto è annodato **da solo**.\n\nPro: se uno cede, **gli altri tengono**; si regola bene la tensione punto per punto.\n\nContro: è più **lento** e usa più filo."
     },
     {
      "t": "learn",
      "h": "Continuo semplice",
      "b": "Un solo filo che va avanti per tutta la ferita, con un nodo all'inizio e uno alla fine.\n\nPro: **veloce**, meno filo e meno nodi.\n\nContro: se il filo si rompe **si apre tutta la sutura**."
     },
     {
      "t": "mc",
      "q": "Qual è il rischio principale della sutura continua semplice?",
      "o": [
       "È lentissima",
       "Se il filo si rompe si apre tutta",
       "Lascia molti nodi"
      ],
      "a": 1,
      "why": "Tutto dipende da un unico filo e da due nodi."
     },
     {
      "t": "learn",
      "h": "Intradermico e materassaio",
      "b": "**Intradermico**: il filo corre **sotto la pelle**, non si vedono punti e spesso non c'è niente da togliere. Si usa un filo riassorbibile.\n\n**Materassaio orizzontale**: un punto \"doppio\" che distribuisce la **tensione**; si usa dove la pelle è tirata."
     },
     {
      "t": "match",
      "q": "Abbina il punto alla sua caratteristica",
      "p": [
       [
        "Staccato semplice",
        "Se uno cede gli altri tengono"
       ],
       [
        "Continuo semplice",
        "Veloce, un solo filo"
       ],
       [
        "Intradermico",
        "Punti invisibili"
       ],
       [
        "Materassaio orizzontale",
        "Regge la tensione"
       ]
      ]
     }
    ]
   },
   {
    "name": "Dopo la sutura",
    "steps": [
     {
      "t": "learn",
      "h": "Proteggere la ferita",
      "b": "L'animale non deve **leccare o grattare** la ferita: si usa il **collare elisabettiano** o un **body** post-operatorio.\n\nServe anche **riposo**: niente corse e salti finché la ferita non è guarita."
     },
     {
      "t": "learn",
      "h": "Segni di infezione",
      "b": "Da controllare ogni giorno:\n\n**rossore** che aumenta, **gonfiore**, pelle **calda**, **secrezione** di pus o cattivo odore, **dolore** al tocco, febbre.\n\nUn po' di rossore nei primi giorni è normale; se peggiora, si chiama il veterinario."
     },
     {
      "t": "mc",
      "q": "Quale di questi è un segno di infezione della ferita?",
      "o": [
       "Leggero rossore il primo giorno",
       "Pus e cattivo odore",
       "Pelo che ricresce"
      ],
      "a": 1,
      "why": "La secrezione purulenta con cattivo odore indica infezione."
     },
     {
      "t": "learn",
      "h": "Sieroma e deiscenza",
      "b": "**Sieroma**: gonfiore **morbido**, come una bolla d'acqua, di solito **non doloroso**. Spesso è dovuto a troppo movimento.\n\n**Deiscenza**: la ferita **si riapre**. Dopo un'operazione all'addome è un'**emergenza**, perché possono uscire organi."
     },
     {
      "t": "tf",
      "q": "Se una ferita sull'addome si riapre dopo una sterilizzazione, si può aspettare qualche giorno.",
      "a": false,
      "why": "È un'emergenza: c'è il rischio che escano gli organi."
     },
     {
      "t": "learn",
      "h": "Togliere i punti",
      "b": "Si solleva il nodo con la pinza, si **taglia il filo vicino alla pelle** e si tira **dal lato del nodo**.\n\nCosì la parte di filo che è stata all'esterno, sporca, non passa dentro la ferita."
     },
     {
      "t": "match",
      "q": "Abbina il problema alla descrizione",
      "p": [
       [
        "Sieroma",
        "Gonfiore morbido, non doloroso"
       ],
       [
        "Infezione",
        "Rossore, calore, pus"
       ],
       [
        "Deiscenza",
        "La ferita si riapre"
       ]
      ]
     }
    ]
   },
   {
    "name": "Gli strumenti chirurgici di base",
    "steps": [
     {
      "t": "learn",
      "h": "Il bisturi",
      "b": "Il **manico n. 3** porta lame piccole: **n. 10** (la più usata per le incisioni della pelle), **n. 11** (a punta, per piccole incisioni e drenaggi), **n. 15** (piccola e curva, per lavori fini).\n\nIl **manico n. 4** porta lame più grandi (20–22), usate nei cani grandi."
     },
     {
      "t": "mc",
      "q": "Quale lama è a punta, usata per piccole incisioni a pugnale?",
      "o": [
       "N. 10",
       "N. 11",
       "N. 15"
      ],
      "a": 1,
      "why": "La lama 11 è triangolare e appuntita."
     },
     {
      "t": "learn",
      "h": "Forbici",
      "b": "**Metzenbaum**: lunghe e sottili, per **tessuti delicati** e per separare i tessuti (dissezione).\n\n**Mayo**: più robuste, per **tessuti duri** come le fasce e per **tagliare i fili**.\n\nLe Metzenbaum **non** si usano per tagliare i fili: si rovinano."
     },
     {
      "t": "learn",
      "h": "Pinze",
      "b": "**Pinze da dissezione**: per tenere i tessuti. Le **Adson** sono piccole, spesso con dentini (pelle); le **DeBakey** sono atraumatiche (intestino, vasi).\n\n**Pinze emostatiche**: si chiudono con una cremagliera. Le **mosquito (Halsted)** per vasi piccoli, **Kelly** e **Crile** medie, **Rochester-Carmalt** grandi, per esempio sui peduncoli delle ovaie.\n\n**Allis**: afferrano tessuti in modo fermo (sono traumatiche). **Backhaus**: fissano i teli."
     },
     {
      "t": "match",
      "q": "Abbina lo strumento all'uso",
      "p": [
       [
        "Metzenbaum",
        "Tessuti delicati"
       ],
       [
        "Mayo",
        "Tessuti duri e fili"
       ],
       [
        "Mosquito",
        "Piccoli vasi"
       ],
       [
        "Backhaus",
        "Fissare i teli"
       ]
      ]
     },
     {
      "t": "learn",
      "h": "Il porta-aghi",
      "b": "**Mayo-Hegar**: il più comune.\n\n**Olsen-Hegar**: ha anche una **forbice** incorporata per tagliare il filo, comodo ma c'è il rischio di tagliare il filo per sbaglio.\n\nGli strumenti ad anelli si tengono con **pollice e anulare** negli anelli e l'indice lungo lo strumento per guidarlo."
     },
     {
      "t": "tf",
      "q": "Le forbici Metzenbaum sono ideali per tagliare i fili di sutura.",
      "a": false,
      "why": "Si rovinano: per i fili si usano le Mayo o forbici da fili."
     },
     {
      "t": "mc",
      "q": "Quale pinza useresti sull'intestino?",
      "o": [
       "DeBakey atraumatica",
       "Allis",
       "Backhaus"
      ],
      "a": 0,
      "why": "L'intestino si maneggia con pinze atraumatiche."
     },
     {
      "t": "match",
      "q": "Abbina la pinza",
      "p": [
       [
        "Rochester-Carmalt",
        "Grandi peduncoli vascolari"
       ],
       [
        "Adson con denti",
        "Pelle"
       ],
       [
        "Allis",
        "Presa ferma, traumatica"
       ],
       [
        "Olsen-Hegar",
        "Porta-aghi con forbice"
       ]
      ]
     }
    ]
   },
   {
    "name": "Lavaggio delle mani, camice e guanti",
    "steps": [
     {
      "t": "learn",
      "h": "Prima di cominciare",
      "b": "Si tolgono **anelli, braccialetti e orologio**. Unghie **corte** e senza smalto. Cuffia e mascherina si mettono **prima** del lavaggio."
     },
     {
      "t": "learn",
      "h": "Il lavaggio chirurgico",
      "b": "Si usa un antisettico come **clorexidina** o **iodopovidone**, oppure una **frizione con soluzione alcolica** per uso chirurgico (raccomandata dalle linee guida OMS), seguendo i tempi del prodotto.\n\nDopo il lavaggio le mani restano **sopra i gomiti**: l'acqua scorre dalle mani verso i gomiti, mai al contrario."
     },
     {
      "t": "mc",
      "q": "Dopo il lavaggio chirurgico come si tengono le mani?",
      "o": [
       "Sopra i gomiti, così l'acqua scorre verso i gomiti",
       "In basso lungo i fianchi",
       "In tasca"
      ],
      "a": 0,
      "why": "Così l'acqua dalle zone meno pulite non torna sulle mani."
     },
     {
      "t": "learn",
      "h": "Il camice sterile",
      "b": "Ci si asciuga con un **telo sterile** e si indossa il camice toccando solo l'interno.\n\nUna volta indossato, è considerato sterile solo il **davanti dal petto alla vita** e le **maniche** fino a poco sopra il gomito. La **schiena non è sterile**."
     },
     {
      "t": "tf",
      "q": "La schiena del camice chirurgico è considerata sterile.",
      "a": false,
      "why": "Non si vede e può toccare cose non sterili: non è considerata sterile."
     },
     {
      "t": "learn",
      "h": "I guanti",
      "b": "Con la **tecnica chiusa** si mettono i guanti tenendo le mani **dentro le maniche** del camice: le mani nude non toccano mai l'esterno del guanto. È la tecnica preferita in sala.\n\nLa **tecnica aperta** si usa per procedure piccole senza camice."
     },
     {
      "t": "learn",
      "h": "Restare sterili",
      "b": "Le mani stanno sempre **davanti e sopra la vita**, mai sotto il tavolo o sotto le ascelle.\n\nSe si tocca qualcosa di non sterile, o un guanto si buca, si **cambia** subito. Nel dubbio, è contaminato."
     },
     {
      "t": "mc",
      "q": "Durante l'intervento il tuo guanto tocca la lampada. Cosa fai?",
      "o": [
       "Continui, è solo un attimo",
       "Lo segnali e cambi il guanto",
       "Lo pulisci con il camice"
      ],
      "a": 1,
      "why": "Il guanto è contaminato: si cambia."
     },
     {
      "t": "match",
      "q": "Abbina",
      "p": [
       [
        "Prima del lavaggio",
        "Togliere anelli e orologio"
       ],
       [
        "Davanti dal petto alla vita",
        "Zona sterile del camice"
       ],
       [
        "Tecnica chiusa",
        "Mani dentro le maniche"
       ],
       [
        "Guanto bucato",
        "Cambiarlo subito"
       ]
      ]
     }
    ]
   },
   {
    "name": "Preparare il paziente",
    "steps": [
     {
      "t": "learn",
      "h": "Tosatura",
      "b": "Si tosa una zona **ampia** intorno al punto dell'incisione: deve bastare anche se l'incisione va allungata o se serve un drenaggio.\n\nSi tosa **poco prima** dell'intervento e **fuori dalla sala operatoria**, poi si aspirano i peli. La tosatrice va usata con delicatezza: i graffi favoriscono le infezioni."
     },
     {
      "t": "mc",
      "q": "Dove si tosa il paziente?",
      "o": [
       "In sala operatoria sul tavolo sterile",
       "In una stanza di preparazione, fuori dalla sala",
       "Il giorno prima a casa"
      ],
      "a": 1,
      "why": "I peli in sala aumentano la contaminazione."
     },
     {
      "t": "learn",
      "h": "Disinfezione della pelle",
      "b": "Si usa un antisettico come **clorexidina** o **iodopovidone**, spesso alternato o seguito da **alcol**.\n\nSi parte **dal punto dell'incisione** e si va **verso l'esterno**, a cerchi o righe. Una garza che è arrivata al bordo **non torna** al centro.\n\nSi rispetta il **tempo di contatto** del prodotto."
     },
     {
      "t": "tf",
      "q": "Durante la disinfezione si può tornare al centro con la stessa garza usata sul bordo.",
      "a": false,
      "why": "Riporterebbe sporco dalla periferia al punto dell'incisione."
     },
     {
      "t": "learn",
      "h": "Attenzione all'alcol",
      "b": "L'**alcol** è infiammabile. Se si usa l'**elettrobisturi**, la pelle deve essere **asciutta** e non devono esserci pozze di alcol sotto il paziente: c'è il rischio di **ustioni e incendi**."
     },
     {
      "t": "learn",
      "h": "I teli",
      "b": "Il chirurgo, già sterile, copre il paziente con **teli sterili** lasciando scoperta solo la zona dell'incisione. I teli si fissano con le **Backhaus**.\n\nUna volta posizionato, un telo **non si sposta verso il centro**: porterebbe lì ciò che c'era fuori."
     },
     {
      "t": "learn",
      "h": "L'antibiotico prima dell'intervento",
      "b": "Non tutti gli interventi richiedono antibiotici. Quando sono indicati (interventi lunghi, impianti, contaminati) si danno per **endovena entro circa 60 minuti prima dell'incisione**, così sono già nei tessuti quando si taglia.\n\nDarli \"per sicurezza\" dopo ogni intervento pulito non è corretto e favorisce le resistenze."
     },
     {
      "t": "mc",
      "q": "Quando si dà l'antibiotico di profilassi, se indicato?",
      "o": [
       "Entro circa 60 minuti prima dell'incisione",
       "Una settimana dopo",
       "Solo se la ferita si infetta"
      ],
      "a": 0,
      "why": "Deve essere già nei tessuti al momento dell'incisione."
     },
     {
      "t": "match",
      "q": "Abbina",
      "p": [
       [
        "Tosatura",
        "Ampia, fuori dalla sala"
       ],
       [
        "Disinfezione",
        "Dal centro verso l'esterno"
       ],
       [
        "Alcol ed elettrobisturi",
        "Rischio incendio"
       ],
       [
        "Profilassi antibiotica",
        "Entro 60 minuti prima dell'incisione"
       ]
      ]
     }
    ]
   },
   {
    "name": "Ferite pulite, contaminate e sporche",
    "steps": [
     {
      "t": "learn",
      "h": "Quattro classi",
      "b": "**Pulita**: intervento che non entra in intestino, vie respiratorie o urinarie, senza infiammazione. Es. castrazione, molte chirurgie ortopediche.\n\n**Pulita-contaminata**: si entra in uno di quei tratti in modo controllato. Es. enterotomia, cistotomia.\n\n**Contaminata**: ferita traumatica recente, grande fuoriuscita di contenuto intestinale.\n\n**Sporca/infetta**: ascessi, perforazioni, ferite traumatiche vecchie con infezione."
     },
     {
      "t": "mc",
      "q": "Un'enterotomia per togliere un corpo estraneo è una ferita…",
      "o": [
       "Pulita",
       "Pulita-contaminata",
       "Sporca"
      ],
      "a": 1,
      "why": "Si entra nell'intestino in modo controllato."
     },
     {
      "t": "learn",
      "h": "Perché conta",
      "b": "Più la ferita è contaminata, più è alto il **rischio di infezione**. Cambiano le scelte: antibiotici, lavaggio, se chiudere subito la ferita o lasciarla aperta, se mettere un drenaggio."
     },
     {
      "t": "learn",
      "h": "Il \"periodo d'oro\"",
      "b": "Una ferita traumatica nelle **prime ore** (circa **6 ore**) è considerata contaminata: i batteri ci sono ma non hanno ancora invaso i tessuti.\n\nDopo, diventa più facilmente **infetta**. Per questo le ferite si trattano il prima possibile."
     },
     {
      "t": "tf",
      "q": "Una ferita da morso di 2 giorni fa con pus è considerata sporca/infetta.",
      "a": true,
      "why": "È oltre il periodo d'oro e ha segni di infezione."
     },
     {
      "t": "mc",
      "q": "Drenaggio di un ascesso: che classe di ferita?",
      "o": [
       "Pulita",
       "Sporca/infetta",
       "Pulita-contaminata"
      ],
      "a": 1,
      "why": "C'è già pus: è infetta."
     },
     {
      "t": "match",
      "q": "Abbina l'intervento alla classe",
      "p": [
       [
        "Castrazione",
        "Pulita"
       ],
       [
        "Cistotomia",
        "Pulita-contaminata"
       ],
       [
        "Ferita da incidente di 1 ora",
        "Contaminata"
       ],
       [
        "Ascesso",
        "Sporca/infetta"
       ]
      ]
     }
    ]
   },
   {
    "name": "Come guarisce una ferita",
    "steps": [
     {
      "t": "learn",
      "h": "Fase infiammatoria",
      "b": "**Giorni 0–5 circa**. Il sangue forma un **coagulo** che chiude la ferita. Arrivano **neutrofili** e **macrofagi**, che puliscono la ferita da batteri e tessuto morto (**debridement** naturale).\n\nÈ normale un po' di gonfiore e rossore."
     },
     {
      "t": "learn",
      "h": "Fase proliferativa",
      "b": "Da **3–5 giorni** in poi. I **fibroblasti** producono collagene, si formano nuovi vasi: nasce il **tessuto di granulazione**, rosso e granuloso.\n\nLa ferita si **contrae** (i bordi si avvicinano) e la pelle nuova cresce dai bordi (**epitelizzazione**)."
     },
     {
      "t": "learn",
      "h": "Fase di maturazione",
      "b": "Dura **settimane, mesi o anche anni**. Il collagene si riorganizza e la cicatrice si rinforza.\n\nAnche alla fine, la cicatrice resta **più debole** della pelle originale (circa l'80% della forza)."
     },
     {
      "t": "mc",
      "q": "In quale fase compare il tessuto di granulazione?",
      "o": [
       "Infiammatoria",
       "Proliferativa",
       "Maturazione"
      ],
      "a": 1,
      "why": "Il tessuto di granulazione è tipico della fase proliferativa."
     },
     {
      "t": "learn",
      "h": "Il momento più debole",
      "b": "Nei **primi giorni** (circa 3–5) la ferita non ha ancora collagene a sufficienza: in questa fase è la **sutura** che la tiene chiusa.\n\nPer questo i problemi di deiscenza compaiono spesso in questo periodo."
     },
     {
      "t": "learn",
      "h": "Cosa rallenta la guarigione",
      "b": "**Infezione**, **movimento** eccessivo, **leccamento**, **corpi estranei**, poca **circolazione**, **cortisonici**, **chemioterapia**, **proteine basse** (malnutrizione).\n\nNel **gatto** le ferite tendono a guarire **più lentamente** che nel cane, con meno tessuto di granulazione."
     },
     {
      "t": "tf",
      "q": "Le terapie con cortisonici possono rallentare la guarigione delle ferite.",
      "a": true,
      "why": "I cortisonici riducono infiammazione e formazione di collagene."
     },
     {
      "t": "match",
      "q": "Abbina la fase",
      "p": [
       [
        "Coagulo e pulizia della ferita",
        "Infiammatoria"
       ],
       [
        "Granulazione e contrazione",
        "Proliferativa"
       ],
       [
        "Rinforzo della cicatrice",
        "Maturazione"
       ],
       [
        "Ferita più debole",
        "Primi giorni"
       ]
      ]
     }
    ]
   },
   {
    "name": "Prima, seconda e terza intenzione",
    "steps": [
     {
      "t": "learn",
      "h": "Prima intenzione",
      "b": "I **margini** della ferita vengono **accostati** con una sutura (o graffette, colla). Si usa per ferite **pulite** e incisioni chirurgiche.\n\nGuarigione **veloce**, cicatrice **piccola**."
     },
     {
      "t": "learn",
      "h": "Seconda intenzione",
      "b": "La ferita resta **aperta** e guarisce da sola: si riempie di **granulazione**, si **contrae** e la pelle cresce dai bordi.\n\nSi usa quando la ferita è **infetta**, molto contaminata o quando **manca pelle** per chiuderla. È più lenta e richiede medicazioni."
     },
     {
      "t": "learn",
      "h": "Terza intenzione",
      "b": "**Chiusura ritardata**: la ferita si lascia aperta qualche giorno, si **pulisce** e si medica finché è sana, poi si **sutura**.\n\nÈ un compromesso per ferite contaminate: prima si controlla l'infezione, poi si chiude."
     },
     {
      "t": "mc",
      "q": "Ferita da morso molto sporca vista dopo 24 ore. Quale approccio è più adatto?",
      "o": [
       "Prima intenzione subito",
       "Pulire per qualche giorno e poi chiudere, oppure lasciare guarire per seconda intenzione",
       "Mettere la colla"
      ],
      "a": 1,
      "why": "Chiudere subito una ferita infetta intrappola i batteri."
     },
     {
      "t": "tf",
      "q": "Chiudere subito una ferita molto contaminata può intrappolare l'infezione.",
      "a": true,
      "why": "Per questo si preferisce chiusura ritardata o seconda intenzione."
     },
     {
      "t": "learn",
      "h": "Ferite delle zampe",
      "b": "Le ferite sulle **zampe** hanno poca pelle intorno: la contrazione è limitata e la guarigione per seconda intenzione è lenta. A volte servono **lembi** o **innesti** di pelle."
     },
     {
      "t": "mc",
      "q": "Un'incisione chirurgica di una sterilizzazione guarisce per…",
      "o": [
       "Prima intenzione",
       "Seconda intenzione",
       "Terza intenzione"
      ],
      "a": 0,
      "why": "I margini puliti vengono accostati subito con la sutura."
     },
     {
      "t": "match",
      "q": "Abbina",
      "p": [
       [
        "Prima intenzione",
        "Margini accostati subito"
       ],
       [
        "Seconda intenzione",
        "Ferita lasciata aperta"
       ],
       [
        "Terza intenzione",
        "Chiusura ritardata dopo pulizia"
       ],
       [
        "Mancanza di pelle sulla zampa",
        "Possibili lembi o innesti"
       ]
      ]
     }
    ]
   },
   {
    "name": "Lavare e pulire una ferita",
    "steps": [
     {
      "t": "learn",
      "h": "Prima: proteggere la ferita",
      "b": "Prima di tosare intorno a una ferita aperta si riempie la ferita con **gel lubrificante sterile** (o si copre con garze bagnate): così i peli tagliati non ci finiscono dentro. Poi si risciacqua via il gel."
     },
     {
      "t": "learn",
      "h": "Il lavaggio",
      "b": "Il lavaggio abbondante è una delle cose più importanti: **la soluzione all'inquinamento è la diluizione**.\n\nSi usa una soluzione **isotonica** (Ringer lattato o fisiologica) in grande quantità, con una **pressione moderata**: per esempio una siringa grande con un ago, oppure una sacca sotto pressione."
     },
     {
      "t": "mc",
      "q": "Quale liquido si usa di solito per lavare una ferita?",
      "o": [
       "Soluzione isotonica come fisiologica o Ringer lattato",
       "Acqua ossigenata pura",
       "Alcol"
      ],
      "a": 0,
      "why": "Le soluzioni isotoniche puliscono senza danneggiare le cellule."
     },
     {
      "t": "learn",
      "h": "Cosa evitare",
      "b": "**Acqua ossigenata** e **alcol** sulle ferite aperte **danneggiano i tessuti** sani e rallentano la guarigione.\n\nGli antisettici come la clorexidina si usano solo **molto diluiti**, se necessario."
     },
     {
      "t": "tf",
      "q": "L'acqua ossigenata è il prodotto migliore per lavare ogni giorno una ferita in guarigione.",
      "a": false,
      "why": "Danneggia le cellule che stanno riparando la ferita."
     },
     {
      "t": "learn",
      "h": "Il debridement",
      "b": "Si toglie il **tessuto morto** e i **corpi estranei**, che nutrono i batteri.\n\n**Chirurgico**: con bisturi e forbici, il più rapido.\n\n**Autolitico**: medicazioni che tengono la ferita umida e lasciano lavorare le cellule dell'organismo.\n\nIl metodo \"umido-secco\" (garze bagnate lasciate asciugare e poi tolte) pulisce ma è **doloroso** e porta via anche tessuto sano: oggi si usa meno."
     },
     {
      "t": "mc",
      "q": "Qual è il metodo più rapido per togliere tessuto morto?",
      "o": [
       "Debridement chirurgico",
       "Aspettare",
       "Debridement autolitico"
      ],
      "a": 0,
      "why": "Il bisturi rimuove subito il tessuto morto."
     },
     {
      "t": "match",
      "q": "Abbina",
      "p": [
       [
        "Gel sterile nella ferita",
        "Proteggerla durante la tosatura"
       ],
       [
        "Grande volume di fisiologica",
        "Diluire la contaminazione"
       ],
       [
        "Acqua ossigenata",
        "Danneggia i tessuti"
       ],
       [
        "Debridement autolitico",
        "Ferita umida, lavora l'organismo"
       ]
      ]
     }
    ]
   },
   {
    "name": "Medicazioni e strati del bendaggio",
    "steps": [
     {
      "t": "learn",
      "h": "Tre strati",
      "b": "**Primario**: tocca la ferita.\n\n**Secondario**: assorbente e imbottito, assorbe l'essudato e protegge (ovatta, cotone di Germania).\n\n**Terziario**: tiene tutto insieme e protegge dall'esterno (benda coesiva, cerotto)."
     },
     {
      "t": "match",
      "q": "Abbina lo strato",
      "p": [
       [
        "Primario",
        "A contatto con la ferita"
       ],
       [
        "Secondario",
        "Assorbe e imbottisce"
       ],
       [
        "Terziario",
        "Tiene insieme e protegge"
       ]
      ]
     },
     {
      "t": "learn",
      "h": "Lo strato primario giusto",
      "b": "Si sceglie in base alla **fase** della ferita:\n\n**ferita sporca con tessuto morto**: medicazioni che aiutano il debridement (per esempio idrogel o miele medicale);\n\n**molto essudato**: medicazioni **assorbenti** (alginati, schiume);\n\n**granulazione e pelle nuova**: medicazioni **non aderenti**, che non strappano il tessuto nuovo quando si tolgono."
     },
     {
      "t": "mc",
      "q": "Ferita con bella granulazione rossa che si sta chiudendo. Quale strato primario?",
      "o": [
       "Non aderente",
       "Garza secca che si attacca",
       "Nessuno"
      ],
      "a": 0,
      "why": "Una garza aderente strapperebbe la granulazione e la pelle nuova."
     },
     {
      "t": "learn",
      "h": "Ogni quanto si cambia",
      "b": "Dipende dall'**essudato**: all'inizio, con tanto liquido, anche **ogni giorno**; quando la ferita migliora, ogni **2–4 giorni** o meno spesso.\n\nSi cambia **subito** se il bendaggio è **bagnato**, sporco, scivolato o puzza."
     },
     {
      "t": "tf",
      "q": "Un bendaggio bagnato si può lasciare fino al prossimo controllo programmato.",
      "a": false,
      "why": "L'umidità esterna porta batteri e macera la pelle: si cambia subito."
     },
     {
      "t": "learn",
      "h": "Miele e argento",
      "b": "Il **miele medicale** (sterile, per uso medico) e le medicazioni all'**argento** hanno un effetto **antibatterico** locale e si usano nelle ferite contaminate.\n\nNon si usa il miele da cucina, che non è sterile."
     },
     {
      "t": "mc",
      "q": "Quale strato si occupa di assorbire l'essudato?",
      "o": [
       "Secondario",
       "Terziario",
       "Nessuno"
      ],
      "a": 0,
      "why": "Lo strato secondario è quello assorbente e imbottito."
     }
    ]
   },
   {
    "name": "Bendaggi degli arti",
    "steps": [
     {
      "t": "learn",
      "h": "Il Robert Jones",
      "b": "Un bendaggio **molto imbottito** e voluminoso, usato per immobilizzare temporaneamente fratture **sotto il gomito o il ginocchio** e ridurre il gonfiore.\n\nLa versione **modificata** usa meno imbottitura ed è più leggera."
     },
     {
      "t": "learn",
      "h": "Le dita",
      "b": "Si lasciano **visibili le punte delle due dita centrali** (3° e 4°).\n\nCosì si controlla se il bendaggio è troppo stretto: dita **gonfie**, **fredde** o dita che si allargano sono un segnale d'allarme."
     },
     {
      "t": "mc",
      "q": "Perché si lasciano scoperte le punte delle dita centrali?",
      "o": [
       "Per controllare gonfiore e circolazione",
       "Per estetica",
       "Per far camminare meglio il cane"
      ],
      "a": 0,
      "why": "Le dita mostrano se il bendaggio stringe troppo."
     },
     {
      "t": "learn",
      "h": "Le staffe",
      "b": "Prima di bendare si mettono due strisce di **cerotto** sui lati della zampa, lasciandole lunghe in basso: le **staffe**. Poi si ripiegano sul bendaggio e impediscono che **scivoli**."
     },
     {
      "t": "learn",
      "h": "Controlli a casa",
      "b": "Il proprietario deve controllare ogni giorno:\n\ndita gonfie o fredde, **odore** cattivo, bendaggio **bagnato** o sporco, **scivolato**, il cane che lo **morde** o non appoggia più la zampa.\n\nPer uscire quando l'erba è bagnata si copre il bendaggio con un sacchetto, che si **toglie appena si rientra**."
     },
     {
      "t": "tf",
      "q": "Un bendaggio troppo stretto può causare danni gravi ai tessuti, fino alla necrosi.",
      "a": true,
      "why": "Riduce la circolazione: è uno dei rischi principali dei bendaggi."
     },
     {
      "t": "learn",
      "h": "Bendaggi speciali",
      "b": "**Bendaggio di Ehmer**: tiene la zampa posteriore piegata, dopo la riduzione di una **lussazione dell'anca**.\n\n**Bendaggio di Velpeau**: tiene la zampa anteriore piegata contro il torace, per alcuni problemi della **spalla**."
     },
     {
      "t": "mc",
      "q": "Dopo aver rimesso a posto una lussazione dell'anca, quale bendaggio si usa spesso?",
      "o": [
       "Ehmer",
       "Velpeau",
       "Robert Jones"
      ],
      "a": 0,
      "why": "L'Ehmer tiene il femore in una posizione che aiuta l'anca a restare in sede."
     },
     {
      "t": "match",
      "q": "Abbina",
      "p": [
       [
        "Robert Jones",
        "Frattura sotto gomito o ginocchio"
       ],
       [
        "Ehmer",
        "Lussazione dell'anca"
       ],
       [
        "Velpeau",
        "Spalla"
       ],
       [
        "Staffe di cerotto",
        "Il bendaggio non scivola"
       ]
      ]
     }
    ]
   },
   {
    "name": "Drenaggi",
    "steps": [
     {
      "t": "learn",
      "h": "A cosa servono",
      "b": "Quando una chirurgia lascia uno **spazio vuoto** sotto la pelle (spazio morto), lì si raccolgono liquidi: **sieroma**, sangue, pus.\n\nUn **drenaggio** permette ai liquidi di uscire, aiuta i tessuti ad aderire e riduce il rischio di infezione."
     },
     {
      "t": "learn",
      "h": "Passivi",
      "b": "Il più conosciuto è il **Penrose**: un tubo morbido e piatto. Il liquido esce per **gravità** e **capillarità** lungo la superficie del tubo.\n\nL'uscita si mette nel punto **più basso** e **non** dalla ferita principale, ma da un piccolo foro separato."
     },
     {
      "t": "mc",
      "q": "Dove esce di solito un drenaggio di Penrose?",
      "o": [
       "Dalla ferita principale",
       "Da un foro separato nel punto più basso",
       "Dal punto più alto"
      ],
      "a": 1,
      "why": "Funziona per gravità e uscire dall'incisione la contaminerebbe."
     },
     {
      "t": "learn",
      "h": "Attivi",
      "b": "Sono collegati a una **aspirazione** (per esempio un serbatoio a pressione negativa). Il sistema è **chiuso**: entra meno sporco e si può **misurare** quanto liquido esce.\n\nSi usano anche in punti dove la gravità non aiuta."
     },
     {
      "t": "tf",
      "q": "I drenaggi attivi in sistema chiuso permettono di misurare quanto liquido esce.",
      "a": true,
      "why": "Il liquido si raccoglie in un serbatoio graduato."
     },
     {
      "t": "learn",
      "h": "Cura e rimozione",
      "b": "Il drenaggio va **coperto** (bendaggio o garza) e protetto dal leccamento con il **collare**.\n\nSi controlla **quanto** liquido esce e **com'è** (chiaro, rosato, torbido, con cattivo odore).\n\nSi toglie quando la quantità **diminuisce** molto, di solito dopo qualche giorno."
     },
     {
      "t": "mc",
      "q": "Quando si toglie un drenaggio?",
      "o": [
       "Quando il liquido che esce diminuisce molto",
       "Il giorno stesso sempre",
       "Dopo un mese sempre"
      ],
      "a": 0,
      "why": "Il momento giusto dipende dalla quantità di liquido prodotta."
     },
     {
      "t": "match",
      "q": "Abbina",
      "p": [
       [
        "Penrose",
        "Passivo, per gravità"
       ],
       [
        "Serbatoio a pressione negativa",
        "Attivo, sistema chiuso"
       ],
       [
        "Spazio morto",
        "Rischio di sieroma"
       ],
       [
        "Collare elisabettiano",
        "Evita che strappi il drenaggio"
       ]
      ]
     }
    ]
   },
   {
    "name": "Fermare il sanguinamento",
    "steps": [
     {
      "t": "learn",
      "h": "Pressione",
      "b": "Il primo metodo è la **pressione** con una garza per qualche minuto.\n\nIn chirurgia si **tampona** (si preme e si solleva), non si **strofina**: strofinando si stacca il coagulo che si sta formando."
     },
     {
      "t": "tf",
      "q": "Per fermare un piccolo sanguinamento in chirurgia si strofina energicamente con la garza.",
      "a": false,
      "why": "Strofinare stacca il coagulo: si tampona premendo."
     },
     {
      "t": "learn",
      "h": "Legature",
      "b": "Un vaso si chiude con una **legatura**: un filo annodato attorno al vaso.\n\nPer i vasi grandi o i peduncoli (come quelli delle ovaie) si usano legature **transfisse**: l'ago passa attraverso il tessuto, così la legatura **non scivola**.\n\nEsistono anche **clip** metalliche emostatiche."
     },
     {
      "t": "mc",
      "q": "Perché sui peduncoli grandi si usa una legatura transfissa?",
      "o": [
       "Perché non scivola via",
       "Perché è più veloce",
       "Perché si vede meglio"
      ],
      "a": 0,
      "why": "Passando attraverso il tessuto, la legatura resta ancorata."
     },
     {
      "t": "learn",
      "h": "Elettrobisturi monopolare",
      "b": "La corrente passa dalla **punta** al paziente e torna attraverso una **piastra** posta sotto il paziente.\n\nLa piastra deve essere **ben a contatto** con la pelle (con gel se serve): un contatto scarso concentra la corrente e può causare **ustioni** sotto la piastra."
     },
     {
      "t": "learn",
      "h": "Elettrobisturi bipolare",
      "b": "La corrente passa solo **tra le due punte** della pinza. È più **preciso** e più **sicuro** vicino a nervi e strutture delicate, e non serve la piastra."
     },
     {
      "t": "match",
      "q": "Abbina",
      "p": [
       [
        "Tamponare",
        "Premere senza strofinare"
       ],
       [
        "Legatura transfissa",
        "Grandi peduncoli"
       ],
       [
        "Monopolare",
        "Serve la piastra di ritorno"
       ],
       [
        "Bipolare",
        "Corrente solo tra le punte"
       ]
      ]
     },
     {
      "t": "mc",
      "q": "Un paziente operato con il monopolare ha un'ustione sotto la coscia. Causa più probabile?",
      "o": [
       "Piastra di ritorno con contatto scarso",
       "Troppi fluidi",
       "Il filo di sutura"
      ],
      "a": 0,
      "why": "Se la piastra tocca poca pelle, la corrente si concentra e brucia."
     }
    ]
   },
   {
    "name": "Suturare strato per strato",
    "steps": [
     {
      "t": "learn",
      "h": "Ogni strato ha il suo compito",
      "b": "Nella chiusura dell'addome, dall'interno verso l'esterno:\n\n**parete muscolare / linea alba**: tiene la **forza**, è lo strato più importante;\n\n**sottocute**: chiude lo **spazio morto**;\n\n**pelle**: allinea i bordi e protegge."
     },
     {
      "t": "learn",
      "h": "La linea alba",
      "b": "Lo strato che tiene la sutura è la **fascia** (la guaina esterna dei muscoli retti), non il muscolo. Se i punti prendono solo muscolo, **cedono**.\n\nSi usa un filo **forte e duraturo**, spesso un monofilamento riassorbibile a lunga durata come il polidiossanone.\n\nIl **peritoneo** non si sutura separatamente."
     },
     {
      "t": "mc",
      "q": "Nella chiusura della linea alba, quale tessuto deve prendere la sutura per tenere?",
      "o": [
       "La fascia dei muscoli retti",
       "Solo il muscolo",
       "Il grasso"
      ],
      "a": 0,
      "why": "La fascia è lo strato resistente."
     },
     {
      "t": "learn",
      "h": "Il sottocute",
      "b": "Si sutura con un filo **riassorbibile** più sottile, di solito con un punto **continuo**.\n\nServe a **chiudere lo spazio morto**: se resta uno spazio, si riempie di liquido e si forma un **sieroma**."
     },
     {
      "t": "learn",
      "h": "La pelle",
      "b": "Si chiude con punti **non riassorbibili** staccati, con **graffette**, o con un **intradermico** con filo riassorbibile (niente da togliere).\n\nI punti non devono stringere troppo: con il gonfiore dei primi giorni stringerebbero ancora di più e potrebbero tagliare la pelle."
     },
     {
      "t": "tf",
      "q": "I punti sulla pelle vanno stretti il più possibile perché tengano meglio.",
      "a": false,
      "why": "Con il gonfiore post-operatorio stringerebbero troppo e danneggerebbero la pelle."
     },
     {
      "t": "mc",
      "q": "Quale strato chiude lo spazio morto e previene il sieroma?",
      "o": [
       "Sottocute",
       "Pelle",
       "Peritoneo"
      ],
      "a": 0,
      "why": "La sutura del sottocute elimina lo spazio dove si raccoglierebbe liquido."
     },
     {
      "t": "match",
      "q": "Abbina lo strato al compito",
      "p": [
       [
        "Linea alba",
        "Tiene la forza"
       ],
       [
        "Sottocute",
        "Chiude lo spazio morto"
       ],
       [
        "Pelle",
        "Allinea i bordi e protegge"
       ],
       [
        "Peritoneo",
        "Non si sutura a parte"
       ]
      ]
     }
    ]
   },
   {
    "name": "Suture dell'intestino: i concetti",
    "steps": [
     {
      "t": "learn",
      "h": "Enterotomia o enterectomia",
      "b": "**Enterotomia**: si apre l'intestino, si toglie il corpo estraneo e si richiude. Si incide sul lato **opposto al mesentere**, su tessuto **sano**, di solito subito dopo l'oggetto.\n\n**Enterectomia**: se un tratto è **morto** o danneggiato, si toglie e si uniscono i due capi (**anastomosi**)."
     },
     {
      "t": "learn",
      "h": "Intestino vivo o morto?",
      "b": "Si valuta il **colore** (rosa contro viola-nero o grigio), la **peristalsi** (contrazioni), lo **spessore** e se **sanguina** quando lo si incide.\n\nUn tratto scuro, sottile, senza movimento e che non sanguina va rimosso."
     },
     {
      "t": "mc",
      "q": "Un tratto di intestino è grigio-nero, sottile e non si contrae. Cosa si fa?",
      "o": [
       "Lo si toglie (enterectomia)",
       "Lo si lascia",
       "Lo si lava e basta"
      ],
      "a": 0,
      "why": "È tessuto non vitale: lasciarlo porterebbe a perforazione e peritonite."
     },
     {
      "t": "learn",
      "h": "Lo strato che tiene",
      "b": "Nell'intestino lo strato più **resistente** è la **sottomucosa**: ogni punto deve prenderla.\n\nSi usa un **monofilamento riassorbibile**, con punti che **accostano** i bordi senza rovesciarli, spesso in un solo strato."
     },
     {
      "t": "tf",
      "q": "Nella sutura intestinale lo strato più resistente è la sottomucosa.",
      "a": true,
      "why": "Contiene il collagene che tiene la sutura."
     },
     {
      "t": "learn",
      "h": "Prova di tenuta",
      "b": "A fine sutura si **inietta un po' di fisiologica** nel tratto chiuso, tenendolo stretto tra le dita, per vedere se **perde**. Se perde, si aggiunge un punto.\n\nSpesso si copre la sutura con l'**omento**, che aiuta la guarigione e la tenuta."
     },
     {
      "t": "learn",
      "h": "La complicazione da temere",
      "b": "La **deiscenza** della sutura intestinale fa uscire contenuto nell'addome: **peritonite settica**. Compare spesso nei **giorni 3–5** dopo l'intervento.\n\nSegni: abbattimento, febbre o ipotermia, dolore addominale, vomito, shock."
     },
     {
      "t": "mc",
      "q": "Tre giorni dopo un'enterotomia il cane è abbattuto, ha dolore addominale e febbre. Cosa sospetti?",
      "o": [
       "Deiscenza con peritonite settica",
       "Guarigione normale",
       "Allergia al filo"
      ],
      "a": 0,
      "why": "È il periodo tipico della deiscenza intestinale."
     },
     {
      "t": "match",
      "q": "Abbina",
      "p": [
       [
        "Enterotomia",
        "Aprire e richiudere l'intestino"
       ],
       [
        "Enterectomia con anastomosi",
        "Togliere un tratto e unire i capi"
       ],
       [
        "Iniettare fisiologica",
        "Prova di tenuta"
       ],
       [
        "Omento",
        "Copre e aiuta la sutura"
       ]
      ]
     }
    ]
   },
   {
    "name": "Graffette e colla cutanea",
    "steps": [
     {
      "t": "learn",
      "h": "Graffette",
      "b": "Le **graffette** metalliche chiudono la pelle in pochi secondi con una suturatrice.\n\nPro: **velocità**, poca reazione dei tessuti. Contro: costano di più e serve un **levapunti** apposito per toglierle."
     },
     {
      "t": "learn",
      "h": "La colla cutanea",
      "b": "La **colla** (cianoacrilato per uso chirurgico) unisce i bordi di ferite **piccole**, **pulite**, con **bordi già vicini** e **senza tensione**.\n\nSi mette **sopra** i bordi accostati, **mai dentro** la ferita: lì diventa un corpo estraneo e ostacola la guarigione."
     },
     {
      "t": "mc",
      "q": "Dove si applica la colla cutanea?",
      "o": [
       "Sopra i bordi già accostati",
       "Dentro la ferita",
       "Su ferite infette"
      ],
      "a": 0,
      "why": "Dentro la ferita agisce da corpo estraneo."
     },
     {
      "t": "tf",
      "q": "La colla cutanea è adatta a chiudere una grande ferita sotto tensione.",
      "a": false,
      "why": "La colla non regge la tensione: serve una sutura."
     },
     {
      "t": "learn",
      "h": "Quale scegliere",
      "b": "**Ferita piccola e pulita**, senza tensione: colla.\n\n**Incisione lunga**, intervento veloce: graffette.\n\n**Tensione**, pelle mobile, zone che si muovono molto: sutura con punti adatti.\n\n**Animale che si lecca o morde**: spesso un intradermico più collare."
     },
     {
      "t": "mc",
      "q": "Ferita di 1 cm, pulita, bordi già accostati, sul dorso di un gatto. Cosa può bastare?",
      "o": [
       "Colla cutanea",
       "Drenaggio attivo",
       "Lembo cutaneo"
      ],
      "a": 0,
      "why": "Piccola, pulita e senza tensione: la colla è adatta."
     },
     {
      "t": "match",
      "q": "Abbina",
      "p": [
       [
        "Graffette",
        "Veloci, serve il levapunti"
       ],
       [
        "Colla",
        "Piccole ferite senza tensione"
       ],
       [
        "Intradermico",
        "Niente da togliere"
       ],
       [
        "Colla dentro la ferita",
        "Diventa un corpo estraneo"
       ]
      ]
     }
    ]
   },
   {
    "name": "Ferite da morso",
    "steps": [
     {
      "t": "learn",
      "h": "La punta dell'iceberg",
      "b": "Un morso spesso lascia sulla pelle solo **piccoli fori**, ma sotto i denti **strappano e schiacciano** muscoli e tessuti, creano **spazi morti** e portano **batteri** in profondità.\n\nQuello che si vede è molto meno di quello che c'è."
     },
     {
      "t": "learn",
      "h": "Cane piccolo morso da cane grande",
      "b": "Il cane grande spesso **afferra e scuote**. Nelle zone di **torace** e **addome** i danni possono essere gravi: **costole rotte**, **pneumotorace**, lesioni a polmoni e organi addominali.\n\nAnche se il cane sembra stabile, va **visitato e controllato** con attenzione, spesso con lastre o ecografia."
     },
     {
      "t": "mc",
      "q": "Chihuahua morso al torace da un cane grande, pochi fori sulla pelle ma respira veloce. Cosa sospetti?",
      "o": [
       "Possibili lesioni profonde, come pneumotorace o costole rotte",
       "Solo graffi superficiali",
       "Allergia"
      ],
      "a": 0,
      "why": "Nei morsi al torace i danni interni possono essere gravi anche con pochi fori."
     },
     {
      "t": "learn",
      "h": "Il trattamento",
      "b": "**Esplorazione** chirurgica delle ferite (in anestesia), **lavaggio** abbondante, **debridement** del tessuto morto, spesso **drenaggi**.\n\nAntibiotici come l'**amoxicillina con acido clavulanico**, attivi sui batteri della bocca.\n\nLe ferite molto contaminate **non si chiudono** subito senza drenaggio."
     },
     {
      "t": "tf",
      "q": "Un morso con pochi fori sulla pelle si può semplicemente suturare senza esplorare.",
      "a": false,
      "why": "Sotto la pelle ci possono essere danni estesi e batteri: va esplorato e lavato."
     },
     {
      "t": "learn",
      "h": "Nel gatto",
      "b": "I morsi tra gatti portano spesso a **ascessi** (batteri come **Pasteurella**), che compaiono qualche giorno dopo con gonfiore e febbre.\n\nI gatti che litigano rischiano anche di trasmettersi la **FIV**."
     },
     {
      "t": "mc",
      "q": "Antibiotico spesso scelto per le ferite da morso?",
      "o": [
       "Amoxicillina con acido clavulanico",
       "Nessuno, mai",
       "Antifungino"
      ],
      "a": 0,
      "why": "È attivo sui batteri più comuni della bocca di cani e gatti."
     },
     {
      "t": "match",
      "q": "Abbina",
      "p": [
       [
        "Pochi fori, grandi danni",
        "Punta dell'iceberg"
       ],
       [
        "Morso al torace",
        "Rischio di pneumotorace"
       ],
       [
        "Ascesso nel gatto",
        "Pasteurella"
       ],
       [
        "Ferita molto contaminata",
        "Drenaggio, non chiudere subito"
       ]
      ]
     }
    ]
   }
  ]
 }
];
