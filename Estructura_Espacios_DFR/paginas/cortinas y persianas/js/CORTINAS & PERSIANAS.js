/* ============================================
   CONFIGURACIÓN DE COMEDORES
============================================ */

/*
    IMPORTANTE:

    Cambia los nombres de las imágenes por los archivos
    que tengas dentro de la carpeta "img".

    Para agregar un comedor, añade otro objeto a la lista.

    Las imágenes no se detectan automáticamente desde una
    carpeta local: deben registrarse aquí.
*/

const comedores = [
    {
        imagen: "img/cortina&persiana-01.jpg",
        nombre: "Comedor 01",
        descripcion: "Inspiración para espacios de comedor"
    },
    {
        imagen: "img/cortina&persiana-02.jpg",
        nombre: "Comedor 02",
        descripcion: "Inspiración para espacios de comedor"
    },
    {
        imagen: "img/cortina&persiana-03.jpg",
        nombre: "Comedor 03",
        descripcion: "Inspiración para espacios de comedor"
    },
    {
        imagen: "img/cortina&persiana-04.jpg",
        nombre: "Comedor 04",
        descripcion: "Inspiración para espacios de comedor"
    },
    {
        imagen: "img/cortina&persiana-05.jpg",
        nombre: "Comedor 05",
        descripcion: "Inspiración para espacios de comedor"
    },
    {
        imagen: "img/cortina&persiana-06.jpg",
        nombre: "Comedor 06",
        descripcion: "Inspiración para espacios de comedor"
    },
    {
        imagen: "img/cortina&persiana-07.jpg",
        nombre: "Comedor 07",
        descripcion: "Inspiración para espacios de comedor"
    },
    {
        imagen: "img/cortina&persiana-08.jpg",
        nombre: "Comedor 08",
        descripcion: "Inspiración para espacios de comedor"
    },
    {
        imagen: "img/cortina&persiana-09.jpg",
        nombre: "Comedor 09",
        descripcion: "Inspiración para espacios de comedor"
    },
    {
        imagen: "img/cortina&persiana-10.jpg",
        nombre: "Comedor 10",
        descripcion: "Inspiración para espacios de comedor"
    }
];


/* ============================================
   ELEMENTOS HTML
============================================ */

const galeria = document.getElementById("galeria");
const rueda = document.getElementById("rueda");

const botonAnterior = document.getElementById("anterior");
const botonSiguiente = document.getElementById("siguiente");

const numeroActual = document.getElementById("numero-actual");
const numeroTotal = document.getElementById("numero-total");

const botonMenu = document.getElementById("boton-menu");
const menuNavegacion = document.getElementById("menu-navegacion");

const videoPC = document.getElementById("video-pc");
const videoMovil = document.getElementById("video-movil");


/* ============================================
   CONFIGURACIÓN DE LA ANIMACIÓN
============================================ */

const configuracion = {

    // Pantallas anchas:
    separacionHorizontal: 0.70,
    rotacionHorizontal: 24,
    escalaLateralHorizontal: 0.78,
    profundidadHorizontal: 75,

    // Dispositivos móviles:
    separacionVertical: 0.78,
    rotacionVertical: 11,
    escalaLateralVertical: 0.79,
    profundidadVertical: 65,

    // Límites del desplazamiento táctil:
    sensibilidadTactil: 0.85,
    velocidadInercia: 0.88,

    // Velocidad de la animación:
    duracionAnimacion: 650
};


/* ============================================
   ESTADO DE LA GALERÍA
============================================ */

let tarjetas = [];

let indiceActual = 0;

let esMovil = window.matchMedia("(max-width: 700px)").matches;

let temporizadorRedimension = null;

let animacionSolicitada = false;

let ultimaPosicion = 0;

let posicionArrastre = 0;

let velocidadArrastre = 0;

let arrastrando = false;

let punteroInicial = 0;

let ultimaPosicionPuntero = 0;

let ultimoTiempoPuntero = 0;

let identificadorPuntero = null;

let posicionAnimacion = 0;

let destinoAnimacion = 0;

let velocidadAnimacion = 0;

let tiempoAnterior = 0;

let animacionInercial = false;

let temporizadorRueda = null;

let temporizadorTeclado = null;


/* ============================================
   INICIALIZACIÓN
============================================ */

function iniciarGaleria() {

    if (!rueda || !galeria) {
        console.error("No se encontraron los elementos de la galería.");
        return;
    }

    crearTarjetas();

    actualizarContador();

    posicionAnimacion = 0;
    destinoAnimacion = 0;

    renderizarGaleria(true);

    configurarEventos();

    configurarVideos();

    configurarMenu();

    comprobarImagenes();

    console.log("Galería de comedores inicializada.");
}


