/* =========================================
   ESPACIO DFR
   SISTEMA PRINCIPAL
========================================= */


/* =========================================
   1. CONFIGURACIÓN
========================================= */

const COLORES = [
    {
        nombre: "Negro",
        codigo: "#171717"
    },
    {
        nombre: "Blanco",
        codigo: "#ffffff"
    },
    {
        nombre: "Rojo",
        codigo: "#c62828"
    },
    {
        nombre: "Azul",
        codigo: "#08649d"
    },
    {
        nombre: "Gris",
        codigo: "#a4a4a4"
    },
    {
        nombre: "Café",
        codigo: "#563a2b"
    },
    {
        nombre: "Beige",
        codigo: "#cdb9a5"
    }
];


const TIPOS = [
    "Moderna",
    "Clásica",
    "Rústica",
    "Premium"
];


/*
    CATÁLOGO DE IMÁGENES

    Las claves se construyen así:

    Tipo-color

    Ejemplo:
    Moderna-gris

    IMPORTANTE:
    Cambia los nombres de archivo para que
    coincidan con tus imágenes reales.

    Si una combinación no tiene imagen,
    puedes dejarla sin registrar.
*/

const IMAGENES = {

    "Moderna-Gris":
        "imagenes/habitaciones/moderna-gris.png",

    "Moderna-Negro":
        "imagenes/habitaciones/moderna-negro.png",

    "Moderna-Blanco":
        "imagenes/habitaciones/moderna-blanco.png",
    
    "Moderna-Azul" :
        "imagenes/habitaciones/moderna-azul.png",
    
    "Moderna-Rojo" :
        "imagenes/habitaciones/moderna-rojo.png",
    
    "Moderna-Beige" :
        "imagenes/habitaciones/moderna-beige.png",
    
    "Moderna-Café" :
        "imagenes/habitaciones/moderna-cafe.png"
    
    

};


/* =========================================
   2. ESTADO DE LA PÁGINA
========================================= */

let colorActual = "Gris";

let tipoActual = "Moderna";

let indiceColor = COLORES.findIndex(
    color => color.nombre === colorActual
);

if (indiceColor < 0) {
    indiceColor = 0;
    colorActual = COLORES[0].nombre;
}


let animandoImagen = false;

let solicitudImagen = 0;

let indiceAnterior = indiceColor;

let temporizadorInercia = null;


/* =========================================
   3. ELEMENTOS HTML
========================================= */

const listaColores =
    document.getElementById("listaColores");

const dialColores =
    document.getElementById("dialColores");

const colorSeleccionado =
    document.getElementById("colorSeleccionado");

const imagenHabitacion =
    document.getElementById("imagenHabitacion");

const imagenSiguiente =
    document.getElementById("imagenSiguiente");

    /* =========================================
   CONTROLES DE ZOOM
========================================= */
///////
/* =========================================
   CONTROLES DE ZOOM Y GESTOS TÁCTILES
========================================= */

const acercarHabitacion =
    document.getElementById("acercarHabitacion");

const alejarHabitacion =
    document.getElementById("alejarHabitacion");

const restablecerZoom =
    document.getElementById("restablecerZoom");

const contenedorHabitacion =
    document.querySelector(".contenedor-habitacion");

let escalaHabitacion = 1;

const ZOOM_MINIMO = 1;
const ZOOM_MAXIMO = 2.5;
const PASO_ZOOM = 0.2;

let desplazamientoZoomX = 0;
let desplazamientoZoomY = 0;

/* Aplicar el zoom sin alterar las animaciones internas */

function aplicarZoom() {

    contenedorHabitacion.style.setProperty(
        "--zoom-escala",
        escalaHabitacion
    );

    contenedorHabitacion.style.setProperty(
        "--zoom-x",
        `${desplazamientoZoomX}px`
    );

    contenedorHabitacion.style.setProperty(
        "--zoom-y",
        `${desplazamientoZoomY}px`
    );

}

/* Restablecer el tamaño y la posición */

function restablecerTamanoHabitacion() {

    escalaHabitacion = 1;

    desplazamientoZoomX = 0;

    desplazamientoZoomY = 0;

    aplicarZoom();

}

/* Botón de acercar: computador */

if (acercarHabitacion) {

    acercarHabitacion.addEventListener("click", () => {

        escalaHabitacion = Math.min(
            ZOOM_MAXIMO,
            escalaHabitacion + PASO_ZOOM
        );

        aplicarZoom();

    });

}

/* Botón de alejar: computador */

if (alejarHabitacion) {

    alejarHabitacion.addEventListener("click", () => {

        escalaHabitacion = Math.max(
            ZOOM_MINIMO,
            escalaHabitacion - PASO_ZOOM
        );

        if (escalaHabitacion === 1) {

            desplazamientoZoomX = 0;

            desplazamientoZoomY = 0;

        }

        aplicarZoom();

    });

}

