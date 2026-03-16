const db = require('../config/db');

const listarMarcas = (req, res) => {
    db.query('CALL spu_listar_marcas()', (err, results) => {
        if (err) {
            return res.status(500).send({
                success: false,
                message: 'Error al listar marcas'
            });
        }

        return res.json(results[0]);
    });
};

const registrarMarca = (req, res) => {
    const { marca } = req.body;

    if (!marca || marca.trim() === '') {
        return res.status(400).send({
            success: false,
            message: 'La marca es obligatoria'
        });
    }

    db.query('CALL spu_registrar_marca(?)', [marca], (err, results) => {
        if (err) {
            return res.status(500).send({
                success: false,
                message: 'Error al registrar marca'
            });
        }

        return res.send({
            success: true,
            message: 'Marca registrada correctamente'
        });
    });
};

module.exports = {
    listarMarcas,
    registrarMarca
};