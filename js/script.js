// Form validation for the registration form.
// There is no backend, so a valid form only shows a confirmation message.

const form = document.getElementById("register-form");
const successMessage = document.getElementById("form-success");

const fields = {
    name: document.getElementById("name"),
    age: document.getElementById("age"),
    gender: document.getElementById("gender"),
    contact: document.getElementById("contact"),
};

// Each rule returns an error message, or "" when the value is valid.
const rules = {
    name(value) {
        if (value.length < 2) return "Please enter your name (at least 2 letters).";
        if (!/^[A-Za-z\s.'-]+$/.test(value)) return "Name can only contain letters.";
        return "";
    },
    age(value) {
        const age = Number(value);
        if (value === "" || !Number.isInteger(age)) return "Please enter your age as a whole number.";
        if (age < 12 || age > 100) return "Age must be between 12 and 100.";
        return "";
    },
    gender(value) {
        return value === "" ? "Please select your gender." : "";
    },
    contact(value) {
        const digits = value.replace(/[\s()+-]/g, "");
        if (!/^\d{10,15}$/.test(digits)) return "Enter a valid phone number (10 to 15 digits).";
        return "";
    },
};

function validateField(key) {
    const input = fields[key];
    const message = rules[key](input.value.trim());
    document.getElementById(key + "-error").textContent = message;
    input.classList.toggle("invalid", message !== "");
    return message === "";
}

// Check a field again when the user leaves it.
Object.keys(fields).forEach((key) => {
    fields[key].addEventListener("blur", () => validateField(key));
});

form.addEventListener("submit", (event) => {
    event.preventDefault();
    successMessage.textContent = "";

    // Validate every field (not just until the first error) so all messages show.
    const results = Object.keys(fields).map(validateField);

    if (results.every(Boolean)) {
        successMessage.textContent = "Thank you, " + fields.name.value.trim() + "! Your registration was received.";
        form.reset();
    }
});
