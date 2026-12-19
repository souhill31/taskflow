const URL_API = "https://taskflow-api-eight-drab.vercel.app";
const jeton = localStorage.getItem("token");
const conteneurProjets = document.querySelector(".projects");

async function chargerProjets() {
  const reponse = await fetch(`${URL_API}/projects`, {
    headers: {
      Authorization: `Bearer ${jeton}`
    }
  });

  if (reponse.ok === false) {
    conteneurProjets.textContent = "Impossible de charger les projets.";
    return;
  }

  const projets = await reponse.json();
  conteneurProjets.innerHTML = "";

  projets.forEach(function (projet) {
    const carte = document.createElement("div");
    carte.className = "project-card";
    carte.innerHTML = `<h3>${projet.title}</h3><p>${projet.description}</p>`;

    carte.addEventListener("click", function () {
      window.location.href = `project.html?id=${projet.id}`;
    });

    conteneurProjets.appendChild(carte);
  });
}

chargerProjets();