# Fonendo: come metterlo online

Il sito è fatto da questi file:

| File | A cosa serve |
|---|---|
| `index.html` | La pagina del sito |
| `app.js` | Tutta la logica: login, lezioni, editor, ruoli |
| `content.js` | Vuoto: le domande stanno solo nel database (vedi «Dove stanno le domande») |
| `config.js` | Qui inserisci i dati di Supabase |
| `supabase/schema.sql` | Crea tabelle, ruoli e regole di sicurezza |
| `supabase/prova-senza-account.sql` | Fa vedere a chi non ha un account le prime 3 lezioni di ogni corso |
| `supabase/punti-sicuri.sql` | XP, lezioni fatte e serie di giorni calcolati dal database |

Se apri il sito senza aver compilato `config.js`, parte in **modalità demo**: niente login, i dati restano nel browser. In demo i corsi vengono da `content.js`, che su GitHub è vuoto: per provarla copia lì la tua versione completa da `privato/content.js`, senza caricarla su GitHub.

---

## 1. Prepara Supabase

1. Vai su supabase.com, apri il tuo account e crea un **nuovo progetto** (per esempio `fonendo`). Salvati la password del database.
2. Nel menu a sinistra apri **SQL Editor** → **New query**.
3. Apri il file `supabase/schema.sql`, copia tutto, incollalo e premi **Run**. Deve dire "Success".
4. Fai una nuova query con tutto il contenuto di `seed.sql` (è nel tuo backup privato, non su GitHub) e premi **Run**. Così carichi i corsi.
5. Esegui allo stesso modo `supabase/punti-sicuri.sql` e `supabase/prova-senza-account.sql`.

> Attenzione: se in futuro rilanci `seed.sql`, i corsi tornano come all'inizio e le modifiche fatte dai gestori su quei corsi si perdono.

## 2. Prendi l'indirizzo e la chiave

1. Vai in **Project Settings → API** (in alcune versioni si chiama **Data API** o **API Keys**).
2. Copia il **Project URL** (tipo `https://abcdefgh.supabase.co`).
3. Copia la chiave **anon public** (nelle versioni nuove si chiama **publishable key**).
4. Apri `config.js` e incollali tra gli apici:

```js
window.VETLINGO_CONFIG = {
  supabaseUrl: 'https://abcdefgh.supabase.co',
  supabaseAnonKey: 'la-tua-chiave-anon'
};
```

Questa chiave può stare in un sito pubblico, è fatta apposta. **Non** mettere mai la chiave `service_role` (o "secret").

## 3. Pubblica su GitHub Pages

1. Su GitHub crea un **nuovo repository pubblico**, per esempio `fonendo`.
2. **Add file → Upload files**: trascina tutti i file e la cartella `supabase`, poi **Commit changes**.
3. Vai in **Settings → Pages**. In "Build and deployment" scegli **Deploy from a branch**, branch **main**, cartella **/ (root)**, e salva.
4. Dopo uno o due minuti il sito è su `https://TUO-NOME.github.io/fonendo/`.

## 4. Collega il sito al login

In Supabase vai in **Authentication → URL Configuration**:

- **Site URL**: `https://TUO-NOME.github.io/fonendo/`
- **Redirect URLs**: aggiungi lo stesso indirizzo.

Senza questo passaggio i link delle email (conferma account e password dimenticata) porterebbero alla pagina sbagliata.

## 5. Diventa admin

1. Apri il sito e **registrati** con la tua email. Conferma l'account dal link che ti arriva per email.
2. In Supabase apri **SQL Editor** e lancia questa riga, con la tua email:

```sql
update public.profiles set role = 'admin' where email = 'la-tua-email@gmail.com';
```

3. Ricarica il sito: in alto compaiono **Modifica corsi** e **Utenti e ruoli**.

## 6. Ruoli

- **studente**: fa le lezioni, i suoi progressi vengono salvati nel suo account.
- **gestore**: in più può creare, modificare, riordinare ed eliminare corsi e lezioni.
- **admin**: in più decide chi è gestore, dalla pagina **Utenti e ruoli**.

Chi si registra parte sempre come studente. Per far diventare qualcuno gestore: si registra, poi tu cambi il suo ruolo dalla pagina Utenti e ruoli.

Le regole di sicurezza sono nel database: anche se qualcuno modifica il sito, uno studente non può cambiare corsi o ruoli.

## 7. Modificare i corsi

In **Modifica corsi** scegli il corso a sinistra. Puoi:

