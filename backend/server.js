// Traemos la librería Express, que instalamos con npm
const express = require("express");

// Creamos la aplicación: es nuestro servidor
const app = express();

// El número de la "puerta" por donde va a escuchar
const PUERTO = 3000;

// Ruta: cuando alguien pide la dirección "/" con GET (entrar a la página),
// ejecutamos esta función. "req" es el pedido y "res" es la respuesta.
app.get("/", function (req, res) {
    // send manda un texto como respuesta
    res.send("Hola desde el servidor de películas");
});

// Ruta nueva: cuando alguien pide "/peliculas" con GET...
app.get("/peliculas", function (req, res) {
    // ...respondemos con la lista completa en formato JSON
    res.json(peliculas);
});

// Dejamos el servidor prendido, escuchando pedidos en ese puerto.
// La función se ejecuta una sola vez, cuando el servidor arranca.
app.listen(PUERTO, function () {
    console.log("Servidor andando en http://localhost:" + PUERTO);
});

const peliculas = [
    { id: 1, titulo: "Matrix", tipo: "pelicula", genero: "cienciaficcion", estado: "vista" },
    { id: 2, titulo: "Shrek", tipo: "pelicula", genero: "comedia", estado: "vista" }
];

