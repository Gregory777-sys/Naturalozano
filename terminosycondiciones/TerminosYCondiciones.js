document.querySelector("#terminos").addEventListener("click", terminosyCondiciones);
document.querySelector("#aceptarTerminos").addEventListener("click", terminosyCondiciones);

function terminosyCondiciones () {

    if (terminos.checked) {
        alert("terminos y condiciones aceptado");
    } else {
        alert("terminos y condiciones no aceptado")
    }

}