/* Botón de restablecer: computador */

if (restablecerZoom) {

    restablecerZoom.addEventListener(
        "click",
        restablecerTamanoHabitacion
    );

}

/* =========================================
   ZOOM TÁCTIL PARA MÓVILES
========================================= */

let distanciaInicialDedos = 0;
let escalaInicialDedos = 1;

let centroInicialX = 0;
let centroInicialY = 0;

let desplazamientoInicialX = 0;
let desplazamientoInicialY = 0;

let gestoTactilActivo = false;

/* =========================================
   ARRASTRAR LA HABITACIÓN
   PC + INSPECCIÓN DE CHROME
========================================= */

let arrastrandoHabitacion = false;

let inicioMouseX = 0;
let inicioMouseY = 0;

let posicionInicialZoomX = 0;
let posicionInicialZoomY = 0;

let punteroActivo = null;


/* Iniciar el movimiento */

contenedorHabitacion.addEventListener(
    "pointerdown",
    evento => {

        // Solo aceptar el botón principal del mouse.
        if (
            evento.pointerType === "mouse" &&
            evento.button !== 0
        ) {
            return;
        }

        // Evitar iniciar otro arrastre simultáneamente.
        if (arrastrandoHabitacion) {
            return;
        }

        // No iniciar el arrastre mientras se utiliza
        // el gesto táctil de dos dedos.
        if (gestoTactilActivo) {
            return;
        }

        arrastrandoHabitacion = true;

        punteroActivo = evento.pointerId;

        inicioMouseX = evento.clientX;
        inicioMouseY = evento.clientY;

        posicionInicialZoomX = desplazamientoZoomX;
        posicionInicialZoomY = desplazamientoZoomY;

        contenedorHabitacion.style.cursor = "grabbing";

        try {
            contenedorHabitacion.setPointerCapture(
                evento.pointerId
            );
        } catch (error) {
            // El navegador puede no necesitar capturar el puntero.
        }

    }
);


/* Mover la habitación */

contenedorHabitacion.addEventListener(
    "pointermove",
    evento => {

        if (
            !arrastrandoHabitacion ||
            evento.pointerId !== punteroActivo
        ) {
            return;
        }

        desplazamientoZoomX =
            posicionInicialZoomX +
            (evento.clientX - inicioMouseX);

        desplazamientoZoomY =
            posicionInicialZoomY +
            (evento.clientY - inicioMouseY);

        aplicarZoom();

    }
);


/* Finalizar el movimiento */

function terminarArrastreHabitacion(evento) {

    if (
        evento &&
        punteroActivo !== null &&
        evento.pointerId !== punteroActivo
    ) {
        return;
    }

    arrastrandoHabitacion = false;

    punteroActivo = null;

    contenedorHabitacion.style.cursor = "grab";

}


/* Registrar una sola vez cada evento */

contenedorHabitacion.addEventListener(
    "pointerup",
    terminarArrastreHabitacion
);

contenedorHabitacion.addEventListener(
    "pointercancel",
    terminarArrastreHabitacion
);

contenedorHabitacion.addEventListener(
    "lostpointercapture",
    terminarArrastreHabitacion
);

function calcularDistanciaDedos(evento) {

    const dx =
        evento.touches[0].clientX -
        evento.touches[1].clientX;

    const dy =
        evento.touches[0].clientY -
        evento.touches[1].clientY;

    return Math.sqrt(dx * dx + dy * dy);

}

function calcularCentroDedos(evento) {

    return {

        x: (
            evento.touches[0].clientX +
            evento.touches[1].clientX
        ) / 2,

        y: (
            evento.touches[0].clientY +
            evento.touches[1].clientY
        ) / 2

    };

}

/* Inicio del gesto con dos dedos */

contenedorHabitacion.addEventListener(
    "touchstart",
    evento => {

        if (evento.touches.length !== 2) {
            return;
        }

        gestoTactilActivo = true;

        distanciaInicialDedos =
            calcularDistanciaDedos(evento);

        escalaInicialDedos = escalaHabitacion;

        const centro = calcularCentroDedos(evento);

        centroInicialX = centro.x;

        centroInicialY = centro.y;

        desplazamientoInicialX = desplazamientoZoomX;

        desplazamientoInicialY = desplazamientoZoomY;

    },
    { passive: true }
);

/* Ampliar, reducir y desplazar */

