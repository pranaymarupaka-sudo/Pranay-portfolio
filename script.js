// Display a welcome message
console.log("Welcome to Pranay's Portfolio!");

// Highlight navigation when clicked
const navLinks = document.querySelectorAll(".navbar ul li a");

navLinks.forEach(link => {
    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});

// Welcome message on page load
window.addEventListener("load", function () {
    console.log("Portfolio loaded successfully!");
});

// EmailJS - Contact Form
emailjs.init("g1K8sCLh95D-OGJPZ");

document.getElementById("contact-form").addEventListener("submit", function(e) {
  e.preventDefault();

  const btnText = document.getElementById("btn-text");
  const status = document.getElementById("form-status");
  btnText.innerText = "Sending...";
  status.innerText = "";

  emailjs.send("service_5n0zszz", "template_b3dmhin", {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    subject: document.getElementById("subject").value,
    message: document.getElementById("message").value,
    title: document.getElementById("subject").value,
    time: new Date().toLocaleString()
  }).then(function() {
    status.innerText = "Message sent successfully ✅";
    status.style.color = "green";
    btnText.innerText = "Send Message ↗";
    document.getElementById("contact-form").reset();
  }, function(error) {
    status.innerText = "Failed to send ❌ Try again";
    status.style.color = "red";
    btnText.innerText = "Send Message ↗";
    console.log(error);
  });
});