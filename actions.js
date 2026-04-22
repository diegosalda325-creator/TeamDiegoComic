// 1. Guardamos las rutas de tus imágenes en un arreglo
const paginas = [
    "./LeonRugiente-1.jpg",
    "./LeonRugiente-2.jpg",
    "./LeonRugiente-3.jpg",
];

// 2. Variable para rastrear en qué página estamos (empezamos en 0)
let indiceActual = 0;

// 3. Referencias a los elementos del HTML
const imagenDisplay = document.getElementById("imagen-comic");
const btnAnterior = document.getElementById("btn-anterior");
const btnSiguiente = document.getElementById("id-siguiente");

// Función para actualizar la vista y los botones
function actualizarPantalla() {
    // Cambiamos la imagen
    imagenDisplay.src = paginas[indiceActual];

    // Lógica de visibilidad (Lo que mencionabas de los cuadros azules)
    // Si estamos en la primera página (0), ocultamos "Anterior"
    if (indiceActual === 0) {
        btnAnterior.style.display = "none";
    } else {
        btnAnterior.style.display = "inline-block";
    }

    // Si estamos en la última página, ocultamos "Siguiente"
    if (indiceActual === paginas.length - 1) {
        btnSiguiente.style.display = "none";
    } else {
        btnSiguiente.style.display = "inline-block";
    }
}

// Funciones de los botones
function siguiente() {
    if (indiceActual < paginas.length - 1) {
        indiceActual++;
        actualizarPantalla();
    }
}

function anterior() {
    if (indiceActual > 0) {
        indiceActual--;
        actualizarPantalla();
    }
}

// Llamamos a la función al cargar para que oculte el botón "Anterior" al inicio
actualizarPantalla();