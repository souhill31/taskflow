function calculerStatistiques(taches) {
  return {
    total: taches.length,

    aFaire: taches.filter(function (tache) {
      return tache.status === "à faire";
    }).length,

    enCours: taches.filter(function (tache) {
      return tache.status === "en cours";
    }).length,

    terminees: taches.filter(function (tache) {
      return tache.status === "terminée";
    }).length
  };
}

// Permet à Jest d'utiliser cette fonction. Le navigateur ignore ce bloc.
if (typeof module !== "undefined") {
  module.exports = { calculerStatistiques };
}