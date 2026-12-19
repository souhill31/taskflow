const API = "https://taskflow-api-eight-drab.vercel.app";

const formulaire = document.querySelector("#login-form");
const champEmail = document.querySelector("#email");
const champMotDePasse = document.querySelector("#password");
const messageErreur = document.querySelector("#error");

formulaire.addEventListener("submit", async function (evenement) {
  evenement.preventDefault();

  const identifiants = {
    email: champEmail.value.trim(),
    password: champMotDePasse.value
  };

  const reponse = await fetch(`${API}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(identifiants)
  });

  if (reponse.ok === false) {
    messageErreur.textContent = "Email ou mot de passe incorrect";
    return;
  }

  const donnees = await reponse.json();

  localStorage.setItem("token", donnees.accessToken);
  localStorage.setItem("prenom", donnees.user.name);

  window.location.href = "dashboard.html";
});