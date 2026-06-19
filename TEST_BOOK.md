# TEST BOOK - Chi Vuol Essere Milionario 🎯

---

## 📋 SEZIONE 1: LOGIN (login.html / login.js)

### Test 1.1: Caricamento Categorie
- **Obiettivo**: Verificare che le categorie si carichino da API
- **Precondizioni**: Navigare a login.html con connessione internet
- **Steps**:
  1. Aprire login.html
  2. Aspettare il caricamento della pagina
  3. Verificare che il select "Categoria" abbia opzioni
- **Risultato Atteso**: ✅ Almeno 20+ categorie caricate nel dropdown
- **Risultato Reale**: _______________

### Test 1.2: Validazione Nome Vuoto
- **Obiettivo**: Verificare che il nome sia obbligatorio
- **Precondizioni**: Compilare tutti i campi eccetto il nome
- **Steps**:
  1. Lasciare vuoto "Nome Giocatore"
  2. Selezionare categoria, numero domande, difficoltà
  3. Cliccare "INVIA"
- **Risultato Atteso**: ✅ Il form consente di procedere (nome salvato come "Anonimo" o simile)
- **Risultato Reale**: _______________

### Test 1.3: Validazione Categoria Mancante
- **Obiettivo**: Verificare alert se categoria non selezionata
- **Steps**:
  1. Compilare Nome, Numero domande, Difficoltà
  2. NON selezionare Categoria (rimanere sulla prima opzione vuota)
  3. Cliccare "INVIA"
- **Risultato Atteso**: ✅ Alert: "Scegli una categoria"
- **Risultato Reale**: _______________

### Test 1.4: Validazione Numero Domande Mancante
- **Obiettivo**: Verificare alert se numero domande mancante
- **Steps**:
  1. Compilare Nome, Categoria, Difficoltà
  2. Selezionare "-- Seleziona --" per Numero Domande
  3. Cliccare "INVIA"
- **Risultato Atteso**: ✅ Alert: "Scegli un numero di domande"
- **Risultato Reale**: _______________

### Test 1.5: Salvataggio localStorage
- **Obiettivo**: Verificare che i dati siano salvati correttamente
- **Steps**:
  1. Compilare form completo: Nome="Mario", Categoria=9 (Generale), Domande=5, Difficoltà="medium"
  2. Cliccare "INVIA"
  3. Aprire DevTools → Application → Local Storage
- **Risultato Atteso**: ✅ Salvataggio di:
  - quizData (array di domande)
  - amount: "5"
  - name: "Mario"
  - category: "9"
  - difficulty: "medium"
- **Risultato Reale**: _______________

### Test 1.6: Redirect a Match
- **Obiettivo**: Verificare redirect dopo submit
- **Steps**:
  1. Compilare form con dati validi
  2. Cliccare "INVIA"
- **Risultato Atteso**: ✅ Reindirizzamento a match.html
- **Risultato Reale**: _______________

### Test 1.7: Errore Fetch API (Connessione Internet Assente)
- **Obiettivo**: Testare comportamento offline
- **Precondizioni**: Disattivare internet
- **Steps**:
  1. Aprire login.html senza connessione
  2. Osservare console
- **Risultato Atteso**: ✅ Errore loggato in console: "Errore durante il caricamento"
- **Risultato Reale**: _______________

---

## 🎮 SEZIONE 2: MATCH (match.html / match.js)

### Test 2.1: Caricamento Prima Domanda
- **Obiettivo**: Verificare display della prima domanda
- **Precondizioni**: Completare login con 5 domande
- **Steps**:
  1. Match.html carica
  2. Attendere 2 secondi
- **Risultato Atteso**: ✅ Domanda visualizzata in #domanda + 4 pulsanti risposta
- **Risultato Reale**: _______________

### Test 2.2: Riproduzione Audio (First Click)
- **Obiettivo**: Audio milionario parte al primo click
- **Steps**:
  1. Pagina match carica in silenzio
  2. Cliccare su qualsiasi elemento
  3. Verificare presenza file audioMilionario.mp3
