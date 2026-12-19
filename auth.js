const token = localStorage.getItem("token");

if (token === null) {
  window.location.href = "index.html";
}

const boutonDeconnexion = document.querySelector("#logout");

if (boutonDeconnexion !== null) {
  boutonDeconnexion.addEventListener("click", function (evenement) {
    evenement.preventDefault();
    localStorage.removeItem("token");
    localStorage.removeItem("prenom");
    window.location.href = "index.html";
  });
}