-- Backup de test_catalogo


-- Tabla: Categorias
CREATE TABLE [Categorias] (
x0D;
    [idCategoria] int NOT NULL,&#x0D;
    [nombre] nvarchar(100) NOT NULL,&#x0D;
    [descripcion] nvarchar(250),&#x0D;
    [activo] bit NOT NULL,&#x0D;
    [fechaCreacion] datetime2 NOT NULL,&#x0D;
    [fechaModificacion] datetime2 NOT NULL,
);
);

INSERT INTO [Categorias] ([idCategoria], [nombre], [descripcion], [activo], [fechaCreacion], [fechaModificacion]) VALUES ('1', 'Electrónica', 'Productos electrónicos', 'True', '2026-01-14 20:01:50.076666', '2026-01-14 21:06:05.680000');
INSERT INTO [Categorias] ([idCategoria], [nombre], [descripcion], [activo], [fechaCreacion], [fechaModificacion]) VALUES ('2', 'Oficina', 'Artículos de oficina', 'True', '2026-01-14 21:00:31.736666', '2026-01-14 21:00:31.736666');
INSERT INTO [Categorias] ([idCategoria], [nombre], [descripcion], [activo], [fechaCreacion], [fechaModificacion]) VALUES ('3', 'Tecnología', 'Productos tecnológicos y electrónicos', 'True', '2026-01-14 21:17:53.790000', '2026-01-14 21:17:53.790000');
INSERT INTO [Categorias] ([idCategoria], [nombre], [descripcion], [activo], [fechaCreacion], [fechaModificacion]) VALUES ('4', 'Hogar', 'Productos para el hogar', 'True', '2026-01-14 21:18:06.576666', '2026-01-14 21:18:06.576666');
INSERT INTO [Categorias] ([idCategoria], [nombre], [descripcion], [activo], [fechaCreacion], [fechaModificacion]) VALUES ('5', 'Electrodomésticos', 'Electrodomésticos grandes y pequeños', 'True', '2026-01-14 21:18:16.480000', '2026-01-14 21:18:16.480000');
INSERT INTO [Categorias] ([idCategoria], [nombre], [descripcion], [activo], [fechaCreacion], [fechaModificacion]) VALUES ('6', 'Accesorios', 'Accesorios y complementos', 'True', '2026-01-14 21:18:33.180000', '2026-01-14 21:18:33.180000');
INSERT INTO [Categorias] ([idCategoria], [nombre], [descripcion], [activo], [fechaCreacion], [fechaModificacion]) VALUES ('7', 'Gaming', 'Productos y periféricos para videojuegos', 'True', '2026-01-14 21:18:42.510000', '2026-01-14 21:18:42.510000');
INSERT INTO [Categorias] ([idCategoria], [nombre], [descripcion], [activo], [fechaCreacion], [fechaModificacion]) VALUES ('8', 'Redes', 'Equipos de red y conectividad', 'True', '2026-01-14 21:18:50.223333', '2026-01-14 21:18:50.223333');
INSERT INTO [Categorias] ([idCategoria], [nombre], [descripcion], [activo], [fechaCreacion], [fechaModificacion]) VALUES ('9', 'Seguridad', 'Cámaras, alarmas y sistemas de seguridad', 'True', '2026-01-14 21:18:58.993333', '2026-01-14 21:18:58.993333');
INSERT INTO [Categorias] ([idCategoria], [nombre], [descripcion], [activo], [fechaCreacion], [fechaModificacion]) VALUES ('10', 'Almacenamiento', 'Discos duros, memorias y almacenamiento', 'True', '2026-01-14 21:19:05.940000', '2026-01-14 21:19:05.940000');
INSERT INTO [Categorias] ([idCategoria], [nombre], [descripcion], [activo], [fechaCreacion], [fechaModificacion]) VALUES ('11', 'Audio y Video', 'Equipos de sonido y video', 'True', '2026-01-14 21:19:16.803333', '2026-01-14 21:19:16.803333');


