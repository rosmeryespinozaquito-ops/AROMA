function Guardar()
{
    //asignacion de variables
    var nombre = document.getElementById("txtnombre").value;
    var apellido = document.getElementById("txtapellidos").value;
    var correo = document.getElementById("txtcorreo").value;
    var telefono = document.getElementById("txtcelular").value;
    var btnModal = document.getElementById("btnModal");
    var cliente = document.getElementById("txtcliente");
     
    if(nombre == ""){
        alert("Ingrese su nombre");
        return;
    }
    cliente.innerText = nombre;
    btnModal.click();
    //alert("Gracias Por registrarse señor: " + nombre);
}