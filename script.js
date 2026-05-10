/* GALERÍA  */
/* 1. Busca todas las fotos pequeñas y por cada una haz lo siguiente: */
document.querySelectorAll('.miniaturas img').forEach(img => {
    /*1.1 Espera a que el usuario haga clic en ella, y cuando lo haga: */
    img.addEventListener('click', () => {

/* 2. cambia la foto grande por la que se selecciono, además de su descripción  */
        document.getElementById('foto-principal').src = img.src;
        document.getElementById('foto-principal').alt = img.alt;

        /* Quita la clase "activa" de todas las miniaturas menos la que este seleccionada, es decir, quitarle el borde */
        document.querySelectorAll('.miniaturas img').forEach(m => m.classList.remove('activa'));

        /* Marca la miniatura con borde cuando se le da click (este seleccionada) */
        img.classList.add('activa');
    });
});


/* CALCULADORA  */
function calcular() {
    /* Busca en el html 'res-cantidad' en donde el usuario selecciono la cantidad de prendas, el 1 es el valor minimo */
    document.getElementById('res-cantidad').textContent = parseInt(document.getElementById('cantidad').value) || 1;

    /*Primero busca en el html el id "res-siniva" en donde pondrá el resultado de la operación, a continuación del igual multiplica el valor de la prenda 
    que el cliente selecciono por la cantidad de prendas, añadiendole el simbolo de euro.*/
    document.getElementById('res-siniva').textContent = (parseFloat(document.getElementById('prenda').value) * (parseInt(document.getElementById('cantidad').value) || 1)).toFixed(2) + ' €';

/* Hace lo mismo que arriba lo unico que el resultado final es multiplicado por el IVA */
    document.getElementById('res-total').textContent = (parseFloat(document.getElementById('prenda').value) * (parseInt(document.getElementById('cantidad').value) || 1) * 1.16).toFixed(2) + ' €';
}

/* FORMULARIO */

function enviar(event) {
/* Lo que hace es que al pulsar el botón la pagina no se reinicie */
    event.preventDefault();

    /* Si alguno de los dos campos está vacío, avisa  */
    /*Si, el valor del nombre está en blanco y el valor de el email está en blanco saltara la alerta */
    if (!document.getElementById('nombre').value.trim() || !document.getElementById('email').value.trim()) {
        alert('Por favor, rellena todos los campos.');
        return;
    }

    /* Si todo está correcto, muestra el mensaje de enviado */
    alert('¡Mensaje enviado! Gracias');
}
/*  BOTONES*/

/* Al darle al botón de calcular  precio (lo busca en el html) ejecuta la función calcular (fuction calcular) */
        document.getElementById('btn-calcular').addEventListener('click', calcular);

/* Al darle al botón de enviar (lo busca en el html) se ejecuta la función (fuction enviar)*/ 
        document.getElementById('form-contacto').addEventListener('submit', enviar);