/* ============================================
   CREACIÓN DE LAS TARJETAS
============================================ */

function crearTarjetas() {

    rueda.innerHTML = "";

    tarjetas = [];

    if (comedores.length === 0) {

        rueda.innerHTML = `
            <p style="
                color: white;
                text-align: center;
                padding: 20px;
                font-size: 14px;
            ">
                Añade imágenes a la lista de comedores.
            </p>
        `;

        botonAnterior.disabled = true;
        botonSiguiente.disabled = true;

        numeroActual.textContent = "00";
        numeroTotal.textContent = "00";

        return;
    }

    comedores.forEach((comedor, indice) => {

        const tarjeta = document.createElement("button");

        tarjeta.type = "button";
        tarjeta.className = "tarjeta";

        tarjeta.setAttribute(
            "aria-label",
            `Seleccionar ${comedor.nombre}`
        );

        tarjeta.setAttribute("aria-pressed", "false");

        const imagen = document.createElement("img");

        imagen.src = comedor.imagen;
        imagen.alt = comedor.nombre;

        imagen.draggable = false;
        imagen.loading = indice < 3 ? "eager" : "lazy";

        imagen.decoding = "async";

        tarjeta.appendChild(imagen);

        tarjeta.addEventListener("click", () => {

            if (arrastrando) {
                return;
            }

            seleccionarComedor(indice);

        });

        tarjeta.addEventListener("keydown", (evento) => {

            if (evento.key === "Enter" || evento.key === " ") {

                evento.preventDefault();

                seleccionarComedor(indice);
            }

        });

        rueda.appendChild(tarjeta);

        tarjetas.push(tarjeta);

    });

    botonAnterior.disabled = comedores.length <= 1;
    botonSiguiente.disabled = comedores.length <= 1;

    actualizarContador();
}


/* ============================================
   NORMALIZAR ÍNDICES
============================================ */

function normalizarIndice(indice) {

    const total = comedores.length;

    if (total === 0) {
        return 0;
    }

    return ((indice % total) + total) % total;
}


/* ============================================
   SELECCIONAR UN COMEDOR
============================================ */

function seleccionarComedor(indice) {

    if (comedores.length <= 1) {
        return;
    }

    indiceActual = normalizarIndice(indice);

    destinoAnimacion = 0;
    posicionAnimacion = 0;

    velocidadAnimacion = 0;

    animacionInercial = false;

    cancelarAnimacionPendiente();

    renderizarGaleria();

    actualizarContador();
}


/* ============================================
   NAVEGACIÓN
============================================ */

function avanzar() {

    if (comedores.length <= 1) {
        return;
    }

    indiceActual = normalizarIndice(indiceActual + 1);

    reiniciarMovimiento();

    actualizarContador();

    renderizarGaleria();
}


function retroceder() {

    if (comedores.length <= 1) {
        return;
    }

    indiceActual = normalizarIndice(indiceActual - 1);

    reiniciarMovimiento();

    actualizarContador();

    renderizarGaleria();
}


/* ============================================
   REINICIAR EL MOVIMIENTO
============================================ */

function reiniciarMovimiento() {

    posicionArrastre = 0;
    velocidadArrastre = 0;

    posicionAnimacion = 0;
    destinoAnimacion = 0;

    velocidadAnimacion = 0;

    animacionInercial = false;

    cancelarAnimacionPendiente();
}


/* ============================================
   CONTADOR DE IMÁGENES
============================================ */

function actualizarContador() {

    if (comedores.length === 0) {

        numeroActual.textContent = "00";
        numeroTotal.textContent = "00";

        return;
    }

    numeroActual.textContent = String(indiceActual + 1).padStart(2, "0");

    numeroTotal.textContent = String(comedores.length).padStart(2, "0");
}


/* ============================================
   DETECTAR EL FORMATO DE PANTALLA
============================================ */

function actualizarFormato() {

    const nuevoFormato = window.matchMedia("(max-width: 700px)").matches;

    if (nuevoFormato === esMovil) {
        return;
    }

    esMovil = nuevoFormato;

    reiniciarMovimiento();

    renderizarGaleria(true);

    configurarVideos();
}


/* ============================================
   RENDERIZAR LA GALERÍA
============================================ */

