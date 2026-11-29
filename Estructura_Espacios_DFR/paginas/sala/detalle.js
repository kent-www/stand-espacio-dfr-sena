
 // ELEMENTOS DE LA PÁGINA

const imagenSala = document.getElementById("imagenSala");
const opcionesColor = document.querySelectorAll(".color-opcion");
const opcionesTipoSala = document.querySelectorAll(".tipo-sala");

const nombreColor = document.getElementById("nombreColor");
const resumenSeleccion = document.getElementById("resumenSeleccion");
const mensaje = document.getElementById("mensaje");
const contador = document.getElementById("contador");


// SELECCIÓN INICIAL

let colorSeleccionado = "Verde";
let tipoSalaSeleccionado = "Moderna";
let unidadesCarrito = 0;
let favorito = false;


// IMÁGENES SEGÚN EL TIPO DE SALA Y EL COLOR

const imagenesTipos = {
  "Moderna": "moderna",
  "Clásica": "clasica",
  "Nórdica": "nordica",
  "Industrial": "industrial"
};


// OBTENER LA RUTA DE LA IMAGEN SELECCIONADA

function obtenerImagenSala(tipo, color) {
  const nombreTipo = imagenesTipos[tipo];

  const nombreColorArchivo = color
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  return `imagenes/sala-${nombreTipo}-${nombreColorArchivo}.jpg`;
}


// ACTUALIZAR LA IMAGEN DE LA SALA

function actualizarImagenSala() {
  imagenSala.src = obtenerImagenSala(
    tipoSalaSeleccionado,
    colorSeleccionado
  );

  imagenSala.alt =
    `Sala de estilo ${tipoSalaSeleccionado}, color ${colorSeleccionado}`;
}


// ACTUALIZAR EL RESUMEN

function actualizarResumen() {
  nombreColor.textContent = colorSeleccionado;

  resumenSeleccion.textContent =
    `${colorSeleccionado} · ${tipoSalaSeleccionado}`;
}


// SELECCIONAR UN COLOR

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

    actualizarImagenSala();
    actualizarResumen();

    mensaje.textContent = "";
  });
});


// SELECCIONAR EL TIPO DE SALA

opcionesTipoSala.forEach((boton) => {
  boton.addEventListener("click", () => {
    tipoSalaSeleccionado = boton.dataset.tipo;

    opcionesTipoSala.forEach((opcion) => {
      const seleccionado = opcion === boton;

      opcion.classList.toggle("activo", seleccionado);

      opcion.setAttribute(
        "aria-pressed",
        String(seleccionado)
      );
    });

    actualizarImagenSala();
    actualizarResumen();

    mensaje.textContent = "";
  });
});

/*
// FAVORITOS: FUNCIONAN AMBOS CORAZONES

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

document.getElementById("favorito")
  .addEventListener("click", alternarFavorito);

document.getElementById("favoritoImagen")
  .addEventListener("click", alternarFavorito);


// AGREGAR LA SALA AL CARRITO

document.getElementById("agregarCarrito")
  .addEventListener("click", () => {
    unidadesCarrito++;

    contador.textContent = unidadesCarrito;

    mensaje.textContent =
      `¡Sala agregada! Color: ${colorSeleccionado}. ` +
      `Tipo de sala: ${tipoSalaSeleccionado}.`;

    // DATOS DE LA SELECCIÓN ACTUAL

    const producto = {
      nombre: "Sala Confort Moderna",
      color: colorSeleccionado,
      tipoSala: tipoSalaSeleccionado,
      precio: 299000,
      cantidad: 1
    };

    console.log("Sala agregada:", producto);
  });

*/
// MENÚ MÓVIL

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
    const estaAbierto =
      menuMovil.classList.toggle("activo");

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

  botonMenu.addEventListener(
    "click",
    abrirOCerrarMenu
  );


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


// CARGAR LA IMAGEN INICIAL

actualizarImagenSala();
actualizarResumen();


















/* =========================================
   MÁS COLECCIONES - ESPACIO DFR
========================================= 

const abrirColeccionesNav = document.getElementById(
    "abrirColeccionesNav"
);

const menuColeccionesNav = document.getElementById(
    "menuColeccionesNav"
);


/* ABRIR Y CERRAR 

abrirColeccionesNav.addEventListener("click", () => {

    const estaAbierto =
        abrirColeccionesNav.getAttribute("aria-expanded") === "true";

    menuColeccionesNav.hidden = estaAbierto;

    abrirColeccionesNav.setAttribute(
        "aria-expanded",
        String(!estaAbierto)
    );

});


/* CERRAR AL HACER CLIC FUERA 

document.addEventListener("click", (evento) => {

    if (!evento.target.closest(".desplegable-colecciones")) {

        menuColeccionesNav.hidden = true;

        abrirColeccionesNav.setAttribute(
            "aria-expanded",
            "false"
        );

    }

});


/* CERRAR CON ESCAPE 

document.addEventListener("keydown", (evento) => {

    if (evento.key === "Escape") {

        menuColeccionesNav.hidden = true;

        abrirColeccionesNav.setAttribute(
            "aria-expanded",
            "false"
        );

    }

});

*/











/* =========================================
   ESPACIO DFR
   DESPLEGABLE DE COLECCIONES
========================================= */


/* =========================================
   1. FUNCIÓN GENERAL
========================================= */

function configurarColecciones(botonId, menuId) {

    const boton = document.getElementById(botonId);

    const menu = document.getElementById(menuId);

    if (!boton || !menu) return;


    /* ABRIR Y CERRAR */

    boton.addEventListener("click", () => {

        const estaAbierto =
            boton.getAttribute("aria-expanded") === "true";

        menu.hidden = estaAbierto;

        boton.setAttribute(
            "aria-expanded",
            String(!estaAbierto)
        );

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
   2. MENÚ DE ESCRITORIO
========================================= */

configurarColecciones(
    "abrirColeccionesNav",
    "menuColeccionesNav"
);


/* =========================================
   3. MENÚ MÓVIL
========================================= */

configurarColecciones(
    "abrirColeccionesMovil",
    "menuColeccionesMovil"
);

