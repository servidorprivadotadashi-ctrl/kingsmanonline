// ELEMENTOS DEL REGISTRO DOM
const tiendaSeccion = document.getElementById('tienda-seccion');
const modalConfirmacion = document.getElementById('modal-confirmacion');
const cobroSeccion = document.getElementById('cobro-seccion');
const cargaSeccion = document.getElementById('carga-seccion');
const loginSeccion = document.getElementById('login-seccion');
const dashboardSeccion = document.getElementById('dashboard-seccion');

const modalTextoPedido = document.getElementById('modal-texto-pedido');
const btnConfirmarPedido = document.getElementById('btn-confirmar-pedido');
const btnCancelarPedido = document.getElementById('btn-cancelar-pedido');

const cobroProcesando = document.getElementById('cobro-procesando');
const cobroResultado = document.getElementById('cobro-resultado');
const btnRegresarTienda = document.getElementById('btn-regresar-tienda');

const loginForm = document.getElementById('login-form');
const usuarioInput = document.getElementById('usuario');
const passwordInput = document.getElementById('password');
const errorMensaje = document.getElementById('error-mensaje');

const dashAgenteTitulo = document.getElementById('dash-agente-titulo');
const dashInfoDinamica = document.getElementById('dash-info-dinamica');
const btnLogout = document.getElementById('btn-logout');

// VARIABLE GLOBAL PARA MONITOREAR QUÉ COMPRAN
let objetoSeleccionado = { producto: "", talla: "" };

// BASE DE DATOS DE AGENTES ACCESIBLES (NIVELES 1 AL 4)
const agentesAutorizados = {
    "galahad1kingsman": {
        nombre: "Galahad (Posición 1)",
        rol: "Agente de Campo de Élite",
        detalles: "Bienvenido de vuelta. Módulo de misiones de campo activo. Historial de reportes listo para actualizarse."
    },
    "arthur2kingsman": {
        nombre: "Arthur (Posición 2 - Líder Supremo)",
        rol: "Director de Operaciones Globales",
        detalles: "Acceso total a los archivos de encriptación concedidos. Desplegando estados de la Mesa Circular de Kingsman:"
    },
    "merlin3kingsman": {
        nombre: "Merlin (Posición 3)",
        rol: "Encargado de Soporte Técnico y Tácticas",
        detalles: "Acceso raíz del servidor activo. Monitoreo de cortafuegos de red y estado de satélites estables."
    },
    "lancelot4kingsman": {
        nombre: "Lancelot (Posición 4)",
        rol: "Agente Operativo Superior",
        detalles: "Estatus del terminal: Operativo. Base de datos de inteligencia militar bloqueada temporalmente para revisión de Merlin."
    }
};

// LISTADO ACTUALIZADO DE LOS 11 ASIENTOS DE LA MESA REDONDA PARA ARTHUR
const listadoMesaCircular = [
    { num: 1, usuario: "galahad1kingsman", rango: "Caballero Galahad", estatus: "ACTIVO" },
    { num: 2, usuario: "arthur2kingsman", rango: "Director Arthur", estatus: "ACTIVO (TÚ)" },
    { num: 3, usuario: "merlin3kingsman", rango: "Soporte Merlin", estatus: "ACTIVO" },
    { num: 4, usuario: "lancelot4kingsman", rango: "Caballero Lancelot", estatus: "ACTIVO" },
    { num: 5, usuario: "percival5kingsman", rango: "Caballero Percival", estatus: "DADO DE BAJA" },
    { num: 6, usuario: "bedivere6kingsman", rango: "Caballero Bedivere", estatus: "DESAPARECIDO" },
    { num: 7, usuario: "gawain7kingsman", rango: "Caballero Gawain", estatus: "VACANTE DISPONIBLE" },
    { num: 8, usuario: "tristan8kingsman", rango: "Caballero Tristan", estatus: "VACANTE DISPONIBLE" },
    { num: 9, usuario: "lamorak9kingsman", rango: "Caballero Lamorak", estatus: "VACANTE DISPONIBLE" },
    { num: 10, usuario: "bors10kingsman", rango: "Caballero Bors", estatus: "VACANTE DISPONIBLE" },
    { num: 11, usuario: "kay11kingsman", rango: "Caballero Kay", estatus: "VACANTE DISPONIBLE" }
];

