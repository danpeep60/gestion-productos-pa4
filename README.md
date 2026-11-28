# Gestión de Productos y Pedidos (PA4)

Aplicación web Full Stack para una tienda virtual de productos tecnológicos. Tiene **dos interfaces** que comparten el **mismo backend** y la **misma base de datos**:

- **Panel administrativo** (Angular 16): gestión de productos, pedidos y dashboard.
- **Tienda para clientes** (Next.js + React): catálogo, carrito, pedidos e historial.

## Enlaces
- **Panel administrativo (Angular):** https://REEMPLAZA-PANEL.vercel.app
- **Tienda (Next.js):** https://REEMPLAZA-TIENDA.vercel.app
- **API (backend):** https://gestion-productos-pa4.onrender.com
- **Repositorio:** https://github.com/danpeep60/gestion-productos-pa4

> La API está en el plan gratuito de Render y se suspende tras 15 minutos sin uso. El primer acceso puede tardar hasta un minuto.

## Tecnologías
- **Panel admin:** Angular 16, TypeScript, formularios reactivos, guards, interceptor HTTP, Bootstrap 5
- **Tienda:** Next.js (App Router), React, TypeScript, Context API (sesión y carrito), `next/image`, `next/font`
- **Backend:** Node.js, Express 5, TypeScript, Mongoose
- **Base de datos:** MongoDB (Atlas en producción)
- **Seguridad:** bcrypt, JWT, roles, CORS, variables de entorno
- **Despliegue:** Render (API), Vercel (Angular y Next.js), MongoDB Atlas

## Arquitectura
```
gestion-productos-pa4/
├── frontend-angular/   Panel administrativo (Angular 16)
├── frontend-nextjs/    Tienda para clientes (Next.js)
├── backend/
│   ├── server.ts
│   ├── seed.ts
│   └── src/
│       ├── config/       conexión a MongoDB
│       ├── models/       User, Producto, Pedido
│       ├── controllers/  auth, producto, pedido, dashboard
│       ├── routes/
│       └── middleware/   auth (JWT y roles) y validaciones
├── Evidencias-PA4/
├── CHANGELOG.md
└── README.md
```
Las dos interfaces consumen los mismos endpoints de `backend`.

## Roles
| Rol | Permisos |
|---|---|
| admin | Panel Angular: dashboard, CRUD de productos, ver pedidos y cambiar su estado |
| cliente | Tienda Next.js: ver productos, comprar y ver su historial de pedidos |

El registro público siempre crea usuarios con rol `cliente`. El administrador se crea con el script `seed`.

## Usuarios de prueba
| Correo | Contraseña | Rol |
|---|---|---|
| admin@demo.com | Admin123* | admin |
| cliente@demo.com | Cliente123* | cliente |

## Requisitos
- Node.js 18.18 o superior (recomendado 20)
- Angular CLI 16: `npm install -g @angular/cli@16`
- MongoDB local o una cuenta gratuita de MongoDB Atlas

## Instalación y ejecución local

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env      # en Windows: copy .env.example .env
# edita .env con tus valores (MONGO_URI, JWT_SECRET)
npm run seed
npm run dev
```
La API queda en http://localhost:4000

### 2. Panel Angular
```bash
cd frontend-angular
npm install
ng serve
```
Abre http://localhost:4200 (la URL de la API está en `src/environments/`).

### 3. Tienda Next.js
```bash
cd frontend-nextjs
npm install
cp .env.example .env.local
npm run dev
```
Abre http://localhost:3000

## Variables de entorno
- Backend (`backend/.env.example`): `PORT`, `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `CORS_ORIGINS`.
- Next.js (`frontend-nextjs/.env.example`): `NEXT_PUBLIC_API_URL`.
- Angular: `frontend-angular/src/environments/environment.ts` (producción) y `environment.development.ts`.

## Colecciones de MongoDB
- `users`: nombre, email (único), password (hash bcrypt), rol
- `productos`: nombre, categoría, precio, stock, descripción, imagen
- `pedidos`: usuario (referencia a `users`), items (referencia a `productos`, nombre, precio, cantidad), total, estado

## Endpoints
| Método | Ruta | Acceso |
|---|---|---|
| POST | /api/auth/register | Público |
| POST | /api/auth/login | Público |
| GET | /api/productos?buscar=&categoria= | Público |
| GET | /api/productos/:id | Público |
| POST | /api/productos | Solo admin |
| PUT | /api/productos/:id | Solo admin |
| DELETE | /api/productos/:id | Solo admin |
| POST | /api/pedidos | Usuario con sesión |
| GET | /api/pedidos/mis-pedidos | Usuario con sesión |
| GET | /api/pedidos | Solo admin |
| GET | /api/pedidos/:id | Dueño del pedido o admin |
| PUT | /api/pedidos/:id/estado | Solo admin |
| GET | /api/dashboard | Solo admin |

Las rutas protegidas exigen el encabezado `Authorization: Bearer <token>`.

Estados de un pedido: `pendiente`, `pagado`, `enviado`, `entregado`, `cancelado`.

## Seguridad aplicada
- Contraseñas con hash bcrypt (nunca se devuelven en las respuestas).
- Autenticación con JWT y expiración configurable.
- Autorización por roles en el backend (`permitirRoles`) y guards en Angular.
- El total del pedido y el stock se calculan en el servidor, no en el navegador.
- Validaciones en el backend y en los formularios del frontend.
- CORS limitado a las URLs de los dos frontends.
- Credenciales en variables de entorno (`.env` no se sube a GitHub).
- Manejo central de errores.

## Despliegue
1. **MongoDB Atlas:** crear usuario de base de datos, permitir acceso de red y copiar la cadena de conexión.
2. **Render (API):** Root Directory `backend`, Build Command `npm install --include=dev && npm run build`, Start Command `npm start`, y las variables de entorno del backend.
3. **Vercel (Angular):** Root Directory `frontend-angular`, Output Directory `dist/frontend`.
4. **Vercel (Next.js):** Root Directory `frontend-nextjs`, variable `NEXT_PUBLIC_API_URL`.
5. Actualizar `CORS_ORIGINS` en Render con las dos URLs de Vercel.