- **Risultato Atteso**: ✅ Audio parte (o errore console se file mancante)
- **Risultato Reale**: _______________

### Test 2.3: Selezione Risposta
- **Obiettivo**: Evidenziare risposta selezionata
- **Steps**:
  1. Cliccare su uno dei 4 pulsanti risposta
- **Risultato Atteso**: ✅ Pulsante di classe "selezionato" (background diverso)
- **Risultato Reale**: _______________

### Test 2.4: Cambio Selezione
- **Obiettivo**: Deselezionare vecchia e evidenziare nuova
- **Steps**:
  1. Cliccare pulsante A
  2. Cliccare pulsante B
- **Risultato Atteso**: ✅ Solo B ha classe "selezionato"
- **Risultato Reale**: _______________

### Test 2.5: Submit Senza Risposta Selezionata
- **Obiettivo**: Verificare obbligo selezione
- **Steps**:
  1. NON selezionare nessuna risposta
  2. Cliccare "INVIA RISPOSTA"
- **Risultato Atteso**: ✅ Alert: "Seleziona una risposta!"
- **Risultato Reale**: _______________

### Test 2.6: Risposta Corretta
- **Obiettivo**: Verificare styling e incremento punteggio
- **Steps**:
  1. Leggere domanda e risposta corretta (salvata nei dati)
  2. Selezionare la risposta corretta
  3. Cliccare "INVIA RISPOSTA"
  4. Attendere 2 secondi
- **Risultato Atteso**: ✅ 
  - Pulsante corretto: classe "corretto" (verde)
  - punteggio incrementa (+1)
  - Passa alla domanda successiva
- **Risultato Reale**: _______________

### Test 2.7: Risposta Sbagliata
- **Obiettivo**: Mostrare risposta corretta evidenziata
- **Steps**:
  1. Selezionare una risposta SBAGLIATA
  2. Cliccare "INVIA RISPOSTA"
  3. Attendere 2 secondi
- **Risultato Atteso**: ✅ 
  - Risposta selezionata: classe "sbagliato" (rosso)
  - Risposta corretta: classe "corretto" (verde)
  - punteggio NON incrementa
  - Passa alla domanda successiva
- **Risultato Reale**: _______________

### Test 2.8: Progresso Domande
- **Obiettivo**: Verificare contatore domande
- **Steps**:
  1. Iniziare quiz con 5 domande
  2. Completare domande 1→2→3→4
- **Risultato Atteso**: ✅ Indicatore mostra "4/5"
- **Risultato Reale**: _______________

### Test 2.9: Completamento Quiz
- **Obiettivo**: Redirect a classifica dopo ultima domanda
- **Steps**:
  1. Rispondere all'ultima domanda (5/5)
  2. Attendere 2 secondi
- **Risultato Atteso**: ✅ Redirect a classifica.html
- **Risultato Reale**: _______________

### Test 2.10: Salvataggio Punteggio in localStorage
- **Obiettivo**: Verificare che punteggio sia salvato
- **Steps**:
  1. Completare quiz (esempio: 3/5 corrette)
  2. Navigare a classifica
  3. Aprire DevTools → Application → Local Storage
- **Risultato Atteso**: ✅ Dato "giocata" contiene:
  ```json
  {
    "nome": "Mario",
    "punteggio": 3,
    "totale": 5,
    "categoria": "9",
    "difficolta": "medium"
  }
  ```
- **Risultato Reale**: _______________

### Test 2.11: Quiz con Domande HTML Encoded
- **Obiettivo**: Decodificare entità HTML
- **Precondizioni**: Selezionare categoria con domande con "&amp;", "&quot;", etc.
- **Steps**:
  1. Leggere domanda con entità HTML (es: "Q&A")
  2. Controllare visualizzazione
- **Risultato Atteso**: ✅ Decodificato correttamente ("Q&A", non "Q&amp;A")
- **Risultato Reale**: _______________

---

