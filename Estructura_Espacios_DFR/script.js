/* =========================================================
   ESPACIO DFR
   FUNCIONES PRINCIPALES
========================================================= */


// =========================================================
// MENÚ MÓVIL
// =========================================================
/*
const menuMovil = document.getElementById("menuMovil");
const menu = document.querySelector(".menu");

menuMovil.addEventListener("click", () => {

    menu.classList.toggle("activo");

});

*/
/*
/* =========================================================
   MENÚ MÓVIL - ESPACIO DFR
========================================================= 

const menuMovil = document.getElementById("menuMovil");
const menu = document.querySelector(".menu");

// Abrir y cerrar con el botón de las tres rayitas
menuMovil.addEventListener("click", (evento) => {

    evento.stopPropagation();
    menu.classList.toggle("activo");

});

// Cerrar al seleccionar cualquier enlace
menu.querySelectorAll("a").forEach((enlace) => {

    enlace.addEventListener("click", () => {

        menu.classList.remove("activo");

    });

});

// Cerrar al hacer clic fuera del menú
document.addEventListener("click", (evento) => {

    if (
        menu.classList.contains("activo") &&
        !menu.contains(evento.target) &&
        !menuMovil.contains(evento.target)
    ) {

        menu.classList.remove("activo");

    }

});

// Cerrar al presionar Escape
document.addEventListener("keydown", (evento) => {

    if (evento.key === "Escape") {

        menu.classList.remove("activo");

    }

});

*/


/* ============================================
   MENÚ MÓVIL — ESPACIO DFR
============================================ */