contenedorHabitacion.addEventListener(
    "touchmove",
    evento => {

        if (
            !gestoTactilActivo ||
            evento.touches.length !== 2
        ) {
            return;
        }

        evento.preventDefault();

        const distanciaActual =
            calcularDistanciaDedos(evento);

        const centroActual =
            calcularCentroDedos(evento);

        if (distanciaInicialDedos > 0) {

            const proporcion =
                distanciaActual / distanciaInicialDedos;

            escalaHabitacion = Math.min(
                ZOOM_MAXIMO,
                Math.max(
                    ZOOM_MINIMO,
                    escalaInicialDedos * proporcion
                )
            );

        }

        desplazamientoZoomX =
            desplazamientoInicialX +
            (centroActual.x - centroInicialX);

        desplazamientoZoomY =
            desplazamientoInicialY +
            (centroActual.y - centroInicialY);

        /* Centrar cuando el zoom está al mínimo */

        if (escalaHabitacion === 1) {

            desplazamientoZoomX = 0;

            desplazamientoZoomY = 0;

        }

        aplicarZoom();

    },
    { passive: false }
);

/* Finalizar el gesto */

function finalizarGestoTactil(evento) {

    if (evento.touches.length < 2) {

        gestoTactilActivo = false;

        if (escalaHabitacion === 1) {

            desplazamientoZoomX = 0;

            desplazamientoZoomY = 0;

            aplicarZoom();

        }

    }

}

contenedorHabitacion.addEventListener(
    "touchend",
    finalizarGestoTactil
);

contenedorHabitacion.addEventListener(
    "touchcancel",
    finalizarGestoTactil
);

const textoTipo =
    document.getElementById("textoTipo");

const abrirTipos =
    document.getElementById("abrirTipos");

const listaTipos =
    document.getElementById("listaTipos");

const flechaTipo =
    document.getElementById("flechaTipo");

const avisoImagen =
    document.getElementById("avisoImagen");

const abrirMenu =
    document.getElementById("abrirMenu");

const cerrarMenu =
    document.getElementById("cerrarMenu");

const panelMenu =
    document.getElementById("panelMenu");

const abrirFavoritos =
    document.getElementById("abrirFavoritos");

const cerrarFavoritos =
    document.getElementById("cerrarFavoritos");

const panelFavoritos =
    document.getElementById("panelFavoritos");

const fondoPanel =
    document.getElementById("fondoPanel");

const guardarFavorito =
    document.getElementById("guardarFavorito");

const listaFavoritos =
    document.getElementById("listaFavoritos");

const favoritosVacios =
    document.getElementById("favoritosVacios");


/* =========================================
   4. CATÁLOGO DE IMÁGENES
========================================= */

function obtenerClave(tipo, color) {

    return `${tipo}-${color}`;

}


function obtenerImagen(tipo, color) {

    const clave = obtenerClave(tipo, color);

    return IMAGENES[clave] || null;

}


/* =========================================
   5. CREAR LOS BOTONES DE COLORES
========================================= */

function crearBotonesColores() {

    listaColores.innerHTML = "";

    COLORES.forEach((color, indice) => {

        const boton = document.createElement("button");

        boton.type = "button";

        boton.className = "boton-color";

        boton.dataset.indice = indice;

        boton.setAttribute(
            "aria-label",
            `Seleccionar color ${color.nombre}`
        );

        boton.setAttribute(
            "aria-pressed",
            "false"
        );


        const muestra = document.createElement("span");

        muestra.className = "muestra-color";

        muestra.style.backgroundColor = color.codigo;


        const nombre = document.createElement("span");

        nombre.className = "nombre-color";

        nombre.textContent = color.nombre;


        boton.appendChild(muestra);

        boton.appendChild(nombre);


        boton.addEventListener("click", () => {

            detenerInercia();

            seleccionarColor(indice);

        });


        listaColores.appendChild(boton);

    });


    actualizarDial();

}


/* =========================================
   6. ACTUALIZAR LA POSICIÓN DEL DIAL
========================================= */

function actualizarDial() {

    const botones = [
        ...listaColores.querySelectorAll(".boton-color")
    ];

    const centroDial =
        dialColores.clientHeight / 2;

    const alturaBoton =
        botones[0]?.offsetHeight || 88;

    const separacion = 24;

    const paso = alturaBoton + separacion;


    botones.forEach((boton, indice) => {

        /*
            Calculamos una posición circular.

            El color seleccionado siempre ocupa
            la posición central.

            Los demás aparecen arriba y abajo.
        */

        let distancia = indice - indiceColor;

        const mitad = Math.floor(COLORES.length / 2);

        if (distancia > mitad) {
            distancia -= COLORES.length;
        }

        if (distancia < -mitad) {
            distancia += COLORES.length;
        }


        const desplazamiento = distancia * paso;


        boton.style.position = "absolute";

        boton.style.left = "50%";

        boton.style.top = "50%";

        boton.style.transform =
            `translate(-50%, calc(-50% + ${desplazamiento}px))`;


        const esSeleccionado =
            indice === indiceColor;


        boton.classList.toggle(
            "seleccionado",
            esSeleccionado
        );


        boton.setAttribute(
            "aria-pressed",
            esSeleccionado ? "true" : "false"
        );


        /*
            Los botones alejados del centro
            se vuelven ligeramente transparentes.
        */

        boton.style.opacity =
            Math.abs(distancia) > 2 ? "0" : "1";


        boton.style.pointerEvents =
            Math.abs(distancia) > 2 ? "none" : "auto";

    });


    colorActual = COLORES[indiceColor].nombre;

    colorSeleccionado.textContent =
        colorActual.toUpperCase();

}


