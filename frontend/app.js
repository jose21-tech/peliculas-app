const formulario = document.getElementById("formulario");
const titulo = document.getElementById("titulo");
const tipo = document.getElementById("tipo");
const genero = document.getElementById("genero");
const estado = document.getElementById("estado");
const lista = document.getElementById("lista");

let peliculas = [];

formulario.addEventListener("submit", function(event){
    event.preventDefault();

    const tituloPeli = titulo.value.trim();
    const tipoPeli = tipo.value;
    const generoPeli = genero.value;
    const estadoPeli = estado.value;

    if(tituloPeli === ""){
        alert("Escriba un título de película o serie");
        return;
    }
    
    const pelicula = {
        titulo: tituloPeli,
        tipo: tipoPeli,
        genero: generoPeli,
        estado: estadoPeli
    };

    peliculas.push(pelicula);

    guardarPeliculas();

    console.log(peliculas);
    
    mostrarPeliculas();
    
    formulario.reset();
});

function mostrarPeliculas(){
    lista.innerHTML = "";

    peliculas.forEach(function(peli, indice){
        const elemento = document.createElement("li");
        elemento.textContent = peli.titulo + " - " + peli.tipo + " - " + peli.genero + " - " + peli.estado + " ";

        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "Eliminar";
        botonEliminar.addEventListener("click", function(){
            peliculas.splice(indice, 1);
            guardarPeliculas();
            mostrarPeliculas();
        });

        elemento.appendChild(botonEliminar);
        lista.appendChild(elemento);
    });
}

function guardarPeliculas(){

    localStorage.setItem("peliculas", JSON.stringify(peliculas));
}

function cargarPeliculas(){

    const peliculasGuardadas = localStorage.getItem("peliculas");

    if(peliculasGuardadas !== null){
        peliculas = JSON.parse(peliculasGuardadas);
    }
}

cargarPeliculas();
mostrarPeliculas();