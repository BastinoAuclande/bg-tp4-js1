"use strict";

// ============================================================
// TP4 - Exercice 1 : Bases du langage JavaScript
// ============================================================

// Déclaration de variables avec let (vu dans le slide sur les variables)
// Types primitifs : string, number (vu dans le slide sur les types de données)
let nom = "John";          // string
let prenom = "Doe";        // string
let age = 30;              // number (entier)
let note = 15;             // number (entier)
let pi = 3.14;             // number (flottant)

// Fonction f1 : affiche le nom
// Déclaration de fonction (vu dans le slide sur les fonctions)
function f1() {
  // console.log() pour l'affichage (vu dans le slide sur la sortie console)
  console.log(nom);
}

// Fonction f2 : affiche le prénom
function f2() {
  console.log(prenom);
}

// Fonction f3 : concatène nom et prénom avec un tiret
// Concaténation de chaînes (vu dans le slide sur les opérateurs)
function f3() {
  console.log(nom + "-" + prenom);
}

// Fonction f4 : affiche l'âge
function f4() {
  console.log(age);
}

// Fonction f5 : affiche la note
function f5() {
  console.log(note);
}

// Fonction f6 : affiche Pi
function f6() {
  console.log(pi);
}