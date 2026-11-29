
/* ============================================
   ESPACIO DFR
   RULETA INFINITA DE OFICINAS
   MOVIMIENTO SUAVE Y CONTINUO
============================================ */


/* ============================================
   1. ELEMENTOS PRINCIPALES
============================================ */

const carrusel = document.getElementById("carruselTarjetas");

const ventana = document.querySelector(".carrusel-ventana");

const botonAnterior = document.getElementById("anteriorOficina");

const botonSiguiente = document.getElementById("siguienteOficina");

const videoPrincipal = document.getElementById("videoPrincipal");

const indicadores = document.querySelectorAll(".indicador");


/* ============================================
   2. CONFIGURACIÓN
============================================ */

const tarjetasOriginales = Array.from(
    carrusel.querySelectorAll(".tarjeta-oficina")
);

const TOTAL_OFICINAS = tarjetasOriginales.length;

let indiceActual = 0;

let indiceVisual = 1;

let enMovimiento = false;

let ignorarClick = false;

let inicioDeslizamiento = 0;


/* ============================================
   3. REGISTRAR ÍNDICES
============================================ */

tarjetasOriginales.forEach((tarjeta, indice) => {

    tarjeta.dataset.indice = indice;

});


/* ============================================
   4. CREAR COPIAS PARA EL INFINITO
============================================ */

// Copia de la última tarjeta.

const copiaUltima = tarjetasOriginales[
    TOTAL_OFICINAS - 1
].cloneNode(true);


// Copia de la primera tarjeta.

const copiaPrimera = tarjetasOriginales[
    0
].cloneNode(true);


// Las copias conservan sus índices originales.

copiaUltima.dataset.indice = TOTAL_OFICINAS - 1;

copiaPrimera.dataset.indice = 0;


// Insertar copias.

carrusel.prepend(copiaUltima);

carrusel.append(copiaPrimera);


// Todas las tarjetas, incluyendo las copias.

const todasLasTarjetas = Array.from(
    carrusel.querySelectorAll(".tarjeta-oficina")
);


/* ============================================
   5. CALCULAR POSICIÓN CENTRAL
============================================ */

function obtenerDistancia() {

    const tarjeta = carrusel.querySelector(
        ".tarjeta-oficina"
    );

    const estilos = window.getComputedStyle(carrusel);

    const espacio = parseFloat(estilos.columnGap) || 0;

    return tarjeta.offsetWidth + espacio;

}


function obtenerCentro() {

    const tarjeta = carrusel.querySelector(
        ".tarjeta-oficina"
    );

    return (
        ventana.clientWidth - tarjeta.offsetWidth
    ) / 2;

}


/* ============================================
   6. POSICIONAR CARRUSEL
============================================ */

function posicionarCarrusel() {

    const distancia = obtenerDistancia();

    const centro = obtenerCentro();

    const desplazamiento =
        centro - (indiceVisual * distancia);

    carrusel.style.transform =
        `translate3d(${desplazamiento}px, 0, 0)`;

}


/* ============================================
   7. ACTUALIZAR TARJETA SELECCIONADA
============================================ */

function actualizarSeleccion() {

    todasLasTarjetas.forEach(tarjeta => {

        const indice = Number(tarjeta.dataset.indice);

        tarjeta.classList.toggle(
            "activa",
            indice === indiceActual
        );

    });

}


/* ============================================
   8. ACTUALIZAR INDICADORES
============================================ */

function actualizarIndicadores() {

    indicadores.forEach((indicador, posicion) => {

        let indice;

        if (posicion === 0) {

            indice = (
                indiceActual - 1 + TOTAL_OFICINAS
            ) % TOTAL_OFICINAS;

        } else if (posicion === 1) {

            indice = indiceActual;

        } else {

            indice = (
                indiceActual + 1
            ) % TOTAL_OFICINAS;

        }

        indicador.textContent =
            String(indice + 1).padStart(2, "0");

        indicador.dataset.indice = indice;

        indicador.classList.toggle(
            "activo",
            posicion === 1
        );

    });

}


