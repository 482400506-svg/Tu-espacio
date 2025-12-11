function iniciarSesion() {

    const usuario = document.getElementById("usuario").value;
    const password = document.getElementById("password").value;

    if (usuario !== "" && password !== "") {

        document.getElementById("login").style.display = "none";
        document.getElementById("inicio").style.display = "block";

        document.getElementById("mensaje").innerText =
            "Bienvenido a tu espacio, " + usuario;

    } else {
        alert("Por favor ingresa usuario y contraseña");
    }

}

function cerrarSesion(){
    document.getElementById("login").style.display = "block";
    document.getElementById("inicio").style.display = "none";

    document.getElementById("usuario").value="Richi";
    document.getElementById("password").value="123456";
}

