const generar = document.getElementById("generar");
const copiar = document.getElementById("copiar");

generar.addEventListener("click", generarPassword);

copiar.addEventListener("click", copiarPassword);


function generarPassword() {

    let longitud = document.getElementById("longitud").value;

    let mayusculas = document.getElementById("mayusculas").checked;
    let minusculas = document.getElementById("minusculas").checked;
    let numeros = document.getElementById("numeros").checked;
    let simbolos = document.getElementById("simbolos").checked;

    let caracteres = "";

    if (mayusculas) {
        caracteres += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    }

    if (minusculas) {
        caracteres += "abcdefghijklmnopqrstuvwxyz";
    }

    if (numeros) {
        caracteres += "0123456789";
    }

    if (simbolos) {
        caracteres += "!@#$%&*?";
    }

    if (caracteres.length == 0) {
        alert("Selecciona al menos una opción.");
        return;
    }

    let password = "";

    for (let i = 0; i < longitud; i++) {

        let posicion = Math.floor(Math.random() * caracteres.length);

        password += caracteres[posicion];
    }

    document.getElementById("password").value = password;
}


function copiarPassword() {

    let password = document.getElementById("password").value;

    if (password == "") {
        alert("Primero genera una contraseña.");
        return;
    }

    navigator.clipboard.writeText(password);

    alert("Contraseña copiada.");
}