/* ============================================
   9. CAMBIAR VIDEO PRINCIPAL
============================================ */

function actualizarVideo() {

    const tarjetaSeleccionada = tarjetasOriginales[
        indiceActual
    ];

    const nuevaRutaVideo =
        tarjetaSeleccionada.dataset.video;

    const nuevaImagen =
        tarjetaSeleccionada.dataset.imagen;


    // Evitar recargar el mismo video.

    if (videoPrincipal.getAttribute("src") === nuevaRutaVideo) {
        return;
    }


    // Cambiar imagen de portada.

    videoPrincipal.poster = nuevaImagen;


    // Cambiar video.

    videoPrincipal.pause();

    videoPrincipal.src = nuevaRutaVideo;

    videoPrincipal.load();


    // Reproducir automáticamente.

    const reproduccion = videoPrincipal.play();

    if (reproduccion !== undefined) {

        reproduccion.catch(() => {
            // El navegador puede bloquear
            // la reproducción automática.
        });

    }

}


/* ============================================
   10. ACTUALIZAR INTERFAZ
============================================ */

function actualizarInterfaz() {

    actualizarSeleccion();

    actualizarIndicadores();

    actualizarVideo();

}


/* ============================================
   11. MOVIMIENTO PRINCIPAL
============================================ */

function moverA(nuevoIndice) {

    if (enMovimiento) return;


    // Calcular dirección más corta.

    let diferencia = nuevoIndice - indiceActual;

    if (diferencia > TOTAL_OFICINAS / 2) {

        diferencia -= TOTAL_OFICINAS;

    }

    if (diferencia < -TOTAL_OFICINAS / 2) {

        diferencia += TOTAL_OFICINAS;

    }


    if (diferencia === 0) return;


    // Este movimiento está diseñado para
    // avanzar o retroceder una tarjeta.

    if (Math.abs(diferencia) > 1) return;


    enMovimiento = true;


    // Actualizar índice lógico.

    indiceActual = nuevoIndice;


    // Movimiento normal.

    indiceVisual += diferencia;


    // Actualizar contenido.

    actualizarInterfaz();


    // Activar transición suave.

    carrusel.style.transition =
        "transform 0.65s cubic-bezier(0.22, 0.8, 0.25, 1)";


    // Desplazar carrusel.

    posicionarCarrusel();

}


/* ============================================
   12. DETECTAR FINAL DE MOVIMIENTO
============================================ */

carrusel.addEventListener("transitionend", evento => {

    if (evento.propertyName !== "transform") return;


    // Si llegamos a la copia de la primera tarjeta.

    if (indiceVisual === TOTAL_OFICINAS + 1) {

        indiceVisual = 1;

        carrusel.style.transition = "none";

        posicionarCarrusel();

    }


    // Si retrocedemos hasta la copia de la última.

    else if (indiceVisual === 0) {

        indiceVisual = TOTAL_OFICINAS;

        carrusel.style.transition = "none";

        posicionarCarrusel();

    }


    // Liberar movimiento.

    enMovimiento = false;

});


/* ============================================
   13. FLECHA SIGUIENTE
============================================ */

botonSiguiente.addEventListener("click", () => {

    const siguiente = (
        indiceActual + 1
    ) % TOTAL_OFICINAS;

    moverA(siguiente);

});


/* ============================================
   14. FLECHA ANTERIOR
============================================ */

botonAnterior.addEventListener("click", () => {

    const anterior = (
        indiceActual - 1 + TOTAL_OFICINAS
    ) % TOTAL_OFICINAS;

    moverA(anterior);

});


/* ============================================
   15. SELECCIONAR TARJETA
============================================ */

carrusel.addEventListener("click", evento => {

    if (ignorarClick) return;

    const tarjeta = evento.target.closest(
        ".tarjeta-oficina"
    );

    if (!tarjeta) return;

    const nuevoIndice = Number(
        tarjeta.dataset.indice
    );

    moverA(nuevoIndice);

});


