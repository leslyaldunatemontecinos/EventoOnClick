// 1.Cambio de iniciar a cerrar sesion//

function cambiarSesion(elemento) {
    console.log("Se hizo click en el boton de sesion");

    //verificamos el texto actual para hacer el cambio
    if (elemento.innerText === "Iniciar sesión") {
        elemento.innerText = "Cerrar sesion";
        console.log("Estado cambiado a: Cerrar sesion");
    } else {
        elemento.innerText = "Iniciar sesion";
        console.log("Estado cambiado a Iniciar sesion");
    }
}

//2.Eliminar el boton al hacer click//

function desaparecer(elemento) {
    console.log("Eliminando el boton 'Agregar definicion' del DOM...");
    elemento.remove();
}

//3y 4. Alerta personalizada y aumento de contador//

function alertaLike(elemento, mascota) {
    console.log("Evento Like disparado para:" + mascota);
    alert(mascota + " was Liked");


    let spanNumero = elemento.querySelector("span");
    
    let cantidadActual = parseInt(spanNumero.innerText);

    let nuevoTotal = cantidadActual + 1;

    //Log para ver el calculo matematico
    console.log("El nuevo total de likes para " + mascota + " es: " + nuevoTotal);
}