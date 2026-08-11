// Get current year

document.getElementById("year").textContent =
    new Date().getFullYear();


// Dark / Light Mode

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "☀️";
    } else {
        themeBtn.textContent = "🌙";
    }

});


// Project Details

function showProject(projectName) {

    alert(
        "You selected: " +
        projectName +
        "\n\nProject details can be added here."
    );

}


// Contact Form Validation

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const formMessage = document.getElementById("formMessage");


    // Check name

    if (name.length < 2) {

        formMessage.textContent =
            "Please enter a valid name.";

        return;
    }


    // Check email

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formMessage.textContent =
            "Please enter a valid email.";

        return;
    }


    // Check message

    if (message.length < 10) {

        formMessage.textContent =
            "Message must contain at least 10 characters.";

        return;
    }


    // Success

    formMessage.textContent =
        "Message submitted successfully!";

    contactForm.reset();

});