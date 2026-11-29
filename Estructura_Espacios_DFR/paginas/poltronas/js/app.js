
/* =========================================
   ESPACIO DFR
   SISTEMA PRINCIPAL DE POLTRONAS
   PERSONALIZADOR SOLO POR COLORES
========================================= */


/* =========================================
   1. CONFIGURACIÓN
========================================= */

const COLORES = [
    { nombre: "Negro", codigo: "#171717" },
    { nombre: "Blanco", codigo: "#ffffff" },
    { nombre: "Rojo", codigo: "#c62828" },
    { nombre: "Azul", codigo: "#08649d" },
    { nombre: "Gris", codigo: "#a4a4a4" },
    { nombre: "Café", codigo: "#563a2b" },
    { nombre: "Beige", codigo: "#cdb9a5" }
];


/* =========================================
   CATÁLOGO DE IMÁGENES DE POLTRONAS
   SOLO COLORES
========================================= */

const IMAGENES = {

    "Gris":
        "imagenes/Poltronas/poltrona-gris.png",

    "Negro":
        "imagenes/Poltronas/poltrona-negro.png",

    "Blanco":
        "imagenes/Poltronas/poltrona-blanca.png",

    "Azul":
        "imagenes/Poltronas/poltrona-azul.png",

    "Rojo":
        "imagenes/Poltronas/poltrona-rojo.png",

    "Beige":
        "imagenes/Poltronas/poltrona-beige.png",

    "Café":
        "imagenes/Poltronas/poltrona-cafe.png"

};


/* =========================================
   2. ESTADO DE LA PÁGINA
========================================= */

let colorActual = "Gris";

let indiceColor = COLORES.findIndex(
    color => color.nombre === colorActual
);

if (indiceColor < 0) {
    indiceColor = 0;
    colorActual = COLORES[0].nombre;
}

let animandoImagen = false;

let solicitudImagen = 0;

let temporizadorInercia = null;

let animacionPendiente = null;

let desplazamientoAcumulado = 0;


/* =========================================
   3. ELEMENTOS HTML
========================================= */

const listaColores =
    document.getElementById("listaColores");

const dialColores =
    document.getElementById("dialColores");

const colorSeleccionado =
    document.getElementById("colorSeleccionado");

const imagenPoltrona =
    document.getElementById("imagenPoltrona");

const imagenSiguiente =
    document.getElementById("imagenSiguiente");


/* =========================================
   CONTROLES DE ZOOM
========================================= */

const acercarPoltrona =
    document.getElementById("acercarPoltrona");

const alejarPoltrona =
    document.getElementById("alejarPoltrona");

const restablecerZoom =
    document.getElementById("restablecerTamanoPoltrona");

const contenedorPoltrona =
    document.querySelector(".contenedor-poltrona");


let escalaPoltrona = 1;

const ZOOM_MINIMO = 1;

const ZOOM_MAXIMO = 2.5;

const PASO_ZOOM = 0.2;

let desplazamientoZoomX = 0;

let desplazamientoZoomY = 0;


/* =========================================
   4. APLICAR ZOOM
========================================= */

function aplicarZoom() {

    contenedorPoltrona.style.setProperty(
        "--zoom-escala",
        escalaPoltrona
    );

    contenedorPoltrona.style.setProperty(
        "--zoom-x",
        `${desplazamientoZoomX}px`
    );

    contenedorPoltrona.style.setProperty(
        "--zoom-y",
        `${desplazamientoZoomY}px`
    );

}


/* =========================================
   RESTABLECER TAMAÑO DE POLTRONA
========================================= */

function restablecerTamanoPoltrona() {

    escalaPoltrona = 1;

    desplazamientoZoomX = 0;

    desplazamientoZoomY = 0;

    aplicarZoom();

}


/* =========================================
   BOTÓN ACERCAR
========================================= */

if (acercarPoltrona) {

    acercarPoltrona.addEventListener("click", () => {

        escalaPoltrona = Math.min(
            ZOOM_MAXIMO,
            escalaPoltrona + PASO_ZOOM
        );

        aplicarZoom();

    });

}


/* =========================================
   BOTÓN ALEJAR
========================================= */

