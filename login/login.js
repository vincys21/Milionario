var res = null;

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

  const btnInvia = document.getElementById("btnInvia");
  btnInvia.addEventListener("click", async () => {
    const name = document.getElementById("inputNome").value;
    const amount = document.getElementById("selectAmount").value;
    const category = document.getElementById("selectCategoria").value;
    const difficulty = document.getElementById("selectDifficolta").value;
    const type = document.getElementById("selectTipo").value;

    if (category == "" && amount == "" && difficulty == "" && type == "") {
      alert("Inserisci correttamente i dati");
      return;
      } else if (category == "") {
        alert("Scegli una categoria")
        return;
      } else if (amount == "") {
        alert("Scegli un numero di domande")
        return;
      } else if (difficulty == "") {
        alert("Scegli una difficoltà")
        return;
      } else if (type == "") {
        alert("Scegli una tipologia di quiz")
        return;
    }

    const rawParams = { name, amount, category, difficulty, type };
    const filteredParams = Object.fromEntries(
      Object.entries(rawParams).filter(([, v]) => v !== ""),
    );
    const params = new URLSearchParams(filteredParams);

    try {
      const response = await fetch(`https://opentdb.com/api.php?${params}`);
      res = await response.json();
      console.log("Risultato quiz:", res);
      localStorage.setItem("quizData", JSON.stringify(res));
      localStorage.setItem("amount", amount);
      localStorage.setItem("name", name);
      localStorage.setItem("category", category);
      localStorage.setItem("difficulty", difficulty);
      window.location.href = "../match/match.html";
    } catch (error) {
      console.error("Errore durante il caricamento delle domande:", error);
      alert("Scegli un numero di domande");
      return;
    }
  });
});