- cambiare nome, colore, descrizione e fonti del corso;
- aggiungere lezioni e riordinarle;
- dentro una lezione aggiungere passi di 4 tipi: **scheda** (spiega), **scelta multipla**, **vero o falso**, **abbina le coppie** (gli esercizi «Ricordi?» si creano da soli dalle schede);
- aggiungere a un passo un'immagine e un link esterno;
- premere **Prova la lezione** per vederla prima di salvarla.

Nel testo delle schede `**parola**` diventa **grassetto**, e una riga vuota inizia un nuovo paragrafo.

### Immagini (lastre e foto)

Usa solo foto tue, o con licenza libera, e scrivi sempre i crediti. Archivi utili:

- **Wellcome Collection**: ci sono lastre del Royal Veterinary College con licenza CC BY-NC 4.0 (uso non commerciale, con i crediti). Sono quelle già usate nel corso di radiografia.
- **Wikimedia Commons**: controlla la licenza nella pagina di ogni immagine.

Le immagini del Manuale MSD sono protette da copyright: nelle lezioni ci sono **link** alle loro pagine, non copie delle immagini.

Se usi lastre della clinica, chiedi prima il permesso e togli nomi e dati del proprietario.

## Cose da sapere

- **Email di conferma**: il piano gratuito di Supabase manda poche email all'ora. Se servono più registrazioni, puoi collegare un servizio email in Authentication → Emails (SMTP), oppure disattivare la conferma email in Authentication → Sign In / Providers → Email.
- **Pausa automatica**: i progetti gratuiti di Supabase vanno in pausa dopo circa una settimana senza utilizzo. Si riattivano dal pannello di Supabase.
- **Contenuti**: le lezioni sono state preparate da Claude partendo dalle fonti indicate in ogni corso, e possono contenere errori. Prima di fidarti di dosi, valori o procedure, controllali sulle fonti linkate.

## Novità di dicembre 2026

- **Prova senza account**: la prima pagina spiega cos'è Fonendo e ha il pulsante "Prova subito, senza account". Da ospite si vedono le prime 3 lezioni di ogni corso, lette dal database, e i progressi restano nel browser; quando la persona si registra o accede, le lezioni fatte passano nel suo account.
- **Risposte mescolate**: nella scelta multipla l'ordine delle risposte cambia ogni volta, quindi la posizione non suggerisce più niente.
- **Esercizi «Ricordi?»**: da ogni scheda l'app prende una frase con una parola in **grassetto**, la nasconde e chiede di ricordarla. Compaiono dopo almeno un esercizio, non subito dopo la scheda. Si creano da soli anche per le schede nuove, quindi conviene mettere in grassetto i concetti chiave dentro frasi complete.
- **Niente vite**: sbagliare non blocca più lo studio. Le domande sbagliate tornano alla fine della lezione e finiscono nel ripasso.
- **Domande riscritte**: tutte le scelte multiple hanno 4 risposte credibili; i vero/falso non si indovinano più dalle parole "sempre" o "mai"; le consegne degli abbinamenti dicono cosa abbinare; le domande doppie sono state sostituite.

- **Punti sicuri**: con `supabase/punti-sicuri.sql` XP, lezioni fatte e serie di giorni li calcola il database. Bonus di 10 XP solo la prima volta che si completa una lezione, massimo 1000 XP al giorno. Finché il file non è eseguito l'app usa il vecchio salvataggio.

Per portare le domande nuove nel database esegui una volta `supabase/aggiornamento-domande-dicembre-2026.sql` (SQL Editor → New query → Run). Cambia solo il testo dei passi: progressi e ripasso degli studenti restano.

## Dove stanno le domande

Le domande non sono su GitHub, così nessuno le copia dal repository: stanno solo nel database Supabase.
Si modificano dall'app (**Modifica corsi**) e le modifiche sono subito visibili.

Tieni sul tuo computer una cartella `privato/` con la copia completa (`privato/content.js`, `privato/seed.sql`, `privato/extra/`).
La cartella è esclusa da GitHub (file `.gitignore`). Rifai ogni tanto un backup: è l'unica copia fuori da Supabase.

## Aggiungere un blocco di lezioni

1. Scrivi le lezioni nuove in un file dentro `privato/extra/` (vedi per esempio `extra/blocco3-anestesia.js`).
2. Lancia `node tools/aggiungi-lezioni.js privato/extra/IL-TUO-FILE.js privato/lezioni-NOME.sql`.
   Lo script controlla gli errori (risposte giuste, coppie doppie, titoli ripetuti), aggiorna `privato/content.js` e `privato/seed.sql`
   e crea un file SQL che aggiunge solo le lezioni nuove.
3. Esegui quel file SQL in Supabase (SQL Editor). Rieseguirlo non crea doppioni.
