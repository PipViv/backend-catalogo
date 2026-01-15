# catalogo API – NestJS + SQL Server

API REST para gestión de **Categorías** y **Productos**, construida con **NestJS**, **TypeORM**, **SQL Server** y **TypeScript**, siguiendo buenas prácticas de arquitectura, validaciones, paginación backend y manejo de errores.

---

## Arquitectura

Arquitectura por capas:



- Controllers: Exponen endpoints HTTP
- Services: Lógica de negocio
- Repositories: Acceso a datos vía ORM
- DTOs: Validación y contrato de datos
- Entities: Modelado de base de datos

---

## Tecnologías

- Node.js
- NestJS
- TypeScript
- TypeORM
- SQL Server
- class-validator / class-transformer

---

## Requisitos

- Node.js >= 18
- SQL Server (local o remoto)
- npm o yarn

---

## Instalación

### instalar dependecias

npm install

### declaracion de variables .env
``` 
DB_HOST=localhost
DB_PORT=1433
DB_USER=sa
DB_PASSWORD=
DB_NAME=test_catalogo

```

### entidades principales

Entidades principales:

*** Categorias ***

  IdCategoria

  Nombre (único)

  Descripcion

  Activo

  FechaCreacion

  FechaModificacion

*** Productos ***

  IdProducto

  Nombre

  Descripcion

  Sku

  Precio

  Stock

  Activo

  FechaCreacion

  FechaModificacion

  IdCategoria (FK)

### ejecucion del servidor
npm run start:dev

### Endpoints

*** Categorías ***
Listar categorías
GET /api/categorias

Crear categoría
POST /api/categorias


Body:

{
  "nombre": "Electrónica",
  "descripcion": "Productos electrónicos"
}

Editar categoría
PUT /api/categorias/{id}

Eliminar categoría (soft delete)
DELETE /api/categorias/{id}


Decisión: Soft delete usando campo Activo.

*** Productos ***
Listado paginado (principal)
GET /api/productos?page=1&pageSize=10&search=teclado&idCategoria=3&precioMin=100&precioMax=500&activo=true&sortBy=precio&sortDir=asc


Respuesta:

{
  "items": [],
  "total": 0,
  "page": 1,
  "pageSize": 10
}


*** Filtros soportados ***
search (nombre contiene)
idCategoria
precioMin
precioMax
activo
*** Ordenamiento ***
nombre
precio
fechaCreacion

GET /api/productos/{id}

*** Crear producto ***
POST /api/productos
Body:
{
  "nombre": "Teclado Mecánico",
  "precio": 250,
  "stock": 10,
  "idCategoria": 1
}

Validaciones:
Nombre obligatorio
Precio > 0
Categoría válida y activa

*** Crear productos masivo ***
POST /api/productos/productosMasivo
Body:
{
  "productos": [
    {
      "nombre": "Mouse",
      "precio": 80,
      "stock": 20,
      "idCategoria": 1
    }
  ]
}
Respuesta:
{
  "creados": [],
  "errores": []
}

*** Editar producto ***
PUT /api/productos/{id}

*** Eliminar producto ***
DELETE /api/productos/{id}


*** Seguridad y buenas prácticas ***
Query params validados con DTO
Transformación automática (ValidationPipe)
Consultas seguras (ORM, sin SQL concatenado)
Soft delete con campo Activo
Fechas auditables automáticas