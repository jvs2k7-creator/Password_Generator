
const form = document.getElementById("passwordForm");

const lengthInput = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");

const passwordInput = document.getElementById("password");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");

const message = document.getElementById("message");
const strengthText = document.getElementById("strengthText");
const strengthBar = document.getElementById("strengthBar");


// Update password length display
lengthInput.addEventListener("input", function () {
    lengthValue.textContent = lengthInput.value;
});


// Generate password when form is submitted
form.addEventListener("submit", async function (event) {

    event.preventDefault();

    message.textContent = "";
    passwordInput.value = "";

    const settings = {
        length: Number(lengthInput.value),
        uppercase: document.getElementById("uppercase").checked,
        lowercase: document.getElementById("lowercase").checked,
        numbers: document.getElementById("numbers").checked,
        symbols: document.getElementById("symbols").checked
    };

    const selectedCount = [
        settings.uppercase,
        settings.lowercase,
        settings.numbers,
        settings.symbols
    ].filter(Boolean).length;

    if (selectedCount === 0) {
        message.textContent = "Select at least one character type.";
        return;
    }

    if (settings.length < selectedCount) {
        message.textContent =
            "Password length must be at least the number of selected character types.";
        return;
    }

    generateBtn.disabled = true;
    generateBtn.textContent = "Generating...";

    try {

        const response = await fetch("/api/generate", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(settings)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Something went wrong.");
        }

        passwordInput.value = result.password;

        updateStrength(settings);

        message.textContent = "Password generated successfully!";

    } catch (error) {

        message.textContent = error.message;
        strengthText.textContent = "Not generated";
        strengthBar.style.width = "0%";

    } finally {

        generateBtn.disabled = false;
        generateBtn.textContent = "Generate Password";

    }

});


// Estimate password strength from its settings
function updateStrength(settings) {

    let score = 0;

    if (settings.length >= 8) score++;
    if (settings.length >= 12) score++;
    if (settings.length >= 16) score++;

    const selectedGroups = [
        settings.uppercase,
        settings.lowercase,
        settings.numbers,
        settings.symbols
    ].filter(Boolean).length;

    if (selectedGroups >= 2) score++;
    if (selectedGroups >= 3) score++;
    if (selectedGroups === 4) score++;

    let label;
    let percentage;

    if (score <= 2) {
        label = "Weak";
        percentage = 25;
    } else if (score <= 4) {
        label = "Moderate";
        percentage = 50;
    } else if (score <= 5) {
        label = "Strong";
        percentage = 75;
    } else {
        label = "Very Strong";
        percentage = 100;
    }

    strengthText.textContent = label;
    strengthBar.style.width = percentage + "%";
}


// Copy password to clipboard
copyBtn.addEventListener("click", async function () {

    const password = passwordInput.value;

    if (!password) {
        message.textContent = "Generate a password first.";
        return;
    }

    try {

        await navigator.clipboard.writeText(password);

        message.textContent = "Password copied successfully!";

    } catch (error) {

        message.textContent =
            "Could not copy automatically. Please select and copy the password.";

    }

});
