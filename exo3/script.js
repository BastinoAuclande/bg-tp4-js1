"use strict";
// --- Fonction B : vérifie si un étudiant est admis ---
// Ici on utilise une fonction avec paramètre et valeur de retour
// Ici on utilise une structure conditionnelle if/else
function B(note) {
    // Un étudiant est admis si sa note est >= 10
    if (note >= 10) {
        return true;
    } else {
        return false;
    }
}

// --- Fonction A : traite la délibération de tous les étudiants ---
// Ici on utilise un tableau d'objets
function A() {
    // Données Students sous forme de tableau d'objets
    const students = [
        { id: 1000, nom: "JOHN", prenom: "DOE", note: 14, groupe: 5 },
        { id: 2000, nom: "BOB", prenom: "CARLTON", note: 7, groupe: 1 },
        { id: 3000, nom: "RAYNE", prenom: "SMITH", note: 13, groupe: 3 }
    ];

    // Ici on utilise une boucle for...of pour parcourir les étudiants 
    for (const etudiant of students) {
        // Appel de la fonction B avec la note de l'étudiant
        // Ici on utilise l'appel de fonction 
        const estAdmis = B(etudiant.note);

        // Ici on utilise une structure conditionnelle
        // et la concaténation pour l'affichage
        if (estAdmis) {
            console.log(etudiant.id + ": ADMIS");
        } else {
            console.log(etudiant.id + ": AJOURNÉ");
        }
    }
}