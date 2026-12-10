// Contenuti iniziali di VetLingo.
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
 id:'vitali', name:'Parametri vitali', color:'#d9403f',
 description:'Temperatura, frequenze, mucose e perfusione: i numeri da sapere a memoria.',
 sources:[
  {label:'Univ. of Guelph, VETM 3430 – Vital parameters', url:'https://books.lib.uoguelph.ca/vetm3430/chapter/vital-parameters/'},
  {label:'Manuale MSD Veterinario – Reference guides', url:'https://www.msdvetmanual.com/reference-values-and-conversion-tables/reference-guides'}
 ],
 lessons:[
 {name:'Temperatura e frequenze', steps:[
  {t:'learn',h:'Temperatura',b:'La temperatura si misura per via **rettale** con un termometro digitale.\n\nValori normali indicativi: **cane 38,0–39,4 °C**, **gatto 38,0–39,2 °C**.\n\nAmbiente caldo, eccitazione e stress possono alzarla un po\' anche in un animale sano.'},
  {t:'mc',q:'Un cane a riposo ha 40,5 °C. Il valore è…',o:['Nel range normale','Sopra il range normale','Sotto il range normale'],a:1,why:'Il limite alto indicativo nel cane è circa 39,4 °C.'},
  {t:'learn',h:'Frequenza cardiaca',b:'Cane: **60–160 bpm** (le taglie grandi stanno più in basso). Gatto: **120–240 bpm**.\n\nTrucco: conta i battiti in **10 secondi × 6**. Il polso femorale deve corrispondere al battito cardiaco: se manca qualche battuta è un **deficit di polso**.'},
  {t:'mc',q:'Conti 20 battiti in 10 secondi. Qual è la frequenza cardiaca?',o:['60 bpm','100 bpm','120 bpm','200 bpm'],a:2,why:'20 × 6 = 120 battiti al minuto.'},
  {t:'tf',q:'Normalmente il gatto ha una frequenza cardiaca più alta del cane.',a:true,why:'Gatto circa 120–240 bpm, cane circa 60–160 bpm.'},
  {t:'learn',h:'Frequenza respiratoria',b:'Un atto respiratorio è **un\'inspirazione più un\'espirazione**: guarda il torace che si alza e si abbassa.\n\nValori indicativi a riposo: **cane 10–30 atti/min**, **gatto 24–42 atti/min**. Un animale che dorme a casa sta di solito più in basso.'},
  {t:'match',q:'Abbina il parametro al suo range',p:[['Temperatura cane','38,0–39,4 °C'],['FC gatto','120–240 bpm'],['FR cane','10–30 /min'],['FR gatto','24–42 /min']]},
  {t:'tf',q:'Stress ed eccitazione in clinica possono alzare FC e FR anche senza malattia.',a:true,why:'Per questo i valori vanno sempre letti insieme al contesto.'}
 ]},
 {name:'Mucose e perfusione', steps:[
  {t:'learn',h:'Colore delle mucose',b:'Guarda le gengive. Normali: **rosa**.\n\n**Pallide**: anemia o scarsa perfusione. **Cianotiche** (bluastre): poco ossigeno. **Itteriche** (gialle): ittero. **Rosso acceso**: per esempio ipertermia o sepsi.'},
  {t:'mc',q:'Mucose bluastre fanno pensare soprattutto a…',o:['Ittero','Ipossia (poco ossigeno)','Disidratazione lieve','Nulla di anomalo'],a:1,why:'La cianosi indica che il sangue trasporta poco ossigeno.'},
  {t:'learn',h:'Tempo di riempimento capillare (TRC)',b:'Premi la gengiva finché diventa bianca, poi lascia e conta quanto ci mette a tornare rosa.\n\nNormale: **1–2 secondi**. Più di 2 secondi suggerisce **scarsa perfusione**, per esempio shock o disidratazione.'},
  {t:'tf',q:'Un TRC di 4 secondi è normale.',a:false,why:'Oltre i 2 secondi la perfusione è probabilmente ridotta.'},
  {t:'match',q:'Abbina il colore delle mucose',p:[['Rosa','Normale'],['Pallide','Anemia o shock'],['Gialle','Ittero'],['Bluastre','Ipossia']]},
  {t:'learn',h:'Disidratazione',b:'Segni da cercare: **plica cutanea** che torna giù lentamente, **mucose secche** o appiccicose, **occhi infossati**.\n\nLa plica è meno affidabile negli animali anziani o molto magri.'},
  {t:'mc',q:'Quale segno NON fa pensare a disidratazione?',o:['Plica cutanea lenta','Mucose appiccicose','Occhi infossati','Mucose rosa e umide'],a:3,why:'Mucose rosa e umide sono un segno di buona idratazione.'}
 ]}
]},
{
 id:'farmaci', name:'Farmaci e sicurezza', color:'#6b4fd1',
 description:'Farmaci umani pericolosi, razze sensibili e come si calcola un volume da somministrare.',
 sources:[{label:'Manuale MSD Veterinario – Toxicology', url:'https://www.msdvetmanual.com/toxicology'}],
 lessons:[
 {name:'Farmaci umani pericolosi', steps:[
  {t:'learn',h:'Paracetamolo e gatto',b:'Il gatto elimina male il paracetamolo perché ha poca capacità di **glucuronoconiugazione** nel fegato.\n\nAnche dosi piccole causano **metaemoglobinemia**: mucose color cioccolato, fiato corto, gonfiore del muso e delle zampe. Al gatto **non si dà mai**.'},
  {t:'mc',q:'Perché il paracetamolo è così tossico per il gatto?',o:['Ha i reni troppo piccoli','Metabolizza male il farmaco nel fegato','Lo assorbe troppo in fretta','Non è tossico'],a:1,why:'La scarsa glucuronoconiugazione fa accumulare metaboliti tossici.'},
  {t:'learn',h:'FANS umani nel cane',b:'Ibuprofene e naprossene nel cane possono dare **ulcere gastrointestinali** e **danno renale**.\n\nSi usano solo FANS veterinari, alla dose prescritta dal veterinario.'},
  {t:'tf',q:'L\'ibuprofene da banco è un antidolorifico sicuro da dare al cane a casa.',a:false,why:'Può causare ulcere e insufficienza renale: serve un FANS veterinario prescritto.'},
  {t:'learn',h:'Permetrina e gatto',b:'Molti antiparassitari spot-on **per cani** contengono permetrina.\n\nNel gatto causa **tremori, spasmi e convulsioni**, anche solo per contatto con un cane appena trattato.'},
  {t:'match',q:'Abbina sostanza e rischio',p:[['Paracetamolo','Gatto: metaemoglobinemia'],['Ibuprofene','Cane: ulcere e reni'],['Permetrina','Gatto: tremori e convulsioni']]},
  {t:'mc',q:'Un proprietario vuole mettere al gatto lo spot-on del cane. Cosa rispondi?',o:['Va bene se dimezza la dose','Va bene se il gatto è grande','No: può contenere permetrina, tossica per il gatto'],a:2,why:'I prodotti per cani a base di permetrina non vanno mai usati sul gatto.'}
 ]},
 {name:'Razze sensibili e calcolo dosi', steps:[
  {t:'learn',h:'Mutazione MDR1',b:'Alcune razze da pastore (**Collie, Pastore australiano, Shetland** e altre) possono avere la mutazione **MDR1** (gene ABCB1).\n\nLa barriera ematoencefalica lascia passare farmaci come l\'**ivermectina** ad alte dosi, con segni neurologici. Esiste un test genetico.'},
  {t:'mc',q:'Quale razza è tipicamente associata alla mutazione MDR1?',o:['Labrador','Collie','Bulldog francese','Chihuahua'],a:1,why:'Collie e altre razze da pastore sono quelle più colpite.'},
  {t:'learn',h:'Dalla dose al volume',b:'Due passaggi:\n\n1. **Dose totale (mg) = peso (kg) × dose (mg/kg)**\n\n2. **Volume (mL) = dose totale (mg) ÷ concentrazione (mg/mL)**\n\nEsempio di calcolo: 10 kg × 2 mg/kg = 20 mg. Con una soluzione da 10 mg/mL: 20 ÷ 10 = **2 mL**. I numeri sono solo un esercizio, non una dose reale.'},
  {t:'mc',q:'Gatto di 5 kg, dose 4 mg/kg, soluzione da 20 mg/mL. Quanti mL?',o:['0,5 mL','1 mL','2 mL','4 mL'],a:1,why:'5 × 4 = 20 mg; 20 ÷ 20 mg/mL = 1 mL.'},
  {t:'match',q:'Abbina la sigla alla via di somministrazione',p:[['PO','Per bocca'],['SC','Sottocute'],['IM','Intramuscolo'],['IV','Endovena']]},
  {t:'mc',q:'Cane di 20 kg, dose 0,5 mg/kg, soluzione da 5 mg/mL. Quanti mL?',o:['1 mL','2 mL','5 mL','10 mL'],a:1,why:'20 × 0,5 = 10 mg; 10 ÷ 5 = 2 mL.'}
 ]}
]},
{
 id:'anestesia', name:'Anestesia', color:'#0f8a6c',
 description:'Fasi dell\'anestesia, cosa fanno i farmaci, i valori da tenere d\'occhio sul monitor e cosa fare quando escono dal range.',
 sources:[
  {label:'AAHA 2020 Anesthesia and Monitoring Guidelines for Dogs and Cats', url:'https://www.aaha.org/resources/2020-aaha-anesthesia-and-monitoring-guidelines-for-dogs-and-cats/'},
  {label:'AAHA – linee guida in PDF', url:'https://www.aaha.org/globalassets/02-guidelines/2020-anesthesia/anesthesia_and_monitoring_guidelines_final.pdf'}
 ],
 lessons:[
 {name:'Le fasi', steps:[
  {t:'learn',h:'Quattro fasi',b:'1. **Premedicazione**: sedazione e analgesia prima di tutto, così servono meno farmaci dopo.\n\n2. **Induzione**: l\'animale perde coscienza e si intuba.\n\n3. **Mantenimento**: di solito con un gas (isoflurano o sevoflurano) in ossigeno.\n\n4. **Risveglio**: è la fase in cui avvengono molte complicazioni, quindi il monitoraggio continua.'},
  {t:'match',q:'Abbina la fase a cosa succede',p:[['Premedicazione','Sedazione e analgesia'],['Induzione','Perdita di coscienza e intubazione'],['Mantenimento','Gas anestetico in ossigeno'],['Risveglio','Estubazione e osservazione']]},
  {t:'tf',q:'Una volta finita la chirurgia, il monitoraggio si può interrompere.',a:false,why:'Il risveglio è un momento a rischio: il monitoraggio continua finché l\'animale è stabile.'},
  {t:'learn',h:'Profondità dell\'anestesia',b:'Segni che si guardano: **riflesso palpebrale**, **tono della mandibola**, **posizione dell\'occhio**.\n\nNel cane, in piano chirurgico l\'occhio di solito **ruota in basso** (ventromediale). Se torna centrale con pupilla dilatata e senza riflessi, l\'anestesia può essere **troppo profonda**.'},
  {t:'mc',q:'Occhio centrale, pupilla dilatata, nessun riflesso palpebrale. Cosa sospetti?',o:['Animale che si sta svegliando','Anestesia troppo profonda','Piano chirurgico perfetto'],a:1,why:'Occhio centrale senza riflessi e pupilla dilatata sono segni di piano troppo profondo.'}
 ]},
 {name:'Il monitor', steps:[
  {t:'learn',h:'SpO2',b:'Il **pulsossimetro** misura la saturazione di ossigeno dell\'emoglobina.\n\nIn anestesia, con ossigeno al 100%, si vuole **SpO2 ≥ 95%**. Sotto il 90% c\'è ipossiemia importante.'},
  {t:'learn',h:'EtCO2',b:'Il **capnografo** misura la CO2 alla fine dell\'espirazione e dice come respira l\'animale.\n\nRange obiettivo: **35–45 mmHg**. Alta = **ipoventilazione** (respira troppo poco). Bassa = iperventilazione, oppure tubo spostato o calo della circolazione.'},
  {t:'mc',q:'EtCO2 a 60 mmHg. Cosa vuol dire?',o:['Iperventilazione','Ipoventilazione: l\'animale respira troppo poco','Valore normale'],a:1,why:'Sopra 45 mmHg la CO2 si accumula: serve aiutare la ventilazione.'},
  {t:'learn',h:'Pressione arteriosa',b:'La pressione media (**PAM**) deve stare **almeno a 60–70 mmHg**, la sistolica **almeno a 90 mmHg**, per far arrivare abbastanza sangue a reni e cervello.\n\nL\'**ipotensione** è una delle complicazioni più frequenti in anestesia.'},
  {t:'match',q:'Abbina il parametro al valore obiettivo',p:[['SpO2','≥ 95%'],['EtCO2','35–45 mmHg'],['PAM','≥ 60–70 mmHg'],['Sistolica','≥ 90 mmHg']]},
  {t:'tf',q:'Una SpO2 del 97% con ossigeno al 100% è accettabile.',a:true,why:'Sopra il 95% la saturazione è buona.'},
  {t:'learn',h:'Temperatura',b:'Quasi tutti gli animali in anestesia perdono calore: **l\'ipotermia** rallenta il risveglio e il metabolismo dei farmaci.\n\nPer questo si usano tappetini riscaldanti, coperte ad aria calda e fluidi scaldati.'},
  {t:'mc',q:'Perché si scalda il paziente in anestesia?',o:['Per farlo sudare','Perché l\'ipotermia è frequente e rallenta il risveglio','Non serve scaldarlo'],a:1,why:'L\'anestesia riduce la termoregolazione: l\'ipotermia è molto comune.'}
 ]},
 {name:'Cosa fanno i farmaci', steps:[
  {t:'learn',h:'Oppioidi',b:'Esempi: **metadone, buprenorfina, fentanyl**. Danno **analgesia**: sono la base contro il dolore.\n\nPossono rallentare respiro e cuore. Si antagonizzano con il **naloxone**.'},
  {t:'learn',h:'Alfa-2 agonisti',b:'Esempio: **dexmedetomidina**. Sedazione profonda e un po\' di analgesia.\n\nEffetti tipici: **bradicardia** e vasocostrizione (mucose pallide). Si antagonizzano con l\'**atipamezolo**.'},
  {t:'learn',h:'Acepromazina',b:'Tranquillante. Causa **vasodilatazione** e quindi può dare **ipotensione**.\n\nNon ha un antagonista e **non dà analgesia**.'},
  {t:'match',q:'Abbina il farmaco al suo antagonista',p:[['Oppioidi','Naloxone'],['Dexmedetomidina','Atipamezolo'],['Benzodiazepine','Flumazenil']]},
  {t:'learn',h:'Induzione e mantenimento',b:'**Propofol** e **alfaxalone**: induzione rapida, ma possono dare **apnea** se iniettati troppo in fretta.\n\n**Ketamina**: anestetico dissociativo, tende ad aumentare la frequenza cardiaca. Spesso si associa a una benzodiazepina.\n\n**Isoflurano** e **sevoflurano**: gas per il mantenimento. Più gas = più vasodilatazione e depressione respiratoria.'},
  {t:'mc',q:'Dopo la dexmedetomidina il cane ha FC 50 bpm e mucose pallide. È…',o:['Un effetto atteso del farmaco','Una reazione allergica','Impossibile'],a:0,why:'Bradicardia e vasocostrizione sono effetti tipici degli alfa-2 agonisti.'},
  {t:'tf',q:'L\'acepromazina è un buon analgesico.',a:false,why:'Tranquillizza ma non toglie il dolore: va associata a un analgesico.'},
  {t:'mc',q:'In anestesia con isoflurano la pressione scende. Qual è una delle prime cose da valutare?',o:['Aumentare l\'isoflurano','Ridurre l\'isoflurano se possibile','Spegnere il monitor'],a:1,why:'Il gas causa vasodilatazione: ridurlo, se il piano lo permette, è uno dei primi passi insieme a fluidi e valutazione del veterinario.'}
 ]}
]},
{
 id:'diagnosi', name:'Diagnosi al volo', color:'#e06a00',
 description:'Arriva un paziente con certi sintomi: cosa potrebbe essere? Casi clinici di cani e gatti.',
 sources:[{label:'Manuale MSD Veterinario – Emergency medicine', url:'https://www.msdvetmanual.com/emergency-medicine-and-critical-care'}],
 lessons:[
 {name:'Emergenze addominali', steps:[
  {t:'learn',h:'Torsione gastrica (GDV)',b:'Tipica dei **cani di grossa taglia a torace profondo** (Alano, Pastore tedesco).\n\nSegni: **conati senza vomito**, addome gonfio, salivazione, agitazione, poi shock.\n\nLa lastra laterale destra mostra lo stomaco diviso in compartimenti (**"doppia bolla"**). È un\'emergenza chirurgica.',link:{label:'Guarda una lastra di GDV (Manuale MSD)',url:'https://www.msdvetmanual.com/multimedia/image/gastric-dilation-and-volvulus-abdominal-radiograph-right-lateral-view-dog'}},
  {t:'mc',q:'Alano di 6 anni, prova a vomitare ma non esce niente, addome gonfio e duro. Prima ipotesi?',o:['Gastrite','Torsione gastrica (GDV)','Pancreatite','Indigestione'],a:1,why:'Grossa taglia, torace profondo, conati improduttivi e addome disteso: quadro classico di GDV.'},
  {t:'learn',h:'Piometra',b:'Infezione dell\'utero piena di pus in una **femmina non sterilizzata**, di solito **qualche settimana dopo il calore**.\n\nSegni: beve e urina tanto, apatia, a volte febbre e vomito. **Aperta**: c\'è scolo vaginale. **Chiusa**: niente scolo, ed è più pericolosa.\n\nSi conferma con l\'**ecografia**. Il trattamento di solito è chirurgico (ovarioisterectomia).'},
  {t:'mc',q:'Cagna di 9 anni non sterilizzata, calore un mese fa, beve tantissimo, abbattuta. Cosa sospetti?',o:['Piometra','Torsione gastrica','Corpo estraneo','Gravidanza normale'],a:0,why:'Femmina intera dopo il calore con poliuria e polidipsia: la piometra va esclusa subito.'},
  {t:'tf',q:'Nella piometra chiusa si vede sempre lo scolo vaginale.',a:false,why:'Nella forma chiusa la cervice è chiusa e il pus resta dentro: per questo è più pericolosa.'},
  {t:'learn',h:'Ostruzione uretrale nel gatto maschio',b:'Il gatto va spesso nella lettiera, **spinge ma esce poco o niente**, si lecca i genitali, miagola.\n\nLa vescica è **grande e dura**. Dopo poche ore il **potassio sale** e il cuore rallenta: è un\'emergenza.'},
  {t:'mc',q:'Gatto maschio, da ieri va in lettiera ogni 10 minuti ma non urina. Vescica grande e dura. Cosa sospetti?',o:['Cistite semplice, si aspetta','Ostruzione uretrale: emergenza','Stitichezza'],a:1,why:'Vescica piena e dura con sforzi inutili in un maschio è un\'ostruzione fino a prova contraria.'},
  {t:'match',q:'Abbina il paziente al sospetto',p:[['Alano con conati a vuoto','GDV'],['Cagna intera dopo il calore, beve tanto','Piometra'],['Gatto maschio che non urina','Ostruzione uretrale'],['Gatto con un filo sotto la lingua che vomita','Corpo estraneo lineare']]}
 ]},
 {name:'Torace e respiro', steps:[
  {t:'learn',h:'Versamento pleurico',b:'Liquido tra polmoni e parete del torace. L\'animale respira **veloce e superficiale**.\n\nAll\'auscultazione i suoni sono **ovattati in basso** (il liquido va giù). Si conferma con ecografia o lastra e si toglie con la **toracocentesi**.'},
  {t:'learn',h:'Pneumotorace',b:'Aria nel torace, spesso dopo un **trauma** (investimento).\n\nSuoni polmonari **ridotti in alto** (l\'aria sale). Anche qui la toracocentesi può salvare la vita.'},
  {t:'mc',q:'Cane investito, respiro difficile, suoni polmonari ridotti nella parte alta del torace. Sospetto?',o:['Pneumotorace','Asma','Polmonite','Versamento pleurico'],a:0,why:'Trauma più suoni ridotti dorsalmente: l\'aria si raccoglie in alto.'},
  {t:'match',q:'Dove sono ridotti i suoni?',p:[['Versamento pleurico','In basso (ventrale)'],['Pneumotorace','In alto (dorsale)']]},
  {t:'learn',h:'Tromboembolismo aortico nel gatto',b:'Un trombo, spesso da una **cardiomiopatia**, blocca l\'aorta dove si divide verso le zampe posteriori.\n\nSegni (le "5 P"): **paralisi** improvvisa delle posteriori, **dolore** forte, zampe **fredde** e cuscinetti pallidi, **polsi femorali assenti**.'},
  {t:'mc',q:'Gatto che urla, all\'improvviso non muove le zampe dietro, fredde, senza polso femorale. Sospetto?',o:['Frattura del bacino','Tromboembolismo aortico','Ernia del disco'],a:1,why:'Paralisi acuta con zampe fredde e senza polso è il quadro tipico del tromboembolismo.'},
  {t:'learn',h:'Rodenticidi anticoagulanti',b:'Bloccano la vitamina K e quindi la coagulazione. I sintomi compaiono **dopo 3–5 giorni**: emorragie, lividi, respiro difficile per sangue nel torace.\n\nL\'antidoto è la **vitamina K1**.'},
  {t:'tf',q:'Dopo aver mangiato un rodenticida anticoagulante il cane sanguina subito, nel giro di pochi minuti.',a:false,why:'L\'effetto arriva dopo alcuni giorni, quando finiscono i fattori della coagulazione già presenti.'}
 ]}
]},
{
 id:'radiografia', name:'Radiografia', color:'#3c4a5e',
 description:'Come si legge una lastra: proiezioni, opacità, addome e torace, con lastre vere da guardare.',
 sources:[
  {label:'Wellcome Collection – lastre del Royal Veterinary College (CC BY-NC 4.0)', url:'https://wellcomecollection.org/works/d5x5s954'},
  {label:'Univ. of Illinois – Atlante di anatomia radiografica', url:'https://vetmed.illinois.edu/imaging_anatomy/'},
  {label:'Manuale MSD Veterinario – Diagnostic imaging', url:'https://www.msdvetmanual.com/clinical-pathology-and-procedures/diagnostic-imaging'}
 ],
 lessons:[
 {name:'Le basi', steps:[
  {t:'learn',h:'Cinque opacità',b:'Dal più scuro al più chiaro: **gas** (nero), **grasso**, **tessuto molle / liquido**, **osso**, **metallo** (bianco).\n\nTessuti molli e liquidi hanno la **stessa opacità**: sulla lastra non si distinguono tra loro.'},
  {t:'mc',q:'Quale è più bianco in una lastra?',o:['Gas','Grasso','Osso','Liquido'],a:2,why:'Tra questi l\'osso assorbe più raggi; solo il metallo è più bianco.'},
  {t:'match',q:'Metti in ordine: abbina ogni opacità al suo colore',p:[['Gas','Nero'],['Grasso','Grigio scuro'],['Tessuto molle','Grigio'],['Osso','Bianco'],['Metallo','Bianco pieno']]},
  {t:'learn',h:'Proiezioni',b:'Si fanno sempre **almeno due proiezioni perpendicolari**: una **laterale** (destra o sinistra) e una **ventrodorsale** o **dorsoventrale**. Una sola lastra può nascondere una lesione.\n\nIl nome dice da dove entra il raggio e dove esce: ventrodorsale = entra dalla pancia, esce dalla schiena.',img:{src:'https://iiif.wellcomecollection.org/image/A0000042/full/800%2C/0/default.jpg',credit:'Royal Veterinary College, Wellcome Collection, CC BY-NC 4.0',href:'https://wellcomecollection.org/works/kvx7mzga'}},
  {t:'mc',q:'Questa è una lastra del bacino. Che proiezione è?',o:['Laterale','Ventrodorsale','Obliqua'],a:1,why:'Il cane è sdraiato sulla schiena e vedi entrambe le anche simmetriche: è una ventrodorsale.',img:{src:'https://iiif.wellcomecollection.org/image/A0000042/full/800%2C/0/default.jpg',credit:'Royal Veterinary College, Wellcome Collection, CC BY-NC 4.0',href:'https://wellcomecollection.org/works/kvx7mzga'}},
  {t:'tf',q:'Per valutare bene una lesione basta una sola proiezione.',a:false,why:'Servono almeno due proiezioni perpendicolari.'},
  {t:'learn',h:'Torace in inspirazione, addome in espirazione',b:'Il **torace** si fotografa a fine **inspirazione**: polmoni pieni d\'aria, più contrasto.\n\nL\'**addome** a fine **espirazione**: il diaframma va avanti e gli organi non sono schiacciati.'}
 ]},
 {name:'Addome', steps:[
  {t:'learn',h:'Addome normale',b:'In laterale si riconoscono **fegato** (dietro al diaframma), **stomaco**, **reni**, **milza** e **vescica**.\n\nIl **grasso** intorno agli organi è quello che li rende visibili: dà contrasto con i tessuti molli.',img:{src:'https://iiif.wellcomecollection.org/image/A0000433/full/800%2C/0/default.jpg',credit:'Royal Veterinary College, Wellcome Collection, CC BY-NC 4.0',href:'https://content.www.wellcomecollection.org/works/k7smnyt6'}},
  {t:'tf',q:'In un cane molto magro o in un cucciolo i bordi degli organi addominali si vedono peggio.',a:true,why:'Hanno poco grasso addominale, quindi c\'è meno contrasto. Lo stesso succede con un versamento.'},
  {t:'learn',h:'Perdita del dettaglio sieroso',b:'Se l\'addome appare **"sfumato"** e i bordi degli organi spariscono, le cause più comuni sono: **versamento addominale**, poco grasso (**cucciolo** o animale **magro**), **peritonite**.'},
  {t:'learn',h:'Reni e intestino: due misure',b:'**Reni**: si confrontano con la lunghezza della vertebra **L2**. Cane circa **2,5–3,5 volte L2**, gatto circa **2–3 volte**.\n\n**Intestino tenue nel cane**: se il diametro supera circa **1,6 volte l\'altezza del corpo di L5**, si sospetta un\'**ostruzione**. Nel gatto un tenue oltre circa **12 mm** è sospetto.'},
  {t:'mc',q:'Cane con vomito, anse del tenue larghe 2,2 volte l\'altezza di L5. Cosa sospetti?',o:['Normale','Ostruzione intestinale','Reni piccoli'],a:1,why:'Oltre circa 1,6 volte L5 il tenue è troppo dilatato: si sospetta un\'ostruzione.'},
  {t:'learn',h:'GDV sulla lastra',b:'In **laterale destra** lo stomaco pieno di gas appare diviso da una banda di tessuto: la **"doppia bolla"** o "braccio di Braccio di Ferro". Il piloro si sposta **in alto e a sinistra**.',link:{label:'Guarda la doppia bolla (Manuale MSD)',url:'https://www.msdvetmanual.com/multimedia/image/double-bubble-radiograph-ventrodorsal-view-dog'}},
  {t:'learn',h:'Calcoli urinari',b:'**Struvite** e **ossalato di calcio** sono di solito **radiopachi**: si vedono come sassolini bianchi in vescica.\n\nI calcoli di **urato** e **cistina** spesso sono poco visibili: serve l\'ecografia.'},
  {t:'match',q:'Abbina il reperto al sospetto',p:[['Stomaco a doppia bolla','GDV'],['Anse del tenue molto dilatate','Ostruzione'],['Addome sfumato','Versamento'],['Sassolini bianchi in vescica','Calcoli di struvite o ossalato']]}
 ]},
 {name:'Torace', steps:[
  {t:'learn',h:'Torace normale',b:'I polmoni pieni d\'aria sono **scuri** e fanno da sfondo a cuore e vasi, che sono **tessuto molle**.\n\nPer questo il torace ha un ottimo contrasto naturale.',img:{src:'https://iiif.wellcomecollection.org/image/A0000431/full/800%2C/0/default.jpg',credit:'Royal Veterinary College, Wellcome Collection, CC BY-NC 4.0',href:'https://wellcomecollection.org/works/d5x5s954'}},
  {t:'mc',q:'Questa lastra di torace che proiezione è?',o:['Laterale','Ventrodorsale','Dorsoventrale'],a:0,why:'Vedi la colonna in alto, lo sterno in basso e il cuore di profilo: è una laterale.',img:{src:'https://iiif.wellcomecollection.org/image/A0000431/full/800%2C/0/default.jpg',credit:'Royal Veterinary College, Wellcome Collection, CC BY-NC 4.0',href:'https://wellcomecollection.org/works/d5x5s954'}},
  {t:'learn',h:'Quanto è grande il cuore? Il VHS',b:'Il **Vertebral Heart Score** misura asse lungo e asse corto del cuore e li converte in numero di vertebre, partendo da T4.\n\nCane: circa **8,7–10,7** (dipende molto dalla razza). Gatto: circa **6,7–8,1**. Valori alti fanno pensare a un cuore ingrandito.'},
  {t:'mc',q:'Un gatto ha VHS 9,5. Cosa pensi?',o:['Normale','Cuore probabilmente ingrandito','Cuore piccolo'],a:1,why:'Nel gatto il limite alto è circa 8,1.'},
  {t:'learn',h:'Pattern polmonari',b:'**Alveolare**: zone bianche con dentro i bronchi neri (**broncogrammi aerei**). Per esempio polmonite o edema.\n\n**Bronchiale**: "**ciambelle**" e "**binari**", pareti dei bronchi ispessite. Per esempio asma felino o bronchite.\n\n**Interstiziale**: velatura diffusa, sfuma i vasi.\n\n**Vascolare**: vasi troppo grandi o troppo piccoli.'},
  {t:'match',q:'Abbina il pattern al segno',p:[['Alveolare','Broncogrammi aerei'],['Bronchiale','Ciambelle e binari'],['Interstiziale','Velatura diffusa']]},
  {t:'learn',h:'Versamento pleurico sulla lastra',b:'Si vedono le **scissure interlobari** (linee bianche tra i lobi), i lobi si staccano dalla parete e il **cuore non si vede bene** perché è coperto dal liquido.',link:{label:'Atlante di anatomia radiografica del torace (Univ. of Illinois)',url:'https://vetmed.illinois.edu/imaging_anatomy/canine/thorax/ex01/thorax01.html'}},
  {t:'tf',q:'Nel versamento pleurico il profilo del cuore diventa più netto.',a:false,why:'Il liquido ha la stessa opacità del cuore e ne cancella i bordi (segno della silhouette).'}
 ]}
]},
{
 id:'suture', name:'Fili da sutura', color:'#0d64c4',
 description:'Riassorbibili o no, mono o intrecciati, calibri e i fili che troverai in sala.',
 sources:[{label:'Manuale MSD Veterinario – Wound management', url:'https://www.msdvetmanual.com/emergency-medicine-and-critical-care/wound-management/wound-management-in-small-animals'}],
 lessons:[
 {name:'Come si classificano', steps:[
  {t:'learn',h:'Riassorbibile o no',b:'**Riassorbibili**: l\'organismo li degrada nel tempo. Si usano soprattutto dentro il corpo (sottocute, muscoli, visceri).\n\n**Non riassorbibili**: restano finché non si tolgono. Tipici sulla pelle, dove i punti si rimuovono dopo circa **10–14 giorni**.'},
  {t:'tf',q:'I punti sulla pelle sono spesso fatti con filo non riassorbibile e poi rimossi.',a:true,why:'Di solito si tolgono dopo circa 10–14 giorni.'},
  {t:'learn',h:'Monofilamento o intrecciato',b:'**Monofilamento**: un solo filo liscio. Scorre bene nei tessuti e trattiene meno batteri, ma i nodi sono meno sicuri e ha più "memoria".\n\n**Multifilamento** (intrecciato): più morbido e facile da annodare, ma per capillarità può trattenere batteri.'},
  {t:'mc',q:'Quale vantaggio ha il monofilamento rispetto all\'intrecciato?',o:['Nodi più sicuri','Trattiene meno batteri','È più morbido da maneggiare','Non si riassorbe mai'],a:1,why:'Senza intreccio non ci sono interstizi dove i batteri si annidano.'},
  {t:'learn',h:'Calibro USP',b:'Il calibro si scrive tipo **2-0, 3-0, 4-0**.\n\nRegola: **più zeri = filo più sottile**. Un 4-0 è più sottile di un 2-0. Dopo lo 0 si sale: 1 e 2 sono fili spessi.'},
  {t:'mc',q:'Quale filo è il più sottile?',o:['2-0','0','4-0','1'],a:2,why:'Più zeri ha, più è sottile: 4-0.'},
  {t:'tf',q:'Un filo 1 è più sottile di un 3-0.',a:false,why:'Il filo 1 è più spesso dello 0, che è più spesso del 3-0.'}
 ]},
 {name:'I fili più comuni', steps:[
  {t:'learn',h:'Riassorbibili',b:'**Polidiossanone** (es. PDS): monofilamento, tiene a lungo. Utile dove la guarigione è lenta, come la linea alba.\n\n**Poliglactina 910** (es. Vicryl): intrecciato, molto maneggevole.\n\n**Poliglecaprone 25** (es. Monocryl): monofilamento, si riassorbe in fretta. Comodo nel sottocute e nelle suture intradermiche.'},
  {t:'match',q:'Abbina il filo alla sua struttura',p:[['Polidiossanone','Monofilamento, lunga durata'],['Poliglactina 910','Intrecciato'],['Poliglecaprone 25','Monofilamento, rapido']]},
  {t:'learn',h:'Non riassorbibili',b:'**Nylon** (poliammide): monofilamento, molto usato per la pelle.\n\n**Polipropilene**: monofilamento, molto poco reattivo.\n\n**Seta**: intrecciata, morbida e facile da annodare, ma reattiva nei tessuti.'},
  {t:'mc',q:'Quale filo è non riassorbibile?',o:['Poliglecaprone 25','Polidiossanone','Nylon','Poliglactina 910'],a:2,why:'Il nylon resta finché non viene rimosso.'},
  {t:'mc',q:'Per chiudere la linea alba serve un filo che tenga a lungo. Quale scegli?',o:['Poliglecaprone 25','Polidiossanone','Seta'],a:1,why:'Il polidiossanone mantiene la resistenza più a lungo tra i riassorbibili comuni.'},
  {t:'tf',q:'La seta è un monofilamento.',a:false,why:'La seta è intrecciata (multifilamento).'}
 ]}
]}
];