if (alejarPoltrona) {

    alejarPoltrona.addEventListener("click", () => {

        escalaPoltrona = Math.max(
            ZOOM_MINIMO,
            escalaPoltrona - PASO_ZOOM
        );

        if (escalaPoltrona === 1) {

            desplazamientoZoomX = 0;

            desplazamientoZoomY = 0;

        }

        aplicarZoom();

    });

}


/* =========================================
   BOTÓN RESTABLECER ZOOM
========================================= */

if (restablecerZoom) {

    restablecerZoom.addEventListener(
        "click",
        restablecerTamanoPoltrona
    );

}


/* =========================================
   5. ZOOM TÁCTIL PARA MÓVILES
========================================= */

let distanciaInicialDedos = 0;

let escalaInicialDedos = 1;

let centroInicialX = 0;

let centroInicialY = 0;

let desplazamientoInicialX = 0;

let desplazamientoInicialY = 0;

let gestoTactilActivo = false;


/* =========================================
   ARRASTRAR LA POLTRONA
========================================= */

let arrastrandoPoltrona = false;

let inicioMouseX = 0;

let inicioMouseY = 0;

let posicionInicialZoomX = 0;

let posicionInicialZoomY = 0;

let punteroActivo = null;


/* =========================================
   INICIAR MOVIMIENTO DE POLTRONA
========================================= */

contenedorPoltrona.addEventListener(
    "pointerdown",
    evento => {

        if (
            evento.pointerType === "mouse" &&
            evento.button !== 0
        ) {
            return;
        }

        if (arrastrandoPoltrona) {
            return;
        }

        if (gestoTactilActivo) {
            return;
        }

        arrastrandoPoltrona = true;

        punteroActivo = evento.pointerId;

        inicioMouseX = evento.clientX;

        inicioMouseY = evento.clientY;

        posicionInicialZoomX = desplazamientoZoomX;

        posicionInicialZoomY = desplazamientoZoomY;

        contenedorPoltrona.style.cursor = "grabbing";

        try {

            contenedorPoltrona.setPointerCapture(
                evento.pointerId
            );

        } catch (error) {
            // El navegador puede no necesitar capturar el puntero.
        }

    }
);


/* =========================================
   MOVER POLTRONA
========================================= */

