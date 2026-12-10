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
  "name": "Parametri vitali",
  "color": "#d9403f",
  "description": "Temperatura, frequenze, mucose e perfusione: i numeri da sapere a memoria.",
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
   }
  ]
 },
 {
  "id": "suture",
  "name": "Fili da sutura",
  "color": "#0d64c4",
  "description": "Riassorbibili o no, mono o intrecciati, calibri e i fili che troverai in sala.",
  "sources": [
   {
    "label": "Manuale MSD Veterinario – Wound management",
    "url": "https://www.msdvetmanual.com/emergency-medicine-and-critical-care/wound-management/wound-management-in-small-animals"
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
   }
  ]
 }
];
