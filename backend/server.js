// Traemos las librerías que instalamos con npm
const express = require("express");
const cors = require("cors");

// Creamos la aplicación (el servidor) y elegimos el puerto
const app = express();
const PUERTO = 3000;

// Antes de las rutas: deja pasar los pedidos que vienen de otras páginas (CORS)
app.use(cors());

// Los datos de prueba
const peliculas = [
    { id: 1, titulo: "Matrix", tipo: "pelicula", genero: "cienciaficcion", estado: "vista" },
    { id: 2, titulo: "Shrek", tipo: "pelicula", genero: "comedia", estado: "vista" }
];

// Ruta "/": responde con un texto
app.get("/", function (req, res) {
    res.send("Hola desde el servidor de películas");
});

// Ruta "/peliculas": responde con la lista en formato JSON
app.get("/peliculas", function (req, res) {
    res.json(peliculas);
});

// Siempre al final: deja el servidor prendido escuchando pedidos
app.listen(PUERTO, function () {
    console.log("Servidor andando en http://localhost:" + PUERTO);
});