-- Tabla: Productos
CREATE TABLE [Productos] (
x0D;
    [idProducto] int NOT NULL,&#x0D;
    [idCategoria] int NOT NULL,&#x0D;
    [nombre] nvarchar(150) NOT NULL,&#x0D;
    [descripcion] nvarchar(250),&#x0D;
    [sku] nvarchar(50),&#x0D;
    [precio] decimal NOT NULL,&#x0D;
    [stock] int NOT NULL,&#x0D;
    [activo] bit NOT NULL,&#x0D;
    [fechaCreacion] datetime2 NOT NULL,&#x0D;
    [fechaModificacion] datetime2 NOT NULL,
);
);

INSERT INTO [Productos] ([idProducto], [idCategoria], [nombre], [descripcion], [sku], [precio], [stock], [activo], [fechaCreacion], [fechaModificacion]) VALUES ('1', '1', 'Laptop HP Pavilion 15', NULL, NULL, '899.99', '15', 'True', '2026-01-14 22:18:41.723333', '2026-01-14 22:18:41.723333');
INSERT INTO [Productos] ([idProducto], [idCategoria], [nombre], [descripcion], [sku], [precio], [stock], [activo], [fechaCreacion], [fechaModificacion]) VALUES ('2', '2', 'Mouse Logitech MX Master 3', NULL, NULL, '99.99', '50', 'True', '2026-01-14 22:18:41.756666', '2026-01-14 22:18:41.756666');
INSERT INTO [Productos] ([idProducto], [idCategoria], [nombre], [descripcion], [sku], [precio], [stock], [activo], [fechaCreacion], [fechaModificacion]) VALUES ('3', '2', 'Teclado Mecánico Corsair K95', NULL, NULL, '179.99', '25', 'True', '2026-01-14 22:18:41.786666', '2026-01-14 22:18:41.786666');
INSERT INTO [Productos] ([idProducto], [idCategoria], [nombre], [descripcion], [sku], [precio], [stock], [activo], [fechaCreacion], [fechaModificacion]) VALUES ('4', '1', 'Monitor Samsung 27 4K', NULL, NULL, '449.99', '8', 'True', '2026-01-14 22:18:41.810000', '2026-01-14 22:18:41.810000');
INSERT INTO [Productos] ([idProducto], [idCategoria], [nombre], [descripcion], [sku], [precio], [stock], [activo], [fechaCreacion], [fechaModificacion]) VALUES ('5', '3', 'Audífonos Sony WH-1000XM4', 'Audifonos', NULL, '349.99', '20', 'True', '2026-01-14 22:18:41.833333', '2026-01-14 22:35:25.726666');
INSERT INTO [Productos] ([idProducto], [idCategoria], [nombre], [descripcion], [sku], [precio], [stock], [activo], [fechaCreacion], [fechaModificacion]) VALUES ('6', '2', 'Webcam Logitech C920', NULL, NULL, '79.99', '30', 'True', '2026-01-14 22:18:41.856666', '2026-01-14 22:18:41.856666');
INSERT INTO [Productos] ([idProducto], [idCategoria], [nombre], [descripcion], [sku], [precio], [stock], [activo], [fechaCreacion], [fechaModificacion]) VALUES ('7', '1', 'SSD Samsung 970 EVO 1TB', NULL, NULL, '129.99', '40', 'True', '2026-01-14 22:18:41.873333', '2026-01-14 22:18:41.873333');
INSERT INTO [Productos] ([idProducto], [idCategoria], [nombre], [descripcion], [sku], [precio], [stock], [activo], [fechaCreacion], [fechaModificacion]) VALUES ('8', '4', 'Silla Gamer DXRacer', NULL, NULL, '299.99', '12', 'True', '2026-01-14 22:18:41.890000', '2026-01-14 22:18:41.890000');
INSERT INTO [Productos] ([idProducto], [idCategoria], [nombre], [descripcion], [sku], [precio], [stock], [activo], [fechaCreacion], [fechaModificacion]) VALUES ('9', '3', 'Micrófono Blue Yeti', NULL, NULL, '129.99', '18', 'True', '2026-01-14 22:18:41.910000', '2026-01-14 22:18:41.910000');
INSERT INTO [Productos] ([idProducto], [idCategoria], [nombre], [descripcion], [sku], [precio], [stock], [activo], [fechaCreacion], [fechaModificacion]) VALUES ('10', '2', 'Hub USB-C Anker', NULL, NULL, '49.99', '60', 'True', '2026-01-14 22:18:41.920000', '2026-01-14 22:18:41.920000');

