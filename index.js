const express = require("express");
const bodyParser = require("body-parser");

const app = express();

const marcaRoutes = require('./routes/marcas.routers');
const productoRoutes = require('./routes/productos.router');

app.use(marcaRoutes);
app.use(productoRoutes);

app.use(bodyParser.json());

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor local iniciado en http://localhost:${PORT}`);
})