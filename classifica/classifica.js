let giocata = JSON.parse(localStorage.getItem("giocata")) || [];

localStorage.removeItem("category");
localStorage.removeItem("amount");
localStorage.removeItem("amount");
localStorage.removeItem("difficulty");
localStorage.removeItem("name");
localStorage.removeItem("quizData");

function aggiornaClassifica() {
  const selectCategoria = document.getElementById("selectCategoria");
  const selectDifficolta = document.getElementById("selectDifficolta");

  let difficoltaSelezionata;
  if (selectDifficolta) {
    difficoltaSelezionata = selectDifficolta.value;
  } else {
    difficoltaSelezionata = "tutte";
  }
  let categoriaSelezionata;
  if (selectCategoria) {
    categoriaSelezionata = selectCategoria.value;
  } else {
    categoriaSelezionata = "tutte";
  }

  let filtrati = giocata.filter((giocatore) => {
    return (
      (categoriaSelezionata === "tutte" ||
        giocatore.categoria == categoriaSelezionata) &&
      (difficoltaSelezionata === "tutte" ||
        giocatore.difficolta == difficoltaSelezionata)
    );
  });
  const classificaFinale = Object.values(
    filtrati.reduce((acc, { nome, punteggio, totale }) => {
      if (!acc[nome]) {
        acc[nome] = { nome, punteggio: 0,totale: 0 };
      }
      acc[nome].punteggio += punteggio;
      acc[nome].totale += totale;
      return acc;
    }, {}),
  );

  //classificaFinale.sort((a, b) => b.punteggio - a.punteggio);

  let html = "";
  classificaFinale.forEach((giocatore, i) => {
    html += `<p>${i + 1}) Giocatore: ${giocatore.nome} - Punteggio: ${giocatore.punteggio} (${giocatore.punteggio}/${giocatore.totale})</p>`;
  });

  const contenuto = document.querySelector(".card-body");
  if (contenuto) {
    contenuto.innerHTML = html;
  }

  if (html === "") {
    alert("Non ci sono salvataggi per questa categoria, Prova a cambiare");
  }
}

// Reset della classifica
function resetClassifica() {
  localStorage.removeItem("giocata");
  alert("Classifica eliminata");
  location.reload();
}

// Torna alla home
function Home() {
  window.location.href = "../login/login.html";
}

document.addEventListener("DOMContentLoaded", () => {
  const btnReset = document.getElementById("btnReset");
  const btnHome = document.getElementById("btnHome");
  const selectCategoria = document.getElementById("selectCategoria");
  const selectDifficolta = document.getElementById("selectDifficolta");

  if (btnReset) {
    btnReset.addEventListener("click", resetClassifica);
  }

  if (btnHome) {
    btnHome.addEventListener("click", Home);
  }

  if (selectCategoria) {
    selectCategoria.addEventListener("change", aggiornaClassifica);
  }

  if (selectDifficolta) {
    selectDifficolta.addEventListener("change", aggiornaClassifica);
  }

  aggiornaClassifica();
});

document.addEventListener("DOMContentLoaded", async () => {
  const selectCategoria = document.getElementById("selectCategoria");

  if (!selectCategoria) {
    return;
  }

  try {
    const response = await fetch("https://opentdb.com/api_category.php");

    const data = await response.json();
    const categories = data.trivia_categories ?? [];

    categories.forEach((category) => {
      const option = document.createElement("option");
      option.value = category.id;
      option.textContent = category.name;
      selectCategoria.appendChild(option);
    });
  } catch (error) {
    console.error("Errore durante il caricamento delle categorie:", error);
  }
});

document.addEventListener("DOMContentLoaded", async () => {
  audio.pause;
});

//TODO
//VEDERE MAP E REDUCE, E EVENTUALMENTE VEDERE QUALE USARE PER SOMMARE LA CLASSIFICA
// CLASSIFICA SCORREVOLE
