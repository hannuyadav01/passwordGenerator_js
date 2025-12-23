
function generatePswd(length ,includeLowerCase, includeUpperCase, includeNumbers , includeSymbols){
    const lowercasechars  = "abcdefghijklmnopqrstuvwxyz";
    const uppercasechars  = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const nummberchars = "0123456789";
    const symbolchars = "~!@#$%^&*()_+-=";

    let allowed  = "";
    let password = "";
    allowed+=includeLowerCase?lowercasechars:"";
    allowed+=includeUpperCase?uppercasechars:"";
    allowed+=includeNumbers?nummberchars:"";
    allowed+=includeSymbols?symbolchars:"";

    if(length <= 0){
        return `(password length must be atleast 1)`;
    }
    if(allowed.length === 0){
        return `(Atleast one the characters needs to be selected)`;
    }

    for(let i =0;i<length;i++){
        const randomIndex = Math.floor(Math.random() * allowed.length);
        password+=allowed[randomIndex];
    }
    return password;
}

function generatePasswordHandler() {
const pswdLength = document.getElementById("lengthpswd").value;
const includeLowerCase =  document.getElementById("lowerCase").checked;
const includeUpperCase =  document.getElementById("upperCase").checked;
const includeNumbers =  document.getElementById("number").checked;
const includeSymbols =  document.getElementById("symbol").checked;
const para = document.getElementById("para");

const password = generatePswd(pswdLength , includeLowerCase , includeUpperCase , includeNumbers , includeSymbols );
para.textContent = `Password : ${password} `;

}

