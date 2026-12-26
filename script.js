document.getElementById("contactForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("name").value;

        document.getElementById("response").innerHTML =
            "Thank you, " + name + "! Your message was received.";

        document.getElementById("contactForm").reset();
    });