function renderizarGaleria(inmediato = false) {

    if (tarjetas.length === 0) {
        return;
    }

    const total = tarjetas.length;

    tarjetas.forEach((tarjeta, indice) => {

        /*
            Calculamos la posición relativa de cada tarjeta.

            El cálculo circular permite que las imágenes
            continúen apareciendo en un ciclo infinito.
        */

        let diferencia = indice - indiceActual;

        if (diferencia > total / 2) {
            diferencia -= total;
        }

        if (diferencia < -total / 2) {
            diferencia += total;
        }

        const esActiva = diferencia === 0;

        tarjeta.classList.toggle("activa", esActiva);

        tarjeta.setAttribute(
            "aria-pressed",
            esActiva ? "true" : "false"
        );

        if (esMovil) {

            posicionarTarjetaVertical(
                tarjeta,
                diferencia,
                inmediato
            );

        } else {

            posicionarTarjetaHorizontal(
                tarjeta,
                diferencia,
                inmediato
            );

        }

        tarjeta.style.zIndex = String(
            100 - Math.abs(diferencia)
        );

        /*
            Las tarjetas que están muy lejos del centro
            se ocultan para evitar una acumulación visual.
        */

        const limiteVisible = esMovil ? 3 : 3;

        tarjeta.style.pointerEvents =
            Math.abs(diferencia) <= limiteVisible
                ? "auto"
                : "none";

        tarjeta.setAttribute(
            "tabindex",
            Math.abs(diferencia) <= limiteVisible ? "0" : "-1"
        );

    });

}


/* ============================================
   POSICIONAMIENTO HORIZONTAL
============================================ */

function posicionarTarjetaHorizontal(
    tarjeta,
    diferencia,
    inmediato = false
) {

    const distancia = Math.abs(diferencia);

    const direccion = Math.sign(diferencia);

    const ancho = tarjeta.offsetWidth;

    const desplazamiento =
        diferencia *
        ancho *
        configuracion.separacionHorizontal;

    const rotacion =
        -diferencia *
        configuracion.rotacionHorizontal;

    const escala =
        Math.pow(
            configuracion.escalaLateralHorizontal,
            distancia
        );

    const profundidad =
        -distancia *
        configuracion.profundidadHorizontal;

    const opacidad =
        distancia > 3
            ? 0
            : Math.max(0.18, 1 - distancia * 0.18);

    const filtro =
        distancia === 0
            ? "brightness(1)"
            : `brightness(${Math.max(0.55, 1 - distancia * 0.12)})`;

    tarjeta.style.opacity = String(opacidad);

    tarjeta.style.filter = filtro;

    const transformacion = `
        translate3d(
            calc(-50% + ${desplazamiento}px),
            0,
            ${profundidad}px
        )
        rotateY(${rotacion}deg)
        scale(${escala})
    `;

    if (inmediato) {

        const transicionAnterior = tarjeta.style.transition;

        tarjeta.style.transition = "none";

        tarjeta.style.transform = transformacion;

        tarjeta.offsetHeight;

        tarjeta.style.transition = transicionAnterior;

    } else {

        tarjeta.style.transform = transformacion;

    }

}


/* ============================================
   POSICIONAMIENTO VERTICAL
============================================ */

function posicionarTarjetaVertical(
    tarjeta,
    diferencia,
    inmediato = false
) {

    const distancia = Math.abs(diferencia);

    const desplazamiento =
        diferencia *
        tarjeta.offsetHeight *
        configuracion.separacionVertical;

    const rotacion =
        -diferencia *
        configuracion.rotacionVertical;

    const escala =
        Math.pow(
            configuracion.escalaLateralVertical,
            distancia
        );

    const profundidad =
        -distancia *
        configuracion.profundidadVertical;

    const opacidad =
        distancia > 3
            ? 0
            : Math.max(0.15, 1 - distancia * 0.20);

    const transformacion = `
        translate3d(
            -50%,
            calc(-50% + ${desplazamiento}px),
            ${profundidad}px
        )
        rotateX(${rotacion}deg)
        scale(${escala})
    `;

    tarjeta.style.opacity = String(opacidad);

    tarjeta.style.filter =
        distancia === 0
            ? "brightness(1)"
            : `brightness(${Math.max(0.55, 1 - distancia * 0.12)})`;

    if (inmediato) {

        const transicionAnterior = tarjeta.style.transition;

        tarjeta.style.transition = "none";

        tarjeta.style.transform = transformacion;

        tarjeta.offsetHeight;

        tarjeta.style.transition = transicionAnterior;

    } else {

        tarjeta.style.transform = transformacion;

    }

}


