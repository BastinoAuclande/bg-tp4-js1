"use strict";

// ============================================================
// TP4 - Exercice 2 : Tableaux et Objets
// ============================================================

// --- f1 : Tableau de chaînes ---
// Déclaration d'un tableau (vu dans le slide sur les tableaux)
let etudiants = ["Etudiant1", "Etudiant2", "Etudiant3"];

function f1() {
  // Parcours d'un tableau avec une boucle for (vu dans le slide sur les boucles)
  for (let i = 0; i < etudiants.length; i++) {
    // Accès à un élément par son index (vu dans le slide sur les tableaux)
    console.log(etudiants[i]);
  }
}

// --- f2 : Objet étudiant ---
// Déclaration d'un objet littéral (vu dans le slide sur les objets)
let etudiant = {
  nom: "John",
  prenom: "DOE",
  age: 30
};

function f2() {
  // Accès aux propriétés d'un objet (vu dans le slide sur les objets)
  // Affichage de l'objet complet (vu dans le slide sur console.log)
  console.log(etudiant);
}

// --- f3 : Tableau d'objets étudiants ---
// Tableau d'objets (vu dans le slide sur les tableaux et objets)
let etudiantsObjets = [
  { nom: "nom1", prenom: "prenom1", age: 21 },
  { nom: "nom2", prenom: "prenom2", age: 22 },
  { nom: "nom3", prenom: "prenom3", age: 23 }
];

function f3() {
  // Parcours d'un tableau d'objets avec for...of (vu dans le slide sur les boucles)
  for (let e of etudiantsObjets) {
    // Concaténation des propriétés (vu dans le slide sur les opérateurs)
    console.log(e.nom + "-" + e.prenom + "-" + e.age);
  }
}