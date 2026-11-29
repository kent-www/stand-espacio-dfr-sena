
/* =========================================
   ESPACIO DFR
   RULETA INFINITA DE VIDEOS
   MOVIMIENTO CONTINUO
========================================= */


/* =========================================
   1. CONFIGURACIÓN DE VIDEOS
========================================= */

const videos = Array.from({ length: 15 }, (_, i) => {
    const numero = String(i + 1).padStart(2, "0");

    return {
        numero: i + 1,
        video: `img/comedor-${numero}.mp4`,
        poster: `img/comedor-${numero}.png`
    };
});


/* =========================================
   2. ELEMENTOS HTML
========================================= */

const videoPrincipal = document.getElementById("videoPrincipal");
const numeroVideo = document.getElementById("numeroVideo");

const ruleta = document.getElementById("ruleta");
const botonAnterior = document.getElementById("anterior");
const botonSiguiente = document.getElementById("siguiente");


/* =========================================
   3. CONFIGURACIÓN GENERAL
========================================= */

// El video inicial es el número 4.
let seleccionado = 3;

// Cantidad de tarjetas visibles.
const cantidadTarjetas = 7;

// Tiempo de desplazamiento.
const duracionAnimacion = 650;

// Estado de la animación.
let animando = false;

// Dirección:
//  1 = avanzar
// -1 = retroceder

let direccionActual = 0;


/* =========================================
   4. FUNCIONES AUXILIARES
========================================= */

// Mantiene los números entre 0 y 14.
function indiceCircular(indice) {
    return (
        (indice % videos.length) +
        videos.length
    ) % videos.length;
}


// Devuelve el video correspondiente.
function obtenerVideo(indice) {
    return videos[indiceCircular(indice)];
}


// Distancia entre dos valores.
function interpolar(inicio, final, progreso) {
    return inicio + (final - inicio) * progreso;
}


// Suavizado de movimiento.
function suavizar(valor) {
    return valor < 0.5
        ? 4 * valor * valor * valor
        : 1 - Math.pow(-2 * valor + 2, 3) / 2;
}


/* =========================================
   5. GEOMETRÍA DE LA RULETA
========================================= */

/*
    Cada tarjeta tiene una posición en la curva.

    -3 = extremo superior
    -2 = superior intermedia
    -1 = superior cercana
     0 = seleccionada
     1 = inferior cercana
     2 = inferior intermedia
     3 = extremo inferior

    X = posición horizontal.
    Y = posición vertical.
    R = rotación.
    S = escala.
    O = opacidad.
*/

const posiciones = [
    { x: 35, y: 5,  r: -28, s: .85, o: .24 },
    { x: 55, y: 20, r: -19, s: .92, o: .78 },
    { x: 72, y: 35, r: -9,  s: .97, o: .96 },
    { x: 77, y: 50, r: 0,   s: 1.05, o: 1 },
    { x: 72, y: 65, r: 9,   s: .97, o: .96 },
    { x: 55, y: 80, r: 19,  s: .92, o: .78 },
    { x: 35, y: 95, r: 28,  s: .85, o: .24 }
];


/* =========================================
   6. CREAR TARJETAS
========================================= */

const tarjetas = [];

function crearTarjetas() {

    ruleta.innerHTML = "";
    tarjetas.length = 0;

    for (let i = 0; i < cantidadTarjetas; i++) {

        const tarjeta = document.createElement("article");

        tarjeta.className = "tarjeta-ruleta";

        const imagen = document.createElement("img");

        imagen.alt = "Video de comedor";

        const indice = document.createElement("span");

        indice.className = "indice";

        tarjeta.appendChild(imagen);
        tarjeta.appendChild(indice);

        tarjeta.addEventListener("click", () => {

            if (animando) return;

            const diferencia = i - 3;

            if (diferencia !== 0) {
                moverRuleta(diferencia);
            }

        });

        ruleta.appendChild(tarjeta);

        tarjetas.push({
            elemento: tarjeta,
            imagen: imagen,
            indice: indice,
            posicion: 0,
            indiceVideo: 0
        });

    }

}


/* =========================================
   7. ACTUALIZAR CONTENIDO DE TARJETAS
========================================= */

function actualizarContenido() {

    tarjetas.forEach((tarjeta, i) => {

        const desplazamiento = i - 3;

        const indiceReal = indiceCircular(
            seleccionado + desplazamiento
        );

        const video = obtenerVideo(indiceReal);

        tarjeta.indiceVideo = indiceReal;

        tarjeta.imagen.src = video.poster;

        tarjeta.indice.textContent = video.numero;

    });

}


/* =========================================
   8. DIBUJAR POSICIÓN DE TARJETAS
========================================= */

function dibujarTarjeta(tarjeta, posicion) {

    const x = posicion.x;
    const y = posicion.y;
    const r = posicion.r;
    const s = posicion.s;
    const o = posicion.o;

    tarjeta.style.left = `${x}%`;
    tarjeta.style.top = `${y}%`;

    tarjeta.style.opacity = o;

    tarjeta.style.transform = `
        translate(-50%, -50%)
        rotate(${r}deg)
        scale(${s})
    `;

    tarjeta.style.zIndex = Math.round(
        10 - Math.abs(y - 50) / 10
    );

}


