
const form = document.getElementById("formContact");
form.addEventListener("submit", validerFormulaire);

// Afficher un message d'erreur sous un champ
function afficherErreur(id, message) {
    document.getElementById(id).textContent = message;
}

// Colorer la bordure du champ (vert si valide, rouge si invalide)
function colorerChamp(id, valide) {
    const champ = document.getElementById(id);
    champ.style.border = valide ? "2px solid green" : "2px solid red";
}

// 1. Vérifier Nom et Prénom (non vides, lettres uniquement, minimum 3 caractères)
function verifierNom() {
    const nom = document.getElementById("nom").value.trim();
    const prenom = document.getElementById("prenom").value.trim();

    const regexLettres = /^[A-Za-zÀ-ÿ\s'-]+$/;
    const nomValide = regexLettres.test(nom) && nom.length >= 3;
    const prenomValide = regexLettres.test(prenom) && prenom.length >= 3;

    afficherErreur("erreurNom",
        nom === "" ? "Last name is required."
        : !nomValide ? "Last name must contain at least 3 letters." : "");

    afficherErreur("erreurPrenom",
        prenom === "" ? "First name is required."
        : !prenomValide ? "First name must contain at least 3 letters." : "");

    colorerChamp("nom", nomValide);
    colorerChamp("prenom", prenomValide);

    return nomValide && prenomValide;
}

// 2. Vérifier Email (contient @ et un point après)
function verifierEmail() {
    const email = document.getElementById("email").value.trim();
    const emailValide = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    afficherErreur("erreurEmail",
        email === "" ? "Email is required."
        : !emailValide ? "Invalid email address (example@site.com)." : "");

    colorerChamp("email", emailValide);
    return emailValide;
}

// 3. Vérifier Téléphone (exactement 8 chiffres)
function verifierTelephone() {
    const telephone = document.getElementById("telephone").value.trim();
    const telephoneValide = /^\d{8}$/.test(telephone);

    afficherErreur("erreurTelephone",
        telephone === "" ? "Phone number is required."
        : !telephoneValide ? "Phone number must be exactly 8 digits." : "");

    colorerChamp("telephone", telephoneValide);
    return telephoneValide;
}

// 4. Vérifier Date de naissance (remplie et non située dans le futur)
function verifierDate() {
    const date = document.getElementById("date").value;
    const aujourdhui = new Date();
    const dateSaisie = new Date(date);

    const dateValide = date !== "" && dateSaisie < aujourdhui;

    afficherErreur("erreurDate",
        date === "" ? "Date of birth is required."
        : !dateValide ? "Date of birth cannot be in the future." : "");

    colorerChamp("date", dateValide);
    return dateValide;
}

// 5. Vérifier Genre (getElementsByName + boucle for)
function verifierGenre() {
    const choix = document.getElementsByName("genre");
    let coche = false;

    for (let i = 0; i < choix.length; i++) {
        if (choix[i].checked) {
            coche = true;
            break;
        }
    }

    afficherErreur("erreurGenre", coche ? "" : "Please select your gender.");
    return coche;
}

// 6. Vérifier Centres d'intérêt (getElementsByName + boucle for)
function verifierInterets() {
    const choix = document.getElementsByName("interets");
    let coche = false;

    for (let i = 0; i < choix.length; i++) {
        if (choix[i].checked) {
            coche = true;
            break;
        }
    }

    afficherErreur("erreurInterets", coche ? "" : "Please select at least one interest.");
    return coche;
}

// 7. Vérifier Message (entre 10 et 300 caractères)
function verifierMessage() {
    const message = document.getElementById("message").value.trim();
    const valide = message.length >= 10 && message.length <= 300;

    afficherErreur("erreurMessage",
        message === "" ? "Message is required."
        : !valide ? "Message must be between 10 and 300 characters." : "");

    colorerChamp("message", valide);
    return valide;
}

// 8. Valider le formulaire complet
function validerFormulaire(event) {
    event.preventDefault();

    const msgGlobal = document.getElementById("form-message");
    msgGlobal.textContent = "";

    // Utilisation de & pour exécuter toutes les vérifications simultanément
    const ok = verifierNom() &
               verifierEmail() &
               verifierTelephone() &
               verifierDate() &
               verifierGenre() &
               verifierInterets() &
               verifierMessage();

    if (ok) {
        afficherDansTableau();
        viderFormulaire();
        msgGlobal.style.color = "green";
        msgGlobal.textContent = "Your information has been submitted successfully!";
    } else {
        msgGlobal.style.color = "red";
        msgGlobal.textContent = "Please correct the errors in the form.";
    }
}

// 9. Afficher les données validées dans le tableau HTML
function afficherDansTableau() {
    const tableau = document.getElementById("corpsTableau");
    const ligne = tableau.insertRow(-1);

    // Récupérer le genre sélectionné
    const radiosGenre = document.getElementsByName("genre");
    let genreVal = "";
    for (let i = 0; i < radiosGenre.length; i++) {
        if (radiosGenre[i].checked) {
            genreVal = radiosGenre[i].value;
            break;
        }
    }

    // Récupérer les centres d'intérêt cochés
    const casesInterets = document.getElementsByName("interets");
    let listeInterets = [];
    for (let i = 0; i < casesInterets.length; i++) {
        if (casesInterets[i].checked) {
            listeInterets.push(casesInterets[i].value);
        }
    }

    // Insertion des cellules une par une
    ligne.insertCell(0).textContent = document.getElementById("nom").value.trim();
    ligne.insertCell(1).textContent = document.getElementById("prenom").value.trim();
    ligne.insertCell(2).textContent = document.getElementById("email").value.trim();
    ligne.insertCell(3).textContent = document.getElementById("telephone").value.trim();
    ligne.insertCell(4).textContent = document.getElementById("date").value;
    ligne.insertCell(5).textContent = genreVal;
    ligne.insertCell(6).textContent = listeInterets.join(", ");
    ligne.insertCell(7).textContent = document.getElementById("pet").value;
    ligne.insertCell(8).textContent = document.getElementById("message").value.trim();

    // Bouton Supprimer
    const celluleAction = ligne.insertCell(9);
    const bouton = document.createElement("button");
    bouton.textContent = "Delete";
    bouton.type = "button";
    bouton.addEventListener("click", function () {
        supprimerLigne(bouton);
    });
    celluleAction.appendChild(bouton);
}

// 10. Remettre le formulaire à zéro et effacer les messages/bordures
function viderFormulaire() {
    form.reset();

    const erreurs = [
        "erreurNom", "erreurPrenom", "erreurEmail", "erreurTelephone",
        "erreurDate", "erreurGenre", "erreurInterets", "erreurMessage"
    ];
    for (let i = 0; i < erreurs.length; i++) {
        afficherErreur(erreurs[i], "");
    }

    const champs = ["nom", "prenom", "email", "telephone", "date", "pet", "message"];
    for (let i = 0; i < champs.length; i++) {
        document.getElementById(champs[i]).style.border = "";
    }
}

// 11. Supprimer une ligne du tableau
function supprimerLigne(bouton) {
    const ligne = bouton.parentElement.parentElement;
    ligne.remove();
}

// Événement Reset (bouton Clear Form)
form.addEventListener("reset", function () {
    setTimeout(function () {
        const erreurs = [
            "erreurNom", "erreurPrenom", "erreurEmail", "erreurTelephone",
            "erreurDate", "erreurGenre", "erreurInterets", "erreurMessage"
        ];
        for (let i = 0; i < erreurs.length; i++) {
            afficherErreur(erreurs[i], "");
        }

        const champs = ["nom", "prenom", "email", "telephone", "date", "pet", "message"];
        for (let i = 0; i < champs.length; i++) {
            document.getElementById(champs[i]).style.border = "";
        }

        document.getElementById("form-message").textContent = "";
    }, 0);
});
