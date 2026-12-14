"use strict";

// ============================================================
// EXERCICE 2 : Tableaux, objets et tableaux d'objets
// ============================================================

// --- f1 : Tableau simple d'étudiants ---
// Ici on utilise un tableau (Array) (vu dans le slide 25)
function f1() {
    // Déclaration d'un tableau de chaînes de caractères
    const etudiants = ["Etudiant1", "Etudiant2", "Etudiant3"];

    // Ici on utilise une boucle for...of pour parcourir le tableau (vu dans le slide 45)
    for (const etudiant of etudiants) {
        // Ici on utilise console.log() pour afficher (vu dans le slide 15)
        console.log(etudiant);
    }
}

// --- f2 : Objet étudiant ---
// Ici on utilise un objet littéral (vu dans le slide 30)
function f2() {
    const etudiant = {
        nom: "John",
        prenom: "DOE",
        age: 30
    };

    // Ici on affiche l'objet complet avec console.log() (vu dans le slide 15)
    // Le navigateur affiche l'objet sous forme {nom: 'John', prenom: 'DOE', age: 30}
    console.log(etudiant);
}

// --- f3 : Tableau d'objets étudiants ---
// Ici on combine tableau et objets (vu dans les slides 25 et 30)
function f3() {
    const etudiants = [
        { nom: "nom1", prenom: "prenom1", age: 21 },
        { nom: "nom2", prenom: "prenom2", age: 22 },
        { nom: "nom3", prenom: "prenom3", age: 23 }
    ];

    // Ici on utilise une boucle for...of (vu dans le slide 45)
    for (const etudiant of etudiants) {
        // Ici on utilise la concaténation pour formater l'affichage (vu dans le slide 18)
        console.log(etudiant.nom + "-" + etudiant.prenom + "-" + etudiant.age);
    }
}