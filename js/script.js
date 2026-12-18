
const form = document.getElementById("formContact");

// Display error or success
function afficherErreur(id, message) {
    document.getElementById(id).textContent = message;
}

function colorerChamp(id, valide) {
    const champ = document.getElementById(id);

    champ.style.border = valide
        ? "2px solid green"
        : "2px solid red";
}

// 1. Verify Last Name and First Name
function verifierNom() {

    const nom = document.getElementById("nom").value.trim();
    const prenom = document.getElementById("prenom").value.trim();

    const nomValide = /^[A-Za-zÀ-ÿ\s'-]+$/.test(nom);
    const prenomValide = /^[A-Za-zÀ-ÿ\s'-]+$/.test(prenom);

    afficherErreur("erreurNom",
        nom === "" ? "Last name is required."
        : !nomValide ? "Invalid last name." : "");

    afficherErreur("erreurPrenom",
        prenom === "" ? "First name is required."
        : !prenomValide ? "Invalid first name." : "");

    colorerChamp("nom", nomValide && nom !== "");
    colorerChamp("prenom", prenomValide && prenom !== "");

    return nomValide && prenomValide &&
           nom !== "" && prenom !== "";
}

// 2. Verify Email
function verifierEmail() {

    const email = document.getElementById("email").value.trim();

    const emailValide = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    afficherErreur("erreurEmail",
        email === "" ? "Email is required."
        : !emailValide ? "Invalid email address." : "");

    colorerChamp("email", emailValide);

    return emailValide;
}

// 3. Verify Phone Number
function verifierTelephone() {

    const telephone = document.getElementById("telephone").value.trim();

    const telephoneValide = /^(?:\+216)?\d{8}$/.test(
        telephone.replace(/\s/g, "")
    );

    afficherErreur("erreurTelephone",
        telephone === "" ? "Phone number is required."
        : !telephoneValide ? "Enter a valid phone number." : "");

    colorerChamp("telephone", telephoneValide);

    return telephoneValide;
}

// 4. Verify Date of Birth
function verifierDate() {

    const date = document.getElementById("date").value;

    const dateValide = date !== "" &&
        new Date(date) < new Date();

    afficherErreur("erreurDate",
        date === "" ? "Date of birth is required."
        : !dateValide ? "Invalid date of birth." : "");

    colorerChamp("date", dateValide);

    return dateValide;
}

// 5. Verify Gender
function verifierGenre() {

    const genre = document.querySelector(
        'input[name="genre"]:checked'
    );

    const valide = genre !== null;

    afficherErreur("erreurGenre",
        valide ? "" : "Please select your gender.");

    return valide;
}

// 6. Verify Interests
function verifierInterets() {

    const interets = document.querySelectorAll(
        'input[name="interets"]:checked'
    );

    const valide = interets.length > 0;

    afficherErreur("erreurInterets",
        valide ? "" : "Please select at least one interest.");

    return valide;
}

// 7. Verify Message
function verifierMessage() {

    const message = document.getElementById("message").value.trim();

    const valide = message.length >= 10;

    afficherErreur("erreurMessage",
        message === "" ? "Message is required."
        : !valide ? "Message must contain at least 10 characters." : "");

    colorerChamp("message", valide);

    return valide;
}

// 8. Validate Complete Form
function validerFormulaire() {

    const resultat =
        verifierNom() &
        verifierEmail() &
        verifierTelephone() &
        verifierDate() &
        verifierGenre() &
        verifierInterets() &
        verifierMessage();

    return resultat === 1;
}

// 9. Display Information in HTML Table
function afficherDansTableau() {

    const nom = document.getElementById("nom").value.trim();
    const prenom = document.getElementById("prenom").value.trim();
    const email = document.getElementById("email").value.trim();
    const telephone = document.getElementById("telephone").value.trim();
    const date = document.getElementById("date").value;

    const genre = document.querySelector(
        'input[name="genre"]:checked'
    ).value;

    const interets = Array.from(
        document.querySelectorAll('input[name="interets"]:checked')
    ).map(function(item) {
        return item.value;
    }).join(", ");

    const pet = document.getElementById("pet").value;
    const message = document.getElementById("message").value.trim();

    const tableau = document.getElementById("corpsTableau");

    const ligne = document.createElement("tr");

    const informations = [
        nom, prenom, email, telephone,
        date, genre, interets, pet, message
    ];

    informations.forEach(function(info) {

        const cellule = document.createElement("td");

        cellule.textContent = info;

        ligne.appendChild(cellule);

    });

    // Delete button
    const celluleAction = document.createElement("td");

    const bouton = document.createElement("button");

    bouton.textContent = "Delete";

    bouton.type = "button";

    bouton.addEventListener("click", function() {
        supprimerLigne(bouton);
    });

    celluleAction.appendChild(bouton);

    ligne.appendChild(celluleAction);

    tableau.appendChild(ligne);
}

// 10. Clear Form
function viderFormulaire() {

    form.reset();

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

    erreurs.forEach(function(id) {
        afficherErreur(id, "");
    });

    const champs = form.querySelectorAll("input, select, textarea");

    champs.forEach(function(champ) {
        champ.style.border = "";
    });

    document.getElementById("form-message").textContent = "";
}

// 11. Delete a Row
function supprimerLigne(bouton) {

    const ligne = bouton.parentElement.parentElement;

    ligne.remove();

}

// Submit Event
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const message = document.getElementById("form-message");

    message.textContent = "";

    if (validerFormulaire()) {

        afficherDansTableau();

        viderFormulaire();

        message.style.color = "green";

        message.textContent =
            "Your information has been submitted successfully!";

    } else {

        message.style.color = "red";

        message.textContent =
            "Please correct the errors in the form.";

    }

});

// Reset Event
form.addEventListener("reset", function() {

    setTimeout(function() {

        const erreurs = form.querySelectorAll("span");

        erreurs.forEach(function(erreur) {
            erreur.textContent = "";
        });

        const champs = form.querySelectorAll("input, select, textarea");

        champs.forEach(function(champ) {
            champ.style.border = "";
        });

        document.getElementById("form-message").textContent = "";

    }, 0);

});