/* ============================================
   EVENTOS DE NAVEGACIÓN
============================================ */

function configurarEventos() {

    botonAnterior.addEventListener("click", retroceder);

    botonSiguiente.addEventListener("click", avanzar);

    /*
        Cambios en el tamaño de la ventana.
    */

    window.addEventListener("resize", () => {

        clearTimeout(temporizadorRedimension);

        temporizadorRedimension = setTimeout(() => {

            actualizarFormato();

            renderizarGaleria(true);

        }, 120);

    });

    /*
        Permitir la navegación con las flechas
        del teclado cuando el foco está en la galería.
    */

    galeria.addEventListener("keydown", (evento) => {

        if (
            evento.target instanceof HTMLButtonElement &&
            evento.target.classList.contains("tarjeta")
        ) {

            if (evento.key === "ArrowRight") {

                evento.preventDefault();

                avanzar();

            } else if (evento.key === "ArrowLeft") {

                evento.preventDefault();

                retroceder();

            } else if (evento.key === "ArrowUp" && esMovil) {

                evento.preventDefault();

                retroceder();

            } else if (evento.key === "ArrowDown" && esMovil) {

                evento.preventDefault();

                avanzar();

            }

        }

    });

    /*
        Rueda del ratón:
        en PC, cada gesto mueve una imagen.
    */

    galeria.addEventListener("wheel", (evento) => {

        if (esMovil || arrastrando) {
            return;
        }

        evento.preventDefault();

        if (temporizadorRueda) {
            return;
        }

        if (Math.abs(evento.deltaY) > Math.abs(evento.deltaX)) {

            if (evento.deltaY > 0) {
                avanzar();
            } else {
                retroceder();
            }

        } else {

            if (evento.deltaX > 0) {
                avanzar();
            } else {
                retroceder();
            }

        }

        temporizadorRueda = setTimeout(() => {

            temporizadorRueda = null;

        }, 500);

    }, { passive: false });

    /*
        Arrastre con ratón o táctil.
    */

    galeria.addEventListener("pointerdown", iniciarArrastre);

    window.addEventListener("pointermove", moverArrastre);

    window.addEventListener("pointerup", finalizarArrastre);

    window.addEventListener("pointercancel", finalizarArrastre);

}


/* ============================================
   ARRANQUE DEL ARRASTRE
============================================ */

function iniciarArrastre(evento) {

    /*
        No interceptamos clics sobre los botones de navegación.
    */

    if (evento.target.closest(".boton-flecha")) {
        return;
    }

    if (evento.pointerType === "mouse" && evento.button !== 0) {
        return;
    }

    if (comedores.length <= 1) {
        return;
    }

    arrastrando = true;

    identificadorPuntero = evento.pointerId;

    punteroInicial = esMovil
        ? evento.clientY
        : evento.clientX;

    ultimaPosicionPuntero = punteroInicial;

    ultimoTiempoPuntero = performance.now();

    velocidadArrastre = 0;

    posicionArrastre = 0;

    cancelarAnimacionPendiente();

    /*
        Evitamos que el navegador seleccione texto
        durante el arrastre con ratón.
    */

    if (evento.pointerType === "mouse") {
        evento.preventDefault();
    }

}


/* ============================================
   MOVIMIENTO DEL ARRASTRE
============================================ */

function moverArrastre(evento) {

    if (!arrastrando) {
        return;
    }

    if (
        identificadorPuntero !== null &&
        evento.pointerId !== identificadorPuntero
    ) {
        return;
    }

    const posicionPuntero = esMovil
        ? evento.clientY
        : evento.clientX;

    const ahora = performance.now();

    const desplazamiento =
        posicionPuntero - punteroInicial;

    const delta =
        posicionPuntero - ultimaPosicionPuntero;

    const deltaTiempo = Math.max(
        1,
        ahora - ultimoTiempoPuntero
    );

    velocidadArrastre = delta / deltaTiempo;

    ultimaPosicionPuntero = posicionPuntero;

    ultimoTiempoPuntero = ahora;

    posicionArrastre = desplazamiento;

    /*
        En móviles, se utiliza el desplazamiento táctil
        para determinar la dirección de la rueda.
    */

    if (esMovil) {

        if (Math.abs(desplazamiento) > 5) {

            const altoTarjeta =
                tarjetas[indiceActual]?.offsetHeight || 300;

            const desplazamientoNormalizado =
                desplazamiento / altoTarjeta;

            actualizarMovimientoTactil(
                desplazamientoNormalizado
            );

        }

    } else {

        /*
            En PC se permite el arrastre horizontal.
            El cambio definitivo de imagen se determina
            cuando el usuario suelta el puntero.
        */

        actualizarMovimientoHorizontal(desplazamiento);

    }

}


