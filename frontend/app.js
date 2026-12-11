// ---------- 1. Buscamos los elementos de la página (una sola vez) ----------

// Formulario y sus cuatro campos
const formulario = document.getElementById("formulario");
const titulo = document.getElementById("titulo");
const tipo = document.getElementById("tipo");
const genero = document.getElementById("genero");
const estado = document.getElementById("estado");
const mensajeError = document.getElementById("mensajeError");

// La <ul> donde se dibujan las películas
const lista = document.getElementById("lista");

// Los dos desplegables de filtro
const filtroEstado = document.getElementById("filtroEstado");
const filtroGenero = document.getElementById("filtroGenero");
const filtroTipo = document.getElementById("filtroTipo");

// ---------- 2. Filtros: cuando cambian, se vuelve a dibujar la lista ----------

// "change" se dispara cada vez que la persona elige otra opción
filtroEstado.addEventListener("change", function(){
    mostrarPeliculas();
});

filtroGenero.addEventListener("change", function(){
    mostrarPeliculas();
});

filtroTipo.addEventListener("change", function(){
    mostrarPeliculas();
})

// ---------- 3. Los datos ----------

// La "caja" con todas las películas. Es let (y no const) porque
// al cargar lo guardado reemplazamos el array por el recuperado.
let peliculas = [];

// ---------- 4. Agregar una película (cuando se envía el formulario) ----------

formulario.addEventListener("submit", function(event){
    // Frena la recarga de la página que hace el formulario por defecto
    event.preventDefault();

    // Leemos lo que eligió o escribió la persona, justo ahora.
    // trim() borra los espacios sobrantes al principio y al final del título.
    const tituloPeli = titulo.value.trim();
    const tipoPeli = tipo.value;
    const generoPeli = genero.value;
    const estadoPeli = estado.value;

    // Si el título quedó vacío (o solo espacios), avisamos y cortamos acá.
    // El return hace que no se ejecute nada de lo que está abajo.
    if(tituloPeli === ""){
        mensajeError.textContent = "Escriba un título de película o serie";
        return;
    }

    mensajeError.textContent = "";
    // Armamos la "ficha" de la película: un objeto con sus datos
    const pelicula = {
        titulo: tituloPeli,
        tipo: tipoPeli,
        genero: generoPeli,
        estado: estadoPeli,
        // Número único para cada película: Date.now() da la fecha y hora
        // en milisegundos, que es distinta cada vez que se agrega una
        id: Date.now()
    };


    // La agregamos al final de la caja y guardamos en localStorage
    peliculas.push(pelicula);
    guardarPeliculas();

    // Mensaje de prueba para ver el array en la consola
    console.log(peliculas);

    // Volvemos a dibujar la lista y dejamos el formulario limpio
    mostrarPeliculas();
    formulario.reset();
});

// ---------- 5. Dibujar la lista en pantalla ----------

function mostrarPeliculas(){
    // Vaciamos la lista antes de dibujar, para no repetir lo que ya estaba
    lista.innerHTML = "";

    // Recorremos la caja entera. "peli" es la película de esta vuelta
    // y "indice" es su posición en el array (0, 1, 2...).
    peliculas.forEach(function(peli, indice){

        // FILTROS: si hay un filtro puesto y esta película no coincide,
        // el return la saltea (no se dibuja, pero sigue guardada).
        if(filtroEstado.value !== "todos" && peli.estado !== filtroEstado.value) {
            return; // pasa a la siguiente película sin dibujar esta
        }

        if(filtroGenero.value !== "todos" && peli.genero !== filtroGenero.value) {
            return; // pasa a la siguiente película sin dibujar esta
        }
        //Si el filtro de tipo no está en "todos" y esta película es de otro tipo,
        // la saltea (el return pasa a la siguiente película sin dibujar esta)
        if(filtroTipo.value !== "todos" && peli.tipo !== filtroTipo.value){
            return;
        }

        // Creamos el <li> con el texto de la película
        const elemento = document.createElement("li");
        elemento.textContent = peli.titulo + " - " + peli.tipo + " - " + peli.genero + " - " + peli.estado + " ";

        // Botón para cambiar el estado. Su texto depende del estado actual.
        const botonEstado = document.createElement("button");
        if(peli.estado === "pendiente"){
            botonEstado.textContent = "Marcar como vista";
        }else {
            botonEstado.textContent = "Marcar como pendiente";
        }
        botonEstado.addEventListener("click", function(){
            // Alternamos el estado de ESTA película usando su índice
            if(peliculas[indice].estado === "pendiente"){
                peliculas[indice].estado = "vista";
            }else {
                peliculas[indice].estado = "pendiente";
            }
            // Orden de siempre: guardar el cambio y volver a dibujar
            guardarPeliculas();
            mostrarPeliculas();
        })

        // Botón para eliminar ESTA película
        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "Eliminar";
        botonEliminar.addEventListener("click", function(){
            // filter arma un array nuevo con las películas que cumplen la condición.
            // "n" es cada película del array. Nos quedamos con todas las que tienen
            // un id DISTINTO al de esta, así que esta es la única que queda afuera.
            peliculas = peliculas.filter(function(n){
                return n.id !== peli.id;
            });
            // Orden de siempre: guardar el cambio y volver a dibujar
            guardarPeliculas();
            mostrarPeliculas();
        });

        // Metemos los dos botones dentro del <li> y el <li> dentro de la <ul>.
        // Recién ahora aparece en pantalla.
        elemento.appendChild(botonEstado);
        elemento.appendChild(botonEliminar);
        lista.appendChild(elemento);
    });
}

// ---------- 6. Guardar y recuperar (localStorage) ----------

function guardarPeliculas(){
    // localStorage solo guarda texto, así que convertimos el array a texto
    // con JSON.stringify y lo guardamos con la clave "peliculas"
    localStorage.setItem("peliculas", JSON.stringify(peliculas));
}

function cargarPeliculas(){
    // Buscamos lo guardado con esa clave. Si no hay nada, devuelve null.
    const peliculasGuardadas = localStorage.getItem("peliculas");

    // Solo si hay algo guardado lo convertimos de texto a array (JSON.parse)
    // y lo ponemos en la caja. Esta función NO dibuja nada.
    if(peliculasGuardadas !== null){
        peliculas = JSON.parse(peliculasGuardadas);
    }
}

// ---------- 7. Al abrir la página ----------

// Primero traemos los datos y después los dibujamos. El orden importa.
cargarPeliculas();
mostrarPeliculas();

async function traerPeliculas(){

    try{
        const respuesta = await fetch("http://localhost:3000/peliculas");

        const datos = await respuesta.json();

        console.log(datos);
    }catch (error){
        console.log("No se pudo conectar con el servidor", error);
    }
}

traerPeliculas();


