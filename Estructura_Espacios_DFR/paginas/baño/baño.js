// =========================================
// ELEMENTOS DE LA PÁGINA
// =========================================

const imagenSala = document.getElementById("imagenSala");
const opcionesColor = document.querySelectorAll(".color-opcion");

const nombreColor = document.getElementById("nombreColor");
const resumenSeleccion = document.getElementById("resumenSeleccion");
const mensaje = document.getElementById("mensaje");
const contador = document.getElementById("contador");

// =========================================
// SELECCIÓN INICIAL
// =========================================

let colorSeleccionado = "Negro";
let unidadesCarrito = 0;
let favorito = false;

// =========================================
// OBTENER LA RUTA DE LA IMAGEN SEGÚN EL COLOR
// =========================================

function obtenerImagenBaño(color) {
    const nombreColorArchivo = color
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();

    return `imagenes/baño-${nombreColorArchivo}.jpg`;
}

// =========================================
// ACTUALIZAR LA IMAGEN DEL BAÑO
// =========================================

function actualizarImagenBaño() {
    if (!imagenSala) return;

    imagenSala.src = obtenerImagenBaño(colorSeleccionado);
    imagenSala.alt = `Baño de color ${colorSeleccionado}`;
}

// =========================================
// ACTUALIZAR EL RESUMEN
// =========================================

function actualizarResumen() {
    if (nombreColor) {
        nombreColor.textContent = colorSeleccionado;
    }

    if (resumenSeleccion) {
        resumenSeleccion.textContent = colorSeleccionado;
    }
}

// =========================================
// SELECCIONAR UN COLOR
// =========================================

opcionesColor.forEach((boton) => {
    boton.addEventListener("click", () => {
        colorSeleccionado = boton.dataset.color;

        opcionesColor.forEach((opcion) => {
            const seleccionado = opcion === boton;

            opcion.classList.toggle("activo", seleccionado);

            opcion.setAttribute(
                "aria-pressed",
                String(seleccionado)
            );
        });

        actualizarImagenBaño();
        actualizarResumen();

        if (mensaje) {
            mensaje.textContent = "";
        }
    });
});
/*
// =========================================
// FAVORITOS: FUNCIONAN AMBOS CORAZONES
// =========================================

function alternarFavorito() {
    favorito = !favorito;

    const corazones = [
        document.getElementById("favorito"),
        document.getElementById("favoritoImagen")
    ];

    corazones.forEach((corazon) => {
        if (!corazon) return;

        corazon.classList.toggle("favorito", favorito);
        corazon.textContent = favorito ? "♥" : "♡";

        corazon.setAttribute(
            "aria-pressed",
            String(favorito)
        );
    });
}

const botonFavorito = document.getElementById("favorito");
const botonFavoritoImagen = document.getElementById("favoritoImagen");

if (botonFavorito) {
    botonFavorito.addEventListener("click", alternarFavorito);
}

if (botonFavoritoImagen) {
    botonFavoritoImagen.addEventListener("click", alternarFavorito);
}

// =========================================
// AGREGAR EL BAÑO AL CARRITO
// =========================================

const botonAgregarCarrito = document.getElementById("agregarCarrito");

if (botonAgregarCarrito) {
    botonAgregarCarrito.addEventListener("click", () => {
        unidadesCarrito++;

        if (contador) {
            contador.textContent = unidadesCarrito;
        }

        if (mensaje) {
            mensaje.textContent =
                `¡Baño agregado! Color: ${colorSeleccionado}.`;
        }

        // DATOS DE LA SELECCIÓN ACTUAL

        const producto = {
            nombre: "Baño",
            color: colorSeleccionado,
            precio: 299000,
            cantidad: 1
        };

        console.log("Baño agregado:", producto);
    });
}
*/
// =========================================
// MENÚ MÓVIL
// =========================================

document.addEventListener("DOMContentLoaded", function () {
    const botonMenu = document.getElementById("botonMenu");
    const menuMovil = document.getElementById("menuMovil");

    if (!botonMenu || !menuMovil) return;

    // CERRAR MENÚ

    function cerrarMenu() {
        menuMovil.classList.remove("activo");

        botonMenu.setAttribute("aria-expanded", "false");
        botonMenu.setAttribute("aria-label", "Abrir menú");

        menuMovil.setAttribute("aria-hidden", "true");
    }

    // ABRIR O CERRAR MENÚ

    function abrirOCerrarMenu() {
        const estaAbierto = menuMovil.classList.toggle("activo");

        botonMenu.setAttribute(
            "aria-expanded",
            String(estaAbierto)
        );

        botonMenu.setAttribute(
            "aria-label",
            estaAbierto ? "Cerrar menú" : "Abrir menú"
        );

        menuMovil.setAttribute(
            "aria-hidden",
            String(!estaAbierto)
        );
    }

    botonMenu.addEventListener("click", abrirOCerrarMenu);

    // CERRAR AL SELECCIONAR UNA OPCIÓN

    menuMovil.querySelectorAll("a").forEach((enlace) => {
        enlace.addEventListener("click", cerrarMenu);
    });

    // CERRAR AL PULSAR FUERA DEL MENÚ

    document.addEventListener("click", (evento) => {
        if (
            !menuMovil.contains(evento.target) &&
            !botonMenu.contains(evento.target)
        ) {
            cerrarMenu();
        }
    });

    // CERRAR CON LA TECLA ESCAPE

    document.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape") {
            cerrarMenu();
        }
    });
});

// =========================================
// CARGAR LA IMAGEN Y EL RESUMEN INICIAL
// =========================================

actualizarImagenBaño();
actualizarResumen();

// =========================================
// ESPACIO DFR
// DESPLEGABLE DE COLECCIONES
// =========================================

// FUNCIÓN GENERAL

function configurarColecciones(botonId, menuId) {
    const boton = document.getElementById(botonId);
    const menu = document.getElementById(menuId);

    if (!boton || !menu) return;

    // ABRIR Y CERRAR

    boton.addEventListener("click", () => {
        const estaAbierto =
            boton.getAttribute("aria-expanded") === "true";

        menu.hidden = estaAbierto;

        boton.setAttribute(
            "aria-expanded",
            String(!estaAbierto)
        );
    });

    // CERRAR CON ESCAPE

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

// MENÚ DE ESCRITORIO

configurarColecciones(
    "abrirColeccionesNav",
    "menuColeccionesNav"
);

// MENÚ MÓVIL

configurarColecciones(
    "abrirColeccionesMovil",
    "menuColeccionesMovil"
);