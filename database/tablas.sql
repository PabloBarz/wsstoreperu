
CREATE DATABASE storeperu;
USE storeperu;


CREATE TABLE marcas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    marca VARCHAR(30) NOT NULL UNIQUE
) ENGINE = INNODB;



CREATE TABLE productos (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    idmarca     INT NOT NULL,
    descripcion VARCHAR(50) NOT NULL,
    precio      DECIMAL(7,2) NOT NULL,
    stock       INT NOT NULL,
    garantia    TINYINT NOT NULL,

    CONSTRAINT chk_precio CHECK (precio > 0),
    CONSTRAINT chk_stock CHECK (stock >= 0),
    CONSTRAINT chk_garantia CHECK (garantia >= 0 AND garantia <= 36),
    CONSTRAINT fk_producto_marca FOREIGN KEY (idmarca) REFERENCES marcas(id)
) ENGINE = INNODB;
