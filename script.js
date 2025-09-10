
alert("¡Bienvenido al buscador de razas de gatos!");
console.log("Funciones disponibles: buscarRaza(raza), mostrarTodasLasRazas()");

const razasDeGatos = [
    "Persa",
    "Siamés",
    "Maine Coon",
    "Bengalí",
    "Ragdoll",
    "British Shorthair",
    "Abisinio",
    "Scottish Fold",
    "Sphynx",
    "Russian Blue",
    "Norwegian Forest",
    "Angora Turco",
    "Birmano",
    "Bombay",
    "Chartreux",
    "Devon Rex",
    "Egyptian Mau",
    "Himalayo",
    "Manx",
    "Oriental"
];


function buscarRaza(razaBuscada) {

    const razaLower = razaBuscada.toLowerCase();
    
    const razaEncontrada = razasDeGatos.find(raza => 
        raza.toLowerCase() === razaLower
    );
    
    if (razaEncontrada) {
        alert(`¡Raza encontrada! ${razaEncontrada} está en nuestra lista.`);
        return razaEncontrada;
    } else {
        alert(`No se encontró la raza "${razaBuscada}" en nuestra lista.`);
        return null;
    }
}

function mostrarTodasLasRazas() {
    console.log("Razas de gatos disponibles:");
    razasDeGatos.forEach((raza, index) => {
        console.log(`${index + 1}. ${raza}`);
    });
}

function busquedaInteractiva() {
    const razaUsuario = prompt("Ingresa el nombre de una raza de gato para buscar:");
    
    if (razaUsuario) {
        buscarRaza(razaUsuario);
    } else {
        alert("No ingresaste ninguna raza para buscar.");
    }
}

mostrarTodasLasRazas();

busquedaInteractiva();
