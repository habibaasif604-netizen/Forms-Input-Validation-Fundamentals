const form = document.getElementById('regForm');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');
const passError = document.getElementById('passError');
const confirmError = document.getElementById('confirmError');
const successMessage = document.getElementById('successMessage');

form.addEventListener('click', function(e) {
    // Note: Hum yahan 'submit' event par listener lagayenge
});

form.addEventListener('submit', function(e) {
    // Page reload hone se rokein
    e.preventDefault();

    let isValid = true;

    // Purane errors clear karein
    passError.textContent = "";
    confirmError.textContent = "";
    successMessage.textContent = "";

    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    // Validation 1: Password length check (at least 8 chars)
    if (password.length < 8) {
        passError.textContent = "Password must be at least 8 characters long.";
        isValid = false;
    }

    // Validation 2: Passwords match check
    if (password !== confirmPassword) {
        confirmError.textContent = "Passwords do not match.";
        isValid = false;
    }

    // Agar sabhi conditions pass ho jayein
    if (isValid) {
        successMessage.textContent = "Registration successful!";
        form.reset(); // Form clear kar dein
    }
});