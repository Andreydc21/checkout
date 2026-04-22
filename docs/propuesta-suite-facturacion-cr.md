# Propuesta técnica: Suite de facturación + contabilidad (Web + Escritorio) para Costa Rica

## Objetivo
Construir una solución **todo en uno** para:

- Facturación electrónica para Costa Rica (DGT/Hacienda).
- Gestión de clientes, productos y servicios.
- Cuentas por cobrar/pagar y contabilidad básica.
- Acceso seguro con usuario y contraseña.
- Uso en **navegador web** y también como app **portable de escritorio**.

> Nota legal/técnica: En Costa Rica normalmente se integra con API del Ministerio de Hacienda (ATV/Comprobantes electrónicos) mediante firma y envío XML. "Veri*Factu" es un marco regulatorio de España. Si se desea compatibilidad para ambos países, se debe implementar una capa de cumplimiento por país.

---

## Arquitectura recomendada

### 1) Frontend único (web + escritorio)
- **Web**: React + Vite.
- **Escritorio portable**: Electron (reutiliza la misma UI web).
- Beneficio: una sola base de código para web y desktop.

### 2) Backend API
- Node.js (NestJS o Express) con API REST.
- Módulos:
  - Autenticación y permisos.
  - Clientes.
  - Productos/servicios.
  - Facturación.
  - Contabilidad.
  - Integración con Hacienda.

### 3) Base de datos
- PostgreSQL.
- Redis opcional para colas y cache.
- Almacenamiento de XML/PDF de comprobantes en S3-compatible.

### 4) Integración fiscal (Costa Rica)
- Generar XML de comprobante electrónico.
- Firmar con llave criptográfica/certificado.
- Enviar a Hacienda y consultar estado.
- Guardar acuses y estados (aceptado/rechazado/procesando).

### 5) Seguridad
- Login con usuario/contraseña (hash Argon2 o bcrypt).
- JWT + refresh token.
- MFA opcional.
- Cifrado de secretos (llaves/certificados).
- Auditoría de acciones de usuario.

---

## Módulos funcionales

### A. Usuarios y empresas
- Multiempresa.
- Roles: Admin, Contador, Facturador, Consulta.
- Políticas de contraseña y bloqueo por intentos.

### B. Catálogo de clientes
- Datos fiscales (cédula jurídica/física, email, teléfono, dirección).
- Historial de ventas y cuentas por cobrar.

### C. Productos y servicios
- SKU, descripción, impuesto, precio, costo.
- Inventario básico (entradas/salidas).

### D. Facturación electrónica
- Factura, tiquete, nota de crédito/débito, proforma.
- Cálculo automático de impuestos.
- Generación de PDF y XML.
- Envío automático a Hacienda.

### E. Contabilidad
- Catálogo de cuentas.
- Asientos automáticos por ventas/compras.
- Reportes: balance, estado de resultados, mayor auxiliar.

### F. Reportes y panel
- Ventas por período.
- Impuestos cobrados por mes.
- Cuentas por cobrar y antigüedad.

---

## Diseño de despliegue

### Opción nube (online)
- Frontend en Vercel/Netlify.
- Backend en Render/Fly/EC2.
- PostgreSQL administrado.
- Dominio + SSL.

### Opción híbrida (online + portable)
- La app de escritorio (Electron) se conecta al backend en la nube.
- Modo contingencia local (opcional) para emitir y sincronizar después.

---

## Roadmap de implementación (MVP)

### Fase 1 (4-6 semanas)
- Login/roles.
- Clientes + productos.
- Factura electrónica básica.
- Integración inicial con Hacienda.
- PDF y XML.

### Fase 2 (3-5 semanas)
- Notas crédito/débito.
- Cuentas por cobrar.
- Reportes principales.
- Auditoría y bitácora.

### Fase 3 (4-6 semanas)
- Contabilidad automática.
- App Electron portable.
- Mejoras de rendimiento y seguridad avanzada.

---

## Setup técnico rápido (resumen)

1. Crear monorepo (frontend, backend, desktop).
2. Configurar PostgreSQL y migraciones.
3. Implementar auth y módulo de usuarios.
4. Crear entidades: clientes, productos, facturas.
5. Implementar generación XML/PDF.
6. Conectar API de Hacienda.
7. Empaquetar Electron para Windows/Mac.
8. CI/CD y respaldos automáticos.

---

## Entregables sugeridos
- Código fuente completo (web + API + desktop).
- Instalador/portable de escritorio.
- Manual de configuración fiscal (llaves y credenciales).
- Ambientes: pruebas y producción.
- Capacitación de uso y soporte inicial.

---

## Decisiones clave por confirmar
1. ¿Solo Costa Rica o también España (Veri*Factu)?
2. ¿Necesita multi-sucursal y multi-moneda desde el inicio?
3. ¿Desea hospedaje en su infraestructura o SaaS administrado?
4. ¿Requiere POS integrado desde el MVP?
5. ¿Importación inicial de clientes/productos desde Excel?