/* ============================================
   16. INDICADORES 01, 02 Y 03
============================================ */

indicadores.forEach(indicador => {

    indicador.addEventListener("click", () => {

        const nuevoIndice = Number(
            indicador.dataset.indice
        );

        moverA(nuevoIndice);

    });

});


/* ============================================
   17. DESLIZAMIENTO MÓVIL
============================================ */

ventana.addEventListener("pointerdown", evento => {

    inicioDeslizamiento = evento.clientX;

});


ventana.addEventListener("pointerup", evento => {

    const distancia =
        evento.clientX - inicioDeslizamiento;


    if (Math.abs(distancia) < 45) return;


    ignorarClick = true;


    if (distancia < 0) {

        const siguiente = (
            indiceActual + 1
        ) % TOTAL_OFICINAS;

        moverA(siguiente);

    } else {

        const anterior = (
            indiceActual - 1 + TOTAL_OFICINAS
        ) % TOTAL_OFICINAS;

        moverA(anterior);

    }


    setTimeout(() => {

        ignorarClick = false;

    }, 150);

});


/* ============================================
   18. AJUSTAR AL CAMBIAR TAMAÑO
============================================ */

window.addEventListener("resize", () => {

    carrusel.style.transition = "none";

    posicionarCarrusel();

});


/* ============================================
   19. INICIAR RULETA
============================================ */

function iniciarRuleta() {

    indiceActual = 0;

    indiceVisual = 1;

    enMovimiento = false;


    carrusel.style.transition = "none";


    actualizarInterfaz();

    posicionarCarrusel();


    // Reactivar transición después
    // de establecer la posición inicial.

    requestAnimationFrame(() => {

        requestAnimationFrame(() => {

            carrusel.style.transition =
                "transform 0.65s cubic-bezier(0.22, 0.8, 0.25, 1)";

        });

    });

}


iniciarRuleta();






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


/* ============================================
   MENÚ MÓVIL
   ESPACIO DFR
============================================ */

function configurarMenu() {

    if (!botonMenu || !menuNavegacion) {
        return;
    }

    /* ABRIR Y CERRAR */

    function cambiarEstadoMenu(abierto) {

        menuNavegacion.classList.toggle(
            "abierto",
            abierto
        );

        botonMenu.classList.toggle(
            "activo",
            abierto
        );

        document.body.classList.toggle(
            "menu-abierto",
            abierto
        );

        botonMenu.setAttribute(
            "aria-expanded",
            String(abierto)
        );

        botonMenu.setAttribute(
            "aria-label",
            abierto ? "Cerrar menú" : "Abrir menú"
        );

    }


    /* BOTÓN PRINCIPAL */

    botonMenu.addEventListener("click", (evento) => {

        evento.stopPropagation();

        const abierto =
            menuNavegacion.classList.contains("abierto");

        cambiarEstadoMenu(!abierto);

    });


    /* CERRAR AL TOCAR FUERA DEL PANEL */

    document.addEventListener("click", (evento) => {

        if (!menuNavegacion.classList.contains("abierto")) {
            return;
        }

        const clicDentroMenu =
            menuNavegacion.contains(evento.target);

        const clicEnBoton =
            botonMenu.contains(evento.target);

        if (!clicDentroMenu && !clicEnBoton) {

            cambiarEstadoMenu(false);

        }

    });


    /* CERRAR CON ESCAPE */

    document.addEventListener("keydown", (evento) => {

        if (evento.key === "Escape") {

            cambiarEstadoMenu(false);

        }

    });


    /* CERRAR AL SELECCIONAR UNA RUTA */

    menuNavegacion.querySelectorAll("a").forEach((enlace) => {

        enlace.addEventListener("click", () => {

            cambiarEstadoMenu(false);

        });

    });


    /* CERRAR AL CAMBIAR A PANTALLA ANCHA */

    window.addEventListener("resize", () => {

        if (window.innerWidth > 700) {

            cambiarEstadoMenu(false);

        }

    });

}



