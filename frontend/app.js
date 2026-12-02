const formulario = document.getElementById("formulario");
const titulo = document.getElementById("titulo");
const tipo = document.getElementById("tipo");
const genero = document.getElementById("genero");
const estado = document.getElementById("estado");
const lista = document.getElementById("lista");

const peliculas = [];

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

    console.log(peliculas);
    
    mostrarPeliculas();
    
    formulario.reset();
});

function mostrarPeliculas(){
    lista.innerHTML = "";

    peliculas.forEach(function(peli){
        const elemento = document.createElement("li");
        elemento.textContent = peli.titulo + " - " + peli.tipo + " - " + peli.genero + " - " + peli.estado;
        lista.appendChild(elemento);
    });
}