const data = JSON.parse(localStorage.getItem("quizData"));


const audio = new Audio("audioMilionario.mp3");
let audioStarted = false;

// Avvia audio al primo click dell'utente
document.addEventListener(
  "click",
  () => {
    if (!audioStarted) {
      audio.play().catch((error) => {
        console.error("Errore nella riproduzione audio", error);
      });
      audioStarted = true;
    }
  },
);

let currentIndex = 0;
let punteggio = 0;
let rispostaSelezionata = null;
let quantitàScelta = localStorage.getItem("amount");
let nome = localStorage.getItem("name");

let domande = data.results.slice(0, Number(quantitàScelta) || 10);

const boxDomanda = document.getElementById("domanda");
const bottoni = document.querySelectorAll(".opzione");
const btnInvia = document.getElementById("btnInviaRisposta");

// alloa qua vabbe funzione per mostrare domanda
function mostraDomanda() {
  let domandaCorrente = domande[currentIndex];

  boxDomanda.innerHTML = domandaCorrente.question;

  const tutteLeRisposte = [
    ...domandaCorrente.incorrect_answers,
    domandaCorrente.correct_answer,
  ].sort(() => Math.random() - 0.5);

  // reset selezione?
  rispostaSelezionata = null;

  // reset completo di tutte le classi di stato
  bottoni.forEach((b) =>
    b.classList.remove("selezionato", "corretto", "sbagliato"),
  );

  // aggiorna bottoni senno rimagono gli stessi
  bottoni.forEach((btn, i) => {
    btn.textContent = tutteLeRisposte[i];

    btn.onclick = () => {
      rispostaSelezionata = btn.textContent;

      // evidenzia selezione MHHH NO CAPITO
      bottoni.forEach((b) => b.classList.remove("selezionato"));
      btn.classList.add("selezionato");
    };
  });
}

// click su invia
btnInvia.onclick = () => {
  // se non selezioni niente parte alertùààààààà
  if (!rispostaSelezionata) {
    alert("Seleziona una risposta!");
    return;
  }
  let domandaCorrente = domande[currentIndex];

  // controllo risposta e aggiorna eventualemente il punteggio
  const bottoneSelezionato = [...bottoni].find(
    (btn) => btn.textContent === rispostaSelezionata,
  );
  const bottoneCorretto = [...bottoni].find(
    (btn) => btn.textContent === domandaCorrente.correct_answer,
  );

  if (rispostaSelezionata === domandaCorrente.correct_answer) {
    punteggio++;
    bottoneCorretto.classList.remove("sbagliato");
    bottoneCorretto.classList.remove("selezionato");
    bottoneCorretto.classList.add("corretto");
  } else {
    bottoneSelezionato.classList.remove("corretto");
    bottoneSelezionato.classList.remove("selezionato");
    bottoneSelezionato.classList.add("sbagliato");
    bottoneCorretto.classList.add("corretto");
  }
  currentIndex++;

  setTimeout(() => {
    // prossima domanda o comunque fine quiz con pagina del punteggio
    if (currentIndex < domande.length) {
      mostraDomanda();
    } else {
      if (nome == "") {
        nome = prompt("Inserisci il tuo nome:");
      }
      let giocata = JSON.parse(localStorage.getItem("giocata")) || [];
      let totale = domande.length;
      let categoriaSelezionata = localStorage.getItem("category");
      let difficoltaSelezionata = localStorage.getItem("difficulty");

      giocata.push({
        nome: nome,
        punteggio: punteggio,
        totale: totale,
        categoria: categoriaSelezionata,
        difficolta: difficoltaSelezionata,
        // data: new Date().toLocaleDateString()
      });

      function bubbleSort(giocata) {
        let arr = giocata.length;
        let scambiato;

        for (let i = 0; i < arr - 1; i++) {
          scambiato = false;

          for (let j = 0; j < arr - 1; j++) {
            if (giocata[j].punteggio < giocata[j + 1].punteggio) {
              [giocata[j], giocata[j + 1]] = [giocata[j + 1], giocata[j]];
              scambiato = true;
            }
          }

          if (!scambiato) break;
        }
        return giocata;
      }

      console.log("giocata ordinata:", bubbleSort(giocata));

      localStorage.setItem("giocata", JSON.stringify(giocata));
      // Reindirizza alla pagina della classifica
      setTimeout(() => {
        window.location.href = "../classifica/classifica.html";
      }, 500);
    }
  }, 1000);
  // qui è corretto il setTmeOut ma non c'è animazione
};

// avvio
mostraDomanda();

// TODO stop audio al fine quiz
