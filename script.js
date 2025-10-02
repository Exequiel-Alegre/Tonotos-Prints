
alert("¡Bienvenido al buscador de razas de gatos!");
console.log("Bienvenido al buscador de razas de gatos.");
console.log("Instrucciones: Puedes buscar una raza de gato escribiendo su nombre (no importa mayúsculas/minúsculas ni tildes). Si no sabes qué buscar, revisa la lista. Puedes repetir la búsqueda las veces que quieras. Para salir, cancela o deja vacío el prompt.");
console.log("Funciones disponibles: buscarRaza(raza), mostrarTodasLasRazas()");

let razasDeGatos = [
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


// Normaliza texto: minúsculas, sin tildes, sin espacios
function normalizarTexto(texto) {
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/\p{Diacritic}/gu, "")
        .trim();
}

function buscarRaza(razaBuscada) {
    const razaNorm = normalizarTexto(razaBuscada);
    let encontrada = null;
    razasDeGatos.forEach(raza => {
        if (normalizarTexto(raza) === razaNorm) {
            encontrada = raza;
        }
    });
    if (encontrada) {
        alert(`¡Raza encontrada! ${encontrada} está en nuestra lista.`);
        return encontrada;
    } else {
        // Búsqueda tolerante: permite errores leves (distancia de Levenshtein <= 2)
        let sugerida = null;
        razasDeGatos.forEach(raza => {
            if (levenshtein(razaNorm, normalizarTexto(raza)) <= 2) {
                sugerida = raza;
            }
        });
        if (sugerida) {
            alert(`No se encontró exactamente "${razaBuscada}", ¿quisiste decir "${sugerida}"?`);
            return sugerida;
        } else {
            alert(`No se encontró la raza "${razaBuscada}" en nuestra lista.`);
            return null;
        }
    }
}

// Distancia de Levenshtein para tolerancia de errores
function levenshtein(a, b) {
    const matrix = Array(a.length + 1).fill(null).map(() => Array(b.length + 1).fill(null));
    for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
    for (let j = 0; j <= b.length; j++) matrix[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
            const cost = a[i - 1] === b[j - 1] ? 0 : 1;
            matrix[i][j] = Math.min(
                matrix[i - 1][j] + 1,
                matrix[i][j - 1] + 1,
                matrix[i - 1][j - 1] + cost
            );
        }
    }
    return matrix[a.length][b.length];
}

function mostrarTodasLasRazas() {
    console.log(`Razas de gatos disponibles (${razasDeGatos.length} en total):`);
    razasDeGatos.forEach((raza, index) => {
        console.log(`${index + 1}. ${raza}`);
    });
}


function busquedaInteractiva() {
    let seguir = true;
    while (seguir) {
        let razaUsuario = prompt("Ingresa el nombre de una raza de gato para buscar (o cancela para salir):");
        if (razaUsuario === null) {
            alert("Sesión finalizada por el usuario.");
            seguir = false;
            break;
        }
        razaUsuario = razaUsuario.trim();
        if (razaUsuario === "") {
            alert("No ingresaste ninguna raza. Puedes intentarlo de nuevo.");
        } else {
            buscarRaza(razaUsuario);
        }
        seguir = confirm("¿Deseas buscar otra raza?");
    }
    console.log("Gracias por usar el buscador de razas de gatos. ¡Hasta la próxima!");
}



// Listado estilado y buscador conectado
document.addEventListener('DOMContentLoaded', function() {
    const searchForm = document.getElementById('searchForm');
    const searchInput = document.getElementById('searchInput');
    const catList = document.getElementById('catList');

    // Historial para deshacer
    let history = [];

    // Función para mostrar alert nativo
    function showAlert(message) {
        alert(message);
    }

    function renderCatList(marcar = null) {
        catList.innerHTML = '';
        let marcadoLi = null;
        razasDeGatos.forEach(raza => {
            const li = document.createElement('li');
            li.textContent = raza;
            li.className = 'list-group-item';
            if (marcar && normalizarTexto(raza) === normalizarTexto(marcar)) {
                li.classList.add('active');
                marcadoLi = li;
            }
            catList.appendChild(li);
        });
        // Scroll automático al elemento marcado
        if (marcadoLi) {
            setTimeout(() => {
                marcadoLi.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 100);
        }
    }


    renderCatList();

    // Agregar nueva raza
    const addCatForm = document.getElementById('addCatForm');
    const addCatInput = document.getElementById('addCatInput');
    if (addCatForm && addCatInput) {
        addCatForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const nuevaRaza = addCatInput.value.trim();
            if (nuevaRaza.length > 0 && !razasDeGatos.some(r => normalizarTexto(r) === normalizarTexto(nuevaRaza))) {
                history.push([...razasDeGatos]); // Guardar estado previo
                razasDeGatos.push(nuevaRaza);
                renderCatList(nuevaRaza);
                showAlert(`¡Raza agregada: ${nuevaRaza}!`);
                addCatInput.value = '';
            }
        });
    }

    // Deshacer última acción
    const undoBtn = document.getElementById('undoBtn');
    if (undoBtn) {
        undoBtn.addEventListener('click', function() {
            if (history.length > 0) {
                const prev = history.pop();
                // Detectar cuál raza fue eliminada
                if (prev.length < razasDeGatos.length) {
                    const eliminada = razasDeGatos[razasDeGatos.length - 1];
                    showAlert(`Raza eliminada: ${eliminada}`);
                }
                razasDeGatos = prev;
                renderCatList();
            }
        });
    }

    if (searchForm && searchInput && catList) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const query = searchInput.value;
            let encontrada = null;
            razasDeGatos.forEach(raza => {
                if (normalizarTexto(raza) === normalizarTexto(query)) {
                    encontrada = raza;
                }
            });
            if (encontrada) {
                renderCatList(encontrada);
                showAlert(`¡Se encontró la raza: ${encontrada}!`);
            } else {
                let sugerida = null;
                razasDeGatos.forEach(raza => {
                    if (levenshtein(normalizarTexto(raza), normalizarTexto(query)) <= 2) {
                        sugerida = raza;
                    }
                });
                if (sugerida) {
                    renderCatList(sugerida);
                } else {
                    catList.innerHTML = '<li class="list-group-item text-danger">No se encontró la raza</li>';
                }
            }
        });
    }
});

