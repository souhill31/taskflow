const URL_API = "https://taskflow-api-eight-drab.vercel.app";
const jeton = localStorage.getItem("token");
const formulaireProjet = document.querySelector("#project-form");
const champNomProjet = document.querySelector("#project-name");
const champDescriptionProjet = document.querySelector("#project-description");
const messageErreurProjet = document.querySelector("#error");

formulaireProjet.addEventListener("submit", async function (evenement) {
  evenement.preventDefault();

  const reponse = await fetch(`${URL_API}/projects`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${jeton}`
    },
    body: JSON.stringify({
      title: champNomProjet.value,
      description: champDescriptionProjet.value
    })
  });

  if (reponse.ok === false) {
    messageErreurProjet.textContent = "Impossible de créer le projet.";
    return;
  }

  window.location.href = "dashboard.html";
});