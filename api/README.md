# Kubik API

Backend de Kubik construido con **Node.js + TypeScript + Express + Prisma (PostgreSQL)**.

## Requisitos

- Node.js 20+ (ver `.nvmrc` del frontend)
- PostgreSQL en ejecución con una base de datos `kubik`

## Puesta en marcha

```bash
cd api
npm install
cp .env.example .env          # ajusta DATABASE_URL si hace falta
npm run prisma:generate       # genera el cliente de Prisma
npm run prisma:migrate        # crea las tablas (primera migración)
npm run db:seed               # (opcional) datos de ejemplo
npm run dev                   # arranca en http://localhost:3000/api
```

## Scripts

| Script                   | Descripción                                   |
| ------------------------ | --------------------------------------------- |
| `npm run dev`            | Servidor en modo watch (tsx)                  |
| `npm run build`          | Compila TypeScript a `dist/`                  |
| `npm start`              | Ejecuta la versión compilada                  |
| `npm run typecheck`      | Chequeo de tipos sin emitir                   |
| `npm run prisma:generate`| Genera el cliente de Prisma                   |
| `npm run prisma:migrate` | Crea/aplica migraciones en desarrollo         |
| `npm run prisma:studio`  | Abre Prisma Studio (GUI de la BD)             |
| `npm run db:seed`        | Carga datos de ejemplo                        |

## Estructura

```
api/
├── prisma/
│   ├── schema.prisma        # Modelos de datos
│   └── seed.ts              # Datos iniciales
└── src/
    ├── config/env.ts        # Carga y validación de variables de entorno (zod)
    ├── lib/prisma.ts        # Cliente Prisma (singleton)
    ├── middlewares/         # validate, notFound, errorHandler
    ├── modules/             # Un directorio por dominio
    │   ├── health/          # routes + controller
    │   └── users/           # routes + controller + service + schemas
    ├── routes/index.ts      # Router raíz (monta los módulos bajo /api)
    ├── utils/               # ApiError, asyncHandler, logger
    ├── app.ts               # Configuración de Express
    └── server.ts            # Arranque del servidor
```

## Endpoints de ejemplo

| Método | Ruta             | Descripción              |
| ------ | ---------------- | ------------------------ |
| GET    | `/api/health`    | Estado del API y la BD   |
| GET    | `/api/users`     | Lista usuarios           |
| GET    | `/api/users/:id` | Obtiene un usuario       |
| POST   | `/api/users`     | Crea un usuario          |
| PUT    | `/api/users/:id` | Actualiza un usuario     |
| DELETE | `/api/users/:id` | Elimina un usuario       |

## Cómo agregar un módulo nuevo

1. Crea `src/modules/<nombre>/` con sus archivos `*.routes.ts`, `*.controller.ts`, `*.service.ts` y `*.schemas.ts`.
2. Regístralo en `src/routes/index.ts`.
3. Si necesita persistencia, añade el modelo en `prisma/schema.prisma` y corre `npm run prisma:migrate`.