/* =========================================
   9. DIBUJAR TODA LA RULETA
========================================= */

function dibujarRuleta() {

    tarjetas.forEach((tarjeta, i) => {

        const posicion = posiciones[i];

        tarjeta.elemento.classList.remove(
            "pos--3",
            "pos--2",
            "pos--1",
            "pos-0",
            "pos-1",
            "pos-2",
            "pos-3"
        );

        tarjeta.elemento.classList.add(
            `pos-${i - 3}`
        );

        dibujarTarjeta(
            tarjeta.elemento,
            posicion
        );

    });

}


/* =========================================
   10. ACTUALIZAR VIDEO PRINCIPAL
========================================= */

function actualizarVideoPrincipal() {

    const video = obtenerVideo(seleccionado);

    if (videoPrincipal.dataset.videoActual !== video.video) {

        videoPrincipal.pause();

        videoPrincipal.src = video.video;

        videoPrincipal.dataset.videoActual = video.video;

        videoPrincipal.load();

        const promesa = videoPrincipal.play();

        if (promesa && typeof promesa.catch === "function") {
            promesa.catch(() => {
                // El video podrá reproducirse cuando
                // el navegador permita la reproducción.
            });
        }

    }

    numeroVideo.textContent =
        `VIDEO ${video.numero} / ${videos.length}`;

}


/* =========================================
   11. ANIMACIÓN CONTINUA
========================================= */

function animarMovimiento(direccion) {

    if (animando) return;

    animando = true;

    direccionActual = direccion;

    const inicio = performance.now();

    /*
       Guardamos las posiciones iniciales.
       Así cada tarjeta se desplaza desde donde está,
       sin saltar a otra ubicación.
    */

    const posicionesIniciales = tarjetas.map((_, i) => ({
        ...posiciones[i]
    }));

    /*
       La nueva posición de cada tarjeta corresponde
       a la posición vecina de la curva.
    */

    const posicionesFinales = tarjetas.map((_, i) => {

        const nuevaPosicion = i - direccion;

        if (nuevaPosicion < 0 || nuevaPosicion > 6) {

            /*
               La tarjeta que sale por un extremo
               se prepara fuera de la zona visible.
            */

            return direccion === 1
                ? {
                    x: 12,
                    y: -12,
                    r: -38,
                    s: .65,
                    o: 0
                }
                : {
                    x: 12,
                    y: 112,
                    r: 38,
                    s: .65,
                    o: 0
                };

        }

        return { ...posiciones[nuevaPosicion] };

    });


    function cuadro(actual) {

        const tiempo = Math.min(
            (actual - inicio) / duracionAnimacion,
            1
        );

        const progreso = suavizar(tiempo);

        tarjetas.forEach((tarjeta, i) => {

            const desde = posicionesIniciales[i];
            const hasta = posicionesFinales[i];

            const posicionAnimada = {

                x: interpolar(
                    desde.x,
                    hasta.x,
                    progreso
                ),

                y: interpolar(
                    desde.y,
                    hasta.y,
                    progreso
                ),

                r: interpolar(
                    desde.r,
                    hasta.r,
                    progreso
                ),

                s: interpolar(
                    desde.s,
                    hasta.s,
                    progreso
                ),

                o: interpolar(
                    desde.o,
                    hasta.o,
                    progreso
                )

            };

            dibujarTarjeta(
                tarjeta.elemento,
                posicionAnimada
            );

        });


        if (tiempo < 1) {

            requestAnimationFrame(cuadro);

        } else {

            finalizarMovimiento(direccion);

        }

    }

    requestAnimationFrame(cuadro);

}


/* =========================================
   12. FINALIZAR MOVIMIENTO
========================================= */

function finalizarMovimiento(direccion) {

    seleccionado = indiceCircular(
        seleccionado + direccion
    );

    /*
       Actualizamos el contenido de las tarjetas
       cuando termina el desplazamiento.
    */

    actualizarContenido();

    /*
       Recolocamos las siete tarjetas en sus
       posiciones definitivas.
    */

    dibujarRuleta();

    /*
       Cambiamos el video principal.
    */

    actualizarVideoPrincipal();

    animando = false;

    direccionActual = 0;

}


/* =========================================
   13. MOVER RULETA
========================================= */

function moverRuleta(direccion) {

    if (animando) return;

    if (direccion === 0) return;

    const paso = Math.sign(direccion);

    /*
       Por ahora cada pulsación mueve una posición.
       Se conserva el movimiento individual para
       mantener la animación continua.
    */

    animarMovimiento(paso);

}


/* =========================================
   14. BOTONES
========================================= */

if (botonAnterior) {

    botonAnterior.addEventListener("click", () => {
        moverRuleta(-1);
    });

}

if (botonSiguiente) {

    botonSiguiente.addEventListener("click", () => {
        moverRuleta(1);
    });

}


/* =========================================
   15. RUEDA DEL RATÓN
========================================= */

let ultimoScroll = 0;

