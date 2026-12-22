const passwordDisplay = document.getElementById("password-display");
const lengthInput = document.getElementById("length");
const generateBtn = document.getElementById("generate-btn");

const allCharacters = "abcdefhijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890!@#$%^&*"

function generatePassword(){
    const passwordLength = Number(lengthInput.value);
    let password="";
    for (let i = 0; i < passwordLength; i++){
        const randomIndex = Math.floor(Math.random() * allCharacters.length);
        password = password + allCharacters[randomIndex];

    }
    passwordDisplay.value=password;}
generateBtn.addEventListener("click",generatePassword);


