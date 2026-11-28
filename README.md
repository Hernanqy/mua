# MUA Studio

Videojuegos y experiencias interactivas. Proyecto estático portable, sin dependencias de producción ni servicios privados. Incluye HTML, CSS, JavaScript, imágenes, SVG y ocho videos MP4. No requiere Next.js.

## Ejecutar en VS Code / PowerShell

Abrir esta carpeta (la que contiene `package.json`) en Visual Studio Code. En su terminal:

```powershell
npm run dev
```

Abrí `http://localhost:3000`. Para comprobar recursos: `npm run build`. Node.js 18 o superior. No hace falta instalar paquetes.

## Contacto comercial

Editar `public/config.js` y completar `whatsapp` (número internacional sin + ni espacios), `instagram` (usuario sin @) y opcionalmente `email`. Los enlaces se habilitan cuando tienen datos válidos. El formulario abre WhatsApp con el texto preparado; el visitante confirma el envío. Si no hay datos, descarga la consulta localmente. No transmite información automáticamente ni utiliza una base de datos.

## GitHub y Vercel

Creá un repositorio vacío en GitHub. Desde esta carpeta:

```powershell
git init
git add .
git commit -m "MUA Studio sitio inicial"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/mua-studio.git
git push -u origin main
```

En Vercel, importar el repositorio, elegir Other (sin framework) y Deploy. `vercel.json` define `public` como salida y `npm run build` como comprobación. No usar `public` como Root Directory: la raíz es donde está `package.json`.

## Dominio propio

En el proyecto de Vercel, Settings → Domains → Add Domain. Agregar el dominio que compraste y seguir exactamente las instrucciones DNS que Vercel muestra, desde el proveedor donde lo registraste. No reemplazar los registros de correo existentes. Cuando se verifique el DNS, Vercel configura HTTPS. No hace falta transferir el dominio a Vercel. Para uso comercial, revisar el plan adecuado.

También se puede publicar en cualquier servidor estático: subir el contenido de `public/` a la raíz web. No requiere Vercel ni servicios exclusivos.

Los videojuegos se presentan como proyectos en desarrollo con imágenes conceptuales. Los videos de servicios son visualizaciones conceptuales, no testimonios ni instalaciones ya realizadas. Los contactos reales, la disponibilidad del nombre comercial y la política de privacidad deben validarse antes del lanzamiento público.