/* =========================================
   7. SELECCIONAR UN COLOR
========================================= */

function seleccionarColor(nuevoIndice) {

    const total = COLORES.length;

    indiceColor =
        ((nuevoIndice % total) + total) % total;

    colorActual = COLORES[indiceColor].nombre;

    actualizarDial();

    restablecerTamanoHabitacion();

    actualizarHabitacion();

}


/* =========================================
   8. CAMBIAR EL TIPO DE HABITACIÓN
========================================= */

function seleccionarTipo(nuevoTipo) {

    if (!TIPOS.includes(nuevoTipo)) {
        return;
    }

    tipoActual = nuevoTipo;

    textoTipo.textContent =
        `Tipo de Habitación: ${tipoActual}`;

    cerrarListaTipos();

    restablecerTamanoHabitacion();

    actualizarHabitacion();

}


/* =========================================
   9. ABRIR Y CERRAR LOS TIPOS
========================================= */

function abrirListaTipos() {

    listaTipos.hidden = false;

    abrirTipos.setAttribute(
        "aria-expanded",
        "true"
    );

    flechaTipo.textContent = "⌄";

}


function cerrarListaTipos() {

    listaTipos.hidden = true;

    abrirTipos.setAttribute(
        "aria-expanded",
        "false"
    );

    flechaTipo.textContent = "^";

}


abrirTipos.addEventListener("click", () => {

    if (listaTipos.hidden) {

        abrirListaTipos();

    } else {

        cerrarListaTipos();

    }

});


listaTipos.querySelectorAll("button").forEach(boton => {

    boton.addEventListener("click", () => {

        seleccionarTipo(boton.dataset.tipo);

    });

});


/* =========================================
   10. ANIMACIÓN DE HABITACIONES
========================================= */

function actualizarHabitacion() {

    const ruta = obtenerImagen(
        tipoActual,
        colorActual
    );


    const numeroSolicitud = ++solicitudImagen;


    /*
        Si la combinación no existe,
        no mostramos una imagen equivocada.
    */

    if (!ruta) {

        avisoImagen.hidden = false;

        avisoImagen.textContent =
            `Falta la imagen para ${tipoActual} + ${colorActual}.`;

        return;

    }


    /*
        Ocultamos el aviso si existe
        una imagen configurada.
    */

    avisoImagen.hidden = true;


    /*
        Si la imagen actual ya es esa,
        no necesitamos animarla.
    */

    if (
        imagenHabitacion.getAttribute("src") === ruta &&
        !imagenHabitacion.classList.contains("saliendo")
    ) {

        return;

    }


    /*
        Cargamos la imagen antes de
        comenzar la transición.
    */

    const precarga = new Image();


    precarga.onload = () => {

        if (numeroSolicitud !== solicitudImagen) {
            return;
        }


        animarCambioImagen(ruta);

    };


    precarga.onerror = () => {

        if (numeroSolicitud !== solicitudImagen) {
            return;
        }


        avisoImagen.hidden = false;

        avisoImagen.textContent =
            `No se pudo cargar la imagen: ${ruta}`;

    };


    precarga.src = ruta;

}


/* =========================================
   11. EJECUTAR LA TRANSICIÓN
========================================= */

