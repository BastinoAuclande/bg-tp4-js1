"use strict";

// f1 : affiche le nom "John"
// On utilise une fonction sans paramètre
function f1() {
    // Ici on utilise console.log() pour afficher
    console.log("John");
}

// f2 : affiche le prénom "Doe"
function f2() {
    console.log("Doe");
}

// f3 : affiche "John-Doe" (concaténation de chaînes)
// Ici on utilise la concaténation avec l'opérateur +
function f3() {
    const nom = "John";
    const prenom = "Doe";
    console.log(nom + "-" + prenom);
}

// f4 : affiche l'âge 30 (type number)
// Ici on utilise une variable de type number
function f4() {
    const age = 30;
    console.log(age);
}

// f5 : affiche la note 15 (type number)
function f5() {
    const note = 15;
    console.log(note);
}

// f6 : affiche la valeur de Pi 3.14 (type float/number)
function f6() {
    const pi = 3.14;
    console.log(pi);
}