## 🏆 SEZIONE 3: CLASSIFICA (classifica.html / classifica.js)

### Test 3.1: Caricamento Classifica Vuota
- **Obiettivo**: Comportamento senza salvataggi precedenti
- **Precondizioni**: localStorage vuoto
- **Steps**:
  1. Aprire classifica.html
  2. Check DevTools console
- **Risultato Atteso**: ✅ Nessun errore, classList vuota o messaggio
- **Risultato Reale**: _______________

### Test 3.2: Visualizzazione Classifica con Dati
- **Obiettivo**: Mostrare giocatori salvati
- **Precondizioni**: Completare almeno 1 quiz
- **Steps**:
  1. Aprire classifica.html
  2. Verificare visualizzazione
- **Risultato Atteso**: ✅ Es: "1) Giocatore: Mario - Punteggio: 3 (3/5)"
- **Risultato Reale**: _______________

### Test 3.3: Multipli Giocatori Stessi Nomi
- **Obiettivo**: Aggiungere score dello stesso giocatore
- **Steps**:
  1. Completare quiz come "Mario" → 3 punti
  2. Tornare a login, completare altro quiz come "Mario" → 2 punti
  3. Andare a classifica
- **Risultato Atteso**: ✅ "1) Giocatore: Mario - Punteggio: 5 (5/10)"
- **Risultato Reale**: _______________

### Test 3.4: Filtro per Categoria
- **Obiettivo**: Mostrare solo quiz di categoria selezionata
- **Steps**:
  1. Completare quiz: Categoria="Scienza" (id=17)
  2. Completare quiz: Categoria="Sport" (id=21)
  3. Selezionare "Scienza" nel dropdown
- **Risultato Atteso**: ✅ Classifica mostra solo score di "Scienza"
- **Risultato Reale**: _______________

### Test 3.5: Filtro per Difficoltà
- **Obiettivo**: Mostrare solo quiz della difficoltà selezionata
- **Steps**:
  1. Completare quiz con difficoltà="easy"
  2. Completare quiz con difficoltà="hard"
  3. Selezionare "hard"
- **Risultato Atteso**: ✅ Classifica mostra solo score "hard"
- **Risultato Reale**: _______________

### Test 3.6: Filtro Categoria + Difficoltà (AND)
- **Obiettivo**: Entrambi i filtri applicati
- **Steps**:
  1. Selezionare Categoria="Scienza" + Difficoltà="medium"
- **Risultato Atteso**: ✅ Mostra solo quiz che matchano entrambi i criteri
- **Risultato Reale**: _______________

### Test 3.7: Alert Filtro Vuoto
- **Obiettivo**: Nessun risultato per filtri selezionati
- **Steps**:
  1. Selezionare categoria senza dati salvati
  2. Verificare alert
- **Risultato Atteso**: ✅ Alert: "Non ci sono salvataggi per questa categoria, Prova a cambiare"
- **Risultato Reale**: _______________

### Test 3.8: Reset Classifica
- **Obiettivo**: Eliminare tutti i dati
- **Steps**:
  1. Cliccare bottone "RESET"
  2. Confermare alert
  3. Verificare localStorage
- **Risultato Atteso**: ✅ 
  - Alert confermato
  - localStorage["giocata"] rimosso
  - Pagina ricaricata (classifica vuota)
- **Risultato Reale**: _______________

### Test 3.9: Home Button
- **Obiettivo**: Torna a login
- **Steps**:
  1. Cliccare "HOME"
- **Risultato Atteso**: ✅ Redirect a login.html
- **Risultato Reale**: _______________

### Test 3.10: Pulizia localStorage Prima Caricamento
- **Obiettivo**: Verificare rimozione dati temp
- **Steps**:
  1. Completare quiz (salva quizData, amount, name, etc.)
  2. Navigare a classifica
  3. Check localStorage
- **Risultato Atteso**: ✅ localStorage contiene SOLO "giocata", non i dati del quiz precedente
- **Risultato Reale**: _______________