function animarCambioImagen(ruta) {

    if (animandoImagen) {

        /*
            Una selección más reciente
            puede reemplazar la anterior.
        */

        animacionPendiente = ruta;

        return;

    }


    animandoImagen = true;

    animacionPendiente = null;


    /*
        Preparamos la nueva imagen.
    */

    imagenSiguiente.src = ruta;

    imagenSiguiente.style.visibility = "visible";

    imagenSiguiente.classList.remove("entrando");

    imagenSiguiente.style.opacity = "0";

    imagenSiguiente.style.transform =
        "translateY(65px)";


    /*
        Forzamos el cálculo de estilos
        antes de comenzar la animación.
    */

    void imagenSiguiente.offsetWidth;


    /*
        La imagen actual sale hacia arriba.
    */

    imagenHabitacion.classList.remove("entrando");

    imagenHabitacion.classList.add("saliendo");


    /*
        La nueva imagen entra desde abajo.
    */

    imagenSiguiente.classList.add("entrando");


    const finalizar = () => {

        imagenHabitacion.removeEventListener(
            "animationend",
            finalizar
        );


        imagenHabitacion.classList.remove("saliendo");


        imagenHabitacion.src = ruta;

        imagenHabitacion.alt =
            `Habitación ${tipoActual.toLowerCase()} de color ${colorActual.toLowerCase()}`;


        imagenSiguiente.classList.remove("entrando");

        imagenSiguiente.style.visibility = "hidden";

        imagenSiguiente.style.opacity = "0";

        imagenSiguiente.style.transform =
            "translateY(65px)";


        animandoImagen = false;


        /*
            Si hubo otra selección mientras
            se animaba, ejecutamos la última.
        */

        if (animacionPendiente) {

            const siguiente = animacionPendiente;

            animacionPendiente = null;

            if (siguiente !== ruta) {

                animarCambioImagen(siguiente);

            }

        }

    };


    imagenHabitacion.addEventListener(
        "animationend",
        finalizar
    );

}


let animacionPendiente = null;


/* =========================================
   12. DIAL CON IMPULSO
========================================= */

let arrastrando = false;

let posicionInicialY = 0;

let ultimaPosicionY = 0;

let ultimaMarcaTiempo = 0;

let velocidadDial = 0;

let ultimoMovimiento = 0;


function detenerInercia() {

    if (temporizadorInercia) {

        cancelAnimationFrame(temporizadorInercia);

        temporizadorInercia = null;

    }

    velocidadDial = 0;

}


function iniciarArrastre(evento) {

    if (
        evento.target.closest(".boton-color") &&
        evento.pointerType === "mouse"
    ) {

        /*
            Los clics directos en los botones
            siguen funcionando normalmente.
        */

        return;

    }


    detenerInercia();

    arrastrando = true;

    posicionInicialY = evento.clientY;

    ultimaPosicionY = evento.clientY;

    ultimaMarcaTiempo = performance.now();

    ultimoMovimiento = performance.now();

    velocidadDial = 0;


    try {

        dialColores.setPointerCapture(evento.pointerId);

    } catch (error) {

        // Algunos navegadores pueden no necesitarlo.

    }

}


function moverDial(evento) {

    if (!arrastrando) {
        return;
    }


    const ahora = performance.now();

    const diferenciaY =
        evento.clientY - ultimaPosicionY;

    const diferenciaTiempo =
        Math.max(1, ahora - ultimaMarcaTiempo);


    velocidadDial =
        diferenciaY / diferenciaTiempo;


    ultimaPosicionY = evento.clientY;

    ultimaMarcaTiempo = ahora;

    ultimoMovimiento = ahora;


    /*
        Acumular el desplazamiento
        y convertirlo en cambios de color.
    */

    desplazamientoAcumulado += diferenciaY;


    const distanciaPorColor = 75;


    while (
        Math.abs(desplazamientoAcumulado) >=
        distanciaPorColor
    ) {

        if (desplazamientoAcumulado < 0) {

            seleccionarColor(indiceColor + 1);

            desplazamientoAcumulado +=
                distanciaPorColor;

        } else {

            seleccionarColor(indiceColor - 1);

            desplazamientoAcumulado -=
                distanciaPorColor;

        }

    }

}


let desplazamientoAcumulado = 0;

/*

function finalizarArrastre() {

    if (!arrastrando) {
        return;
    }


    arrastrando = false;


    /*
        La velocidad determina
        cuántos colores avanzará el dial.
    

    const impulso =
        Math.round(velocidadDial * 8);


    if (impulso !== 0) {

        iniciarInercia(impulso);

    }

}


function iniciarInercia(pasos) {

    let restantes = Math.min(
        5,
        Math.max(-5, pasos)
    );


    if (restantes === 0) {
        return;
    }


    let ultimoTiempo = performance.now();


    function animar() {

        const ahora = performance.now();

        const transcurrido =
            ahora - ultimoTiempo;


        if (transcurrido > 100) {

            seleccionarColor(
                indiceColor + Math.sign(restantes)
            );


            restantes -= Math.sign(restantes);

            ultimoTiempo = ahora;

        }


        if (restantes !== 0) {

            temporizadorInercia =
                requestAnimationFrame(animar);

        } else {

            temporizadorInercia = null;

        }

    }


    temporizadorInercia =
        requestAnimationFrame(animar);

}
*/

/* =========================================
   12. DIAL CON INERCIA PROGRESIVA
========================================= */

function finalizarArrastre() {

    if (!arrastrando) {
        return;
    }

    arrastrando = false;

    /*
        La velocidad del dedo determina
        la velocidad inicial de la rueda.
    */

    iniciarInercia(velocidadDial);

}