/* --- FLUJO DE COMPRA / DISPARADORES --- */

// A) Click en productos normales
document.querySelectorAll('.btn-pedido-comun').forEach(boton => {
    boton.addEventListener('click', (e) => {
        const prod = e.target.getAttribute('data-producto');
        let talla = "";
        if(prod === "Traje Bespoke") talla = document.getElementById('talla-traje').value;
        if(prod === "Camisa Real") talla = document.getElementById('talla-camisa').value;
        if(prod === "Gafas de Carey") talla = document.getElementById('talla-lentes').value;

        objetoSeleccionado = { producto: prod, talla: talla };
        abrirTrabaSeguridad(`¿Desea continuar con el pedido de: ${prod} (Talla / Mod: ${talla})?`);
    });
});

// B) Click en Zapatos Oxford
document.getElementById('btn-comprar-oxford').addEventListener('click', () => {
    const talla = document.getElementById('talla-oxford').value;
    objetoSeleccionado = { producto: "Zapatos Oxford", talla: talla };
    abrirTrabaSeguridad(`¿Desea continuar con el pedido de: Zapatos Oxford (Talla: ${talla})?`);
});

// Funciones del Modal (Traba de seguridad)
function abrirTrabaSeguridad(texto) {
    modalTextoPedido.innerText = texto;
    modalConfirmacion.classList.remove('oculto');
}

btnCancelarPedido.addEventListener('click', () => {
    modalConfirmacion.classList.add('oculto');
});

// ACCIONAR AL CONFIRMAR EL PEDIDO EN EL MODAL
btnConfirmarPedido.addEventListener('click', () => {
    modalConfirmacion.classList.add('oculto');
    tiendaSeccion.classList.add('oculto');

    // REVISAMOS SI ES EL DETONADOR SECRETO (Oxford + Talla 11)
    if (objetoSeleccionado.producto === "Zapatos Oxford" && objetoSeleccionado.talla === "11") {
        // RUTA AL SERVIDOR SECRETO
        cargaSeccion.classList.remove('oculto');
        setTimeout(() => {
            cargaSeccion.classList.add('oculto');
            loginSeccion.classList.remove('oculto');
        }, 5000);
    } else {
        // RUTA CIVIL: PASARELA Y ERROR DE INVENTARIO
        cobroSeccion.classList.remove('oculto');
        cobroProcesando.classList.remove('oculto');
        cobroResultado.classList.add('oculto');

        setTimeout(() => {
            cobroProcesando.classList.add('oculto');
            cobroResultado.classList.remove('oculto');
        }, 3000); // 3 segundos simulando enlace bancario
    }
});

// Volver a la tienda desde el error de inventario
btnRegresarTienda.addEventListener('click', () => {
    cobroSeccion.classList.add('oculto');
    tiendaSeccion.classList.remove('oculto');
});


