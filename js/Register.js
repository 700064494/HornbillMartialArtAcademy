const registerForm = document.querySelector("#register-form");
const fullname = document.querySelector("#fullname");
const date = document.querySelector("#date");
const male = document.querySelector("#male");
const female = document.querySelector("#female");
const email = document.querySelector("#email");
const phone = document.querySelector("#phone");
const programme = document.querySelector("#programme");
const membership = document.querySelector("#membership");
const password = document.querySelector("#password");
const confirmBox = document.querySelector("#confirm");
const message = document.querySelector("#form-message");

registerForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const errors = [];

    if (fullname.value.trim() === "") {
        errors.push("Please enter your full name.");
    }

    if (date.value === "") {
        errors.push("Please select your date of birth.");
    }

    if (!male.checked && !female.checked) {
        errors.push("Please choose a gender.");
    }

    if (email.value.trim() === "") {
        errors.push("Please enter your email address.");
    } else if (!email.checkValidity()) {
        errors.push("Please enter a valid email address.");
    }

    if (programme.value === "") {
        errors.push("Please select a programme.");
    }

    if (membership.value === "") {
        errors.push("Please select a membership.");
    }

    if (phone.value.trim() === "") {
        errors.push("Please enter your phone number.");
    } else if (!phone.checkValidity()) {
        errors.push("Please enter a valid phone number (9 - 14 characters).")
    }

    if (password.value.length < 8) {
        errors.push("Your password must be at least 8 characters.");
    }

    if (password.value !== confirmBox.value) {
        errors.push("The two passwords do not match.");
    }

    const combinedError = errors.join("\n");
    if (errors.length > 0) {
        message.classList.remove("success");
        message.textContent = combinedError;
    } else {
        message.classList.add("success");
        message.textContent = "Registration successful!";
    }
})
