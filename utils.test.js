const { calculerStatistiques } = require("./utils");

test("compte correctement un mélange de statuts", () => {
  const taches = [
    { status: "à faire" },
    { status: "en cours" },
    { status: "en cours" },
    { status: "terminée" }
  ];

  const stats = calculerStatistiques(taches);

  expect(stats.total).toBe(4);
  expect(stats.aFaire).toBe(1);
  expect(stats.enCours).toBe(2);
  expect(stats.terminees).toBe(1);
});

test("renvoie des zéros quand il n'y a aucune tâche", () => {
  const stats = calculerStatistiques([]);

  expect(stats.total).toBe(0);
  expect(stats.aFaire).toBe(0);
  expect(stats.enCours).toBe(0);
  expect(stats.terminees).toBe(0);
});