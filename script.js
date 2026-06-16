/* ===========================================
   AULA LIMPIA - SCRIPT PRINCIPAL INTEGRADO
=========================================== */

// ==============================
// DATOS
// ==============================

let estudiantes = JSON.parse(localStorage.getItem("estudiantes")) || [
    "JHAN FRANCO", "NICOLAS", "JUAN", "ANDY", "LEO",
    "GERAL", "GIA", "ANGELY", "JHOASIÑO", "ARIANA",
    "IVON", "JESUS", "GUSTAVO", "JOSHUA", "ANTHONY",
    "MAYRA", "CIELO", "BABY"
];

let historial = JSON.parse(localStorage.getItem("historial")) || [];

let turnos = JSON.parse(localStorage.getItem("turnos")) || {
    "Martes": [],
    "Miércoles": []
};

let disponibles = JSON.parse(localStorage.getItem("disponibles")) || [...estudiantes];

const dias = ["Martes", "Miércoles"];
const tareas = ["Barrer", "Trapear", "Limpiar mesas", "Ordenar el aula"];

// ==============================
// NAVEGACIÓN
// ==============================
function mostrarSeccion(id){
    document.querySelectorAll(".seccion").forEach(sec=>{
        sec.classList.remove("activa");
    });
    const target = document.getElementById(id);
    if(target) target.classList.add("activa");
}

// ==============================
// ACCESO E INGRESO (LOGIN)
// ==============================
function ingresarSistema(){
    const profesorInput = document.getElementById('profesor').value.trim();
    
    if(profesorInput === ""){
        alert("Por favor, escribe el nombre del profesor.");
        return;
    }

    const datos = {
        colegio: document.getElementById('colegio').value,
        profesor: profesorInput,
        curso: document.getElementById('curso').value
    };

    localStorage.setItem('datosAula', JSON.stringify(datos));
    comprobarAcceso();
}

function comprobarAcceso(){
    const d = localStorage.getItem('datosAula');
    if(d){
        const datos = JSON.parse(d);
        
        // Cambiar títulos de la cabecera dinámicamente
        const tit = document.getElementById('tituloCabecera');
        const sub = document.getElementById('subtituloCabecera');
        if(tit) tit.textContent = `🧹 Aula Limpia - ${datos.curso}`;
        if(sub) sub.textContent = `Prof: ${datos.profesor} | ${datos.colegio}`;

        // Mostrar app y ocultar formulario azul
        document.getElementById('pantallaInicio').style.display = 'none';
        document.getElementById('app').style.display = 'block';
    }
}

// ==============================
// GUARDAR DATOS
// ==============================
function guardarDatos(){
    localStorage.setItem("estudiantes", JSON.stringify(estudiantes));
    localStorage.setItem("historial", JSON.stringify(historial));
    localStorage.setItem("turnos", JSON.stringify(turnos));
    localStorage.setItem("disponibles", JSON.stringify(disponibles));
}

// ==============================
// AGREGAR ESTUDIANTE
// ==============================
function agregarEstudiante(){
    const input = document.getElementById("nombreEstudiante");
    const nombre = input.value.trim().toUpperCase();

    if(nombre === ""){
        alert("Escribe un nombre.");
        return;
    }

    estudiantes.push(nombre);
    disponibles.push(nombre);
    guardarDatos();
    actualizarEstudiantes();
    input.value = "";
}

// ==============================
// ELIMINAR ESTUDIANTE
// ==============================
function eliminarEstudiante(index){
    if(!confirm("¿Eliminar estudiante?")) return;

    const eliminado = estudiantes[index];
    estudiantes.splice(index,1);
    disponibles = disponibles.filter(e => e !== eliminado);

    guardarDatos();
    actualizarEstudiantes();
}

// ==============================
// ACTUALIZAR TABLA
// ==============================
function actualizarEstudiantes(){
    const lista = document.getElementById("listaEstudiantes");
    const selector = document.getElementById("estudianteCumplio");

    if(!lista || !selector) return;

    lista.innerHTML = "";
    selector.innerHTML = '<option value="">Seleccionar estudiante</option>';

    estudiantes.forEach((nombre, index) => {
        lista.innerHTML += `
        <tr>
            <td>${index+1}</td>
            <td>${nombre}</td>
            <td>
                <button class="eliminar" onclick="eliminarEstudiante(${index})">Eliminar</button>
            </td>
        </tr>
        `;

        selector.innerHTML += `<option value="${nombre}">${nombre}</option>`;
    });

    document.getElementById("totalEstudiantes").textContent = estudiantes.length;
}

// ==============================
// ASIGNAR TAREAS
// ==============================
function asignarTareas(grupo){
    return groupMapped = grupo.map((nombre, index) => ({
        nombre: nombre,
        tarea: tareas[index] || "Apoyo General"
    }));
}

