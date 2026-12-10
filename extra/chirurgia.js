window.SEED_EXTRA = {
suture:{
 rename:{name:'Chirurgia e suture', description:'Strumenti, sterilità, ferite, bendaggi e suture: le basi della chirurgia dei piccoli animali.'},
 sources:[
  {label:'OMS – Linee guida per la prevenzione delle infezioni del sito chirurgico', url:'https://www.who.int/publications/i/item/9789241550475'},
  {label:'Manuale MSD Veterinario – Wound management in small animals', url:'https://www.msdvetmanual.com/emergency-medicine-and-critical-care/wound-management/wound-management-in-small-animals'}
 ],
 lessons:[
 {name:'Gli strumenti chirurgici di base', steps:[
  {t:'learn',h:'Il bisturi',b:'Il **manico n. 3** porta lame piccole: **n. 10** (la più usata per le incisioni della pelle), **n. 11** (a punta, per piccole incisioni e drenaggi), **n. 15** (piccola e curva, per lavori fini).\n\nIl **manico n. 4** porta lame più grandi (20–22), usate nei cani grandi.'},
  {t:'mc',q:'Quale lama è a punta, usata per piccole incisioni a pugnale?',o:['N. 10','N. 11','N. 15'],a:1,why:'La lama 11 è triangolare e appuntita.'},
  {t:'learn',h:'Forbici',b:'**Metzenbaum**: lunghe e sottili, per **tessuti delicati** e per separare i tessuti (dissezione).\n\n**Mayo**: più robuste, per **tessuti duri** come le fasce e per **tagliare i fili**.\n\nLe Metzenbaum **non** si usano per tagliare i fili: si rovinano.'},
  {t:'learn',h:'Pinze',b:'**Pinze da dissezione**: per tenere i tessuti. Le **Adson** sono piccole, spesso con dentini (pelle); le **DeBakey** sono atraumatiche (intestino, vasi).\n\n**Pinze emostatiche**: si chiudono con una cremagliera. Le **mosquito (Halsted)** per vasi piccoli, **Kelly** e **Crile** medie, **Rochester-Carmalt** grandi, per esempio sui peduncoli delle ovaie.\n\n**Allis**: afferrano tessuti in modo fermo (sono traumatiche). **Backhaus**: fissano i teli.'},
  {t:'match',q:'Abbina lo strumento all\'uso',p:[['Metzenbaum','Tessuti delicati'],['Mayo','Tessuti duri e fili'],['Mosquito','Piccoli vasi'],['Backhaus','Fissare i teli']]},
  {t:'learn',h:'Il porta-aghi',b:'**Mayo-Hegar**: il più comune.\n\n**Olsen-Hegar**: ha anche una **forbice** incorporata per tagliare il filo, comodo ma c\'è il rischio di tagliare il filo per sbaglio.\n\nGli strumenti ad anelli si tengono con **pollice e anulare** negli anelli e l\'indice lungo lo strumento per guidarlo.'},
  {t:'tf',q:'Le forbici Metzenbaum sono ideali per tagliare i fili di sutura.',a:false,why:'Si rovinano: per i fili si usano le Mayo o forbici da fili.'},
  {t:'mc',q:'Quale pinza useresti sull\'intestino?',o:['DeBakey atraumatica','Allis','Backhaus'],a:0,why:'L\'intestino si maneggia con pinze atraumatiche.'},
  {t:'match',q:'Abbina la pinza',p:[['Rochester-Carmalt','Grandi peduncoli vascolari'],['Adson con denti','Pelle'],['Allis','Presa ferma, traumatica'],['Olsen-Hegar','Porta-aghi con forbice']]}
 ]},
 {name:'Lavaggio delle mani, camice e guanti', steps:[
  {t:'learn',h:'Prima di cominciare',b:'Si tolgono **anelli, braccialetti e orologio**. Unghie **corte** e senza smalto. Cuffia e mascherina si mettono **prima** del lavaggio.'},
  {t:'learn',h:'Il lavaggio chirurgico',b:'Si usa un antisettico come **clorexidina** o **iodopovidone**, oppure una **frizione con soluzione alcolica** per uso chirurgico (raccomandata dalle linee guida OMS), seguendo i tempi del prodotto.\n\nDopo il lavaggio le mani restano **sopra i gomiti**: l\'acqua scorre dalle mani verso i gomiti, mai al contrario.'},
  {t:'mc',q:'Dopo il lavaggio chirurgico come si tengono le mani?',o:['Sopra i gomiti, così l\'acqua scorre verso i gomiti','In basso lungo i fianchi','In tasca'],a:0,why:'Così l\'acqua dalle zone meno pulite non torna sulle mani.'},
  {t:'learn',h:'Il camice sterile',b:'Ci si asciuga con un **telo sterile** e si indossa il camice toccando solo l\'interno.\n\nUna volta indossato, è considerato sterile solo il **davanti dal petto alla vita** e le **maniche** fino a poco sopra il gomito. La **schiena non è sterile**.'},
  {t:'tf',q:'La schiena del camice chirurgico è considerata sterile.',a:false,why:'Non si vede e può toccare cose non sterili: non è considerata sterile.'},
  {t:'learn',h:'I guanti',b:'Con la **tecnica chiusa** si mettono i guanti tenendo le mani **dentro le maniche** del camice: le mani nude non toccano mai l\'esterno del guanto. È la tecnica preferita in sala.\n\nLa **tecnica aperta** si usa per procedure piccole senza camice.'},
  {t:'learn',h:'Restare sterili',b:'Le mani stanno sempre **davanti e sopra la vita**, mai sotto il tavolo o sotto le ascelle.\n\nSe si tocca qualcosa di non sterile, o un guanto si buca, si **cambia** subito. Nel dubbio, è contaminato.'},
  {t:'mc',q:'Durante l\'intervento il tuo guanto tocca la lampada. Cosa fai?',o:['Continui, è solo un attimo','Lo segnali e cambi il guanto','Lo pulisci con il camice'],a:1,why:'Il guanto è contaminato: si cambia.'},
  {t:'match',q:'Abbina',p:[['Prima del lavaggio','Togliere anelli e orologio'],['Davanti dal petto alla vita','Zona sterile del camice'],['Tecnica chiusa','Mani dentro le maniche'],['Guanto bucato','Cambiarlo subito']]}
 ]},
 {name:'Preparare il paziente', steps:[
  {t:'learn',h:'Tosatura',b:'Si tosa una zona **ampia** intorno al punto dell\'incisione: deve bastare anche se l\'incisione va allungata o se serve un drenaggio.\n\nSi tosa **poco prima** dell\'intervento e **fuori dalla sala operatoria**, poi si aspirano i peli. La tosatrice va usata con delicatezza: i graffi favoriscono le infezioni.'},
  {t:'mc',q:'Dove si tosa il paziente?',o:['In sala operatoria sul tavolo sterile','In una stanza di preparazione, fuori dalla sala','Il giorno prima a casa'],a:1,why:'I peli in sala aumentano la contaminazione.'},
  {t:'learn',h:'Disinfezione della pelle',b:'Si usa un antisettico come **clorexidina** o **iodopovidone**, spesso alternato o seguito da **alcol**.\n\nSi parte **dal punto dell\'incisione** e si va **verso l\'esterno**, a cerchi o righe. Una garza che è arrivata al bordo **non torna** al centro.\n\nSi rispetta il **tempo di contatto** del prodotto.'},
  {t:'tf',q:'Durante la disinfezione si può tornare al centro con la stessa garza usata sul bordo.',a:false,why:'Riporterebbe sporco dalla periferia al punto dell\'incisione.'},
  {t:'learn',h:'Attenzione all\'alcol',b:'L\'**alcol** è infiammabile. Se si usa l\'**elettrobisturi**, la pelle deve essere **asciutta** e non devono esserci pozze di alcol sotto il paziente: c\'è il rischio di **ustioni e incendi**.'},
  {t:'learn',h:'I teli',b:'Il chirurgo, già sterile, copre il paziente con **teli sterili** lasciando scoperta solo la zona dell\'incisione. I teli si fissano con le **Backhaus**.\n\nUna volta posizionato, un telo **non si sposta verso il centro**: porterebbe lì ciò che c\'era fuori.'},
  {t:'learn',h:'L\'antibiotico prima dell\'intervento',b:'Non tutti gli interventi richiedono antibiotici. Quando sono indicati (interventi lunghi, impianti, contaminati) si danno per **endovena entro circa 60 minuti prima dell\'incisione**, così sono già nei tessuti quando si taglia.\n\nDarli "per sicurezza" dopo ogni intervento pulito non è corretto e favorisce le resistenze.'},
  {t:'mc',q:'Quando si dà l\'antibiotico di profilassi, se indicato?',o:['Entro circa 60 minuti prima dell\'incisione','Una settimana dopo','Solo se la ferita si infetta'],a:0,why:'Deve essere già nei tessuti al momento dell\'incisione.'},
  {t:'match',q:'Abbina',p:[['Tosatura','Ampia, fuori dalla sala'],['Disinfezione','Dal centro verso l\'esterno'],['Alcol ed elettrobisturi','Rischio incendio'],['Profilassi antibiotica','Entro 60 minuti prima dell\'incisione']]}
 ]},
 {name:'Ferite pulite, contaminate e sporche', steps:[
  {t:'learn',h:'Quattro classi',b:'**Pulita**: intervento che non entra in intestino, vie respiratorie o urinarie, senza infiammazione. Es. castrazione, molte chirurgie ortopediche.\n\n**Pulita-contaminata**: si entra in uno di quei tratti in modo controllato. Es. enterotomia, cistotomia.\n\n**Contaminata**: ferita traumatica recente, grande fuoriuscita di contenuto intestinale.\n\n**Sporca/infetta**: ascessi, perforazioni, ferite traumatiche vecchie con infezione.'},
  {t:'mc',q:'Un\'enterotomia per togliere un corpo estraneo è una ferita…',o:['Pulita','Pulita-contaminata','Sporca'],a:1,why:'Si entra nell\'intestino in modo controllato.'},
  {t:'learn',h:'Perché conta',b:'Più la ferita è contaminata, più è alto il **rischio di infezione**. Cambiano le scelte: antibiotici, lavaggio, se chiudere subito la ferita o lasciarla aperta, se mettere un drenaggio.'},
  {t:'learn',h:'Il "periodo d\'oro"',b:'Una ferita traumatica nelle **prime ore** (circa **6 ore**) è considerata contaminata: i batteri ci sono ma non hanno ancora invaso i tessuti.\n\nDopo, diventa più facilmente **infetta**. Per questo le ferite si trattano il prima possibile.'},
  {t:'tf',q:'Una ferita da morso di 2 giorni fa con pus è considerata sporca/infetta.',a:true,why:'È oltre il periodo d\'oro e ha segni di infezione.'},
  {t:'mc',q:'Drenaggio di un ascesso: che classe di ferita?',o:['Pulita','Sporca/infetta','Pulita-contaminata'],a:1,why:'C\'è già pus: è infetta.'},
  {t:'match',q:'Abbina l\'intervento alla classe',p:[['Castrazione','Pulita'],['Cistotomia','Pulita-contaminata'],['Ferita da incidente di 1 ora','Contaminata'],['Ascesso','Sporca/infetta']]}
 ]},
 {name:'Come guarisce una ferita', steps:[
  {t:'learn',h:'Fase infiammatoria',b:'**Giorni 0–5 circa**. Il sangue forma un **coagulo** che chiude la ferita. Arrivano **neutrofili** e **macrofagi**, che puliscono la ferita da batteri e tessuto morto (**debridement** naturale).\n\nÈ normale un po\' di gonfiore e rossore.'},
  {t:'learn',h:'Fase proliferativa',b:'Da **3–5 giorni** in poi. I **fibroblasti** producono collagene, si formano nuovi vasi: nasce il **tessuto di granulazione**, rosso e granuloso.\n\nLa ferita si **contrae** (i bordi si avvicinano) e la pelle nuova cresce dai bordi (**epitelizzazione**).'},
  {t:'learn',h:'Fase di maturazione',b:'Dura **settimane, mesi o anche anni**. Il collagene si riorganizza e la cicatrice si rinforza.\n\nAnche alla fine, la cicatrice resta **più debole** della pelle originale (circa l\'80% della forza).'},
  {t:'mc',q:'In quale fase compare il tessuto di granulazione?',o:['Infiammatoria','Proliferativa','Maturazione'],a:1,why:'Il tessuto di granulazione è tipico della fase proliferativa.'},
  {t:'learn',h:'Il momento più debole',b:'Nei **primi giorni** (circa 3–5) la ferita non ha ancora collagene a sufficienza: in questa fase è la **sutura** che la tiene chiusa.\n\nPer questo i problemi di deiscenza compaiono spesso in questo periodo.'},
  {t:'learn',h:'Cosa rallenta la guarigione',b:'**Infezione**, **movimento** eccessivo, **leccamento**, **corpi estranei**, poca **circolazione**, **cortisonici**, **chemioterapia**, **proteine basse** (malnutrizione).\n\nNel **gatto** le ferite tendono a guarire **più lentamente** che nel cane, con meno tessuto di granulazione.'},
  {t:'tf',q:'Le terapie con cortisonici possono rallentare la guarigione delle ferite.',a:true,why:'I cortisonici riducono infiammazione e formazione di collagene.'},
  {t:'match',q:'Abbina la fase',p:[['Coagulo e pulizia della ferita','Infiammatoria'],['Granulazione e contrazione','Proliferativa'],['Rinforzo della cicatrice','Maturazione'],['Ferita più debole','Primi giorni']]}
 ]},
 {name:'Prima, seconda e terza intenzione', steps:[
  {t:'learn',h:'Prima intenzione',b:'I **margini** della ferita vengono **accostati** con una sutura (o graffette, colla). Si usa per ferite **pulite** e incisioni chirurgiche.\n\nGuarigione **veloce**, cicatrice **piccola**.'},
  {t:'learn',h:'Seconda intenzione',b:'La ferita resta **aperta** e guarisce da sola: si riempie di **granulazione**, si **contrae** e la pelle cresce dai bordi.\n\nSi usa quando la ferita è **infetta**, molto contaminata o quando **manca pelle** per chiuderla. È più lenta e richiede medicazioni.'},
  {t:'learn',h:'Terza intenzione',b:'**Chiusura ritardata**: la ferita si lascia aperta qualche giorno, si **pulisce** e si medica finché è sana, poi si **sutura**.\n\nÈ un compromesso per ferite contaminate: prima si controlla l\'infezione, poi si chiude.'},
  {t:'mc',q:'Ferita da morso molto sporca vista dopo 24 ore. Quale approccio è più adatto?',o:['Prima intenzione subito','Pulire per qualche giorno e poi chiudere, oppure lasciare guarire per seconda intenzione','Mettere la colla'],a:1,why:'Chiudere subito una ferita infetta intrappola i batteri.'},
  {t:'tf',q:'Chiudere subito una ferita molto contaminata può intrappolare l\'infezione.',a:true,why:'Per questo si preferisce chiusura ritardata o seconda intenzione.'},
  {t:'learn',h:'Ferite delle zampe',b:'Le ferite sulle **zampe** hanno poca pelle intorno: la contrazione è limitata e la guarigione per seconda intenzione è lenta. A volte servono **lembi** o **innesti** di pelle.'},
  {t:'mc',q:'Un\'incisione chirurgica di una sterilizzazione guarisce per…',o:['Prima intenzione','Seconda intenzione','Terza intenzione'],a:0,why:'I margini puliti vengono accostati subito con la sutura.'},
  {t:'match',q:'Abbina',p:[['Prima intenzione','Margini accostati subito'],['Seconda intenzione','Ferita lasciata aperta'],['Terza intenzione','Chiusura ritardata dopo pulizia'],['Mancanza di pelle sulla zampa','Possibili lembi o innesti']]}
 ]},
 {name:'Lavare e pulire una ferita', steps:[
  {t:'learn',h:'Prima: proteggere la ferita',b:'Prima di tosare intorno a una ferita aperta si riempie la ferita con **gel lubrificante sterile** (o si copre con garze bagnate): così i peli tagliati non ci finiscono dentro. Poi si risciacqua via il gel.'},
  {t:'learn',h:'Il lavaggio',b:'Il lavaggio abbondante è una delle cose più importanti: **la soluzione all\'inquinamento è la diluizione**.\n\nSi usa una soluzione **isotonica** (Ringer lattato o fisiologica) in grande quantità, con una **pressione moderata**: per esempio una siringa grande con un ago, oppure una sacca sotto pressione.'},
  {t:'mc',q:'Quale liquido si usa di solito per lavare una ferita?',o:['Soluzione isotonica come fisiologica o Ringer lattato','Acqua ossigenata pura','Alcol'],a:0,why:'Le soluzioni isotoniche puliscono senza danneggiare le cellule.'},
  {t:'learn',h:'Cosa evitare',b:'**Acqua ossigenata** e **alcol** sulle ferite aperte **danneggiano i tessuti** sani e rallentano la guarigione.\n\nGli antisettici come la clorexidina si usano solo **molto diluiti**, se necessario.'},
  {t:'tf',q:'L\'acqua ossigenata è il prodotto migliore per lavare ogni giorno una ferita in guarigione.',a:false,why:'Danneggia le cellule che stanno riparando la ferita.'},
  {t:'learn',h:'Il debridement',b:'Si toglie il **tessuto morto** e i **corpi estranei**, che nutrono i batteri.\n\n**Chirurgico**: con bisturi e forbici, il più rapido.\n\n**Autolitico**: medicazioni che tengono la ferita umida e lasciano lavorare le cellule dell\'organismo.\n\nIl metodo "umido-secco" (garze bagnate lasciate asciugare e poi tolte) pulisce ma è **doloroso** e porta via anche tessuto sano: oggi si usa meno.'},
  {t:'mc',q:'Qual è il metodo più rapido per togliere tessuto morto?',o:['Debridement chirurgico','Aspettare','Debridement autolitico'],a:0,why:'Il bisturi rimuove subito il tessuto morto.'},
  {t:'match',q:'Abbina',p:[['Gel sterile nella ferita','Proteggerla durante la tosatura'],['Grande volume di fisiologica','Diluire la contaminazione'],['Acqua ossigenata','Danneggia i tessuti'],['Debridement autolitico','Ferita umida, lavora l\'organismo']]}
 ]},
 {name:'Medicazioni e strati del bendaggio', steps:[
  {t:'learn',h:'Tre strati',b:'**Primario**: tocca la ferita.\n\n**Secondario**: assorbente e imbottito, assorbe l\'essudato e protegge (ovatta, cotone di Germania).\n\n**Terziario**: tiene tutto insieme e protegge dall\'esterno (benda coesiva, cerotto).'},
  {t:'match',q:'Abbina lo strato',p:[['Primario','A contatto con la ferita'],['Secondario','Assorbe e imbottisce'],['Terziario','Tiene insieme e protegge']]},
  {t:'learn',h:'Lo strato primario giusto',b:'Si sceglie in base alla **fase** della ferita:\n\n**ferita sporca con tessuto morto**: medicazioni che aiutano il debridement (per esempio idrogel o miele medicale);\n\n**molto essudato**: medicazioni **assorbenti** (alginati, schiume);\n\n**granulazione e pelle nuova**: medicazioni **non aderenti**, che non strappano il tessuto nuovo quando si tolgono.'},
  {t:'mc',q:'Ferita con bella granulazione rossa che si sta chiudendo. Quale strato primario?',o:['Non aderente','Garza secca che si attacca','Nessuno'],a:0,why:'Una garza aderente strapperebbe la granulazione e la pelle nuova.'},
  {t:'learn',h:'Ogni quanto si cambia',b:'Dipende dall\'**essudato**: all\'inizio, con tanto liquido, anche **ogni giorno**; quando la ferita migliora, ogni **2–4 giorni** o meno spesso.\n\nSi cambia **subito** se il bendaggio è **bagnato**, sporco, scivolato o puzza.'},
  {t:'tf',q:'Un bendaggio bagnato si può lasciare fino al prossimo controllo programmato.',a:false,why:'L\'umidità esterna porta batteri e macera la pelle: si cambia subito.'},
  {t:'learn',h:'Miele e argento',b:'Il **miele medicale** (sterile, per uso medico) e le medicazioni all\'**argento** hanno un effetto **antibatterico** locale e si usano nelle ferite contaminate.\n\nNon si usa il miele da cucina, che non è sterile.'},
  {t:'mc',q:'Quale strato si occupa di assorbire l\'essudato?',o:['Secondario','Terziario','Nessuno'],a:0,why:'Lo strato secondario è quello assorbente e imbottito.'}
 ]},
 {name:'Bendaggi degli arti', steps:[
  {t:'learn',h:'Il Robert Jones',b:'Un bendaggio **molto imbottito** e voluminoso, usato per immobilizzare temporaneamente fratture **sotto il gomito o il ginocchio** e ridurre il gonfiore.\n\nLa versione **modificata** usa meno imbottitura ed è più leggera.'},
  {t:'learn',h:'Le dita',b:'Si lasciano **visibili le punte delle due dita centrali** (3° e 4°).\n\nCosì si controlla se il bendaggio è troppo stretto: dita **gonfie**, **fredde** o dita che si allargano sono un segnale d\'allarme.'},
  {t:'mc',q:'Perché si lasciano scoperte le punte delle dita centrali?',o:['Per controllare gonfiore e circolazione','Per estetica','Per far camminare meglio il cane'],a:0,why:'Le dita mostrano se il bendaggio stringe troppo.'},
  {t:'learn',h:'Le staffe',b:'Prima di bendare si mettono due strisce di **cerotto** sui lati della zampa, lasciandole lunghe in basso: le **staffe**. Poi si ripiegano sul bendaggio e impediscono che **scivoli**.'},
  {t:'learn',h:'Controlli a casa',b:'Il proprietario deve controllare ogni giorno:\n\ndita gonfie o fredde, **odore** cattivo, bendaggio **bagnato** o sporco, **scivolato**, il cane che lo **morde** o non appoggia più la zampa.\n\nPer uscire quando l\'erba è bagnata si copre il bendaggio con un sacchetto, che si **toglie appena si rientra**.'},
  {t:'tf',q:'Un bendaggio troppo stretto può causare danni gravi ai tessuti, fino alla necrosi.',a:true,why:'Riduce la circolazione: è uno dei rischi principali dei bendaggi.'},
  {t:'learn',h:'Bendaggi speciali',b:'**Bendaggio di Ehmer**: tiene la zampa posteriore piegata, dopo la riduzione di una **lussazione dell\'anca**.\n\n**Bendaggio di Velpeau**: tiene la zampa anteriore piegata contro il torace, per alcuni problemi della **spalla**.'},
  {t:'mc',q:'Dopo aver rimesso a posto una lussazione dell\'anca, quale bendaggio si usa spesso?',o:['Ehmer','Velpeau','Robert Jones'],a:0,why:'L\'Ehmer tiene il femore in una posizione che aiuta l\'anca a restare in sede.'},
  {t:'match',q:'Abbina',p:[['Robert Jones','Frattura sotto gomito o ginocchio'],['Ehmer','Lussazione dell\'anca'],['Velpeau','Spalla'],['Staffe di cerotto','Il bendaggio non scivola']]}
 ]},
 {name:'Drenaggi', steps:[
  {t:'learn',h:'A cosa servono',b:'Quando una chirurgia lascia uno **spazio vuoto** sotto la pelle (spazio morto), lì si raccolgono liquidi: **sieroma**, sangue, pus.\n\nUn **drenaggio** permette ai liquidi di uscire, aiuta i tessuti ad aderire e riduce il rischio di infezione.'},
  {t:'learn',h:'Passivi',b:'Il più conosciuto è il **Penrose**: un tubo morbido e piatto. Il liquido esce per **gravità** e **capillarità** lungo la superficie del tubo.\n\nL\'uscita si mette nel punto **più basso** e **non** dalla ferita principale, ma da un piccolo foro separato.'},
  {t:'mc',q:'Dove esce di solito un drenaggio di Penrose?',o:['Dalla ferita principale','Da un foro separato nel punto più basso','Dal punto più alto'],a:1,why:'Funziona per gravità e uscire dall\'incisione la contaminerebbe.'},
  {t:'learn',h:'Attivi',b:'Sono collegati a una **aspirazione** (per esempio un serbatoio a pressione negativa). Il sistema è **chiuso**: entra meno sporco e si può **misurare** quanto liquido esce.\n\nSi usano anche in punti dove la gravità non aiuta.'},
  {t:'tf',q:'I drenaggi attivi in sistema chiuso permettono di misurare quanto liquido esce.',a:true,why:'Il liquido si raccoglie in un serbatoio graduato.'},
  {t:'learn',h:'Cura e rimozione',b:'Il drenaggio va **coperto** (bendaggio o garza) e protetto dal leccamento con il **collare**.\n\nSi controlla **quanto** liquido esce e **com\'è** (chiaro, rosato, torbido, con cattivo odore).\n\nSi toglie quando la quantità **diminuisce** molto, di solito dopo qualche giorno.'},
  {t:'mc',q:'Quando si toglie un drenaggio?',o:['Quando il liquido che esce diminuisce molto','Il giorno stesso sempre','Dopo un mese sempre'],a:0,why:'Il momento giusto dipende dalla quantità di liquido prodotta.'},
  {t:'match',q:'Abbina',p:[['Penrose','Passivo, per gravità'],['Serbatoio a pressione negativa','Attivo, sistema chiuso'],['Spazio morto','Rischio di sieroma'],['Collare elisabettiano','Evita che strappi il drenaggio']]}
 ]},
 {name:'Fermare il sanguinamento', steps:[
  {t:'learn',h:'Pressione',b:'Il primo metodo è la **pressione** con una garza per qualche minuto.\n\nIn chirurgia si **tampona** (si preme e si solleva), non si **strofina**: strofinando si stacca il coagulo che si sta formando.'},
  {t:'tf',q:'Per fermare un piccolo sanguinamento in chirurgia si strofina energicamente con la garza.',a:false,why:'Strofinare stacca il coagulo: si tampona premendo.'},
  {t:'learn',h:'Legature',b:'Un vaso si chiude con una **legatura**: un filo annodato attorno al vaso.\n\nPer i vasi grandi o i peduncoli (come quelli delle ovaie) si usano legature **transfisse**: l\'ago passa attraverso il tessuto, così la legatura **non scivola**.\n\nEsistono anche **clip** metalliche emostatiche.'},
  {t:'mc',q:'Perché sui peduncoli grandi si usa una legatura transfissa?',o:['Perché non scivola via','Perché è più veloce','Perché si vede meglio'],a:0,why:'Passando attraverso il tessuto, la legatura resta ancorata.'},
  {t:'learn',h:'Elettrobisturi monopolare',b:'La corrente passa dalla **punta** al paziente e torna attraverso una **piastra** posta sotto il paziente.\n\nLa piastra deve essere **ben a contatto** con la pelle (con gel se serve): un contatto scarso concentra la corrente e può causare **ustioni** sotto la piastra.'},
  {t:'learn',h:'Elettrobisturi bipolare',b:'La corrente passa solo **tra le due punte** della pinza. È più **preciso** e più **sicuro** vicino a nervi e strutture delicate, e non serve la piastra.'},
  {t:'match',q:'Abbina',p:[['Tamponare','Premere senza strofinare'],['Legatura transfissa','Grandi peduncoli'],['Monopolare','Serve la piastra di ritorno'],['Bipolare','Corrente solo tra le punte']]},
  {t:'mc',q:'Un paziente operato con il monopolare ha un\'ustione sotto la coscia. Causa più probabile?',o:['Piastra di ritorno con contatto scarso','Troppi fluidi','Il filo di sutura'],a:0,why:'Se la piastra tocca poca pelle, la corrente si concentra e brucia.'}
 ]},
 {name:'Suturare strato per strato', steps:[
  {t:'learn',h:'Ogni strato ha il suo compito',b:'Nella chiusura dell\'addome, dall\'interno verso l\'esterno:\n\n**parete muscolare / linea alba**: tiene la **forza**, è lo strato più importante;\n\n**sottocute**: chiude lo **spazio morto**;\n\n**pelle**: allinea i bordi e protegge.'},
  {t:'learn',h:'La linea alba',b:'Lo strato che tiene la sutura è la **fascia** (la guaina esterna dei muscoli retti), non il muscolo. Se i punti prendono solo muscolo, **cedono**.\n\nSi usa un filo **forte e duraturo**, spesso un monofilamento riassorbibile a lunga durata come il polidiossanone.\n\nIl **peritoneo** non si sutura separatamente.'},
  {t:'mc',q:'Nella chiusura della linea alba, quale tessuto deve prendere la sutura per tenere?',o:['La fascia dei muscoli retti','Solo il muscolo','Il grasso'],a:0,why:'La fascia è lo strato resistente.'},
  {t:'learn',h:'Il sottocute',b:'Si sutura con un filo **riassorbibile** più sottile, di solito con un punto **continuo**.\n\nServe a **chiudere lo spazio morto**: se resta uno spazio, si riempie di liquido e si forma un **sieroma**.'},
  {t:'learn',h:'La pelle',b:'Si chiude con punti **non riassorbibili** staccati, con **graffette**, o con un **intradermico** con filo riassorbibile (niente da togliere).\n\nI punti non devono stringere troppo: con il gonfiore dei primi giorni stringerebbero ancora di più e potrebbero tagliare la pelle.'},
  {t:'tf',q:'I punti sulla pelle vanno stretti il più possibile perché tengano meglio.',a:false,why:'Con il gonfiore post-operatorio stringerebbero troppo e danneggerebbero la pelle.'},
  {t:'mc',q:'Quale strato chiude lo spazio morto e previene il sieroma?',o:['Sottocute','Pelle','Peritoneo'],a:0,why:'La sutura del sottocute elimina lo spazio dove si raccoglierebbe liquido.'},
  {t:'match',q:'Abbina lo strato al compito',p:[['Linea alba','Tiene la forza'],['Sottocute','Chiude lo spazio morto'],['Pelle','Allinea i bordi e protegge'],['Peritoneo','Non si sutura a parte']]}
 ]},
 {name:'Suture dell\'intestino: i concetti', steps:[
  {t:'learn',h:'Enterotomia o enterectomia',b:'**Enterotomia**: si apre l\'intestino, si toglie il corpo estraneo e si richiude. Si incide sul lato **opposto al mesentere**, su tessuto **sano**, di solito subito dopo l\'oggetto.\n\n**Enterectomia**: se un tratto è **morto** o danneggiato, si toglie e si uniscono i due capi (**anastomosi**).'},
  {t:'learn',h:'Intestino vivo o morto?',b:'Si valuta il **colore** (rosa contro viola-nero o grigio), la **peristalsi** (contrazioni), lo **spessore** e se **sanguina** quando lo si incide.\n\nUn tratto scuro, sottile, senza movimento e che non sanguina va rimosso.'},
  {t:'mc',q:'Un tratto di intestino è grigio-nero, sottile e non si contrae. Cosa si fa?',o:['Lo si toglie (enterectomia)','Lo si lascia','Lo si lava e basta'],a:0,why:'È tessuto non vitale: lasciarlo porterebbe a perforazione e peritonite.'},
  {t:'learn',h:'Lo strato che tiene',b:'Nell\'intestino lo strato più **resistente** è la **sottomucosa**: ogni punto deve prenderla.\n\nSi usa un **monofilamento riassorbibile**, con punti che **accostano** i bordi senza rovesciarli, spesso in un solo strato.'},
  {t:'tf',q:'Nella sutura intestinale lo strato più resistente è la sottomucosa.',a:true,why:'Contiene il collagene che tiene la sutura.'},
  {t:'learn',h:'Prova di tenuta',b:'A fine sutura si **inietta un po\' di fisiologica** nel tratto chiuso, tenendolo stretto tra le dita, per vedere se **perde**. Se perde, si aggiunge un punto.\n\nSpesso si copre la sutura con l\'**omento**, che aiuta la guarigione e la tenuta.'},
  {t:'learn',h:'La complicazione da temere',b:'La **deiscenza** della sutura intestinale fa uscire contenuto nell\'addome: **peritonite settica**. Compare spesso nei **giorni 3–5** dopo l\'intervento.\n\nSegni: abbattimento, febbre o ipotermia, dolore addominale, vomito, shock.'},
  {t:'mc',q:'Tre giorni dopo un\'enterotomia il cane è abbattuto, ha dolore addominale e febbre. Cosa sospetti?',o:['Deiscenza con peritonite settica','Guarigione normale','Allergia al filo'],a:0,why:'È il periodo tipico della deiscenza intestinale.'},
  {t:'match',q:'Abbina',p:[['Enterotomia','Aprire e richiudere l\'intestino'],['Enterectomia con anastomosi','Togliere un tratto e unire i capi'],['Iniettare fisiologica','Prova di tenuta'],['Omento','Copre e aiuta la sutura']]}
 ]},
 {name:'Graffette e colla cutanea', steps:[
  {t:'learn',h:'Graffette',b:'Le **graffette** metalliche chiudono la pelle in pochi secondi con una suturatrice.\n\nPro: **velocità**, poca reazione dei tessuti. Contro: costano di più e serve un **levapunti** apposito per toglierle.'},
  {t:'learn',h:'La colla cutanea',b:'La **colla** (cianoacrilato per uso chirurgico) unisce i bordi di ferite **piccole**, **pulite**, con **bordi già vicini** e **senza tensione**.\n\nSi mette **sopra** i bordi accostati, **mai dentro** la ferita: lì diventa un corpo estraneo e ostacola la guarigione.'},
  {t:'mc',q:'Dove si applica la colla cutanea?',o:['Sopra i bordi già accostati','Dentro la ferita','Su ferite infette'],a:0,why:'Dentro la ferita agisce da corpo estraneo.'},
  {t:'tf',q:'La colla cutanea è adatta a chiudere una grande ferita sotto tensione.',a:false,why:'La colla non regge la tensione: serve una sutura.'},
  {t:'learn',h:'Quale scegliere',b:'**Ferita piccola e pulita**, senza tensione: colla.\n\n**Incisione lunga**, intervento veloce: graffette.\n\n**Tensione**, pelle mobile, zone che si muovono molto: sutura con punti adatti.\n\n**Animale che si lecca o morde**: spesso un intradermico più collare.'},
  {t:'mc',q:'Ferita di 1 cm, pulita, bordi già accostati, sul dorso di un gatto. Cosa può bastare?',o:['Colla cutanea','Drenaggio attivo','Lembo cutaneo'],a:0,why:'Piccola, pulita e senza tensione: la colla è adatta.'},
  {t:'match',q:'Abbina',p:[['Graffette','Veloci, serve il levapunti'],['Colla','Piccole ferite senza tensione'],['Intradermico','Niente da togliere'],['Colla dentro la ferita','Diventa un corpo estraneo']]}
 ]},
 {name:'Ferite da morso', steps:[
  {t:'learn',h:'La punta dell\'iceberg',b:'Un morso spesso lascia sulla pelle solo **piccoli fori**, ma sotto i denti **strappano e schiacciano** muscoli e tessuti, creano **spazi morti** e portano **batteri** in profondità.\n\nQuello che si vede è molto meno di quello che c\'è.'},
  {t:'learn',h:'Cane piccolo morso da cane grande',b:'Il cane grande spesso **afferra e scuote**. Nelle zone di **torace** e **addome** i danni possono essere gravi: **costole rotte**, **pneumotorace**, lesioni a polmoni e organi addominali.\n\nAnche se il cane sembra stabile, va **visitato e controllato** con attenzione, spesso con lastre o ecografia.'},
  {t:'mc',q:'Chihuahua morso al torace da un cane grande, pochi fori sulla pelle ma respira veloce. Cosa sospetti?',o:['Possibili lesioni profonde, come pneumotorace o costole rotte','Solo graffi superficiali','Allergia'],a:0,why:'Nei morsi al torace i danni interni possono essere gravi anche con pochi fori.'},
  {t:'learn',h:'Il trattamento',b:'**Esplorazione** chirurgica delle ferite (in anestesia), **lavaggio** abbondante, **debridement** del tessuto morto, spesso **drenaggi**.\n\nAntibiotici come l\'**amoxicillina con acido clavulanico**, attivi sui batteri della bocca.\n\nLe ferite molto contaminate **non si chiudono** subito senza drenaggio.'},
  {t:'tf',q:'Un morso con pochi fori sulla pelle si può semplicemente suturare senza esplorare.',a:false,why:'Sotto la pelle ci possono essere danni estesi e batteri: va esplorato e lavato.'},
  {t:'learn',h:'Nel gatto',b:'I morsi tra gatti portano spesso a **ascessi** (batteri come **Pasteurella**), che compaiono qualche giorno dopo con gonfiore e febbre.\n\nI gatti che litigano rischiano anche di trasmettersi la **FIV**.'},
  {t:'mc',q:'Antibiotico spesso scelto per le ferite da morso?',o:['Amoxicillina con acido clavulanico','Nessuno, mai','Antifungino'],a:0,why:'È attivo sui batteri più comuni della bocca di cani e gatti.'},
  {t:'match',q:'Abbina',p:[['Pochi fori, grandi danni','Punta dell\'iceberg'],['Morso al torace','Rischio di pneumotorace'],['Ascesso nel gatto','Pasteurella'],['Ferita molto contaminata','Drenaggio, non chiudere subito']]}
 ]}
 ]
}
};
