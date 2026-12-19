const API = "https://taskflow-api-eight-drab.vercel.app";

const formulaire = document.querySelector("#register-form");
const champNom = document.querySelector("#name");
const champEmail = document.querySelector("#email");
const champMotDePasse = document.querySelector("#password");
const messageErreur = document.querySelector("#error");

formulaire.addEventListener("submit", async function (evenement) {
  evenement.preventDefault();

  const nouvelUtilisateur = {
    name: champNom.value.trim(),
    email: champEmail.value.trim(),
    password: champMotDePasse.value
  };

  const reponse = await fetch(`${API}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(nouvelUtilisateur)
  });

  if (reponse.ok === false) {
    messageErreur.textContent = "Cet email est déjà utilisé";
    return;
  }

  const donnees = await reponse.json();

  localStorage.setItem("token", donnees.accessToken);
  localStorage.setItem("prenom", donnees.user.name);

  window.location.href = "dashboard.html";
});