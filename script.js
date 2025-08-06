// Button Text Change
document.getElementById("changeTextBtn").addEventListener("click", function () {
  const text = document.getElementById("dynamicText");
  text.textContent = "🎉 You clicked the button!";
});

// Form Submission Handling
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault(); // form submit hone se page reload na ho
  const name = document.getElementById("name").value;
  document.getElementById("formResponse").textContent = `Thank you, ${name}! Your message has been received. 😊`;
});
