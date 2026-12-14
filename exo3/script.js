"use strict";

// ============================================================
// TP4 - Exercice 3 : Fonctions et délibération
// ============================================================

// Données des étudiants : (matricule, nom, prénom, moyenne, ...)
// Tableau d'objets (vu dans le slide sur les tableaux et objets)
let students = [
  { id: 1000, nom: "JOHN", prenom: "DOE", note: 14, semestre: 5 },
  { id: 2000, nom: "BOB", prenom: "CARLTON", note: 7, semestre: 1 },
  { id: 3000, nom: "RAYNE", prenom: "SMITH", note: 13, semestre: 3 }
];

// --- Fonction B ---
// Prend un paramètre de type float (number) et retourne un booléen
// (vu dans le slide sur les fonctions et les types de retour)
function B(moyenne) {
  // Structure conditionnelle if/else (vu dans le slide sur les conditions)
  if (moyenne >= 10) {
    return true;   // Admis
  } else {
    return false;  // Ajourné
  }
}

// --- Fonction A ---
// Appelle B pour chaque étudiant et affiche le résultat
function A() {
  // Boucle for...of pour parcourir le tableau (vu dans le slide sur les boucles)
  for (let s of students) {
    // Appel de la fonction B avec la note de l'étudiant
    let admis = B(s.note);

    // Opérateur ternaire (vu dans le slide sur les conditions)
    let statut = admis ? "ADMIS" : "AJOURNÉ";

    // Affichage du résultat (vu dans le slide sur console.log)
    console.log(s.id + ": " + statut);
  }
}