---

## 🔄 TEST INTEGRAZIONE: FLUSSO COMPLETO

### Test 4.1: Flusso End-to-End Completo
- **Obiettivo**: Testare intero percorso applicazione
- **Steps**:
  1. **Login**: Nome="Alice", Categoria="Scienza", Domande=3, Difficoltà="easy"
  2. **Match**: Rispondere a 3 domande (2 corrette, 1 sbagliata)
  3. **Classifica**: Verificare "Alice - 2 (2/3)" visualizzato
  4. **Repeat**: Fare nuovo quiz con "Bob", osservare due nomi in classifica
  5. **Filter**: Filtrare por categoria, verificare risultati
  6. **Reset**: Eliminare classifica, verificare vuota
- **Risultato Atteso**: ✅ Ogni step funziona correttamente
- **Risultato Reale**: _______________

### Test 4.2: Accesso Diretto a match.html (localStorage Non Caricato)
- **Obiettivo**: Gestione errore se localStorage vuoto
- **Steps**:
  1. Cancellare localStorage
  2. Navigare direttamente a match.html
- **Risultato Atteso**: ⚠️ Errore controllato (non crash)
- **Risultato Reale**: _______________

### Test 4.3: Accesso Diretto a classifica.html (localStorage Non Caricato)
- **Obiettivo**: Gestione errore se localStorage vuoto
- **Steps**:
  1. Cancellare localStorage
  2. Navigare direttamente a classifica.html
- **Risultato Atteso**: ⚠️ Pagina carica (classifica vuota, no crash)
- **Risultato Reale**: _______________

---

## 🐛 TEST EDGE CASES & BUG

### Test 5.1: Nome con Caratteri Speciali
- **Obiettivo**: Gestire input con accenti, emoji, etc.
- **Steps**:
  1. Nome="Märio 🎮"
  2. Completare quiz
  3. Verificare classifica
- **Risultato Atteso**: ✅ Visualizzato correttamente
- **Risultato Reale**: _______________

### Test 5.2: Numero Domande Massimo
- **Obiettivo**: Testare limite di domande (API max=50)
- **Steps**:
  1. Selezionare 50 domande
  2. Completare quiz
- **Risultato Atteso**: ✅ Carrichi tutte 50 domande
- **Risultato Reale**: _______________

### Test 5.3: Browser Back Button Durante Quiz
- **Obiettivo**: Comportamento tasto indietro browser
- **Steps**:
  1. Durante match.html, premere back button
- **Risultato Atteso**: ⚠️ (Decidere comportamento: torna a login? Ricarica match?)
- **Risultato Reale**: _______________

### Test 5.4: Refresh Durante Quiz
- **Obiettivo**: Mantenere progresso
- **Steps**:
  1. Domanda 2/5, premere F5
- **Risultato Atteso**: ⚠️ (Decidere: ricomincia? Ricarica stato?)
- **Risultato Reale**: _______________

### Test 5.5: localStorage Corrotto/Invalido
- **Obiettivo**: Gestire JSON invalido
- **Steps**:
  1. Dans console: `localStorage.setItem("giocata", "invalid json")`
  2. Navigare a classifica
- **Risultato Atteso**: ⚠️ Errore gestito (no crash)
- **Risultato Reale**: _______________

---

## ✅ CHECKLIST FINALE

- [ ] Tutti i test Login passano
- [ ] Tutti i test Match passano
- [ ] Tutti i test Classifica passano
- [ ] Test Integrazione OK
- [ ] Nessun errore console (tranne API non disponibile)
- [ ] localStorage pulito correttamente
- [ ] Audio riprodotto
- [ ] Responsive design (testare mobile)
- [ ] Cross-browser (Chrome, Firefox, Safari)
- [ ] API esterna disponibile e raggiungibile

---

## 📝 NOTE TESTER

**Data Test**: ________________  
**Tester**: ________________  
**Browser**: ________________  
**OS**: ________________  
**Note Generali**:  
___________________________________________________________