/* =========================================
   INERCIA PROGRESIVA
========================================= */

function iniciarInercia(velocidadInicial) {

    detenerInercia();

    let velocidad = velocidadInicial;

    let ultimoTiempo = performance.now();

    /*
        CONFIGURACIÓN DE LA FRICCIÓN

        0.90 = se detiene más rápidamente.
        0.94 = fricción moderada.
        0.97 = continúa deslizándose más tiempo.
        0.99 = inercia muy prolongada.
    */

    const FRICCION = 0.94;

    /*
        Velocidad mínima para detener la rueda.
    */

    const VELOCIDAD_MINIMA = 0.025;

    /*
        Distancia necesaria para cambiar de color.
    */

    const DISTANCIA_POR_COLOR = 75;


    if (Math.abs(velocidad) < VELOCIDAD_MINIMA) {
        return;
    }


    function animar() {

        const ahora = performance.now();

        const transcurrido = Math.min(
            ahora - ultimoTiempo,
            32
        );

        ultimoTiempo = ahora;


        /*
            Acumular el movimiento de la rueda
            según su velocidad actual.
        */

        desplazamientoAcumulado +=
            velocidad * transcurrido;


        /*
            Cambiar colores mientras se acumula
            suficiente desplazamiento.
        */

        while (
            Math.abs(desplazamientoAcumulado) >=
            DISTANCIA_POR_COLOR
        ) {

            if (desplazamientoAcumulado < 0) {

                seleccionarColor(indiceColor + 1);

                desplazamientoAcumulado +=
                    DISTANCIA_POR_COLOR;

            } else {

                seleccionarColor(indiceColor - 1);

                desplazamientoAcumulado -=
                    DISTANCIA_POR_COLOR;

            }

        }


        /*
            Reducir progresivamente la velocidad.

            Cuanto más tiempo pasa, más disminuye
            el impulso de la rueda.
        */

        velocidad *= Math.pow(
            FRICCION,
            transcurrido / 16.67
        );


        /*
            Detener la rueda cuando pierde
            suficiente velocidad.
        */

        if (
            Math.abs(velocidad) <
            VELOCIDAD_MINIMA
        ) {

            temporizadorInercia = null;

            return;

        }


        temporizadorInercia =
            requestAnimationFrame(animar);

    }


    temporizadorInercia =
        requestAnimationFrame(animar);

}


/*
    Eventos táctiles y de ratón.
*/

dialColores.addEventListener(
    "pointerdown",
    iniciarArrastre
);


dialColores.addEventListener(
    "pointermove",
    moverDial
);


dialColores.addEventListener(
    "pointerup",
    finalizarArrastre
);


dialColores.addEventListener(
    "pointercancel",
    finalizarArrastre
);


/*
    Rueda del ratón o desplazamiento
    con rueda externa.
*/

dialColores.addEventListener(
    "wheel",
    evento => {

        evento.preventDefault();

        detenerInercia();


        if (evento.deltaY > 0) {

            seleccionarColor(indiceColor + 1);

        } else if (evento.deltaY < 0) {

            seleccionarColor(indiceColor - 1);

        }

    },
    { passive: false }
);


/* =========================================
   13. PANEL LATERAL
========================================= */

function abrirPanel(panel) {

    cerrarTodosLosPaneles();


    fondoPanel.hidden = false;

    panel.classList.add("abierto");

    panel.setAttribute("aria-hidden", "false");

    panel.inert = false;


    if (panel === panelMenu) {

        abrirMenu.setAttribute(
            "aria-expanded",
            "true"
        );

    }


    if (panel === panelFavoritos) {

        abrirFavoritos.setAttribute(
            "aria-expanded",
            "true"
        );

    }

}


function cerrarPanel(panel) {

    panel.classList.remove("abierto");

    panel.setAttribute("aria-hidden", "true");

    panel.inert = true;


    if (panel === panelMenu) {

        abrirMenu.setAttribute(
            "aria-expanded",
            "false"
        );

    }


    if (panel === panelFavoritos) {

        abrirFavoritos.setAttribute(
            "aria-expanded",
            "false"
        );

    }


    if (
        !panelMenu.classList.contains("abierto") &&
        !panelFavoritos.classList.contains("abierto")
    ) {

        fondoPanel.hidden = true;

    }

}


function cerrarTodosLosPaneles() {

    [panelMenu, panelFavoritos].forEach(panel => {

        panel.classList.remove("abierto");

        panel.setAttribute("aria-hidden", "true");

        panel.inert = true;

    });


    abrirMenu.setAttribute(
        "aria-expanded",
        "false"
    );


    abrirFavoritos.setAttribute(
        "aria-expanded",
        "false"
    );

    fondoPanel.hidden = true;

}


