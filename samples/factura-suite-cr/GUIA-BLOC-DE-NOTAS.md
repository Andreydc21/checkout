# Confirmación: crear estos archivos con Bloc de notas

Sí, **puedes crear todos estos archivos con Bloc de notas** y guardarlos con su extensión correcta.

## 1) Configuración en Windows (importante)
Antes de empezar:

1. Abre el Explorador de archivos.
2. Ve a **Ver**.
3. Activa **Extensiones de nombre de archivo**.

Así evitas guardar accidentalmente `archivo.js.txt`.

## 2) Cómo guardar cada archivo en Bloc de notas
En cada archivo haz:

- **Archivo → Guardar como...**
- En "Tipo": selecciona **Todos los archivos (*.*)**
- En "Nombre": escribe el nombre exacto, por ejemplo `server.js`
- En "Codificación": **UTF-8**

## 3) Extensiones que debes respetar
Para este starter, usa exactamente:

- `.md` (documentación)
- `.json` (package/config)
- `.js` (backend/electron/vite)
- `.jsx` (frontend React)
- `.html` (página base)

## 4) Estructura mínima de carpetas
Debes mantener la estructura tal como está en el repositorio:

- `samples/factura-suite-cr/apps/api/src/server.js`
- `samples/factura-suite-cr/apps/web/src/App.jsx`
- `samples/factura-suite-cr/apps/web/src/main.jsx`
- `samples/factura-suite-cr/apps/desktop/main.js`
- `samples/factura-suite-cr/package.json`

## 5) Verificación rápida
Si tienes dudas, abre PowerShell en `samples/factura-suite-cr` y ejecuta:

```powershell
Get-ChildItem -Recurse | Select-Object FullName
```

Revisa que los nombres terminen en `.js`, `.jsx`, `.json`, `.md`, `.html` (no `.txt`).

## 6) Error de ruta (como el que reportaste)

Si PowerShell muestra un error con `...\samples\samples\factura-suite-cr...`, significa que repetiste `samples/` en la ruta.

Ejemplo correcto si estás en:

```
C:\Users\adelc\Desktop\factura-suite-cr\samples>
```

Comando correcto:

```powershell
node --check factura-suite-cr/apps/api/src/server.js
```

## 7) Confirmación final
✅ **Sí, te confirmo que estos archivos se pueden montar en Bloc de notas** con sus extensiones correspondientes.
