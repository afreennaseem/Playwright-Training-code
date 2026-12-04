// User-entered credentials
let enteredUsername = "Priyanka";
let enteredPassword = "Nigade";

// Predefined correct credentials
const correctUsername = "admin@email.com";
const correctPassword = "admin@123";

// Validate login credentials
if (enteredUsername === correctUsername &&
    enteredPassword === correctPassword) {
    console.log("Login Successful");
} else {
    console.log("Invalid credentials");
}