abrirMenu.addEventListener("click", () => {

    if (panelMenu.classList.contains("abierto")) {

        cerrarPanel(panelMenu);

    } else {

        abrirPanel(panelMenu);

    }

});


cerrarMenu.addEventListener("click", () => {

    cerrarPanel(panelMenu);

});


abrirFavoritos.addEventListener("click", () => {

    if (panelFavoritos.classList.contains("abierto")) {

        cerrarPanel(panelFavoritos);

    } else {

        abrirPanel(panelFavoritos);

        renderizarFavoritos();

    }

});


cerrarFavoritos.addEventListener("click", () => {

    cerrarPanel(panelFavoritos);

});


fondoPanel.addEventListener("click", () => {

    cerrarTodosLosPaneles();

});


document.addEventListener("keydown", evento => {

    if (evento.key === "Escape") {

        cerrarTodosLosPaneles();

        cerrarListaTipos();

    }

});


/* =========================================
   14. NAVEGACIÓN DEL MENÚ
========================================= */

document
    .querySelectorAll("[data-seccion]")
    .forEach(boton => {

        boton.addEventListener("click", () => {

            const seccion = boton.dataset.seccion;


            cerrarTodosLosPaneles();


            if (seccion === "colores") {

                dialColores.scrollIntoView?.({
                    behavior: "smooth",
                    block: "nearest"
                });

            }


            if (seccion === "tipos") {

                abrirListaTipos();

            }

        });

    });


/* =========================================
   15. SISTEMA DE FAVORITOS
========================================= */

const CLAVE_FAVORITOS =
    "espacioDFR_favoritos";


function leerFavoritos() {

    try {

        const datos =
            localStorage.getItem(CLAVE_FAVORITOS);

        return datos ? JSON.parse(datos) : [];

    } catch (error) {

        return [];

    }

}


function guardarFavoritosEnNavegador(favoritos) {

    try {

        localStorage.setItem(
            CLAVE_FAVORITOS,
            JSON.stringify(favoritos)
        );

        return true;

    } catch (error) {

        alert(
            "No se pudieron guardar los favoritos en este navegador."
        );

        return false;

    }

}


/*
    Guardamos el tipo, color y ruta.

    No guardamos archivos de imagen:
    únicamente su ubicación.
*/

function guardarHabitacionFavorita() {

    const ruta = obtenerImagen(
        tipoActual,
        colorActual
    );


    if (!ruta) {

        alert(
            "Esta combinación todavía no tiene una imagen configurada."
        );

        return;

    }


    const favoritos = leerFavoritos();


    const yaExiste = favoritos.some(favorito => {

        return (
            favorito.tipo === tipoActual &&
            favorito.color === colorActual
        );

    });


    if (yaExiste) {

        alert(
            "Esta habitación ya está guardada en tus favoritos."
        );

        return;

    }


    favoritos.push({

        tipo: tipoActual,

        color: colorActual,

        imagen: ruta

    });


    if (guardarFavoritosEnNavegador(favoritos)) {

        renderizarFavoritos();

    }

}


guardarFavorito.addEventListener(
    "click",
    guardarHabitacionFavorita
);


/* =========================================
   16. MOSTRAR FAVORITOS
========================================= */

function renderizarFavoritos() {

    const favoritos = leerFavoritos();


    listaFavoritos.innerHTML = "";


    favoritosVacios.hidden =
        favoritos.length > 0;


    favoritos.forEach((favorito, indice) => {

        const tarjeta = document.createElement("article");

        tarjeta.className = "tarjeta-favorito";


        const imagen = document.createElement("img");

        imagen.src = favorito.imagen;

        imagen.alt =
            `Habitación ${favorito.tipo} ${favorito.color}`;


        const informacion =
            document.createElement("div");

        informacion.className =
            "informacion-favorito";


        const nombre = document.createElement("strong");

        nombre.textContent = favorito.tipo;


        const color = document.createElement("span");

        color.textContent = favorito.color;


        informacion.appendChild(nombre);

        informacion.appendChild(color);


        const acciones =
            document.createElement("div");

        acciones.className =
            "acciones-favorito";


        const botonVer =
            document.createElement("button");

        botonVer.type = "button";

        botonVer.textContent = "Ver";


        botonVer.addEventListener("click", () => {

            seleccionarTipo(favorito.tipo);


            const indice = COLORES.findIndex(
                item => item.nombre === favorito.color
            );


            if (indice >= 0) {

                seleccionarColor(indice);

            }


            cerrarPanel(panelFavoritos);

        });


        const botonEliminar =
            document.createElement("button");

        botonEliminar.type = "button";

        botonEliminar.className =
            "eliminar-favorito";

        botonEliminar.textContent = "Eliminar";


        botonEliminar.addEventListener("click", () => {

            eliminarFavorito(indice);

        });


        acciones.appendChild(botonVer);

        acciones.appendChild(botonEliminar);


        tarjeta.appendChild(imagen);

        tarjeta.appendChild(informacion);

        tarjeta.appendChild(acciones);


        listaFavoritos.appendChild(tarjeta);

    });

}


