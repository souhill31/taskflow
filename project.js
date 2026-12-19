const URL_API = "https://taskflow-api-eight-drab.vercel.app";
const jetonProjet = localStorage.getItem("token");
const idProjet = new URLSearchParams(window.location.search).get("id");
const listeTaches = document.querySelector(".task-list");
const formulaireTache = document.querySelector("#task-form");
const champTitreTache = document.querySelector("#task-title");
const champDescriptionTache = document.querySelector("#task-description");
const champStatutTache = document.querySelector("#task-status");

let tacheEnModification = null;

const sectionStats = document.createElement("section");
sectionStats.className = "stats";
listeTaches.before(sectionStats);

function afficherStatistiques(taches) {
  const total = taches.length;

  const aFaire = taches.filter(function (tache) {
    return tache.status === "à faire";
  }).length;

  const enCours = taches.filter(function (tache) {
    return tache.status === "en cours";
  }).length;

  const terminees = taches.filter(function (tache) {
    return tache.status === "terminée";
  }).length;

  sectionStats.innerHTML = `
    <div class="stat"><strong>${total}</strong><span>Total</span></div>
    <div class="stat"><strong>${aFaire}</strong><span>À faire</span></div>
    <div class="stat"><strong>${enCours}</strong><span>En cours</span></div>
    <div class="stat"><strong>${terminees}</strong><span>Terminées</span></div>
  `;
}

async function chargerTaches() {
  const reponse = await fetch(`${URL_API}/tasks?projectId=${idProjet}`, {
    headers: {
      Authorization: `Bearer ${jetonProjet}`
    }
  });

  if (reponse.ok === false) {
    listeTaches.textContent = "Impossible de charger les tâches.";
    return;
  }

  const taches = await reponse.json();

  afficherStatistiques(taches);

  listeTaches.innerHTML = "";

  taches.forEach(function (tache) {
    const element = document.createElement("div");
    element.className = "task-item";
    element.innerHTML = `<h4 class="task-title">${tache.title}</h4><p>${tache.description}</p><span>${tache.status}</span><button class="edit">Modifier</button><button class="delete">Supprimer</button>`;

    element.querySelector(".edit").addEventListener("click", function () {
      remplirFormulaire(tache);
    });

    element.querySelector(".delete").addEventListener("click", function () {
      supprimerTache(tache.id);
    });

    listeTaches.appendChild(element);
  });
}

function remplirFormulaire(tache) {
  tacheEnModification = tache;
  champTitreTache.value = tache.title;
  champDescriptionTache.value = tache.description;

  const indexStatut = Array.from(champStatutTache.options).findIndex(function (option) {
    return option.text.toLowerCase() === tache.status;
  });
  champStatutTache.selectedIndex = indexStatut;
}

async function supprimerTache(idTache) {
  const reponse = await fetch(`${URL_API}/tasks/${idTache}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${jetonProjet}`
    }
  });

  if (reponse.ok === false) {
    alert("Impossible de supprimer la tâche.");
    return;
  }

  chargerTaches();
}

formulaireTache.addEventListener("submit", async function (evenement) {
  evenement.preventDefault();

  const statutChoisi = champStatutTache.options[champStatutTache.selectedIndex].text.toLowerCase();

  const donnees = {
    projectId: Number(idProjet),
    title: champTitreTache.value,
    description: champDescriptionTache.value,
    status: statutChoisi
  };

  let reponse;

  if (tacheEnModification === null) {
    reponse = await fetch(`${URL_API}/tasks`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${jetonProjet}`
      },
      body: JSON.stringify(donnees)
    });
  } else {
    reponse = await fetch(`${URL_API}/tasks/${tacheEnModification.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${jetonProjet}`
      },
      body: JSON.stringify({ id: tacheEnModification.id, ...donnees })
    });
  }

  if (reponse.ok === false) {
    alert("Impossible d'enregistrer la tâche.");
    return;
  }

  tacheEnModification = null;
  champTitreTache.value = "";
  champDescriptionTache.value = "";
  chargerTaches();
});

chargerTaches();