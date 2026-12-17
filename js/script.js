
// ==========================================
// 1. Récupération du formulaire
// ==========================================

const formulaire = document.getElementById("pet-contact-form");


// ==========================================
// 2. Vérification du nom et prénom
// ==========================================

function verifierNom() {

    const nom = document.getElementById("nom");
    const prenom = document.getElementById("prenom");

    const erreurNom = document.getElementById("erreurNom");
    const erreurPrenom = document.getElementById("erreurPrenom");

    let valide = true;

    // Vérification du nom
    if (!/^[A-Za-zÀ-ÿ\s'-]{3,}$/.test(nom.value.trim())) {

        erreurNom.textContent = "Enter a valid last name (3 characters minimum).";
        nom.style.border = "2px solid red";
        valide = false;

    } else {

        erreurNom.textContent = "";
        nom.style.border = "2px solid green";

    }

    // Vérification du prénom
    if (!/^[A-Za-zÀ-ÿ\s'-]{3,}$/.test(prenom.value.trim())) {

        erreurPrenom.textContent = "Enter a valid first name (3 characters minimum).";
        prenom.style.border = "2px solid red";
        valide = false;

    } else {

        erreurPrenom.textContent = "";
        prenom.style.border = "2px solid green";

    }

    return valide;
}


// ==========================================
// 3. Vérification de l'email
// ==========================================

function verifierEmail() {

    const email = document.getElementById("email");
    const erreur = document.getElementById("erreurEmail");

    const positionArobase = email.value.indexOf("@");
    const positionPoint = email.value.lastIndexOf(".");

    const valide =
        positionArobase > 0 &&
        positionPoint > positionArobase + 1 &&
        positionPoint < email.value.length - 1;

    if (!valide) {

        erreur.textContent = "Enter a valid email address.";
        email.style.border = "2px solid red";

    } else {

        erreur.textContent = "";
        email.style.border = "2px solid green";

    }

    return valide;
}


// ==========================================
// 4. Vérification du téléphone
// ==========================================

function verifierTelephone() {

    const telephone = document.getElementById("telephone");
    const erreur = document.getElementById("erreurTelephone");

    const valide = /^[0-9]{8}$/.test(telephone.value.trim());

    if (!valide) {

        erreur.textContent = "Phone number must contain exactly 8 digits.";
        telephone.style.border = "2px solid red";

    } else {

        erreur.textContent = "";
        telephone.style.border = "2px solid green";

    }

    return valide;
}


// ==========================================
// 5. Vérification de la date de naissance
// ==========================================

function verifierDate() {

    const date = document.getElementById("dateNaissance");
    const erreur = document.getElementById("erreurDate");

    const dateSaisie = date.value
        ? new Date(date.value + "T00:00:00")
        : null;

    const aujourdHui = new Date();
    aujourdHui.setHours(0, 0, 0, 0);

    const valide = dateSaisie !== null && dateSaisie <= aujourdHui;

    if (!valide) {

        erreur.textContent = "Enter a valid date of birth.";
        date.style.border = "2px solid red";

    } else {

        erreur.textContent = "";
        date.style.border = "2px solid green";

    }

    return valide;
}


// ==========================================
// 6. Vérification du genre
// ==========================================

function verifierGenre() {

    const genres = document.getElementsByName("genre");
    const erreur = document.getElementById("erreurGenre");

    let valide = false;

    // Parcourir les boutons radio
    for (let i = 0; i < genres.length; i++) {

        if (genres[i].checked) {
            valide = true;
        }

    }

    if (!valide) {

        erreur.textContent = "Please select your gender.";

    } else {

        erreur.textContent = "";

    }

    return valide;
}


// ==========================================
// 7. Vérification des centres d'intérêt
// ==========================================

function verifierInterets() {

    const interets = document.getElementsByName("interets");
    const erreur = document.getElementById("erreurInterets");

    let valide = false;

    // Parcourir les cases à cocher
    for (let i = 0; i < interets.length; i++) {

        if (interets[i].checked) {
            valide = true;
        }

    }

    if (!valide) {

        erreur.textContent = "Select at least one interest.";

    } else {

        erreur.textContent = "";

    }

    return valide;
}


// ==========================================
// 8. Vérification du message
// ==========================================

function verifierMessage() {

    const message = document.getElementById("message");
    const erreur = document.getElementById("erreurMessage");

    const longueur = message.value.trim().length;

    const valide = longueur >= 10 && longueur <= 300;

    if (!valide) {

        erreur.textContent = "Message must contain between 10 and 300 characters.";
        message.style.border = "2px solid red";

    } else {

        erreur.textContent = "";
        message.style.border = "2px solid green";

    }

    return valide;
}


// ==========================================
// 9. Validation générale du formulaire
// ==========================================

function validerFormulaire(event) {

    event.preventDefault();

    // Le symbole & permet d'exécuter toutes les vérifications
    const valide =
        verifierNom() &
        verifierEmail() &
        verifierTelephone() &
        verifierDate() &
        verifierGenre() &
        verifierInterets() &
        verifierMessage();

    if (valide) {

        afficherDansTableau();
        viderFormulaire();

    }

}


// ==========================================
// 10. Affichage des informations dans le tableau
// ==========================================

function afficherDansTableau() {

    const tableau = document.getElementById("tableResultats");

    // Récupération des boutons radio sélectionnés
    const genres = document.getElementsByName("genre");
    let genreChoisi = "";

    for (let i = 0; i < genres.length; i++) {

        if (genres[i].checked) {
            genreChoisi = genres[i].value;
        }

    }

    // Récupération des centres d'intérêt sélectionnés
    const interets = document.getElementsByName("interets");
    let interetsChoisis = [];

    for (let i = 0; i < interets.length; i++) {

        if (interets[i].checked) {
            interetsChoisis.push(interets[i].value);
        }

    }

    // Récupération des autres informations
    const nom = document.getElementById("nom").value;
    const prenom = document.getElementById("prenom").value;
    const email = document.getElementById("email").value;
    const telephone = document.getElementById("telephone").value;
    const date = document.getElementById("dateNaissance").value;
    const pet = document.getElementById("pet").value;
    const product = document.getElementById("product").value;
    const reason = document.getElementById("reason").value;
    const message = document.getElementById("message").value;

    // Création d'une nouvelle ligne
    const ligne = tableau.insertRow(-1);

    // Ajout des informations dans les cellules
    const informations = [
        nom,
        prenom,
        email,
        telephone,
        date,
        pet,
        product,
        reason,
        genreChoisi,
        interetsChoisis.join(", "),
        message
    ];

    for (let i = 0; i < informations.length; i++) {

        const cellule = ligne.insertCell(-1);
        cellule.textContent = informations[i];

    }

    // Création du bouton Supprimer
    const celluleAction = ligne.insertCell(-1);

    const bouton = document.createElement("button");

    bouton.textContent = "Supprimer";
    bouton.type = "button";

    bouton.addEventListener("click", function () {

        supprimerLigne(ligne);

    });

    celluleAction.appendChild(bouton);

}


// ==========================================
// 11. Suppression d'une ligne
// ==========================================

function supprimerLigne(ligne) {

    const tableau = document.getElementById("tableResultats");

    tableau.deleteRow(ligne.rowIndex);

}


// ==========================================
// 12. Vider le formulaire
// ==========================================

function viderFormulaire() {

    formulaire.reset();

    effacerErreurs();

}


// ==========================================
// 13. Effacer les messages et les bordures
// ==========================================

function effacerErreurs() {

    const champs = [
        "nom",
        "prenom",
        "email",
        "telephone",
        "dateNaissance",
        "message"
    ];

    const erreurs = [
        "erreurNom",
        "erreurPrenom",
        "erreurEmail",
        "erreurTelephone",
        "erreurDate",
        "erreurGenre",
        "erreurInterets",
        "erreurMessage"
    ];

    // Effacer les messages d'erreur
    for (let i = 0; i < erreurs.length; i++) {

        document.getElementById(erreurs[i]).textContent = "";

    }

    // Réinitialiser les bordures
    for (let i = 0; i < champs.length; i++) {

        document.getElementById(champs[i]).style.border = "";

    }

}


// ==========================================
// 14. Gestion des événements
// ==========================================

// Événement submit
formulaire.addEventListener("submit", validerFormulaire);

// Événement reset
formulaire.addEventListener("reset", effacerErreurs);

// Vérification lors de la saisie ou de la sortie du champ
document.getElementById("nom").addEventListener("blur", verifierNom);
document.getElementById("prenom").addEventListener("blur", verifierNom);

document.getElementById("email").addEventListener("blur", verifierEmail);
document.getElementById("telephone").addEventListener("blur", verifierTelephone);
document.getElementById("dateNaissance").addEventListener("blur", verifierDate);
document.getElementById("message").addEventListener("blur", verifierMessage);

// Vérification des boutons radio
const genres = document.getElementsByName("genre");

for (let i = 0; i < genres.length; i++) {

    genres[i].addEventListener("change", verifierGenre);

}

// Vérification des cases à cocher
const interets = document.getElementsByName("interets");

for (let i = 0; i < interets.length; i++) {

    interets[i].addEventListener("change", verifierInterets);

}
