# Premios Tercer Tiempo 2026

Sitio web Next.js para la V Gran Gala de Premiación. Proyecto independiente, preparado para desplegar en Vercel.

## Requisitos
- Node.js 20.9 o superior (recomendado Node 22 LTS)
- npm

## Ejecutar localmente
```bash
npm install
npm run dev
```
Abre http://localhost:3000.

## Compilar para producción
```bash
npm run build
npm run start
```

## Desplegar en Vercel
1. Sube esta carpeta a un repositorio nuevo de GitHub.
2. En Vercel, selecciona **Add New → Project** y conecta ese repositorio.
3. Framework preset: **Next.js**. Build command y output directory pueden quedarse con los valores predeterminados.
4. Pulsa **Deploy**. No necesita variables de entorno ni Supabase.

También puedes importar el repositorio directamente desde https://vercel.com/new.

## Editar nominaciones
Todo el contenido está centralizado en `src/data/awards.ts`:
- `teams`: nombres y archivos de escudos.
- `sportsAwards`: cinco categorías deportivas.
- `specialAwards`: veinte categorías especiales, en el orden de la lista original.

Cada tarjeta se genera automáticamente desde esos datos. Para cambiar un nombre, edita el arreglo correspondiente y vuelve a desplegar.

## Escudos
Los seis recortes de escudos se tomaron de la invitación compartida en la conversación y están en `public/logos/`. Son recortes de la imagen compuesta, no archivos originales de alta resolución. Si después consigues los PNG/SVG originales, reemplaza los archivos conservando los mismos nombres.

## Categoría 20
Los seis nominados se conservaron, pero el título se dejó como **“Categoría por confirmar”** y marcado **“En revisión”** para que puedas definir un nombre antes de publicar.

## Rutas
- `/` — Portada
- `/premios/deportivos` — Premios deportivos
- `/premios/especiales` — Premios especiales