// ==============================
// GENERAR TURNOS
// ==============================
function generarTurnos(){
    if(estudiantes.length < 8){
        alert("Se necesitan mínimo 8 estudiantes.");
        return;
    }

    if(disponibles.length < 8){
        disponibles = [...estudiantes];
    }

    disponibles.sort(() => Math.random() - 0.5);

    const martes = disponibles.splice(0, 4);
    const miercoles = disponibles.splice(0, 4);

    turnos["Martes"] = asignarTareas(martes);
    turnos["Miércoles"] = asignarTareas(miercoles);

    guardarDatos();
    mostrarTurnos();
    mostrarCalendario();
    alert("Turnos generados correctamente.");
}

// ==============================
// MOSTRAR TURNOS
// ==============================
function mostrarTurnos(){
    const tabla = document.getElementById("tablaTurnos");
    if(!tabla) return;
    tabla.innerHTML = "";

    dias.forEach(dia => {
        (turnos[dia] || []).forEach(item => {
            tabla.innerHTML += `
            <tr>
                <td><strong>${dia}</strong></td>
                <td>${item.nombre}</td>
                <td>${item.tarea}</td>
            </tr>
            `;
        });
    });
}

// ==============================
// MOSTRAR CALENDARIO
// ==============================
function mostrarCalendario(){
    const m = document.getElementById("martes");
    const mi = document.getElementById("miercoles");

    if(m) {
        m.innerHTML = (turnos["Martes"] || [])
            .map(item => `<strong>${item.nombre}</strong> - ${item.tarea}`)
            .join("<br>") || "Sin asignación";
    }

    if(mi) {
        mi.innerHTML = (turnos["Miércoles"] || [])
            .map(item => `<strong>${item.nombre}</strong> - ${item.tarea}`)
            .join("<br>") || "Sin asignación";
    }
}

// ==============================
// REGISTRAR CUMPLIMIENTO
// ==============================
function registrarCumplimiento(){
    const estudiante = document.getElementById("estudianteCumplio").value;
    const estado = document.getElementById("estadoCumplimiento").value;

    if(estudiante === ""){
        alert("Selecciona un estudiante.");
        return;
    }

    historial.push({
        fecha: new Date().toLocaleDateString(),
        estudiante: estudiante,
        estado: estado
    });

    guardarDatos();
    mostrarHistorial();
    actualizarEstadisticas();
    alert("Registro guardado correctamente.");
}

// ==============================
// MOSTRAR HISTORIAL
// ==============================
function mostrarHistorial(){
    const tabla = document.getElementById("tablaHistorial");
    if(!tabla) return;
    tabla.innerHTML = "";

    historial.forEach(item => {
        tabla.innerHTML += `
        <tr>
            <td>${item.fecha}</td>
            <td>${item.estudiante}</td>
            <td style="color: ${item.estado === 'Cumplió' ? 'green' : 'red'}; font-weight: bold;">${item.estado}</td>
        </tr>
        `;
    });

    document.getElementById("totalTareas").textContent = historial.length;
}

// ==============================
// ESTADÍSTICAS
// ==============================
function actualizarEstadisticas(){
    const lista = document.getElementById("estadisticasLista");
    if(!lista) return;
    lista.innerHTML = "";

    const cumplidas = historial.filter(h => h.estado === "Cumplió").length;
    const porcentaje = historial.length === 0 ? 0 : Math.round((cumplidas / historial.length) * 100);

    const barra = document.getElementById("progreso");
    if(barra) {
        barra.style.width = porcentaje + "%";
        barra.textContent = porcentaje + "%";
    }

    estudiantes.forEach(nombre => {
        const total = historial.filter(h => h.estudiante === nombre).length;
        const hechas = historial.filter(h => h.estudiante === nombre && h.estado === "Cumplió").length;

        lista.innerHTML += `
        <div class="estadistica-card">
            <h3>${nombre}</h3>
            <p>📋 Tareas: ${total}</p>
            <p>✅ Cumplidas: ${hechas}</p>
        </div>
        `;
    });
}

// ==============================
// REINICIAR DATOS
// ==============================
function reiniciarDatos(){
    const confirmar = confirm(
        "⚠️ ¿Estás seguro de reiniciar todos los datos?\n\n" +
        "Se eliminarán los turnos, estudiantes extras, historiales e inicio de profesor."
    );

    if(!confirmar) return;

    localStorage.clear();

    estudiantes = [
        "JHAN FRANCO", "NICOLAS", "JUAN", "ANDY", "LEO",
        "GERAL", "GIA", "ANGELY", "JHOASIÑO", "ARIANA",
        "IVON", "JESUS", "GUSTAVO", "JOSHUA", "ANTHONY",
        "MAYRA", "CIELO", "BABY"
    ];
    historial = [];
    turnos = { "Martes": [], "Miércoles": [] };
    disponibles = [...estudiantes];

    guardarDatos();
    window.location.reload(); 
}

// ==============================
// INICIALIZACIÓN AL CARGAR
// ==============================
window.addEventListener('load', () => {
    actualizarEstudiantes();
    mostrarTurnos();
    mostrarCalendario();
    mostrarHistorial();
    actualizarEstadisticas();
    comprobarAcceso(); // Ejecuta la revisión del Login
});

// Atajo Enter
document.addEventListener("keydown", function(e){
    if(e.key === "Enter"){
        const input = document.getElementById("nombreEstudiante");
        if(document.activeElement === input) agregarEstudiante();
    }
});