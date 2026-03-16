const express = require("express");
const router = express.Router();

const {
    listarProductos,
    registrarProducto
} = require('../controllers/productos.controller');

router.get('/productos', listarProductos);
router.post('/productos', registrarProducto);

module.exports = router;
