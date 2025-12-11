function checkStrength() {
    const password = document.getElementById("password").value;

    let hasNumber = false;
    let hasSpecial = false;
    const specialChars = "!@#$%^&*";

    
    for (let char of password) {
        if (!isNaN(char)) {
            hasNumber = true;
        }
        if (specialChars.includes(char)) {
            hasSpecial = true;
        }
    }

    let result = "";
    const strengthText = document.getElementById("strength");

    if (password.length >= 8 && hasNumber && hasSpecial) {
        result = "Strong Password ";
        strengthText.style.color = "green";
    }
    else if (password.length >= 8 && (hasNumber || hasSpecial)) {
        result = "Medium Password ";
        strengthText.style.color = "orange";
    }
    else {
        result = "Weak Password ";
        strengthText.style.color = "red";
    }

    strengthText.innerText = result;
}
