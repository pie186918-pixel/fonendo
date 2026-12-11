const FP = f => 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(f).replace(/%20/g, '%20') + '?width=1000';
const PG = f => 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(f.replace(/ /g, '_'));
const anca = { src: FP('Normal canine hips.JPG'), credit: 'Joel Mills, Wikimedia Commons, CC BY-SA 3.0', href: PG('Normal canine hips.JPG') };
const gatto = { src: FP('Radiografia-lateral-gato.jpg'), credit: 'Aurelio A. Heckert, Wikimedia Commons, pubblico dominio', href: PG('Radiografia-lateral-gato.jpg') };
const cane = { src: FP('Radiographie thoracique chien.jpg'), credit: 'Ophélie Tissier, Wikimedia Commons, CC BY-SA 4.0', href: PG('Radiographie thoracique chien.jpg') };
const addome = { src: FP('Radio abdominale chat - LL G - normale.jpg'), credit: 'Anja, Wikimedia Commons, CC BY-SA 4.0', href: PG('Radio abdominale chat - LL G - normale.jpg') };
window.EDITS = [
 { course: 'radiografia', lesson: 'Le basi', step: 3, set: { img: anca } },
 { course: 'radiografia', lesson: 'Le basi', step: 4, set: { img: anca, why: "Le due anche e i due femori sono simmetrici ai lati della colonna e del bacino: il cane è sdraiato sulla schiena e il raggio va dalla pancia alla schiena. È una ventrodorsale. Queste anche sono normali." } },
 { course: 'radiografia', lesson: 'Addome', step: 0, set: { img: addome, b: "Questa è la laterale dell'addome di un **gatto di 12 anni**: l'apparato digerente è normale.\n\nIn laterale si riconoscono **fegato** (dietro al diaframma), **stomaco**, **intestino** con le feci, **reni** e **vescica**. Il **grasso** intorno agli organi è quello che li rende visibili: dà contrasto con i tessuti molli.\n\nUn dettaglio in più: tra le ultime vertebre toraciche e la prima lombare c'è un piccolo \"becco\" di osso (**spondilosi**), comune negli animali anziani." } },
 { course: 'radiografia', lesson: 'Torace', step: 0, set: { img: gatto, b: "Questa è la laterale del torace di una **gatta**.\n\nI polmoni pieni d'aria sono **scuri** e fanno da sfondo a cuore e vasi, che sono **tessuto molle**. Per questo il torace ha un ottimo contrasto naturale." } },
 { course: 'radiografia', lesson: 'Torace', step: 1, set: { img: gatto } },
 { course: 'radiografia', lesson: 'Leggere una lastra con metodo', step: 0, set: { img: cane } },
 { course: 'radiografia', lesson: "Casi veri: versamento ed emotorace", step: 0, set: {}, fix: true },
 { course: 'radiografia', lesson: "Casi veri: versamento ed emotorace", step: 1, set: {}, fix: true },
 { course: 'radiografia', lesson: "Casi veri: metastasi nei polmoni", step: 3, set: {}, fix: true },
 { course: 'radiografia', lesson: "Casi veri: metastasi nei polmoni", step: 4, set: {}, fix: true },
 { course: 'radiografia', lesson: "Esame finale: lastre da diagnosticare", step: 4, set: {}, fix: true },
 { course: 'radiografia', lesson: "Esame finale: lastre da diagnosticare", step: 7, set: {}, fix: true },
];
