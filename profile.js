//profile.js - my profile card
const firstName = "Mariami";
const lastName = "Jijiashvili";
let age = 26;
const city = "Tbilisi";
let isStudent = true;
let workPlace = "IsBank Georgia";
let doneSessions = 1;
doneSessions = doneSessions + 1;

console.log(typeof firstName);
console.log(typeof age);
console.log(typeof isStudent);

//profile card

console.log(`My name is ${firstName} ${lastName}. I am ${age} years old. 
    I live in ${city} and work at ${workPlace}. I am a student: ${isStudent}. 
    I have completed ${doneSessions} sessions.`);