function configurarMenu() {

    const botonMenu = document.getElementById("menuMovil");
    const menuNavegacion = document.querySelector(".menu");

    if (!botonMenu || !menuNavegacion) {
        return;
    }

    // Abrir y cerrar el menú
    botonMenu.addEventListener("click", (evento) => {

        evento.stopPropagation();

        const abierto =
            menuNavegacion.classList.toggle("activo");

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

    // Cerrar al seleccionar un enlace
    menuNavegacion.querySelectorAll("a").forEach((enlace) => {

        enlace.addEventListener("click", () => {

            menuNavegacion.classList.remove("activo");

            botonMenu.classList.remove("activo");

            botonMenu.setAttribute("aria-expanded", "false");

            botonMenu.setAttribute("aria-label", "Abrir menú");

        });

    });

    // Cerrar al hacer clic fuera del menú
    document.addEventListener("click", (evento) => {

        if (
            menuNavegacion.classList.contains("activo") &&
            !menuNavegacion.contains(evento.target) &&
            !botonMenu.contains(evento.target)
        ) {

            menuNavegacion.classList.remove("activo");

            botonMenu.classList.remove("activo");

            botonMenu.setAttribute("aria-expanded", "false");

            botonMenu.setAttribute("aria-label", "Abrir menú");

        }

    });

    // Cerrar con Escape
    document.addEventListener("keydown", (evento) => {

        if (evento.key === "Escape") {

            menuNavegacion.classList.remove("activo");

            botonMenu.classList.remove("activo");

            botonMenu.setAttribute("aria-expanded", "false");

            botonMenu.setAttribute("aria-label", "Abrir menú");

        }

    });

    // Cerrar al cambiar a una pantalla ancha
    window.addEventListener("resize", () => {

        if (window.innerWidth > 700) {

            menuNavegacion.classList.remove("activo");

            botonMenu.classList.remove("activo");

            botonMenu.setAttribute("aria-expanded", "false");

            botonMenu.setAttribute("aria-label", "Abrir menú");

        }

    });

}

// Ejecutar la configuración
configurarMenu();



// =========================================================
// BUSCADOR
// =========================================================

const botonBuscar = document.getElementById("botonBuscar");
const buscador = document.getElementById("buscador");
const cerrarBusqueda = document.getElementById("cerrarBusqueda");
const inputBusqueda = document.getElementById("inputBusqueda");


// ABRIR BUSCADOR

if (botonBuscar && buscador && inputBusqueda) {

    botonBuscar.addEventListener("click", () => {

        buscador.classList.add("activo");

        setTimeout(() => {
            inputBusqueda.focus();
        }, 300);

    });

}


// CERRAR BUSCADOR

if (cerrarBusqueda && buscador) {

    cerrarBusqueda.addEventListener("click", () => {

        buscador.classList.remove("activo");

    });

}


// REALIZAR BÚSQUEDA

if (inputBusqueda) {

    inputBusqueda.addEventListener("keydown", (evento) => {

        if (evento.key === "Enter") {

            const busqueda = inputBusqueda.value.trim();

            if (busqueda !== "") {

                alert(
                    "Buscando muebles relacionados con: " + busqueda
                );

            }

        }

    });

}


/*
// =========================================================
// CARRITO
// =========================================================

const botonCarrito = document.getElementById("botonCarrito");

const cerrarCarrito = document.getElementById("cerrarCarrito");

const carritoPanel = document.getElementById("carritoPanel");

const overlay = document.getElementById("overlay");


botonCarrito.addEventListener("click", () => {

    carritoPanel.classList.add("activo");

    overlay.classList.add("activo");

});


cerrarCarrito.addEventListener("click", cerrarCarritoFuncion);

overlay.addEventListener("click", cerrarCarritoFuncion);


function cerrarCarritoFuncion() {

    carritoPanel.classList.remove("activo");

    overlay.classList.remove("activo");

}


// =========================================================
// CONTADOR DEL CARRITO
// =========================================================

let cantidadCarrito = 0;

const contadorCarrito =
    document.getElementById("contadorCarrito");


function agregarAlCarrito() {

    cantidadCarrito++;

    contadorCarrito.textContent =
        cantidadCarrito;

}
*/

// =========================================================
// ANIMACIÓN AL HACER SCROLL
// =========================================================

const elementos = document.querySelectorAll(
    ".tarjeta, .beneficio, .nosotros-texto"
);


const observador = new IntersectionObserver(

    (entradas) => {

        entradas.forEach((entrada) => {

            if (entrada.isIntersecting) {

                entrada.target.classList.add("visible");

            }

        });

    },

    {
        threshold: 0.15
    }

);


elementos.forEach((elemento) => {

    observador.observe(elemento);

});





document.addEventListener("DOMContentLoaded", () => {

    const botonMenu = document.getElementById("menuMovil");
    const panelMenu = document.querySelector(".menu");

    if (!botonMenu || !panelMenu) return;

    // Abrir y cerrar con las tres rayitas
    botonMenu.addEventListener("click", () => {
        panelMenu-menuMovil.classList.remove("falso");
    });

    // Cerrar automáticamente al tocar cualquier enlace
    panelMenu.querySelectorAll("a").forEach((enlace) => {
        enlace.addEventListener("click", () => {
            panelMenu-menuMovil.classList.toggle("falso");
        });
    })

});
/*
// =========================================================
// BOTÓN DE USUARIO
// =========================================================

const botonUsuario =
    document.getElementById("botonUsuario");


botonUsuario.addEventListener("click", () => {

    alert(
        "Área de clientes de Espacio DFR.\n\n" +
        "Próximamente podrás iniciar sesión."
    );

});



document.querySelectorAll('.btn-principal').forEach(boton => {
    boton.addEventListener('click', () => {
        boton.classList.toggle('activo');
    });
});

document.querySelectorAll('.btn-secundario').forEach(boton => {
    boton.addEventListener('click', () => {
        boton.classList.toggle('activo');
    });
});
*/


/*

document.querySelectorAll(".grid-colecciones").forEach(carrusel => {

    let presionado = false;
    let inicioX = 0;
    let scrollInicial = 0;

    carrusel.addEventListener("mousedown", (e) => {

        if (e.button !== 0) return;
        if (e.target.closest("a")) return;

        presionado = true;

        inicioX = e.clientX;
        scrollInicial = carrusel.scrollLeft;

    });

    window.addEventListener("mousemove", (e) => {

        if (!presionado) return;

        e.preventDefault();

        const movimiento = e.clientX - inicioX;

        carrusel.scrollLeft = scrollInicial - movimiento;

    });

    window.addEventListener("mouseup", () => {

        presionado = false;

    });

});


document.querySelectorAll(".contenedor-carrusel").forEach(contenedor => {

    const carrusel = contenedor.querySelector(".grid-colecciones");
    const izquierda = contenedor.querySelector(".flecha-carrusel.izquierda");
    const derecha = contenedor.querySelector(".flecha-carrusel.derecha");

    // Cantidad de desplazamiento por clic
    const desplazamiento = 300;

    derecha.addEventListener("click", () => {
        carrusel.scrollLeft += desplazamiento;
    });

    izquierda.addEventListener("click", () => {
        carrusel.scrollLeft -= desplazamiento;
    });

});

*/


/* =========================================
   ESPACIO DFR - CONTROL DE FLECHAS
========================================= 

document.querySelectorAll(".contenedor-carrusel").forEach(contenedor => {

    const carrusel = contenedor.querySelector(".grid-colecciones");
    const izquierda = contenedor.querySelector(".flecha-carrusel.izquierda");
    const derecha = contenedor.querySelector(".flecha-carrusel.derecha");

    if (!carrusel || !izquierda || !derecha) return;

    let intervalo = null;
    let temporizador = null;
    let movimientoContinuo = false;
    let botonActivo = false;

    const velocidad = 700;


    // CALCULAR DISTANCIA DE UNA TARJETA

    function distanciaTarjeta() {

        const tarjeta = carrusel.querySelector(".tarjeta");

        if (!tarjeta) return 250;

        const ancho = tarjeta.getBoundingClientRect().width;
        const espacio = parseFloat(getComputedStyle(carrusel).gap) || 0;

        return ancho + espacio;
    }


    // MOVER EL CARRUSEL

    function mover(direccion) {

    const distancia = distanciaTarjeta();

    const maximo = carrusel.scrollWidth - carrusel.clientWidth;

    const destino = Math.max(
        0,
        Math.min(
            maximo,
            carrusel.scrollLeft + distancia * direccion
        )
    );

    carrusel.scrollTo({
        left: destino,
        behavior: "smooth"
    });

}


    // DETENER MOVIMIENTO

    function detener() {

        clearTimeout(temporizador);
        clearInterval(intervalo);

        temporizador = null;
        intervalo = null;

        botonActivo = false;
        movimientoContinuo = false;

    }


    // INICIAR PULSACIÓN

    function iniciar(direccion) {

        if (botonActivo) return;

        botonActivo = true;
        movimientoContinuo = false;

        temporizador = setTimeout(() => {

            if (!botonActivo) return;

            movimientoContinuo = true;

            intervalo = setInterval(() => {

                const maximo = carrusel.scrollWidth - carrusel.clientWidth;

                if (direccion === 1 && carrusel.scrollLeft >= maximo - 2) {
                    detener();
                    return;
                }

                if (direccion === -1 && carrusel.scrollLeft <= 2) {
                    detener();
                    return;
                }

                mover(direccion);

            }, velocidad);

        }, 300);

    }


    // TERMINAR PULSACIÓN

    function terminar(direccion) {

        if (!botonActivo) return;

        const fueContinuo = movimientoContinuo;

        detener();

        if (!fueContinuo) {
            mover(direccion);
        }

    }


    // CONFIGURAR CADA FLECHA

    function configurar(boton, direccion) {

        boton.addEventListener("mousedown", evento => {
            if (evento.button !== 0) return;
            evento.preventDefault();
            iniciar(direccion);
        });

        boton.addEventListener("mouseup", () => {
            terminar(direccion);
        });

        boton.addEventListener("mouseleave", () => {
            if (botonActivo) detener();
        });

        boton.addEventListener("touchstart", evento => {
            evento.preventDefault();
            iniciar(direccion);
        }, { passive: false });

        boton.addEventListener("touchend", () => {
            terminar(direccion);
        });

        boton.addEventListener("touchcancel", detener);

        boton.addEventListener("contextmenu", evento => {
            evento.preventDefault();
        });

    }


    configurar(izquierda, -1);
    configurar(derecha, 1);


    // SI SE SUELTA FUERA DEL BOTÓN

    window.addEventListener("mouseup", () => {
        if (botonActivo) detener();
    });

    window.addEventListener("touchend", () => {
        if (botonActivo) detener();
    });

    window.addEventListener("blur", detener);

});



console.log("DIAGNÓSTICO DEL CARRUSEL");

document.querySelectorAll(".flecha-carrusel").forEach((boton, indice) => {

    console.log("Botón encontrado:", indice, boton);

    boton.addEventListener("click", () => {

        console.log("¡EL BOTÓN SÍ RECIBIÓ EL CLIC!", indice);

        const contenedor = boton.closest(".contenedor-carrusel");
        const carrusel = contenedor?.querySelector(".grid-colecciones");

        console.log("Contenedor:", contenedor);
        console.log("Carrusel:", carrusel);

        if (carrusel) {
            carrusel.scrollLeft += indice === 0 ? -300 : 300;
        }

    });

});
*/





/* =========================================
   ESPACIO DFR - CONTROL DE FLECHAS
   CLIC Y MOVIMIENTO CONTINUO
========================================= */

document.querySelectorAll(".contenedor-carrusel").forEach(contenedor => {

    const carrusel = contenedor.querySelector(".grid-colecciones");
    const izquierda = contenedor.querySelector(".flecha-carrusel.izquierda");
    const derecha = contenedor.querySelector(".flecha-carrusel.derecha");

    if (!carrusel || !izquierda || !derecha) return;

    let temporizador = null;
    let intervalo = null;
    let botonActivo = false;
    let movimientoContinuo = false;
    let direccionActiva = 0;

    const velocidad = 600;

    // CALCULAR DISTANCIA DE UNA TARJETA
    function distanciaTarjeta() {

        const tarjeta = carrusel.querySelector(".tarjeta");

        if (!tarjeta) return 250;

        const ancho = tarjeta.getBoundingClientRect().width;
        const espacio = parseFloat(getComputedStyle(carrusel).gap) || 0;

        return ancho + espacio;
    }

    // MOVER EL CARRUSEL
    function mover(direccion) {

        const distancia = distanciaTarjeta();
        const maximo = carrusel.scrollWidth - carrusel.clientWidth;

        const destino = Math.max(
            0,
            Math.min(
                maximo,
                carrusel.scrollLeft + distancia * direccion
            )
        );

        carrusel.scrollTo({
            left: destino,
            behavior: "smooth"
        });
    }

    // DETENER MOVIMIENTO
    function detener() {

        clearTimeout(temporizador);
        clearInterval(intervalo);

        temporizador = null;
        intervalo = null;

        botonActivo = false;
        movimientoContinuo = false;
        direccionActiva = 0;
    }

    // INICIAR MOVIMIENTO
    function iniciar(direccion, evento) {

        if (evento.button !== undefined && evento.button !== 0) return;

        if (botonActivo) return;

        evento.preventDefault();

        botonActivo = true;
        direccionActiva = direccion;
        movimientoContinuo = false;

        temporizador = setTimeout(() => {

            if (!botonActivo) return;

            movimientoContinuo = true;

            intervalo = setInterval(() => {

                const maximo = carrusel.scrollWidth - carrusel.clientWidth;

                if (
                    (direccionActiva === 1 && carrusel.scrollLeft >= maximo - 2) ||
                    (direccionActiva === -1 && carrusel.scrollLeft <= 2)
                ) {
                    detener();
                    return;
                }

                mover(direccionActiva);

            }, velocidad);

        }, 350);
    }

    // FINALIZAR MOVIMIENTO
    function terminar() {

        if (!botonActivo) return;

        const direccion = direccionActiva;
        const fueContinuo = movimientoContinuo;

        detener();

        // Un solo movimiento cuando es un clic corto
        if (!fueContinuo) {
            mover(direccion);
        }
    }

    // CONFIGURAR FLECHAS
    function configurar(boton, direccion) {

        boton.addEventListener("pointerdown", evento => {
            iniciar(direccion, evento);
        });

        window.addEventListener("pointerup", terminar);

        window.addEventListener("pointercancel", detener);
    }

    configurar(izquierda, -1);
    configurar(derecha, 1);

    window.addEventListener("blur", detener);

});





/* =========================================
   ESPACIO DFR - ARRASTRAR CARRUSEL CON MOUSE
=========================================

document.querySelectorAll(".grid-colecciones").forEach(carrusel => {

    let presionando = false;
    let inicioX = 0;
    let desplazamientoInicial = 0;
    let seArrastro = false;

    carrusel.addEventListener("mousedown", evento => {

        // Solo funciona con el botón izquierdo del mouse
        if (evento.button !== 0) return;

        presionando = true;
        seArrastro = false;

        inicioX = evento.pageX;
        desplazamientoInicial = carrusel.scrollLeft;

    });

    document.addEventListener("mousemove", evento => {

        if (!presionando) return;

        const distancia = evento.pageX - inicioX;

        // Evita confundir un clic normal con un arrastre
        if (Math.abs(distancia) > 5) {
            seArrastro = true;
        }

        if (seArrastro) {
            evento.preventDefault();

            carrusel.scrollLeft = desplazamientoInicial - distancia;
        }

    });

    document.addEventListener("mouseup", () => {

        presionando = false;

    });

    // Evita abrir un producto si el usuario acaba de arrastrar
    carrusel.addEventListener("click", evento => {

        if (seArrastro) {
            evento.preventDefault();
            evento.stopPropagation();
            seArrastro = false;
        }

    }, true);

    // Evita que el navegador arrastre las imágenes por separado
    carrusel.addEventListener("dragstart", evento => {
        evento.preventDefault();
    });

});

*/


/* =========================================
   ESPACIO DFR - ARRASTRE FLUIDO CON MOUSE
========================================= */

document.querySelectorAll(".grid-colecciones").forEach(carrusel => {

    let presionando = false;
    let inicioX = 0;
    let posicionInicial = 0;

    let velocidad = 0;
    let ultimaX = 0;
    let ultimoTiempo = 0;

    let animacion = null;
    let seArrastro = false;

    // INICIAR ARRASTRE
    carrusel.addEventListener("mousedown", evento => {

        if (evento.button !== 0) return;

        presionando = true;
        seArrastro = false;

        inicioX = evento.pageX;
        posicionInicial = carrusel.scrollLeft;

        ultimaX = evento.pageX;
        ultimoTiempo = performance.now();

        velocidad = 0;

        if (animacion) {
            cancelAnimationFrame(animacion);
            animacion = null;
        }

        carrusel.style.scrollSnapType = "none";
        carrusel.style.scrollBehavior = "auto";

    });

    // MOVER TARJETAS
    document.addEventListener("mousemove", evento => {

        if (!presionando) return;

        const distancia = evento.pageX - inicioX;

        if (Math.abs(distancia) > 5) {
            seArrastro = true;
        }

        if (!seArrastro) return;

        evento.preventDefault();

        carrusel.scrollLeft = posicionInicial - distancia;

        // Calcular velocidad real del mouse
        const ahora = performance.now();
        const tiempo = ahora - ultimoTiempo;

        if (tiempo > 0) {
            velocidad = (ultimaX - evento.pageX) / tiempo;
        }

        ultimaX = evento.pageX;
        ultimoTiempo = ahora;

    });

    // SOLTAR MOUSE
    document.addEventListener("mouseup", () => {

        if (!presionando) return;

        presionando = false;

        if (!seArrastro) {
            carrusel.style.scrollSnapType = "";
            return;
        }

        // INERCIA SUAVE
        let velocidadActual = velocidad;
        let tiempoAnterior = performance.now();

        function movimientoFluido(tiempoActual) {

            const delta = Math.min(tiempoActual - tiempoAnterior, 32);

            tiempoAnterior = tiempoActual;

            carrusel.scrollLeft += velocidadActual * delta;

            // Frenado progresivo
            velocidadActual *= Math.pow(0.94, delta / 16);

            if (Math.abs(velocidadActual) > 0.015) {

                animacion = requestAnimationFrame(movimientoFluido);

            } else {

                animacion = null;

                // Recuperar el ajuste de tarjetas
                carrusel.style.scrollSnapType = "";

            }

        }

        animacion = requestAnimationFrame(movimientoFluido);

    });

    // EVITAR CLICS ACCIDENTALES DESPUÉS DE ARRASTRAR
    carrusel.addEventListener("click", evento => {

        if (seArrastro) {
            evento.preventDefault();
            evento.stopPropagation();
            seArrastro = false;
        }

    }, true);

    // EVITAR ARRASTRE INDEPENDIENTE DE IMÁGENES
    carrusel.addEventListener("dragstart", evento => {
        evento.preventDefault();
    });

});