/* ============================================
   MOVIMIENTO TÁCTIL
============================================ */

function actualizarMovimientoTactil(desplazamiento) {

    const desplazamientoSuave =
        desplazamiento * configuracion.sensibilidadTactil;

    tarjetas.forEach((tarjeta, indice) => {

        let diferencia = indice - indiceActual;

        const total = tarjetas.length;

        if (diferencia > total / 2) {
            diferencia -= total;
        }

        if (diferencia < -total / 2) {
            diferencia += total;
        }

        const posicion =
            diferencia + desplazamientoSuave;

        posicionarTarjetaVertical(
            tarjeta,
            posicion,
            false
        );

        tarjeta.style.zIndex = String(
            100 - Math.round(Math.abs(posicion) * 10)
        );

    });

}


/* ============================================
   ARRASTRE HORIZONTAL CON RATÓN
============================================ */

function actualizarMovimientoHorizontal(desplazamiento) {

    const anchoTarjeta =
        tarjetas[indiceActual]?.offsetWidth || 300;

    const desplazamientoNormalizado =
        desplazamiento / anchoTarjeta;

    tarjetas.forEach((tarjeta, indice) => {

        let diferencia = indice - indiceActual;

        const total = tarjetas.length;

        if (diferencia > total / 2) {
            diferencia -= total;
        }

        if (diferencia < -total / 2) {
            diferencia += total;
        }

        const posicion =
            diferencia + desplazamientoNormalizado;

        posicionarTarjetaHorizontal(
            tarjeta,
            posicion,
            false
        );

        tarjeta.style.zIndex = String(
            100 - Math.round(Math.abs(posicion) * 10)
        );

    });

}


/* ============================================
   FINALIZAR ARRASTRE
============================================ */
function finalizarArrastre(evento) {

    if (!arrastrando) {
        return;
    }

    if (
        evento &&
        identificadorPuntero !== null &&
        evento.pointerId !== undefined &&
        evento.pointerId !== identificadorPuntero
    ) {
        return;
    }

    const desplazamiento = posicionArrastre;
    const velocidad = velocidadArrastre;

    arrastrando = false;
    identificadorPuntero = null;

    const dimension = esMovil
        ? tarjetas[indiceActual]?.offsetHeight || 300
        : tarjetas[indiceActual]?.offsetWidth || 300;

    const desplazamientoNormalizado =
        desplazamiento / dimension;

    const umbral = esMovil ? 0.18 : 0.16;

    if (Math.abs(desplazamientoNormalizado) > umbral) {

        // Calcular cuántas tarjetas se han recorrido.
        const pasos = Math.max(
            1,
            Math.round(Math.abs(desplazamientoNormalizado))
        );

        // El desplazamiento hacia la izquierda avanza
        // hacia las siguientes imágenes.
        const direccion = desplazamiento < 0 ? 1 : -1;

        indiceActual = normalizarIndice(
            indiceActual + direccion * pasos
        );

        reiniciarMovimiento();
        actualizarContador();
        renderizarGaleria();

        return;
    }

    // Si el desplazamiento fue pequeño, mantener
    // la imagen seleccionada en el centro.
    reiniciarMovimiento();
    renderizarGaleria();
}

/* ============================================
   INERCIA DE LA RUEDA MÓVIL
============================================ */

function iniciarInercia(velocidad, desplazamiento) {

    if (comedores.length <= 1) {
        renderizarGaleria();
        return;
    }

    /*
        Convertimos la velocidad del gesto
        en una distancia aproximada de inercia.
    */

    const altoTarjeta =
        tarjetas[indiceActual]?.offsetHeight || 300;

    const desplazamientoInercial =
        (velocidad * 180) / altoTarjeta;

    let desplazamientoFinal =
        desplazamiento / altoTarjeta +
        desplazamientoInercial;

    /*
        Evitamos que un gesto muy rápido
        salte demasiadas imágenes.
    */

    desplazamientoFinal = Math.max(
        -3,
        Math.min(3, desplazamientoFinal)
    );

    /*
        Si el gesto no generó suficiente movimiento,
        regresamos suavemente al centro.
    */

    if (Math.abs(desplazamientoFinal) < 0.16) {

        renderizarGaleria();

        return;
    }

    const pasos = Math.round(
        Math.abs(desplazamientoFinal)
    );

    const direccion =
        desplazamientoFinal < 0 ? 1 : -1;

    /*
        Conservamos una sensación de movimiento
        fluido, pero sin perder el control.
    */

    const totalPasos = Math.max(1, pasos);

    let pasoActual = 0;

    animacionInercial = true;

    function ejecutarPaso() {

        if (!animacionInercial) {
            return;
        }

        if (pasoActual >= totalPasos) {

            animacionInercial = false;

            posicionArrastre = 0;

            renderizarGaleria();

            return;
        }

        indiceActual = normalizarIndice(
            indiceActual + direccion
        );

        actualizarContador();

        renderizarGaleria();

        pasoActual++;

        temporizadorTeclado = setTimeout(
            ejecutarPaso,
            100
        );

    }

    ejecutarPaso();

}