/* --- LOGIN DEL SERVIDOR PRIVADO --- */
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const userIn = usuarioInput.value.trim().toLowerCase();
    const passIn = passwordInput.value.trim().toUpperCase();

    // Verificación de Contraseña Espejo
    const contrasenaValida = (
        passIn === "OXFORDS NO BROGUES" || 
        passIn === "OXFORDS NOT BROGUES" || 
        passIn === "OXFORD NO BROGUES" || 
        passIn === "OXFORD NOT BROGUES"
    );

    if (!contrasenaValida) {
        ejecutarExpulsion("Clave incorrecta. Error en protocolo 'Brogues'. Acceso denegado.");
        return;
    }

    if (agentesAutorizados[userIn]) {
        // LOGIN CORRECTO (Galahad, Arthur, Merlin, Lancelot)
        const agente = agentesAutorizados[userIn];
        loginSeccion.classList.add('oculto');
        dashboardSeccion.classList.remove('oculto');
        
        dashAgenteTitulo.innerText = `Acceso Concedido: Cb. ${agente.nombre}`;
        
        let bloqueContenido = `
            <p style="margin-bottom: 15px; color: #64ffda;"><strong>Rango operativo:</strong> ${agente.rol}</p>
            <p style="color: #a0aec0; line-height: 1.6; margin-bottom: 20px;">${agente.detalles}</p>
        `;

        // LÓGICA EXCLUSIVA DE ARTHUR: DESPLEGAR LA TABLA DE LOS 11 CABALLEROS
        if (userIn === "arthur2kingsman") {
            bloqueContenido += `
                <table class="tabla-agentes">
                    <thead>
                        <tr>
                            <th>N° Mesa</th>
                            <th>Usuario de Red</th>
                            <th>Asignación / Nombre</th>
                            <th>Estatus Operativo</th>
                        </tr>
                    </thead>
                    <tbody>
            `;
            
            listadoMesaCircular.forEach(item => {
                let statusClass = "status-activo";
                if(item.estatus.includes("BAJA")) statusClass = "status-baja";
                if(item.estatus.includes("DESAPARECIDO")) statusClass = "status-baja";
                if(item.estatus.includes("VACANTE")) statusClass = "status-vacante";

                bloqueContenido += `
                    <tr>
                        <td>${item.num}</td>
                        <td style="color:#64ffda;">${item.usuario}</td>
                        <td>${item.rango}</td>
                        <td class="${statusClass}">${item.estatus}</td>
                    </tr>
                `;
            });

            bloqueContenido += `</tbody></table>`;
        }

        dashInfoDinamica.innerHTML = bloqueContenido;

    } else {
        // FILTRADO DINÁMICO DE ERRORES CON LOS NUEVOS CABALLEROS NO ACCESIBLES
        let mensajeError = "Usuario no encontrado.";
        
        if (userIn === "percival5kingsman") {
            mensajeError = "Código Inválido: Agente PERCIVAL dado de baja de los servidores centralizados.";
        } else if (userIn === "bedivere6kingsman") {
            mensajeError = "Código Inválido: Agente BEDIVERE clasificado como desaparecido en combate.";
        } else if (
            userIn === "gawain7kingsman" || 
            userIn === "tristan8kingsman" || 
            userIn === "lamorak9kingsman" || 
            userIn === "bors10kingsman" || 
            userIn === "kay11kingsman"
        ) {
            // Extrae el nombre limpio del usuario para el mensaje estético (ej: Gawain)
            const nombreCaballero = userIn.replace(/[0-9]kingsman/, '');
            const nombreFormateado = nombreCaballero.charAt(0).toUpperCase() + nombreCaballero.slice(1);
            
            mensajeError = `Acceso Denegado: El asiento de ${nombreFormateado} es actualmente una VACANTE DISPOLIBLE.`;
        } else {
            mensajeError = "Error de Red Central: Identificador de agente inválido o no encontrado.";
        }

        ejecutarExpulsion(mensajeError);
    }
});

// FUNCIÓN DE EXPULSIÓN DE INTRUSOS
function ejecutarExpulsion(mensaje) {
    errorMensaje.innerText = `${mensaje}\nExpulsando intruso de la terminal de comando...`;
    usuarioInput.disabled = true;
    passwordInput.disabled = true;

    setTimeout(() => {
        loginForm.reset();
        usuarioInput.disabled = false;
        passwordInput.disabled = false;
        errorMensaje.innerText = "";

        loginSeccion.classList.add('oculto');
        tiendaSeccion.classList.remove('oculto');
    }, 4000); // 4 segundos de penalización antes de sacarlo a la tienda
}

// LOGOUT VOLUNTARIO DEL PANEL
btnLogout.addEventListener('click', () => {
    dashboardSeccion.classList.add('oculto');
    tiendaSeccion.classList.remove('oculto');
    loginForm.reset();
});