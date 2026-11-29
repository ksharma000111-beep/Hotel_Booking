const container = document.getElementById("container");

const signupLink = document.getElementById("signupLink");
const loginLink = document.getElementById("loginLink");

const signUpButton = document.getElementById("signUpButton");
const signInButton = document.getElementById("signInButton");

signupLink.addEventListener("click", function(e) {
    e.preventDefault();
    container.classList.add("active");
});

signUpButton.addEventListener("click", function() {
    container.classList.add("active");
});

loginLink.addEventListener("click", function(e) {
    e.preventDefault();
    container.classList.remove("active");
});

signInButton.addEventListener("click", function() {
    container.classList.remove("active");
});


const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", function(e) {

    e.preventDefault();

    const password = document.getElementById("signupPassword").value;
    const confirm = document.getElementById("confirmPassword").value;

    if (password !== confirm) {
        alert("Passwords do not match!");
        return;
    }

    alert("Registration form validated successfully!");

});


const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(e) {

    e.preventDefault();

    alert("Login form submitted! Authentication needs a backend.");

});
