const db = require('../config/db');

const listarProductos = (req, res) => {
    db.query('CALL spu_listar_productos()', (err, results) => {
        if (err) {
            return res.status(500).send({
                success: false,
                message: 'Error al listar productos'
            });
        }

        return res.json(results[0]);
    });
};

const registrarProducto = (req, res) => {
    const { idmarca, descripcion, precio, stock, garantia } = req.body;

    if (!idmarca == null || !descripcion || precio == null || stock == null || garantia == null) {
        return res.status(400).send({
            success: false,
            message: 'Todos los campos son obligatorios'
        });
    }

    db.query(
        'CALL spu_registrar_producto(?,?,?,?,?)',
        [idmarca, descripcion, precio, stock, garantia],
        (err, results) => {
            if (err) {
                return res.status(500).send({
                    success: false,
                    message: 'Error al registrar producto'
                });
            }

            return res.send({
                success: true,
                message: 'Producto registrado correctamente'
            });
        }
    );
};

module.exports = {
    listarProductos,
    registrarProducto
};