const W = (file, author, lic) => ({
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(file) + '?width=1000',
  credit: author + ', Wikimedia Commons, ' + lic,
  href: 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(file.replace(/ /g, '_'))
});
const IMG = {
  toraceNormale: {src:'https://iiif.wellcomecollection.org/image/A0000431/full/800%2C/0/default.jpg',credit:'Royal Veterinary College, Wellcome Collection, CC BY-NC 4.0',href:'https://wellcomecollection.org/works/d5x5s954'},
  vhs: W('Fig9 VHS.png','griotceleste','pubblico dominio'),
  denteGatto: W('Feline tooth resorption - dental radiograph of the left mandibular third premolar (307).png','Corak80','CC BY-SA 4.0'),
  gdvEtichette: W('GDV x-ray.JPG','Joel Mills','CC BY-SA 3.0'),
  gdv2: W('Gdv2.jpg','Cokehabit','CC BY-SA 3.0'),
  calcolo: W('BladderStone.jpg','Bludwar','pubblico dominio'),
  gestazioneCagna: W('Radio gestation.jpg','Fourrure (boulesdefourrure.fr)','CC BY-SA 2.0'),
  gestazioneGatta: W('Radiography of a pregnant cat.jpg','Santamarcanda','CC BY-SA 4.0'),
  emotorace: W('Hémothorax.jpg','Fourrure (boulesdefourrure.fr)','CC BY-SA 2.0'),
  metastasi: W('Carcinome mammaire métastatique.jpg','Fourrure (boulesdefourrure.fr)','CC BY-SA 2.0'),
  osteomi: W('Pulmosteon2.JPG','Uwe Gille','CC BY-SA 3.0'),
  bronchi: W('Eosinophilic Bronchopneumopathy.jpg','Kalumet','CC BY-SA 4.0'),
  frattura: W('Fracture tibia+fibula.jpg','Fourrure (boulesdefourrure.fr)','CC BY-SA 2.0'),
  fratturaRidotta: W('Fracture tibia+fibula réduite.jpg','Fourrure (boulesdefourrure.fr)','CC BY-SA 2.0'),
  tplo: W('Tplo roentgen 01.jpg','Dr. Helmut Steger','CC BY-SA 3.0'),
  norberg: W('Hueftgelenksdysplasie Norberg.jpg','Kalumet','CC BY-SA 3.0'),
  morgan: W('Morgan-Linie.jpg','Uwe Gille','CC BY-SA 3.0'),
  osteosarcoma: W('Ostéosarcome.jpg','Fourrure (boulesdefourrure.fr)','CC BY-SA 2.0'),
  tappo: W('Bottle top swallowed by dog 2.JPG','Joel Mills','CC BY-SA 3.0')
};
window.SEED_EXTRA = {
radiografia:{
 sources:[
  {label:'Wikimedia Commons – Veterinary radiology (lastre con licenza libera, crediti sotto ogni immagine)', url:'https://commons.wikimedia.org/wiki/Category:Veterinary_radiology'},
  {label:'Univ. of Illinois – Atlante di anatomia radiografica', url:'https://vetmed.illinois.edu/imaging_anatomy/'},
  {label:'FCI – Displasia dell\'anca', url:'https://www.fci.be/en/Hip-and-Elbow-Dysplasia-162.html'}
 ],
 lessons:[
 {name:'Leggere una lastra con metodo', steps:[
  {t:'learn',h:'Prima di guardare l\'organo',b:'1. **Identità**: è il paziente giusto, la data giusta?\n\n2. **Marker destra/sinistra** e **proiezione**: laterale destra, sinistra, ventrodorsale?\n\n3. **Qualità**: esposizione giusta (né troppo chiara né troppo scura), posizionamento dritto, momento del respiro corretto.\n\nUna lastra di cattiva qualità può simulare malattie che non ci sono.',img:IMG.toraceNormale},
  {t:'learn',h:'Guardare tutta la lastra',b:'L\'errore più comune: trovare una cosa e **smettere di cercare**. Si chiama "soddisfazione della ricerca".\n\nSi guarda **tutta** l\'immagine, anche **bordi e angoli**: colonna, costole, tessuti molli, la parte di addome che compare in una lastra del torace.'},
  {t:'mc',q:'Hai trovato un calcolo in vescica. Cosa fai poi?',o:['Finisci lì la lettura','Continui a guardare tutta la lastra con lo stesso metodo','Rifai la lastra'],a:1,why:'Fermarsi alla prima scoperta fa perdere altre lesioni importanti.'},
  {t:'learn',h:'I segni di Roentgen',b:'Ogni struttura si descrive con **6 caratteristiche**:\n\n**numero**, **dimensione**, **forma**, **posizione**, **margini** (netti o sfumati) e **opacità**.\n\nPrima si **descrive**, poi si fa l\'elenco delle possibili cause (diagnosi differenziali).'},
  {t:'match',q:'Abbina la domanda al segno di Roentgen',p:[['Quanti sono?','Numero'],['È più grande del normale?','Dimensione'],['È spostato?','Posizione'],['È più bianco o più scuro?','Opacità']]},
  {t:'learn',h:'Confrontare',b:'Se esistono **lastre precedenti**, si confrontano: un nodulo che c\'era già da 2 anni e non è cambiato ha un significato molto diverso da uno nuovo.\n\nSi confrontano anche le **due proiezioni** tra loro.'},
  {t:'tf',q:'Una lastra con esposizione sbagliata può far sembrare malati polmoni sani.',a:true,why:'Una lastra troppo chiara, per esempio, può simulare un pattern interstiziale.'},
  {t:'mc',q:'Qual è il primo controllo su una lastra appena fatta?',o:['Paziente, marker e proiezione','Diagnosi finale','Colore del pelo'],a:0,why:'Prima di interpretare si verifica che la lastra sia quella giusta e fatta bene.'}
 ]},
 {name:'Il cuore sulla lastra: il VHS in pratica', steps:[
  {t:'learn',h:'Come si misura',b:'Si usa una **laterale** del torace.\n\n1. **Asse lungo**: dalla **carina** (dove la trachea si divide) fino all\'**apice** del cuore.\n\n2. **Asse corto**: perpendicolare al primo, nel punto dove il cuore è **più largo**.\n\n3. Si riportano le due misure sulla colonna partendo dall\'inizio della **4ª vertebra toracica** (T4) e si contano le vertebre, con i decimali.\n\n4. Si **sommano**: quello è il VHS.'},
  {t:'mc',q:'Asse lungo 5,6 vertebre, asse corto 4,4 vertebre. Quanto vale il VHS?',o:['1,2','10,0','24,6'],a:1,why:'5,6 + 4,4 = 10,0.'},
  {t:'learn',h:'Un caso vero',b:'Questa lastra è di un cane con **malattia della valvola mitrale**. Le frecce rosse mostrano i due assi del cuore riportati sulla colonna: il **VHS è 13,1**.\n\nSi vedono anche l\'**atrio sinistro dilatato** (la gobba in alto dietro al cuore) e l\'**edema polmonare**.',img:IMG.vhs},
  {t:'mc',q:'Nel cane il VHS è di solito intorno a 8,7–10,7. Un VHS di 13,1 indica…',o:['Cuore normale','Cuore ingrandito (cardiomegalia)','Cuore piccolo'],a:1,why:'13,1 è molto oltre il range normale: cardiomegalia.',img:IMG.vhs},
  {t:'learn',h:'L\'atrio sinistro grande',b:'Quando l\'atrio sinistro si ingrandisce, nella laterale:\n\nil **margine dorsale e caudale** del cuore diventa una gobba,\n\nla **trachea** viene sollevata verso la colonna,\n\ni **bronchi principali** si divaricano (a volte detto segno delle "gambe da cowboy" nella ventrodorsale).'},
  {t:'tf',q:'Un atrio sinistro ingrandito può sollevare la trachea verso la colonna.',a:true,why:'L\'atrio sinistro si trova sotto la biforcazione della trachea e la spinge in alto.'},
  {t:'learn',h:'Attenzione alle razze',b:'Il VHS normale **cambia con la razza**: alcune razze, come il boxer o i cani a torace profondo, hanno valori diversi dalla media.\n\nIl VHS è uno strumento utile ma **non sostituisce l\'ecocardiografia**.'},
  {t:'mc',q:'Da quale vertebra si parte per contare le misure del VHS?',o:['Dall\'inizio di T4','Da L1','Dall\'atlante (C1)'],a:0,why:'Il metodo standard parte dal margine craniale di T4.'}
 ]},
 {name:'Colonna vertebrale', steps:[
  {t:'learn',h:'Cosa si vede e cosa no',b:'La lastra mostra **le ossa** delle vertebre e gli **spazi** tra loro, ma **non il midollo spinale** né il disco in sé (a meno che non sia mineralizzato).\n\nPer vedere il midollo servono **TC** o **risonanza magnetica**.'},
  {t:'learn',h:'Spondilosi deformante',b:'**Ponti di osso** (osteofiti) che si formano sotto le vertebre, tra una e l\'altra, a forma di becco.\n\nÈ molto frequente nei **cani anziani** e spesso **non dà sintomi**: è una scoperta casuale e non va confusa con la causa del dolore.'},
  {t:'tf',q:'La spondilosi trovata in una lastra di un cane anziano è sempre la causa del suo mal di schiena.',a:false,why:'Spesso è un reperto casuale senza sintomi: si cercano altre cause.'},
  {t:'learn',h:'Segni di problema al disco',b:'Nelle razze **condrodistrofiche** (bassotto) si possono vedere:\n\n**dischi mineralizzati** (bianchi) tra le vertebre,\n\nuno **spazio intervertebrale più stretto** degli altri,\n\nil **forame intervertebrale** più opaco.\n\nSono indizi, ma la conferma e la localizzazione esatta per la chirurgia arrivano da **TC o risonanza**.'},
  {t:'mc',q:'Bassotto paralizzato dietro. La lastra mostra uno spazio tra due vertebre più stretto. Cosa serve prima della chirurgia?',o:['Niente, basta la lastra','TC o risonanza per vedere midollo e materiale del disco','Un\'ecografia della vescica'],a:1,why:'La lastra dà indizi, ma il chirurgo deve vedere esattamente dove è il disco.'},
  {t:'learn',h:'Discospondilite',b:'**Infezione** del disco e delle vertebre vicine. Sulla lastra i **margini delle vertebre** che si guardano sono **erosi**, irregolari, con osso nuovo intorno.\n\nIl cane ha **dolore** alla schiena e spesso febbre. All\'inizio la lastra può essere ancora normale.'},
  {t:'learn',h:'Vertebre malformate',b:'Nelle razze con la coda arricciata (**bulldog francese**, **carlino**, bulldog inglese) sono frequenti le **emivertebre**: vertebre a forma di cuneo che deviano la colonna.\n\nSpesso sono senza sintomi, a volte comprimono il midollo.'},
  {t:'match',q:'Abbina il reperto',p:[['Ponti di osso sotto le vertebre','Spondilosi deformante'],['Margini vertebrali erosi con febbre','Discospondilite'],['Vertebra a cuneo nel bulldog francese','Emivertebra'],['Disco bianco nel bassotto','Disco mineralizzato']]}
 ]},
 {name:'Cranio e denti', steps:[
  {t:'learn',h:'Il cranio è difficile',b:'Nel cranio tante ossa si **sovrappongono**: in una lastra normale è difficile vedere bene naso, orecchie e articolazioni della mandibola.\n\nSi usano **proiezioni speciali** (per esempio a bocca aperta per le bolle timpaniche) oppure, sempre più spesso, la **TC**.'},
  {t:'learn',h:'Le radiografie dentali',b:'Per i denti si usano **lastre o sensori piccoli** messi **dentro la bocca**, in anestesia. Così ogni dente si vede bene, compresa la **radice**, che è sotto la gengiva.\n\nUna lastra del cranio intero non basta per studiare i denti.'},
  {t:'learn',h:'Un dente di gatto vero',b:'Questa è una radiografia dentale della **mandibola sinistra di un gatto**. Il dente indicato come 307 (terzo premolare inferiore sinistro) ha una **lesione da riassorbimento**: la struttura del dente è stata erosa e in parte sostituita da osso.\n\nIl dente è stato **estratto**.',img:IMG.denteGatto},
  {t:'mc',q:'Perché per le lesioni da riassorbimento del gatto la radiografia dentale è indispensabile?',o:['Perché gran parte del danno è nella radice, sotto la gengiva','Perché il gatto non apre la bocca','Non è indispensabile'],a:0,why:'Spesso la corona sembra quasi normale mentre la radice è già distrutta.',img:IMG.denteGatto},
  {t:'learn',h:'Bolle timpaniche',b:'Le **bolle timpaniche** sono le "casse" ossee dell\'orecchio medio. Normalmente sono piene d\'aria (scure).\n\nSe sono **opache** (bianche) o con parete ispessita, fa pensare a **otite media**. Nel gatto giovane una causa tipica è il **polipo nasofaringeo**.'},
  {t:'mc',q:'Bolla timpanica opaca invece che scura. Cosa suggerisce?',o:['Otite media','Orecchio normale','Frattura del naso'],a:0,why:'Una bolla normale contiene aria; se è opaca contiene liquido o tessuto.'},
  {t:'tf',q:'Nel gatto le fratture della mandibola dopo una caduta dall\'alto sono frequenti, soprattutto alla sinfisi (il punto dove si uniscono le due metà).',a:true,why:'Nella sindrome da caduta dall\'alto il gatto batte spesso il mento.'}
 ]},
 {name:'Ecografia: cosa vede in più', steps:[
  {t:'learn',h:'Un altro modo di guardare',b:'L\'**ecografia** usa **ultrasuoni**, non radiazioni. Mostra la **struttura interna** degli organi (fegato, milza, reni, intestino, vescica, utero) e il **movimento** in tempo reale.\n\nLa radiografia invece mostra bene **forma, dimensioni e posizione** e soprattutto **ossa e polmoni**.'},
  {t:'learn',h:'I limiti',b:'Gli ultrasuoni **non passano** attraverso **aria** e **osso**: per questo l\'ecografia vede poco i polmoni pieni d\'aria e niente dentro le ossa.\n\nDipende molto dall\'**esperienza** di chi la fa.'},
  {t:'mc',q:'Quale organo l\'ecografia studia male perché pieno d\'aria?',o:['Polmone','Fegato','Vescica'],a:0,why:'L\'aria riflette gli ultrasuoni e blocca l\'immagine.'},
  {t:'learn',h:'Liquidi',b:'L\'ecografia trova anche **piccole quantità di liquido** libero in addome o torace, che sulla lastra non si vedono.\n\nIn emergenza si fa un\'ecografia rapida in pochi punti (**FAST**) per cercare **sangue in addome** dopo un trauma o liquido intorno al cuore.'},
  {t:'learn',h:'Gravidanza',b:'Con l\'ecografia la gravidanza si vede **presto**, intorno ai **25 giorni**, e si vede il **battito del cuore** dei feti, cioè se sono vivi.\n\nLa radiografia vede i feti solo quando lo scheletro diventa osso, dopo circa **42–45 giorni**, ma è migliore per **contarli**.'},
  {t:'match',q:'Quale esame scegli?',p:[['Battito dei feti','Ecografia: movimento in tempo reale'],['Contare i feti a fine gravidanza','Radiografia: scheletri visibili'],['Frattura di un osso','Radiografia: l\'osso si vede bene'],['Poco liquido libero in addome','Ecografia: vede anche poco liquido']]},
  {t:'learn',h:'Calcoli e utero',b:'Con l\'ecografia si vedono anche i **calcoli invisibili** alla lastra (come gli urati) e lo **spessore della parete** della vescica.\n\nÈ l\'esame chiave per la **piometra**: utero pieno di liquido.'},
  {t:'tf',q:'L\'ecografia usa radiazioni come la radiografia.',a:false,why:'Usa ultrasuoni: non ci sono radiazioni ionizzanti.'}
 ]},
 {name:'Casi veri: torsione gastrica', steps:[
  {t:'learn',h:'Ripasso veloce',b:'Nella **torsione gastrica** (GDV) lo stomaco si riempie di gas e **ruota su se stesso**. La proiezione migliore è la **laterale destra** (cane sdraiato sul fianco destro).'},
  {t:'learn',h:'Guardiamo una lastra con le etichette',b:'Cane di grossa taglia, laterale. La grande zona **scura** è lo **stomaco pieno di gas**.\n\nIl **piloro** e il **duodeno** si trovano in una posizione **anomala**, davanti al corpo dello stomaco, separati da una **piega**: è la compartimentazione tipica della torsione.',img:IMG.gdvEtichette},
  {t:'mc',q:'In questa lastra, qual è la grande area scura nell\'addome?',o:['Stomaco pieno di gas','Polmone','Vescica piena di urina'],a:0,why:'Il gas è nero sulla lastra: lo stomaco disteso ne è pieno.',img:IMG.gdvEtichette},
  {t:'learn',h:'Dilatazione o torsione?',b:'**Dilatazione semplice**: stomaco pieno di gas ma nella **posizione normale**.\n\n**Torsione**: il **piloro si sposta** in alto e verso sinistra, e una **banda di tessuto** divide lo stomaco in due "bolle".\n\nLa distinzione conta, ma in un cane in shock con addome gonfio si **stabilizza e si decomprime** subito.'},
  {t:'mc',q:'Questa è una laterale destra di un cane con addome gonfio. Cosa vedi?',o:['Stomaco enormemente disteso dal gas, compatibile con dilatazione-torsione','Addome normale','Vescica piena'],a:0,why:'Lo stomaco disteso occupa gran parte dell\'addome: in un cane con quei sintomi è un\'emergenza chirurgica.',img:IMG.gdv2},
  {t:'learn',h:'Dopo la lastra',b:'Il cane va **stabilizzato** (fluidi, decompressione dello stomaco con sonda o ago) e poi **operato**: si riporta lo stomaco in posizione e lo si fissa alla parete (**gastropessi**) per evitare che ruoti di nuovo.'},
  {t:'tf',q:'La gastropessi serve a fissare lo stomaco alla parete per evitare nuove torsioni.',a:true,why:'Riduce molto il rischio di recidiva.'},
  {t:'match',q:'Abbina',p:[['Proiezione migliore per la GDV','Laterale destra'],['Piloro spostato e banda di tessuto','Torsione'],['Stomaco con gas in posizione normale','Dilatazione semplice'],['Fissare lo stomaco alla parete','Gastropessi']]}
 ]},
 {name:'Casi veri: calcoli in vescica', steps:[
  {t:'learn',h:'Una lastra vera',b:'Laterale dell\'addome caudale di un **gatto**. La freccia indica un **calcolo di struvite** in vescica: una piccola struttura **bianca**, più opaca dei tessuti intorno.',img:IMG.calcolo},
  {t:'mc',q:'Cosa indica la freccia?',o:['Un calcolo in vescica','Un rene','Una vertebra'],a:0,why:'È una struttura minerale bianca nella vescica: un calcolo.',img:IMG.calcolo},
  {t:'learn',h:'Quali calcoli si vedono',b:'Ben visibili: **struvite** e **ossalato di calcio**.\n\nPoco visibili o invisibili: **urati** e **cistina**. Anche i calcoli **molto piccoli** possono sfuggire.\n\nPer questo, se il sospetto c\'è e la lastra è negativa, si fa l\'**ecografia**.'},
  {t:'tf',q:'Una lastra senza calcoli visibili esclude sempre i calcoli.',a:false,why:'Urati, cistina e calcoli piccoli possono non vedersi: serve l\'ecografia.'},
  {t:'learn',h:'Non dimenticare l\'uretra',b:'Nel **cane maschio** i calcoli si fermano spesso nell\'**uretra**, dietro all\'osso del pene.\n\nLa lastra deve includere **tutta l\'uretra**: si fa anche una laterale con le **zampe posteriori tirate in avanti**, così l\'uretra non è coperta dalle ossa delle cosce.'},
  {t:'mc',q:'Cane maschio che non riesce a urinare. Dove guardi con attenzione sulla lastra?',o:['Tutta l\'uretra, anche dietro all\'osso del pene','Solo i reni','Solo il torace'],a:0,why:'Nel maschio i calcoli si bloccano spesso nell\'uretra.'},
  {t:'learn',h:'Con il contrasto',b:'Se serve vedere meglio la vescica e i calcoli piccoli si può fare una **cistografia a doppio contrasto**: si mette un po\' di contrasto e aria in vescica con un catetere.\n\nOggi l\'**ecografia** spesso basta.'},
  {t:'match',q:'Abbina il calcolo a come si vede in lastra',p:[['Struvite','Ben visibile'],['Urato','Spesso invisibile'],['Ossalato di calcio','Molto visibile'],['Calcolo di 1 mm','Può sfuggire']]}
 ]},
 {name:'Casi veri: gravidanza e conta dei feti', steps:[
  {t:'learn',h:'Quando si vedono',b:'I feti diventano visibili alla lastra quando lo **scheletro si mineralizza**, dopo circa **42–45 giorni** di gravidanza.\n\nPrima la lastra mostra solo un utero ingrossato, simile ad altri problemi dell\'utero.'},
  {t:'learn',h:'Lastra vera di una cagna',b:'Laterale dell\'addome di una **cagna gravida**. Nell\'addome si riconoscono tanti piccoli **scheletri**: crani, colonne, costole dei cuccioli.',img:IMG.gestazioneCagna},
  {t:'mc',q:'Cosa sono le piccole strutture ossee nell\'addome di questa cagna?',o:['Scheletri di feti','Calcoli','Pezzi di osso mangiati'],a:0,why:'Si riconoscono crani, colonne e costole: sono feti.',img:IMG.gestazioneCagna},
  {t:'learn',h:'Come si contano',b:'Si contano i **crani** e le **colonne vertebrali**, che sono le parti più visibili. Si usano anche due proiezioni.\n\nNelle cucciolate grandi si può **sbagliare di uno o due**, perché i feti si sovrappongono. Serve comunque per sapere quanti cuccioli aspettarsi al parto.'},
  {t:'mc',q:'Questa è una ventrodorsale di una gatta gravida di circa un mese e mezzo. Secondo chi l\'ha pubblicata, quanti feti ci sono?',o:['2','5','9'],a:1,why:'Contando crani e colonne si trovano cinque feti di dimensioni simili.',img:IMG.gestazioneGatta},
  {t:'learn',h:'Feti morti',b:'Segni sulla lastra che fanno pensare a un feto **morto**:\n\n**gas** dentro o intorno al feto,\n\n**ossa del cranio sovrapposte** o collassate,\n\nposizione molto anomala, scheletro "accartocciato".'},
  {t:'tf',q:'Il gas all\'interno di un feto sulla lastra è un segno che il feto può essere morto.',a:true,why:'Il gas compare con la decomposizione.'},
  {t:'match',q:'Abbina',p:[['Prima di circa 42 giorni','Feti non visibili alla lastra'],['Contare i cuccioli','Crani e colonne'],['Gas nel feto','Possibile morte fetale'],['Vedere il battito','Ecografia']]}
 ]},
 {name:'Casi veri: versamento ed emotorace', steps:[
  {t:'learn',h:'Una lastra vera',b:'Laterale del torace di un cane con **emotorace**: sangue tra polmoni e parete, dopo un\'intossicazione da **rodenticidi anticoagulanti**.\n\nIl liquido occupa la parte **bassa** del torace: i polmoni sono **sollevati e retratti** verso la colonna e il **profilo del cuore non si vede** più.',img:IMG.emotorace},
  {t:'mc',q:'In questa lastra, perché il profilo del cuore non si vede?',o:['Il liquido ha la stessa opacità del cuore e ne cancella i bordi','Il cuore manca','La lastra è troppo scura'],a:0,why:'È il segno della silhouette: liquido e cuore hanno la stessa opacità.',img:IMG.emotorace},
  {t:'learn',h:'Quale liquido?',b:'La lastra dice che **c\'è liquido**, ma non **che tipo**: sangue, pus (piotorace), chilo (linfa), trasudato.\n\nPer saperlo si fa la **toracocentesi** e si analizza il liquido.'},
  {t:'tf',q:'Dalla lastra si capisce se il liquido nel torace è sangue o pus.',a:false,why:'Tutti i liquidi hanno la stessa opacità: serve analizzarli.'},
  {t:'learn',h:'Prima il paziente',b:'Un animale con versamento grave **respira male**: metterlo sul fianco per la lastra può farlo peggiorare.\n\nSpesso prima si fa un\'**ecografia rapida** del torace e la **toracocentesi**, con il paziente in posizione comoda e in ossigeno; la lastra si fa quando è più stabile.'},
  {t:'mc',q:'Gatto con grave difficoltà respiratoria e sospetto versamento. Cosa si fa per prima cosa?',o:['Lastra laterale subito, tenendolo fermo sul fianco','Ossigeno, ecografia rapida e toracocentesi se c\'è liquido','Lo si manda a casa'],a:1,why:'Lo stress della lastra può essere fatale: prima si stabilizza.'},
  {t:'learn',h:'Collegare con la clinica',b:'In questo caso il versamento era sangue da **rodenticidi**: il PT sarebbe allungato e la cura è la **vitamina K1**, oltre al supporto.\n\nUna lastra è sempre più utile quando si mette insieme alla storia e agli esami.'},
  {t:'match',q:'Abbina il liquido al nome',p:[['Sangue','Emotorace'],['Pus','Piotorace'],['Linfa','Chilotorace'],['Aria','Pneumotorace']]}
 ]},
 {name:'Casi veri: metastasi nei polmoni', steps:[
  {t:'learn',h:'Perché si cercano',b:'Molti tumori maligni (per esempio **carcinoma mammario**, **osteosarcoma**, emangiosarcoma) si diffondono ai **polmoni**.\n\nPrima di una chirurgia importante si fa sempre una lastra del torace per cercare **metastasi**: cambia la prognosi e le scelte.'},
  {t:'learn',h:'Tre proiezioni',b:'Per cercare metastasi si fanno **tre proiezioni**: **laterale destra**, **laterale sinistra** e **ventrodorsale** (o dorsoventrale).\n\nIl polmone che sta **in alto** si gonfia di più e mostra meglio i noduli: con una sola laterale se ne perdono molti.'},
  {t:'mc',q:'Perché per cercare metastasi si fanno entrambe le laterali?',o:['Il polmone in alto è più aerato e mostra meglio i noduli','Per fare più lastre','Non serve'],a:0,why:'Il lato in basso si sgonfia e nasconde i noduli.'},
  {t:'learn',h:'Una lastra vera',b:'Torace di una cagna con **carcinoma mammario metastatico**. I polmoni sono pieni di **innumerevoli piccoli noduli** in tutti i lobi: un quadro chiamato **miliare**.',img:IMG.metastasi},
  {t:'mc',q:'Come descriveresti il quadro polmonare di questa cagna con tumore mammario?',o:['Polmoni normali','Tantissimi piccoli noduli diffusi: metastasi','Pneumotorace'],a:1,why:'I noduli diffusi in tutto il polmone in una cagna con tumore mammario sono metastasi.',img:IMG.metastasi},
  {t:'learn',h:'Non tutti i puntini sono metastasi',b:'Nei cani **anziani** si trovano spesso degli **osteomi polmonari**: puntini **piccolissimi, molto bianchi e con margini netti**, come granelli di sabbia. Sono **benigni**, non danno problemi.\n\nAnche un **vaso visto di punta** sembra un nodulo: è vicino a un altro vaso dello stesso calibro.',img:IMG.osteomi},
  {t:'tf',q:'I puntini molto piccoli, bianchissimi e netti indicati dalle frecce sono più probabilmente osteomi polmonari benigni.',a:true,why:'Gli osteomi sono minerali, molto opachi e piccoli; le metastasi di solito sono più grandi, di opacità tessuto molle.',img:IMG.osteomi},
  {t:'learn',h:'I limiti della lastra',b:'Un nodulo si vede alla lastra solo quando è di circa **qualche millimetro** (spesso intorno ai 5 mm). La **TC** è molto più sensibile.\n\nUna lastra negativa **riduce** il rischio ma non esclude piccole metastasi.'}
 ]},
 {name:'Casi veri: malattie dei bronchi', steps:[
  {t:'learn',h:'Ripasso',b:'Nel **pattern bronchiale** le pareti dei bronchi sono ispessite: di lato sembrano **binari**, di punta **ciambelle**. Nel **pattern interstiziale** c\'è una velatura diffusa che sfuma i vasi.'},
  {t:'learn',h:'Una lastra vera',b:'Laterale del torace di un cane con **broncopneumopatia eosinofilica**, una malattia infiammatoria dei bronchi.\n\nLe **frecce rosse** indicano le alterazioni **bronchiali**, quelle **gialle** le alterazioni **interstiziali**. I segni qui sono **lievi**.',img:IMG.bronchi},
  {t:'mc',q:'Cosa indicano le frecce rosse in questa lastra?',o:['Alterazioni bronchiali','Fratture delle costole','Il cuore'],a:0,why:'Le frecce rosse segnano pareti bronchiali ispessite.',img:IMG.bronchi},
  {t:'learn',h:'L\'asma del gatto',b:'Nel gatto con **asma** si vedono spesso:\n\n**pattern bronchiale**,\n\npolmoni **iperespansi** (diaframma appiattito e spostato indietro, per l\'aria intrappolata),\n\na volte il **lobo medio destro collassato** (più opaco), per un tappo di muco.'},
  {t:'tf',q:'Nel gatto asmatico il diaframma può apparire appiattito perché l\'aria resta intrappolata nei polmoni.',a:true,why:'I bronchi ristretti fanno uscire male l\'aria: i polmoni restano più gonfi.'},
  {t:'learn',h:'Lastra normale non vuol dire bronchi sani',b:'Nelle malattie dei bronchi la lastra può essere **quasi normale** anche quando l\'animale tossisce molto.\n\nLa diagnosi si completa con il **lavaggio broncoalveolare** (si analizzano le cellule nei bronchi) e, se serve, la broncoscopia o la TC.'},
  {t:'mc',q:'Un cane tossisce da mesi ma la lastra è quasi normale. Come si può proseguire?',o:['Concludere che non ha niente','Lavaggio broncoalveolare o broncoscopia','Ripetere la lastra ogni giorno'],a:1,why:'Le malattie dei bronchi possono dare lastre poco alterate: servono esami diretti.'},
  {t:'match',q:'Abbina il segno al quadro',p:[['Binari e ciambelle','Pattern bronchiale'],['Diaframma appiattito','Iperespansione'],['Lobo medio destro opaco nel gatto','Collasso da tappo di muco'],['Velatura diffusa','Pattern interstiziale']]}
 ]},
 {name:'Casi veri: fratture e guarigione', steps:[
  {t:'learn',h:'Due proiezioni, sempre',b:'Ecco una frattura vera vista in **due proiezioni perpendicolari**: a sinistra una, a destra l\'altra. È la gamba posteriore di un **cucciolo**: si vedono **tibia e fibula fratturate** con una grossa **scheggia**.\n\nIn una sola proiezione lo spostamento dei frammenti si capisce molto meno.',img:IMG.frattura},
  {t:'mc',q:'Quali ossa sono fratturate in questo cucciolo?',o:['Tibia e fibula','Radio e ulna','Femore'],a:0,why:'È la gamba posteriore sotto il ginocchio: tibia e fibula.',img:IMG.frattura},
  {t:'tf',q:'In un cucciolo, le linee scure vicino alle estremità delle ossa sono sempre fratture.',a:false,why:'Sono le fisi, le linee di accrescimento: normali nei giovani.'},
  {t:'learn',h:'Dopo la riduzione',b:'La stessa frattura **dopo la riduzione**: i frammenti sono stati riallineati e l\'arto è stato immobilizzato con un **bendaggio di Robert Jones**.\n\nSi fa sempre una lastra **dopo** la riduzione per controllare l\'allineamento.',img:IMG.fratturaRidotta},
  {t:'learn',h:'La guarigione',b:'Le ossa guariscono formando un **callo osseo**: all\'inizio è una "nuvola" di osso nuovo intorno alla frattura, poi si **rimodella**.\n\nNei **giovani** il callo compare in poche settimane; negli adulti ci vuole di più. Una frattura che dopo mesi non mostra callo e ha margini arrotondati può essere una **non-unione**.'},
  {t:'learn',h:'Impianti sulla lastra',b:'Viti, placche e chiodi sono **metallo**: bianchissimi. Questa lastra mostra un ginocchio dopo una **TPLO**, un intervento per la **rottura del crociato**: si taglia e ruota la parte alta della tibia e la si fissa con una **placca e viti**.',img:IMG.tplo},
  {t:'mc',q:'Cosa è la struttura bianchissima su questa tibia?',o:['Una placca con viti dopo un intervento al crociato (TPLO)','Un tumore','Un calcolo'],a:0,why:'Il metallo è la struttura più opaca: è l\'impianto della TPLO.',img:IMG.tplo},
  {t:'match',q:'Abbina',p:[['Nuvola di osso nuovo intorno alla frattura','Callo osseo'],['Nessun callo dopo mesi','Possibile non-unione'],['Placca e viti sulla tibia','TPLO'],['Lastra dopo il riallineamento','Controllo della riduzione']]}
 ]},
 {name:'Casi veri: displasia dell\'anca', steps:[
  {t:'learn',h:'L\'angolo di Norberg',b:'Sulla ventrodorsale con arti estesi si trova il **centro della testa di ogni femore** e si uniscono con una linea. Da ogni centro si traccia una linea fino al **bordo anteriore dell\'acetabolo**.\n\nL\'angolo tra le due linee è l\'**angolo di Norberg**. Secondo i criteri FCI un\'anca normale ha un angolo di **105° o più**.'},
  {t:'learn',h:'Un caso vero',b:'Bacino di un **rottweiler**. In **giallo** il valore di riferimento (105°), in **blu** gli angoli misurati: **97° e 95°**. Le teste dei femori non sono ben coperte dall\'acetabolo.',img:IMG.norberg},
  {t:'mc',q:'Angoli di Norberg di 97° e 95°. Cosa indicano?',o:['Anche normali','Lassità e displasia dell\'anca','Fratture del bacino'],a:1,why:'Sotto 105° le teste femorali non sono ben contenute: displasia.',img:IMG.norberg},
  {t:'learn',h:'La linea di Morgan',b:'Uno dei **primi segni di artrosi** nella displasia: una sottile linea di **osso nuovo** sul collo del femore (indicata dalla freccia).\n\nCompare quando l\'articolazione lavora male da tempo.',img:IMG.morgan},
  {t:'tf',q:'La linea di Morgan è un segno precoce di artrosi dell\'anca.',a:true,why:'È osso nuovo sul collo del femore dovuto all\'instabilità dell\'articolazione.',img:IMG.morgan},
  {t:'learn',h:'La valutazione ufficiale',b:'Per la valutazione ufficiale FCI i cani devono avere un\'**età minima** (in genere **12 mesi**, di più per alcune razze grandi) e la lastra si fa in **sedazione**.\n\nIl risultato va da **A** (nessun segno di displasia) a **E** (displasia grave). Serve per scegliere i riproduttori.'},
  {t:'mc',q:'Perché la lastra ufficiale per la displasia si fa in sedazione?',o:['Per un posizionamento perfetto e muscoli rilassati','Per far dormire il proprietario','Non si fa in sedazione'],a:0,why:'Un posizionamento storto o muscoli tesi falsano la valutazione.'},
  {t:'match',q:'Abbina',p:[['Angolo di Norberg 105° o più','Normale secondo FCI'],['Grado A','Nessun segno di displasia'],['Grado E','Displasia grave'],['Linea di Morgan','Segno precoce di artrosi']]}
 ]},
 {name:'Casi veri: osteosarcoma', steps:[
  {t:'learn',h:'Una lastra vera',b:'Arto posteriore di un cane con **osteosarcoma** vicino al **ginocchio**.\n\nL\'osso normale è sostituito da una zona **disordinata**: parti **distrutte** (lisi) e **osso nuovo irregolare** che cresce verso l\'esterno, con i tessuti molli intorno gonfi.',img:IMG.osteosarcoma},
  {t:'mc',q:'Quali due cose si vedono insieme in questa lesione?',o:['Distruzione dell\'osso e osso nuovo irregolare','Solo una frattura netta','Osso perfettamente normale'],a:0,why:'Lisi e proliferazione insieme sono tipiche di una lesione aggressiva come l\'osteosarcoma.',img:IMG.osteosarcoma},
  {t:'learn',h:'Lesione aggressiva o no',b:'Segni di **aggressività**:\n\nmargini **sfumati** tra osso sano e malato,\n\ndistruzione della **corticale**,\n\nosso nuovo a **raggi di sole** o il **triangolo di Codman** (il periostio sollevato ai bordi),\n\ncrescita **veloce** tra una lastra e l\'altra.\n\nUna lesione **benigna** ha invece margini netti e una corticale integra.'},
  {t:'tf',q:'Margini netti e corticale integra fanno pensare a una lesione aggressiva.',a:false,why:'Sono segni di una lesione non aggressiva.'},
  {t:'learn',h:'Non solo tumore',b:'Anche alcune **infezioni dell\'osso** (osteomieliti batteriche o da funghi) possono sembrare aggressive.\n\nLa diagnosi si conferma con un **ago aspirato** o una **biopsia** dell\'osso.'},
  {t:'learn',h:'Sempre il torace',b:'Quando si sospetta un osteosarcoma si fa subito la lastra del **torace in tre proiezioni** per cercare **metastasi polmonari**, perché cambiano la prognosi e le scelte.'},
  {t:'mc',q:'Dopo aver visto questa lesione, quale altro esame è indispensabile?',o:['Lastre del torace in tre proiezioni','Esame delle feci','Test di Schirmer'],a:0,why:'L\'osteosarcoma dà spesso metastasi ai polmoni.',img:IMG.osteosarcoma},
  {t:'match',q:'Abbina',p:[['Triangolo di Codman','Segno di aggressività'],['Corticale integra e margini netti','Lesione non aggressiva'],['Conferma della diagnosi','Biopsia o ago aspirato'],['Ricerca di metastasi','Torace in tre proiezioni']]}
 ]},
 {name:'Esame finale: lastre da diagnosticare', steps:[
  {t:'learn',h:'Come funziona',b:'In questa lezione ci sono **solo lastre**, una dopo l\'altra. Usa il metodo: controlla la proiezione, guarda tutta l\'immagine, descrivi, poi scegli.\n\nAlcune le hai già viste, altre sono nuove.'},
  {t:'mc',q:'Lastra di un cane che ha ingoiato qualcosa. Cosa vedi nello stomaco?',o:['Un oggetto rotondo radiopaco: un corpo estraneo (un tappo di bottiglia)','Un calcolo renale','Un feto'],a:0,why:'Un oggetto con forma regolare e bordi bianchi nello stomaco è un corpo estraneo. In questo caso era il tappo di una bottiglia di ketchup.',img:IMG.tappo},
  {t:'mc',q:'Laterale destra dell\'addome di un cane. Diagnosi più probabile?',o:['Dilatazione-torsione gastrica','Gravidanza','Calcoli'],a:0,why:'Stomaco enormemente pieno di gas con quei sintomi: GDV.',img:IMG.gdv2},
  {t:'mc',q:'Lastra laterale dell\'addome di un gatto. Cosa indica la freccia?',o:['Calcolo in vescica','Feci nel colon','Rene normale'],a:0,why:'È un calcolo di struvite in vescica.',img:IMG.calcolo},
  {t:'mc',q:'Torace di una cagna intossicata da veleno per topi anticoagulante. Cosa vedi?',o:['Versamento: il liquido nasconde il cuore e solleva i polmoni','Torace normale','Pneumotorace'],a:0,why:'È un emotorace da rodenticidi anticoagulanti.',img:IMG.emotorace},
  {t:'mc',q:'Bacino di un rottweiler: gli angoli indicati in blu sono 97° e 95°. Diagnosi?',o:['Displasia dell\'anca','Lussazione della rotula','Anche normali'],a:0,why:'Angoli di Norberg sotto 105°.',img:IMG.norberg},
  {t:'mc',q:'Lastra del torace di un cane. Cosa sono più probabilmente i puntini piccolissimi e bianchissimi indicati dalle frecce?',o:['Osteomi polmonari benigni','Metastasi grandi','Fratture costali'],a:0,why:'Sono minerali piccolissimi e netti: osteomi.',img:IMG.osteomi},
  {t:'mc',q:'Cagna con tumore mammario. Cosa mostrano i polmoni?',o:['Metastasi diffuse','Edema da cuore','Polmoni normali'],a:0,why:'Innumerevoli noduli in tutti i lobi in una cagna con carcinoma mammario.',img:IMG.metastasi},
  {t:'mc',q:'Ventrodorsale dell\'addome di una gatta. Cosa mostra la lastra?',o:['Gravidanza con più feti','Ascite','Obesità'],a:0,why:'Si vedono gli scheletri di cinque feti.',img:IMG.gestazioneGatta},
  {t:'mc',q:'Ginocchio di un cane operato. Cosa vedi?',o:['Placca e viti di una TPLO','Osteosarcoma','Frattura non trattata'],a:0,why:'L\'impianto metallico della TPLO.',img:IMG.tplo},
  {t:'mc',q:'Arto posteriore di un cane: lesione vicino al ginocchio con distruzione dell\'osso e osso nuovo irregolare. Cosa sospetti?',o:['Osteosarcoma','Displasia dell\'anca','Panosteite'],a:0,why:'Lisi e proliferazione irregolare vicino al ginocchio sono il quadro tipico dell\'osteosarcoma.',img:IMG.osteosarcoma}
 ]}
 ]
}
};
