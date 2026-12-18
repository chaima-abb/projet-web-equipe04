

// Contact Form
const contactForm = document.getElementById("pet-contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Get form values
        const firstName = contactForm.elements["firstname"].value.trim();
        const lastName = contactForm.elements["lastname"].value.trim();
        const email = contactForm.elements["email"].value.trim();
        const phone = contactForm.elements["phone"].value.trim();
        const pet = contactForm.elements["pet"].value;
        const message = contactForm.elements["message"].value.trim();

        // Check required fields
        if (firstName === "" || lastName === "" ||
            email === "" || pet === "" || message === "") {

            alert("Please fill in all required fields.");
            return;
        }

        // Check message length
        if (message.length < 10) {
            alert("Your message must contain at least 10 characters.");
            return;
        }

        // Success message
        alert("Thank you, " + firstName +
              "! Your message has been submitted successfully.");

        // Reset form
        contactForm.reset();

    });

}
