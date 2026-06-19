const generateBtn = document.getElementById("generateBtn");
const passwordText = document.getElementById("password");

generateBtn.addEventListener("click", () => {
    const length = parseInt(document.getElementById("length").value);

    const uppercase = document.getElementById("uppercase").checked;
    const lowercase = document.getElementById("lowercase").checked;
    const numbers = document.getElementById("numbers").checked;

    let characters = "";

    if (uppercase) {
        characters += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    }

    if (lowercase) {
        characters += "abcdefghijklmnopqrstuvwxyz";
    }

    if (numbers) {
        characters += "0123456789";
    }

    if (characters === "") {
        passwordText.textContent = "Selecciona al menos una opción";
        return;
    }

    let password = "";

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        password += characters[randomIndex];
    }

    passwordText.textContent = password;
});