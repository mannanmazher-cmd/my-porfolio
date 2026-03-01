// Dark Mode Toggle
const toggleBtn = document.getElementById("modeToggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// Contact Form Alert
const form = document.getElementById("contactForm");
form.addEventListener("submit", function(e){
  e.preventDefault();
  alert("Message Sent Successfully!");
});