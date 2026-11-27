# Changelog

Registro de cambios, correcciones y mejoras del proyecto.

## [2.0.0] - 2026-11-26 (PA4)

### Añadido
- Modelo `Producto` (reemplaza a `Articulo`) con `stock` e `imagen`.
- Búsqueda por nombre y filtro por categoría en `GET /api/productos`.
- Modelo `Pedido` con items, total y estados (`pendiente`, `pagado`, `enviado`, `entregado`, `cancelado`).
- Endpoints de pedidos: crear, historial del cliente, listado general (admin), detalle y cambio de estado (admin).
- El stock se descuenta al crear un pedido y el total se calcula en el servidor.
- Endpoint `GET /api/dashboard` con la cantidad de usuarios, productos y pedidos.
- Tienda para clientes con Next.js: catálogo con renderizado en servidor, detalle de producto, carrito (Context API), registro, login y historial de pedidos.
- Angular: pantallas de pedidos (listado, detalle y cambio de estado), buscador y filtro de productos, dashboard con datos del backend.

### Cambiado
- El backend se migró de JavaScript a **TypeScript** y se reorganizó (`server.ts` en la raíz, carpeta `middleware`).
- El rol `user` pasó a llamarse `cliente`.
- Ver productos ahora es público (lo usa la tienda); crear, editar y eliminar siguen siendo solo para admin.
- El panel Angular queda exclusivo para administradores (el registro de clientes está en la tienda).
- Carpetas renombradas: `frontend` a `frontend-angular`; el puerto de la API pasa a 4000.

### Eliminado
- `panel-react` (React con Vite): su lógica de sesión y consumo de API se llevó a `frontend-nextjs`.

## [1.1.0] - 2026-11-03 (PA3)

### Añadido
- Modelo `User` con roles `admin` y `user`.
- Registro e inicio de sesión con contraseñas cifradas con bcrypt y autenticación con JWT.
- Middlewares `verificarToken` y `permitirRoles`.
- Panel React (Vite + TypeScript) con Context API y CRUD de artículos.
- Despliegue en MongoDB Atlas, Render y Vercel.

## [1.0.0] - 2026-10-17 (PA2)

### Añadido
- CRUD de artículos con Angular 16, Express y MongoDB.
- Validaciones en backend y formularios reactivos en Angular.
- Dashboard con total de artículos, precio promedio y categorías.
