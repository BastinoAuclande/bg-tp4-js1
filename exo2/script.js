"use strict";
// --- f1 : Tableau simple d'étudiants ---
// Ici on utilise un tableau (Array) 
function f1() {
    // Déclaration d'un tableau de chaînes de caractères
    const etudiants = ["Etudiant1", "Etudiant2", "Etudiant3"];

    // Ici on utilise une boucle for...of pour parcourir le tableau
    for (const etudiant of etudiants) {
        // Ici on utilise console.log() pour afficher 
        console.log(etudiant);
    }
}

// --- f2 : Objet étudiant ---
// Ici on utilise un objet littéral
function f2() {
    const etudiant = {
        nom: "John",
        prenom: "DOE",
        age: 30
    };

    // Ici on affiche l'objet complet avec console.log()
    // Le navigateur affiche l'objet sous forme {nom: 'John', prenom: 'DOE', age: 30}
    console.log(etudiant);
}

// --- f3 : Tableau d'objets étudiants ---
// Ici on combine tableau et objets
function f3() {
    const etudiants = [
        { nom: "nom1", prenom: "prenom1", age: 21 },
        { nom: "nom2", prenom: "prenom2", age: 22 },
        { nom: "nom3", prenom: "prenom3", age: 23 }
    ];

    // Ici on utilise une boucle for...of
    for (const etudiant of etudiants) {
        // Ici on utilise la concaténation pour formater l'affichage
        console.log(etudiant.nom + "-" + etudiant.prenom + "-" + etudiant.age);
    }
}