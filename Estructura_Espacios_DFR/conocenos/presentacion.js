// =====================================
// ELEMENTOS DE LA PÁGINA
// =====================================

const diapositiva =
    document.getElementById("diapositiva");

const anterior =
    document.getElementById("anterior");

const siguiente =
    document.getElementById("siguiente");

const contador =
    document.getElementById("contador");


// =====================================
// CONFIGURACIÓN
// =====================================

// Tenemos 16 imágenes

const totalImagenes = 16;


// Empezamos en la imagen 1

let imagenActual = 1;


// =====================================
// FUNCIÓN PARA MOSTRAR UNA IMAGEN
// =====================================

function mostrarImagen(numero) {

    imagenActual = numero;


    // ---------------------------------
    // CAMBIAR IMAGEN
    // ---------------------------------

    diapositiva.src =
        `img/${imagenActual}.jpg`;


    diapositiva.alt =
        `Diapositiva ${imagenActual}`;


    // ---------------------------------
    // FLECHA IZQUIERDA
    // ---------------------------------

    /*
       Si estamos en la imagen 1:

       NO aparece <

       Si estamos en cualquier otra:

       aparece <
    */

    if (imagenActual === 1) {

        anterior.hidden = true;

    } else {

        anterior.hidden = false;

    }


    // ---------------------------------
    // FLECHA DERECHA
    // ---------------------------------

    /*
       Si estamos en la imagen 16:

       NO aparece >

       Si estamos antes de la 16:

       aparece >
    */

    if (imagenActual === totalImagenes) {

        siguiente.hidden = true;

    } else {

        siguiente.hidden = false;

    }


    // ---------------------------------
    // ACTUALIZAR CONTADOR
    // ---------------------------------

    contador.textContent =
        `${imagenActual} / ${totalImagenes}`;

}


// =====================================
// BOTÓN >
// SIGUIENTE
// =====================================

siguiente.addEventListener(
    "click",
    function () {

        if (imagenActual < totalImagenes) {

            mostrarImagen(
                imagenActual + 1
            );

        }

    }
);


// =====================================
// BOTÓN <
// ANTERIOR
// =====================================

anterior.addEventListener(
    "click",
    function () {

        if (imagenActual > 1) {

            mostrarImagen(
                imagenActual - 1
            );

        }

    }
);


// =====================================
// CONTROL CON EL TECLADO
// =====================================

document.addEventListener(
    "keydown",
    function (evento) {


        // --------------------------------
        // FLECHA DERECHA →
        // --------------------------------

        if (
            evento.key === "ArrowRight" &&
            imagenActual < totalImagenes
        ) {

            mostrarImagen(
                imagenActual + 1
            );

        }


        // --------------------------------
        // FLECHA IZQUIERDA ←
        // --------------------------------

        if (
            evento.key === "ArrowLeft" &&
            imagenActual > 1
        ) {

            mostrarImagen(
                imagenActual - 1
            );

        }

    }
);


// =====================================
// INICIAR PRESENTACIÓN
// =====================================

mostrarImagen(1);