ruleta.addEventListener("wheel", (evento) => {

    evento.preventDefault();

    if (animando) return;

    const ahora = Date.now();

    if (ahora - ultimoScroll < 750) return;

    ultimoScroll = ahora;

    moverRuleta(
        evento.deltaY > 0 ? 1 : -1
    );

}, { passive: false });


/* =========================================
   16. TECLADO
========================================= */

document.addEventListener("keydown", (evento) => {

    if (evento.key === "ArrowDown") {
        moverRuleta(1);
    }

    if (evento.key === "ArrowUp") {
        moverRuleta(-1);
    }

});


/* =========================================
   17. ARRASTRAR CON EL DEDO O RATÓN
========================================= */

let inicioArrastre = null;

ruleta.addEventListener("pointerdown", (evento) => {

    inicioArrastre = {
        x: evento.clientX,
        y: evento.clientY
    };

});

ruleta.addEventListener("pointerup", (evento) => {

    if (!inicioArrastre || animando) return;

    const diferenciaY =
        evento.clientY - inicioArrastre.y;

    const diferenciaX =
        evento.clientX - inicioArrastre.x;

    inicioArrastre = null;

    if (Math.abs(diferenciaY) < 35 &&
        Math.abs(diferenciaX) < 35) {
        return;
    }

    if (Math.abs(diferenciaY) >= Math.abs(diferenciaX)) {

        moverRuleta(diferenciaY < 0 ? 1 : -1);

    } else {

        moverRuleta(diferenciaX < 0 ? 1 : -1);

    }

});

ruleta.addEventListener("pointercancel", () => {
    inicioArrastre = null;
});


/* =========================================
   18. INICIALIZAR GALERÍA
========================================= */

function iniciarGaleria() {

    if (!ruleta || !videoPrincipal || !numeroVideo) {
        console.error(
            "No se encontraron los elementos necesarios de la galería."
        );
        return;
    }

    crearTarjetas();

    actualizarContenido();

    dibujarRuleta();

    actualizarVideoPrincipal();

}

iniciarGaleria();


/* =========================================
   ESPACIO DFR
   MENÚ MÓVIL Y COLECCIONES
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const encabezado = document.querySelector(".barra-superior");

    const botonMenu = document.getElementById("botonMenu");

    const menuMovil = document.getElementById("menuMovil");

    const botonColecciones = document.getElementById("abrirColeccionesNav");

    const menuColecciones = document.getElementById("menuColeccionesNav");

    if (
        !encabezado ||
        !botonMenu ||
        !menuMovil ||
        !botonColecciones ||
        !menuColecciones
    ) {
        return;
    }

    const esMovil = () => window.innerWidth <= 760;


    /* =====================================
       ABRIR Y CERRAR MENÚ PRINCIPAL
    ===================================== */

    function abrirMenu() {

        encabezado.classList.add("menu-abierto");

        botonMenu.classList.add("activo");

        botonMenu.setAttribute("aria-expanded", "true");

        botonMenu.setAttribute("aria-label", "Cerrar menú");

    }

    function cerrarMenu() {

        encabezado.classList.remove("menu-abierto");

        botonMenu.classList.remove("activo");

        botonMenu.setAttribute("aria-expanded", "false");

        botonMenu.setAttribute("aria-label", "Abrir menú");

        cerrarColecciones();

    }

    botonMenu.addEventListener("click", () => {

        const estaAbierto = encabezado.classList.contains("menu-abierto");

        if (estaAbierto) {
            cerrarMenu();
        } else {
            abrirMenu();
        }

    });


    /* =====================================
       DESPLEGABLE DE COLECCIONES
    ===================================== */

    function abrirColecciones() {

        menuColecciones.hidden = false;

        botonColecciones.setAttribute("aria-expanded", "true");

    }

    function cerrarColecciones() {

        menuColecciones.hidden = true;

        botonColecciones.setAttribute("aria-expanded", "false");

    }

    botonColecciones.addEventListener("click", (evento) => {

        evento.stopPropagation();

        const estaAbierto = !menuColecciones.hidden;

        if (estaAbierto) {
            cerrarColecciones();
        } else {
            abrirColecciones();
        }

    });


    /* =====================================
       CERRAR AL SELECCIONAR UNA OPCIÓN
    ===================================== */

    menuMovil.querySelectorAll("a").forEach((enlace) => {

        enlace.addEventListener("click", () => {

            if (esMovil()) {
                cerrarMenu();
            }

        });

    });


    /* =====================================
       CERRAR AL PULSAR FUERA
    ===================================== */

    document.addEventListener("click", (evento) => {

        if (!esMovil()) return;

        if (!encabezado.contains(evento.target)) {
            cerrarMenu();
        }

    });


    /* =====================================
       CERRAR CON LA TECLA ESCAPE
    ===================================== */

    document.addEventListener("keydown", (evento) => {

        if (evento.key === "Escape") {

            cerrarMenu();

            botonMenu.focus();

        }

    });


    /* =====================================
       CAMBIO DE TAMAÑO DE PANTALLA
    ===================================== */

    window.addEventListener("resize", () => {

        if (!esMovil()) {
            cerrarMenu();
        }

    });

});
