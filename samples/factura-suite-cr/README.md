# Starter: Facturación + Contabilidad CR (Web + Desktop)

Este starter entrega una base **real** para arrancar rápido una solución como la solicitada:

- Web (React + Vite)
- Desktop portable (Electron)
- API (Node + Express)
- Módulos iniciales: auth, clientes, productos, facturas
- Endpoint de integración fiscal (mock) para Hacienda CR

## Estructura

- `apps/api`: backend REST
- `apps/web`: frontend base tipo dashboard
- `apps/desktop`: shell Electron para abrir la web
- `packages/core`: tipos compartidos

## Arranque rápido

```bash
cd samples/factura-suite-cr
npm install
npm run dev
```

Comandos:

- `npm run dev:api` → API en `http://localhost:4000`
- `npm run dev:web` → Web en `http://localhost:5173`
- `npm run dev:desktop` → Desktop apuntando a `http://localhost:5173`

## Nota fiscal

`POST /api/fiscal/hacienda/submit` está en modo **mock** para facilitar pruebas iniciales.
Para producción debes conectar la firma + envío XML de comprobantes al flujo oficial de Hacienda CR.

## Seguridad incluida en MVP

- Login con usuario/contraseña (demo)
- Token firmado (JWT)
- Middleware de autorización en endpoints protegidos

## Próximo paso recomendado

Conectar base de datos (PostgreSQL) y reemplazar almacenamiento en memoria por repositorios persistentes.
