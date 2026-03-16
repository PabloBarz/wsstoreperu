const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

const marcaRoutes = require('./routes/marcas.routers');
const productoRoutes = require('./routes/productos.router');

app.use(marcaRoutes);
app.use(productoRoutes);


const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor local iniciado en http://localhost:${PORT}`);
})