/* ============================================
   CANCELAR ANIMACIONES PENDIENTES
============================================ */

function cancelarAnimacionPendiente() {

    animacionInercial = false;

    if (temporizadorTeclado) {

        clearTimeout(temporizadorTeclado);

        temporizadorTeclado = null;

    }

}


/* ============================================
   MENÚ MÓVIL
============================================ */

function configurarMenu() {

    if (!botonMenu || !menuNavegacion) {
        return;
    }

    botonMenu.addEventListener("click", () => {

        const abierto =
            menuNavegacion.classList.toggle("abierto");

        botonMenu.classList.toggle("activo", abierto);

        botonMenu.setAttribute(
            "aria-expanded",
            String(abierto)
        );

        botonMenu.setAttribute(
            "aria-label",
            abierto ? "Cerrar menú" : "Abrir menú"
        );

    });

    /*
        Cerrar el menú al seleccionar un enlace.
    */

    menuNavegacion.querySelectorAll("a").forEach((enlace) => {

        enlace.addEventListener("click", () => {

            menuNavegacion.classList.remove("abierto");

            botonMenu.classList.remove("activo");

            botonMenu.setAttribute("aria-expanded", "false");

            botonMenu.setAttribute("aria-label", "Abrir menú");

        });

    });

    /*
        Cerrar el menú si se pasa a una pantalla ancha.
    */

    window.addEventListener("resize", () => {

        if (window.innerWidth > 700) {

            menuNavegacion.classList.remove("abierto");

            botonMenu.classList.remove("activo");

            botonMenu.setAttribute("aria-expanded", "false");

            botonMenu.setAttribute("aria-label", "Abrir menú");

        }

    });

}


/* ============================================
   VIDEOS ADAPTATIVOS
============================================ */

function configurarVideos() {

    if (!videoPC || !videoMovil) {
        return;
    }

    const videoActivo = esMovil
        ? videoMovil
        : videoPC;

    const videoInactivo = esMovil
        ? videoPC
        : videoMovil;

    /*
        Detenemos el vídeo que no corresponde
        al formato actual.
    */

    videoInactivo.pause();

    /*
        Intentamos reproducir el vídeo activo.
        El navegador puede impedirlo según sus
        políticas de reproducción automática.
    */

    if (videoActivo.paused) {

        const intento = videoActivo.play();

        if (intento && typeof intento.catch === "function") {

            intento.catch((error) => {

                console.warn(
                    "El navegador no permitió la reproducción automática:",
                    error
                );

            });

        }

    }

}


/* ============================================
   COMPROBAR IMÁGENES
============================================ */

function comprobarImagenes() {

    tarjetas.forEach((tarjeta, indice) => {

        const imagen = tarjeta.querySelector("img");

        imagen.addEventListener("error", () => {

            console.error(
                `No se pudo cargar la imagen: ${comedores[indice].imagen}`
            );

            /*
                Mostramos un fondo neutro cuando
                la ruta de una imagen es incorrecta.
            */

            tarjeta.style.background =
                "linear-gradient(135deg, #333333, #171717)";

            imagen.style.opacity = "0";

        });

        imagen.addEventListener("load", () => {

            imagen.style.opacity = "1";

        });

    });

}


/* ============================================
   VISIBILIDAD DE LA PÁGINA
============================================ */

document.addEventListener("visibilitychange", () => {

    if (document.hidden) {

        videoPC?.pause();

        videoMovil?.pause();

    } else {

        configurarVideos();

    }

});


/* ============================================
   INICIAR TODO
============================================ */

document.addEventListener("DOMContentLoaded", iniciarGaleria);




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