contenedorPoltrona.addEventListener(
    "pointermove",
    evento => {

        if (
            !arrastrandoPoltrona ||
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


/* =========================================
   FINALIZAR ARRASTRE
========================================= */

function terminarArrastrePoltrona(evento) {

    if (
        evento &&
        punteroActivo !== null &&
        evento.pointerId !== punteroActivo
    ) {
        return;
    }

    arrastrandoPoltrona = false;

    punteroActivo = null;

    contenedorPoltrona.style.cursor = "grab";

}


contenedorPoltrona.addEventListener(
    "pointerup",
    terminarArrastrePoltrona
);

contenedorPoltrona.addEventListener(
    "pointercancel",
    terminarArrastrePoltrona
);

contenedorPoltrona.addEventListener(
    "lostpointercapture",
    terminarArrastrePoltrona
);


/* =========================================
   CALCULAR DISTANCIA ENTRE DEDOS
========================================= */

function calcularDistanciaDedos(evento) {

    const dx =
        evento.touches[0].clientX -
        evento.touches[1].clientX;

    const dy =
        evento.touches[0].clientY -
        evento.touches[1].clientY;

    return Math.sqrt(dx * dx + dy * dy);

}


/* =========================================
   CALCULAR CENTRO ENTRE DEDOS
========================================= */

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


/* =========================================
   INICIO DEL GESTO CON DOS DEDOS
========================================= */

contenedorPoltrona.addEventListener(
    "touchstart",
    evento => {

        if (evento.touches.length !== 2) {
            return;
        }

        gestoTactilActivo = true;

        distanciaInicialDedos =
            calcularDistanciaDedos(evento);

        escalaInicialDedos = escalaPoltrona;

        const centro = calcularCentroDedos(evento);

        centroInicialX = centro.x;

        centroInicialY = centro.y;

        desplazamientoInicialX = desplazamientoZoomX;

        desplazamientoInicialY = desplazamientoZoomY;

    },
    { passive: true }
);


/* =========================================
   AMPLIAR, REDUCIR Y DESPLAZAR POLTRONA
========================================= */

contenedorPoltrona.addEventListener(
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

            escalaPoltrona = Math.min(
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

        if (escalaPoltrona === 1) {

            desplazamientoZoomX = 0;

            desplazamientoZoomY = 0;

        }

        aplicarZoom();

    },
    { passive: false }
);


/* =========================================
   FINALIZAR GESTO TÁCTIL
========================================= */

function finalizarGestoTactil(evento) {

    if (evento.touches.length < 2) {

        gestoTactilActivo = false;

        if (escalaPoltrona === 1) {

            desplazamientoZoomX = 0;

            desplazamientoZoomY = 0;

            aplicarZoom();

        }

    }

}


contenedorPoltrona.addEventListener(
    "touchend",
    finalizarGestoTactil
);

contenedorPoltrona.addEventListener(
    "touchcancel",
    finalizarGestoTactil
);


/* =========================================
   6. RESTO DE ELEMENTOS HTML
========================================= */

const avisoImagen =
    document.getElementById("avisoImagen");


/* PANEL LATERAL */

const abrirMenu =
    document.getElementById("abrirMenu");

const cerrarMenu =
    document.getElementById("cerrarMenu");

const panelMenu =
    document.getElementById("panelMenu");


/* PANEL FAVORITOS */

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
   7. CATÁLOGO DE IMÁGENES
========================================= */

function obtenerImagen(color) {

    return IMAGENES[color] || null;

}


/* =========================================
   8. CREAR BOTONES DE COLORES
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
   9. ACTUALIZAR POSICIÓN DEL DIAL
========================================= */

function actualizarDial() {

    const botones = [
        ...listaColores.querySelectorAll(".boton-color")
    ];

    const alturaBoton =
        botones[0]?.offsetHeight || 88;

    const separacion = 24;

    const paso = alturaBoton + separacion;

    botones.forEach((boton, indice) => {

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
   10. SELECCIONAR UN COLOR
========================================= */

function seleccionarColor(nuevoIndice) {

    const total = COLORES.length;

    indiceColor =
        ((nuevoIndice % total) + total) % total;

    colorActual = COLORES[indiceColor].nombre;

    actualizarDial();

    restablecerTamanoPoltrona();

    actualizarPoltrona();

}


/* =========================================
   11. ANIMACIÓN DE POLTRONAS
========================================= */

function actualizarPoltrona() {

    const ruta = obtenerImagen(colorActual);

    const numeroSolicitud = ++solicitudImagen;

    /*
        Si la combinación no existe,
        mostramos el aviso correspondiente.
    */

    if (!ruta) {

        avisoImagen.hidden = false;

        avisoImagen.textContent =
            `Falta la imagen para el color ${colorActual}.`;

        return;

    }

    avisoImagen.hidden = true;

    if (
        imagenPoltrona.getAttribute("src") === ruta &&
        !imagenPoltrona.classList.contains("saliendo")
    ) {

        return;

    }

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
   12. EJECUTAR TRANSICIÓN DE IMAGEN
========================================= */

function animarCambioImagen(ruta) {

    if (animandoImagen) {

        animacionPendiente = ruta;

        return;

    }

    animandoImagen = true;

    animacionPendiente = null;

    imagenSiguiente.src = ruta;

    imagenSiguiente.style.visibility = "visible";

    imagenSiguiente.classList.remove("entrando");

    imagenSiguiente.style.opacity = "0";

    imagenSiguiente.style.transform =
        "translateY(65px)";

    void imagenSiguiente.offsetWidth;

    /* La imagen actual sale hacia arriba */

    imagenPoltrona.classList.remove("entrando");

    imagenPoltrona.classList.add("saliendo");

    /* La nueva imagen entra desde abajo */

    imagenSiguiente.classList.add("entrando");

    const finalizar = () => {

        imagenPoltrona.removeEventListener(
            "animationend",
            finalizar
        );

        imagenPoltrona.classList.remove("saliendo");

        imagenPoltrona.src = ruta;

        imagenPoltrona.alt =
            `Poltrona de color ${colorActual.toLowerCase()}`;

        imagenSiguiente.classList.remove("entrando");

        imagenSiguiente.style.visibility = "hidden";

        imagenSiguiente.style.opacity = "0";

        imagenSiguiente.style.transform =
            "translateY(65px)";

        animandoImagen = false;

        /*
            Ejecutar la última selección pendiente.
        */

        if (animacionPendiente) {

            const siguiente = animacionPendiente;

            animacionPendiente = null;

            if (siguiente !== ruta) {

                animarCambioImagen(siguiente);

            }

        }

    };

    imagenPoltrona.addEventListener(
        "animationend",
        finalizar
    );

}


/* =========================================
   13. DIAL CON INERCIA PROGRESIVA
========================================= */

let arrastrando = false;

let posicionInicialY = 0;

let ultimaPosicionY = 0;

let ultimaMarcaTiempo = 0;

let velocidadDial = 0;


/* =========================================
   DETENER INERCIA
========================================= */

function detenerInercia() {

    if (temporizadorInercia) {

        cancelAnimationFrame(temporizadorInercia);

        temporizadorInercia = null;

    }

    velocidadDial = 0;

}


/* =========================================
   INICIAR ARRASTRE DEL DIAL
========================================= */

function iniciarArrastre(evento) {

    if (
        evento.target.closest(".boton-color") &&
        evento.pointerType === "mouse"
    ) {
        return;
    }

    detenerInercia();

    arrastrando = true;

    posicionInicialY = evento.clientY;

    ultimaPosicionY = evento.clientY;

    ultimaMarcaTiempo = performance.now();

    velocidadDial = 0;

    try {

        dialColores.setPointerCapture(evento.pointerId);

    } catch (error) {
        // Algunos navegadores no necesitan capturar el puntero.
    }

}


/* =========================================
   MOVER EL DIAL
========================================= */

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


/* =========================================
   FINALIZAR ARRASTRE DEL DIAL
========================================= */

function finalizarArrastre() {

    if (!arrastrando) {
        return;
    }

    arrastrando = false;

    iniciarInercia(velocidadDial);

}


/* =========================================
   INERCIA PROGRESIVA
========================================= */

function iniciarInercia(velocidadInicial) {

    detenerInercia();

    let velocidad = velocidadInicial;

    let ultimoTiempo = performance.now();

    const FRICCION = 0.94;

    const VELOCIDAD_MINIMA = 0.025;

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

        desplazamientoAcumulado +=
            velocidad * transcurrido;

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

        velocidad *= Math.pow(
            FRICCION,
            transcurrido / 16.67
        );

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


/* =========================================
   EVENTOS DEL DIAL
========================================= */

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


/* =========================================
   RUEDA DEL RATÓN
========================================= */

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
   14. PANEL LATERAL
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


/* =========================================
   EVENTOS DEL PANEL DE MENÚ
========================================= */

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


/* =========================================
   EVENTOS DEL PANEL DE FAVORITOS
========================================= */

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


/* =========================================
   CERRAR CON ESCAPE
========================================= */

document.addEventListener("keydown", evento => {

    if (evento.key === "Escape") {

        cerrarTodosLosPaneles();

    }

});


/* =========================================
   15. NAVEGACIÓN DEL MENÚ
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

        });

    });


/* =========================================
   16. SISTEMA DE FAVORITOS DE POLTRONAS
========================================= */

const CLAVE_FAVORITOS =
    "espacioDFR_poltronas_favoritos";


/* =========================================
   LEER FAVORITOS
========================================= */

function leerFavoritos() {

    try {

        const datos =
            localStorage.getItem(CLAVE_FAVORITOS);

        return datos ? JSON.parse(datos) : [];

    } catch (error) {

        return [];

    }

}


/* =========================================
   GUARDAR FAVORITOS EN EL NAVEGADOR
========================================= */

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


/* =========================================
   GUARDAR POLTRONA FAVORITA
========================================= */

function guardarPoltronaFavorita() {

    const ruta = obtenerImagen(colorActual);

    if (!ruta) {

        alert(
            "Este color todavía no tiene una imagen configurada."
        );

        return;

    }

    const favoritos = leerFavoritos();

    const yaExiste = favoritos.some(favorito => {

        return favorito.color === colorActual;

    });

    if (yaExiste) {

        alert(
            "Esta poltrona ya está guardada en tus favoritos."
        );

        return;

    }

    favoritos.push({

        color: colorActual,

        imagen: ruta

    });

    if (guardarFavoritosEnNavegador(favoritos)) {

        renderizarFavoritos();

    }

}


guardarFavorito.addEventListener(
    "click",
    guardarPoltronaFavorita
);


/* =========================================
   17. MOSTRAR FAVORITOS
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
            `Poltrona de color ${favorito.color}`;

        const informacion =
            document.createElement("div");

        informacion.className =
            "informacion-favorito";

        const nombre = document.createElement("strong");

        nombre.textContent = "Poltrona";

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

            const indiceColorFavorito = COLORES.findIndex(
                item => item.nombre === favorito.color
            );

            if (indiceColorFavorito >= 0) {

                seleccionarColor(indiceColorFavorito);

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
   18. ELIMINAR FAVORITOS
========================================= */

function eliminarFavorito(indice) {

    const favoritos = leerFavoritos();

    favoritos.splice(indice, 1);

    if (guardarFavoritosEnNavegador(favoritos)) {

        renderizarFavoritos();

    }

}


/* =========================================
   19. INICIALIZAR PÁGINA DE POLTRONAS
========================================= */

function iniciarPagina() {

    crearBotonesColores();

    imagenPoltrona.alt =
        `Poltrona de color ${colorActual}`;

    /*
        Comprobamos si existe
        la imagen inicial.
    */

    const imagenInicial = obtenerImagen(colorActual);

    if (imagenInicial) {

        imagenPoltrona.src = imagenInicial;

    } else {

        avisoImagen.hidden = false;

        avisoImagen.textContent =
            `Falta la imagen para el color ${colorActual}.`;

    }

    renderizarFavoritos();

}


iniciarPagina();


/* =========================================
   20. MENSAJE DE AYUDA PARA EXPLORAR
       LA POLTRONA
       EXCLUSIVO PARA PC Y DISPOSITIVOS ANCHOS
========================================= */

const mensajeMoverPoltrona =
    document.getElementById("mensajeMoverPoltrona");


if (mensajeMoverPoltrona && contenedorPoltrona) {

    let temporizadorMensajePC = null;

    const TIEMPO_MENSAJE_PC = 5000;

    /* =========================================
       MOSTRAR MENSAJE
    ========================================= */

    function mostrarMensajeAyudaPoltrona() {

        mensajeMoverPoltrona.classList.add("visible");

    }

    /* =========================================
       OCULTAR MENSAJE
    ========================================= */

    function ocultarMensajeAyudaPoltrona() {

        mensajeMoverPoltrona.classList.remove("visible");

    }

    /* =========================================
       TEMPORIZADOR PARA PC
    ========================================= */

    function iniciarTemporizadorAyudaPC() {

        clearTimeout(temporizadorMensajePC);

        temporizadorMensajePC = setTimeout(() => {

            mostrarMensajeAyudaPoltrona();

        }, TIEMPO_MENSAJE_PC);

    }

    /* =========================================
       COMPORTAMIENTO EN COMPUTADOR
    ========================================= */

    if (window.matchMedia("(min-width: 1024px)").matches) {

        /* Al entrar con el cursor */

        contenedorPoltrona.addEventListener(
            "mouseenter",
            () => {

                iniciarTemporizadorAyudaPC();

            }
        );

        /* Al mover el cursor */

        contenedorPoltrona.addEventListener(
            "mousemove",
            () => {

                ocultarMensajeAyudaPoltrona();

                iniciarTemporizadorAyudaPC();

            }
        );

        /* Al salir de la poltrona */

        contenedorPoltrona.addEventListener(
            "mouseleave",
            () => {

                clearTimeout(temporizadorMensajePC);

                ocultarMensajeAyudaPoltrona();

            }
        );

    }

}


/* =========================================
   21. ESPACIO DFR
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


/* =========================================
   DESPLEGABLE DE ESCRITORIO
========================================= */

configurarColecciones(
    "abrirColeccionesNav",
    "menuColeccionesNav"
);


/* =========================================
   DESPLEGABLE MÓVIL
========================================= */

configurarColecciones(
    "abrirColeccionesMovil",
    "menuColeccionesMovil"
);
