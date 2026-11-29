/* ============================================
   ESPACIO DFR
   PÁGINA NOSOTROS
   JAVASCRIPT
============================================ */


/* ============================================
   1. PREGUNTAS FRECUENTES
============================================ */

document.addEventListener("DOMContentLoaded", () => {

    const preguntas = document.querySelectorAll(".faq-item");

    preguntas.forEach(pregunta => {

        pregunta.addEventListener("toggle", () => {

            if (pregunta.open) {

                preguntas.forEach(otraPregunta => {

                    if (otraPregunta !== pregunta) {
                        otraPregunta.open = false;
                    }

                });

            }

        });

    });

});
















/* ==========================================
   CALENDARIO AUTOMÁTICO ESPACIO DFR
   Zona horaria: Colombia
========================================== */

(() => {

    const zonaHoraria = "America/Bogota";

    const calendarioMes = document.getElementById("calendarioMes");
    const calendarioDias = document.getElementById("calendarioDias");
    const fechaSeleccionada = document.getElementById("fechaSeleccionada");
    const eventosLista = document.getElementById("eventosLista");

    const botonAnterior = document.getElementById("mesAnterior");
    const botonSiguiente = document.getElementById("mesSiguiente");
    const botonHoy = document.getElementById("mesActual");

    // Evita errores si esta sección no está presente.
    if (
        !calendarioMes ||
        !calendarioDias ||
        !fechaSeleccionada ||
        !eventosLista ||
        !botonAnterior ||
        !botonSiguiente ||
        !botonHoy
    ) {
        return;
    }

    /* ======================================
       1. FECHA ACTUAL DE COLOMBIA
    ====================================== */

    function obtenerFechaColombia() {

        const partes = new Intl.DateTimeFormat("en-US", {
            timeZone: zonaHoraria,
            year: "numeric",
            month: "2-digit",
            day: "2-digit"
        }).formatToParts(new Date());

        const obtener = tipo =>
            Number(partes.find(p => p.type === tipo).value);

        return {
            year: obtener("year"),
            month: obtener("month") - 1,
            day: obtener("day")
        };
    }

    function crearClave(year, month, day) {
        return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    }

    function obtenerFechaDesdeClave(clave) {
        const [year, month, day] = clave.split("-").map(Number);

        return { year, month: month - 1, day };
    }

    /* ======================================
       2. EVENTOS DE ESPACIO DFR
    ====================================== */

    const eventosDFR = [

        // REGISTRA AQUÍ LOS EVENTOS FUTUROS.
        //
        // Ejemplo:
        //
        // {
        //     fecha: "2026-12-15",
        //     nombre: "Feria del hogar DFR",
        //     descripcion: "Conoce nuestras nuevas colecciones.",
        //     horario: "9:00 AM - 6:00 PM",
        //     lugar: "Showroom Espacio DFR",
        //     categoria: "FERIA COMERCIAL"
        // }


    {
        fecha: "2026-12-03",
        nombre: "FERIA DEL HOGAR DFR",
        descripcion: "Presentación de nuestras nuevas colecciones de muebles.",
        horario: "10:00 AM - 4:00 PM",
        lugar: "Showroom Espacio DFR (SENA)",
        categoria: "FERIA COMERCIAL"
    },

    {
        fecha: "2026-12-16",
        nombre: "EXPERIENCIA DFR",
        descripcion: "Una experiencia dedicada al diseño y decoración del hogar.",
        horario: "00:00 PM - 00:00 PM",
        lugar: "ENTREGA DE PROYECTO",
        categoria: "EXPERIENCIA FINALIZADA"
    }

];


    /* ======================================
       3. ESTADO DEL CALENDARIO
    ====================================== */

    const hoy = obtenerFechaColombia();

    let mesVisible = hoy.month;
    let anioVisible = hoy.year;

    let fechaElegida = crearClave(
        hoy.year,
        hoy.month,
        hoy.day
    );

    const nombresMeses = [
        "ENERO",
        "FEBRERO",
        "MARZO",
        "ABRIL",
        "MAYO",
        "JUNIO",
        "JULIO",
        "AGOSTO",
        "SEPTIEMBRE",
        "OCTUBRE",
        "NOVIEMBRE",
        "DICIEMBRE"
    ];

    const nombresMesesCompletos = [
        "enero",
        "febrero",
        "marzo",
        "abril",
        "mayo",
        "junio",
        "julio",
        "agosto",
        "septiembre",
        "octubre",
        "noviembre",
        "diciembre"
    ];

    /* ======================================
       4. GENERAR CALENDARIO
    ====================================== */

    function generarCalendario() {

        calendarioMes.textContent =
            `${nombresMeses[mesVisible]} ${anioVisible}`;

        calendarioDias.innerHTML = "";

        // Primer día del mes.
        // Ajustamos la semana para que empiece el lunes.
        const primerDia = new Date(
            Date.UTC(anioVisible, mesVisible, 1)
        ).getUTCDay();

        const espaciosIniciales = (primerDia + 6) % 7;

        // Número real de días del mes.
        const totalDias = new Date(
            Date.UTC(anioVisible, mesVisible + 1, 0)
        ).getUTCDate();

        // Espacios antes del primer día.
        for (let i = 0; i < espaciosIniciales; i++) {

            const espacio = document.createElement("div");

            espacio.className = "dia-vacio";

            calendarioDias.appendChild(espacio);

        }

        // Generar cada día.
        for (let dia = 1; dia <= totalDias; dia++) {

            const clave = crearClave(
                anioVisible,
                mesVisible,
                dia
            );

            const boton = document.createElement("button");

            boton.type = "button";
            boton.className = "dia-calendario";
            boton.textContent = dia;

            boton.setAttribute(
                "aria-label",
                `Seleccionar ${dia} de ${nombresMesesCompletos[mesVisible]} de ${anioVisible}`
            );

            // Comprobar si es hoy.
            if (
                dia === hoy.day &&
                mesVisible === hoy.month &&
                anioVisible === hoy.year
            ) {
                boton.classList.add("es-hoy");
                boton.setAttribute("aria-current", "date");
            }

            // Comprobar si tiene eventos.
            const tieneEvento = eventosDFR.some(
                evento => evento.fecha === clave
            );

            if (tieneEvento) {
                boton.classList.add("tiene-evento");
            }

            // Comprobar si está seleccionado.
            if (clave === fechaElegida) {
                boton.classList.add("seleccionado");
                boton.setAttribute("aria-pressed", "true");
            } else {
                boton.setAttribute("aria-pressed", "false");
            }

            // Seleccionar fecha.
            boton.addEventListener("click", () => {

                fechaElegida = clave;

                generarCalendario();
                mostrarEventos(clave);

            });

            calendarioDias.appendChild(boton);

        }

    }

    /* ======================================
       5. MOSTRAR EVENTOS DE LA FECHA
    ====================================== */

    function mostrarEventos(clave) {

        const fecha = obtenerFechaDesdeClave(clave);

        const fechaTexto =
            `${fecha.day} de ${nombresMesesCompletos[fecha.month]} de ${fecha.year}`;

        fechaSeleccionada.textContent = fechaTexto;

        const eventosDelDia = eventosDFR.filter(
            evento => evento.fecha === clave
        );

        eventosLista.innerHTML = "";

        // Si no hay eventos.
        if (eventosDelDia.length === 0) {

            eventosLista.innerHTML = `
                <div class="evento-vacio">
                    <h4>No hay eventos programados</h4>
                    <p>
                        Por el momento no tenemos actividades
                        registradas para esta fecha.
                    </p>
                </div>
            `;

            return;
        }

        // Mostrar todos los eventos de ese día.
        eventosDelDia.forEach(evento => {

            const tarjeta = document.createElement("article");

            tarjeta.className = "evento-tarjeta";

            const informacion = document.createElement("div");
            informacion.className = "evento-informacion";

            const etiqueta = document.createElement("span");
            etiqueta.className = "evento-fecha";
            etiqueta.textContent = evento.categoria || "EVENTO DFR";

            const titulo = document.createElement("h4");
            titulo.textContent = evento.nombre;

            const descripcion = document.createElement("p");
            descripcion.textContent = evento.descripcion;

            const horario = document.createElement("span");
            horario.className = "evento-horario";
            horario.textContent = `Horario: ${evento.horario}`;

            informacion.append(
                etiqueta,
                titulo,
                descripcion,
                horario
            );

            const detalle = document.createElement("div");
            detalle.className = "evento-detalle";

            const subtitulo = document.createElement("span");
            subtitulo.textContent = "LUGAR DEL EVENTO";

            const lugar = document.createElement("h4");
            lugar.textContent = evento.lugar;

            const fechaEvento = document.createElement("p");
            fechaEvento.textContent = fechaTexto;

            detalle.append(
                subtitulo,
                lugar,
                fechaEvento
            );

            tarjeta.append(
                informacion,
                detalle
            );

            eventosLista.appendChild(tarjeta);

        });

    }

    /* ======================================
       6. NAVEGACIÓN ENTRE MESES
    ====================================== */

    botonAnterior.addEventListener("click", () => {

        mesVisible--;

        if (mesVisible < 0) {
            mesVisible = 11;
            anioVisible--;
        }

        fechaElegida = crearClave(
            anioVisible,
            mesVisible,
            1
        );

        generarCalendario();
        mostrarEventos(fechaElegida);

    });

    botonSiguiente.addEventListener("click", () => {

        mesVisible++;

        if (mesVisible > 11) {
            mesVisible = 0;
            anioVisible++;
        }

        fechaElegida = crearClave(
            anioVisible,
            mesVisible,
            1
        );

        generarCalendario();
        mostrarEventos(fechaElegida);

    });

    /* ======================================
       7. VOLVER AL DÍA ACTUAL
    ====================================== */

    botonHoy.addEventListener("click", () => {

        const fechaActual = obtenerFechaColombia();

        mesVisible = fechaActual.month;
        anioVisible = fechaActual.year;

        fechaElegida = crearClave(
            fechaActual.year,
            fechaActual.month,
            fechaActual.day
        );

        generarCalendario();
        mostrarEventos(fechaElegida);

    });

    /* ======================================
       8. INICIAR CALENDARIO
    ====================================== */

    generarCalendario();
    mostrarEventos(fechaElegida);

})();