/* =========================================
   17. ELIMINAR FAVORITOS
========================================= */

function eliminarFavorito(indice) {

    const favoritos = leerFavoritos();


    favoritos.splice(indice, 1);


    if (guardarFavoritosEnNavegador(favoritos)) {

        renderizarFavoritos();

    }

}


/* =========================================
   18. INICIALIZAR LA PÁGINA
========================================= */

function iniciarPagina() {

    crearBotonesColores();


    textoTipo.textContent =
        `Tipo de Habitación: ${tipoActual}`;


    imagenHabitacion.alt =
        `Habitación ${tipoActual} ${colorActual}`;


    /*
        Comprobamos si existe
        la imagen inicial.
    */

    const imagenInicial = obtenerImagen(
        tipoActual,
        colorActual
    );


    if (imagenInicial) {

        imagenHabitacion.src = imagenInicial;

    } else {

        avisoImagen.hidden = false;

    }


    renderizarFavoritos();

}


iniciarPagina();

/* =========================================
   MENSAJE DE AYUDA PARA EXPLORAR LA HABITACIÓN
   EXCLUSIVO PARA PC Y DISPOSITIVOS ANCHOS
========================================= */

const mensajeMoverHabitacion =
    document.getElementById("mensajeMoverHabitacion");


if (mensajeMoverHabitacion && contenedorHabitacion) {

    let temporizadorMensajePC = null;

    const TIEMPO_MENSAJE_PC = 5000;


    /* =========================================
       MOSTRAR MENSAJE
    ========================================= */

    function mostrarMensajeAyudaHabitacion() {

        mensajeMoverHabitacion.classList.add("visible");

    }


    /* =========================================
       OCULTAR MENSAJE
    ========================================= */

    function ocultarMensajeAyudaHabitacion() {

        mensajeMoverHabitacion.classList.remove("visible");

    }


    /* =========================================
       TEMPORIZADOR PARA PC
    ========================================= */

    function iniciarTemporizadorAyudaPC() {

        clearTimeout(temporizadorMensajePC);

        temporizadorMensajePC = setTimeout(() => {

            mostrarMensajeAyudaHabitacion();

        }, TIEMPO_MENSAJE_PC);

    }


    /* =========================================
       COMPORTAMIENTO EN COMPUTADOR
    ========================================= */

    if (window.matchMedia("(min-width: 1024px)").matches) {

        /* Al entrar con el cursor */

        contenedorHabitacion.addEventListener(
            "mouseenter",
            () => {

                iniciarTemporizadorAyudaPC();

            }
        );


        /* Al mover el cursor */

        contenedorHabitacion.addEventListener(
            "mousemove",
            () => {

                ocultarMensajeAyudaHabitacion();

                iniciarTemporizadorAyudaPC();

            }
        );


        /* Al salir de la habitación */

        contenedorHabitacion.addEventListener(
            "mouseleave",
            () => {

                clearTimeout(temporizadorMensajePC);

                ocultarMensajeAyudaHabitacion();

            }
        );

    }

}



/* =========================================
   ESPACIO DFR
   DESPLEGABLE DE COLECCIONES
========================================= */

function configurarColecciones(botonId, menuId) {

    const boton = document.getElementById(botonId);
    const menu = document.getElementById(menuId);

    if (!boton || !menu) return;


    /* ABRIR Y CERRAR */

    boton.addEventListener("click", (evento) => {

        evento.stopPropagation();

        const estaAbierto = !menu.hidden;

        menu.hidden = estaAbierto;

        boton.setAttribute(
            "aria-expanded",
            String(!estaAbierto)
        );

    });


    /* CERRAR AL HACER CLIC FUERA */

    document.addEventListener("click", (evento) => {

        if (menu.hidden) return;

        if (
            !menu.contains(evento.target) &&
            !boton.contains(evento.target)
        ) {

            menu.hidden = true;

            boton.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    });


    /* CERRAR CON ESCAPE */

    document.addEventListener("keydown", (evento) => {

        if (evento.key === "Escape") {

            menu.hidden = true;

            boton.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    });

}


/* ESCRITORIO */

configurarColecciones(
    "abrirColeccionesNav",
    "menuColeccionesNav"
);


/* MÓVIL */

configurarColecciones(
    "abrirColeccionesMovil",
    "menuColeccionesMovil"
);