const express = require('express');
const router = express.Router();

const {
    listarMarcas,
    registrarMarca
} = require('../controllers/marcas.controller');

router.get('/marcas', listarMarcas);
router.post('/marcas', registrarMarca);

module.exports = router;