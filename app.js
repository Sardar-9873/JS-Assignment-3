alert("Enter this email: sahal.shehzad@gmail.com or Enter this email: sahal@gmail.com");

const userEmail = "sahal.shehzad@gmail.com";
const userEmail1 = "sahal@gmail.com";
let userEnteredEmail = prompt("Enter your email");
userEnteredEmail = userEnteredEmail.toLowerCase();

if (userEnteredEmail === userEmail) {
    const nameStartIndex = userEnteredEmail.indexOf(".");
    userEnteredEmail = userEnteredEmail.slice(0, nameStartIndex);

    let firstLetter = userEnteredEmail[0];
    let otherLetters = userEnteredEmail.slice(1);

    firstLetter = firstLetter.toUpperCase();
    otherLetters = otherLetters.toLowerCase();

    userEnteredEmail = firstLetter + otherLetters;
    alert("Hi " + userEnteredEmail);
} else if (userEnteredEmail === userEmail1) {
    const emailStartIndex = userEnteredEmail.indexOf("@");
    userEnteredEmail = userEnteredEmail.slice(0, emailStartIndex);

    let firstLetter = userEnteredEmail[0];
    let otherLetters = userEnteredEmail.slice(1);

    firstLetter = firstLetter.toUpperCase();
    otherLetters = otherLetters.toLowerCase();

    userEnteredEmail = firstLetter + otherLetters;
    alert("Hi " + userEnteredEmail);
} else {
    alert("Email Not Found!!!");
}