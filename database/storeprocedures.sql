USE storeperu;

--Marcas
DELIMITER $$
CREATE PROCEDURE spu_listar_marcas()
BEGIN
    SELECT id, marca
    FROM marcas
    ORDER BY marca ASC;
END $$


CREATE PROCEDURE spu_registrar_marca(
    IN _marca VARCHAR(30)
)
BEGIN
    INSERT INTO marcas(marca)
    VALUES(_marca);
END $$


--Productos
CREATE PROCEDURE spu_listar_productos()
BEGIN
    SELECT
        p.id,
        p.idmarca,
        m.marca,
        p.descripcion,
        p.precio,
        p.stock,
        p.garantia
    FROM productos p
    INNER JOIN marcas m
        ON p.idmarca = m.id
    ORDER BY p.id DESC;
END $$


CREATE PROCEDURE spu_registrar_producto(
    IN _idmarca INT,
    IN _descripcion VARCHAR(50),
    IN _precio DECIMAL(7,2),
    IN _stock INT,
    IN _garantia TINYINT
)
BEGIN
    INSERT INTO productos(idmarca, descripcion, precio, stock, garantia)
    VALUES(_idmarca, _descripcion, _precio, _stock, _garantia);
END $$

DELIMITER ;