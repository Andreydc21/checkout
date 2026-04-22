# Starter: Suite Facturación CR (Web + Desktop)

Este starter entrega una base **funcional mínima** para avanzar rápido en tu solicitud:

- App web básica (frontend estático).
- Backend API con login por usuario/contraseña.
- Módulos base: clientes, productos y facturas.
- Simulación de envío a Hacienda para pruebas de flujo.
- Wrapper de escritorio con Electron para uso portable.

## Estructura

- `backend/`: API Express.
- `frontend/`: interfaz básica HTML/JS.
- `desktop/`: arranque de Electron.

## Credenciales demo

- Usuario: `admin@empresa.cr`
- Contraseña: `Admin123*`

## Ejecutar backend

```bash
cd examples/facturacion-cr-starter/backend
npm install
npm start
```

API en `http://localhost:4300`.

## Ejecutar frontend (web)

Opciones:

1) Abrir `examples/facturacion-cr-starter/frontend/index.html` en el navegador.
2) Servir estático con tu servidor favorito.

## Ejecutar desktop (Electron)

```bash
cd examples/facturacion-cr-starter/desktop
npm install
npm start
```

## Endpoints principales

- `POST /auth/login`
- `GET/POST /clients`
- `GET/POST /products`
- `GET/POST /invoices`
- `POST /invoices/:id/send-hacienda`

## Importante para producción

1. Reemplazar almacenamiento en memoria por PostgreSQL.
2. Hash de contraseñas con Argon2/bcrypt.
3. Implementar JWT con expiración + refresh token.
4. Integración real con Hacienda (XML firmado, envío y consulta de estado).
5. Auditoría, control de acceso por roles y respaldo/DR.
6. Firma digital, manejo de llaves y secretos con vault.

## Sobre VeriFactu

- Este starter prioriza Costa Rica.
- Si requieres también España (VeriFactu), la recomendación es implementar una capa de cumplimiento fiscal por país para no mezclar reglas.
