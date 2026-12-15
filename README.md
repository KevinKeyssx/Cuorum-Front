<div align="center">

# Quórum de Élderes — Barrio La Cisterna

**Tríptico Digital Interactivo · Puertas Abiertas**

*Fe en Acción, Hermandad y Servicio*

![Svelte 5](https://img.shields.io/badge/Svelte-5-FF3E00?style=flat-square&logo=svelte&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-Package_Manager-F69220?style=flat-square&logo=pnpm&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploy-Vercel_Edge-000000?style=flat-square&logo=vercel&logoColor=white)

</div>

---

## Acerca del proyecto

Sitio web estático, ligero y completamente responsivo diseñado como **tríptico digital interactivo** para la actividad de **Puertas Abiertas del Quórum de Élderes del Barrio La Cisterna** (La Iglesia de Jesucristo de los Santos de los Últimos Días).

Permite a visitantes y vecinos explorar de forma visual e interactiva qué es el Quórum de Élderes, sus cuatro pilares de servicio, cómo funciona la ministración y cómo asistir a las reuniones dominicales.

---

## Características principales

- **Visor 3D del Tríptico Plegable**: alterna entre vistas *Cerrado*, *En abanico* y *Abierto*, gira entre anverso y reverso, e incluye visor ampliado (lightbox).
- **Secciones del Tríptico**: navegación fluida por las tres caras principales (*Qué es el Quórum*, *Nuestros 4 Pilares* y *Ministración y Templo*).
- **Mazo Interactivo "Preguntas sin Filtro"**: 18 preguntas frecuentes organizadas por categorías (*Quórum y Liderazgo*, *Sacerdocio y Fe*, *Templo y Familias*, *Comunidad y Servicio*).
- **Juego Interactivo "Mito o Realidad"**: 12 afirmaciones con filtro por categoría, modo aleatorio, racha de aciertos, explicación inmediata, repaso final y botón para compartir puntaje.
- **Invitación Dominical y Acciones Rápidas**:
  - Enlace directo a la ubicación en **Google Maps**.
  - Descarga de recordatorio de calendario dominical (`.ics`).
  - Compartir el tríptico digital mediante Web Share API o portapapeles.
- **Tarjeta de Presentación Digital 3D**: tarjeta interactiva con volteo anverso/reverso, descarga de tarjeta de contacto (`.vcf`) y copia rápida de dirección.
- **Buzón de Bienvenida y Servicio**: formulario confidencial con checkboxes de servicio, validación y envío directo por correo vía **Web3Forms** (0 kB de librerías adicionales).
- **Diseño 100% Responsivo y Accesible**: soporte para `prefers-reduced-motion`, navegación por teclado y diseño adaptado a pantallas móviles sin desborde horizontal.

---

## Optimizaciones de rendimiento

El proyecto fue construido sin router ni librerías pesadas para ofrecer una carga prácticamente instantánea:

- **Imágenes AVIF con precarga**: los artes del tríptico (`exterior.avif` e `interior.avif`, ~230 kB c/u) se precargan desde `<head>` con `<link rel="preload" as="image" type="image/avif">` y `fetchpriority="high"`.
- **Fuentes auto-alojadas**: `Cinzel Variable` y `Plus Jakarta Sans Variable` servidas localmente en `.woff2` vía `@fontsource-variable`, eliminando peticiones externas a Google Fonts.
- **Bundle minimalista**: aplicación estática compilada con Vite 8 + Svelte 5 + Tailwind CSS 4 (~49 kB gzip entre JS y CSS).
- **Caché inmutable en CDN**: configurado en `vercel.json` con `Cache-Control: public, max-age=31536000, immutable` para `/assets/*` y cabeceras de seguridad (`X-Content-Type-Options`, `Referrer-Policy`).

---

## Stack tecnológico

- **Framework**: Svelte 5 (Runes)
- **Lenguaje**: TypeScript 5.8
- **Estilos**: Tailwind CSS 4 (`@tailwindcss/vite`)
- **Tipografías**: `@fontsource-variable/cinzel`, `@fontsource-variable/plus-jakarta-sans`
- **Bundler**: Vite 8
- **Gestor de paquetes**: `pnpm`

---

## Estructura del proyecto

```text
├── public/
│   └── assets/
│       └── triptico/
│           ├── exterior.avif
│           └── interior.avif
├── src/
│   ├── lib/
│   │   ├── components/
│   │   │   ├── DigitalBusinessCard.svelte
│   │   │   ├── FiligreeFrame.svelte
│   │   │   ├── GoldIcon.svelte
│   │   │   ├── InvitationSection.svelte
│   │   │   ├── MitoRealidadGame.svelte
│   │   │   ├── QuestionsDeck.svelte
│   │   │   ├── Triptych3DViewer.svelte
│   │   │   ├── TriptychSections.svelte
│   │   │   └── WelcomeMailboxSection.svelte
│   │   ├── data/
│   │   │   ├── mitoRealidadData.ts
│   │   │   └── tripticoData.ts
│   │   └── utils/
│   │       └── actions.ts
│   ├── App.svelte
│   ├── index.css
│   └── main.ts
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

---

## Desarrollo local

### Requisitos previos

- **Node.js** 20+
- **pnpm** 9+

### Instalación y ejecución

```bash
# 1. Instalar dependencias
pnpm install

# 2. Iniciar servidor de desarrollo (http://localhost:3000)
pnpm run dev
```

### Scripts disponibles

| Comando | Descripción |
| :--- | :--- |
| `pnpm run dev` | Inicia el servidor de desarrollo de Vite en el puerto `3000`. |
| `pnpm run lint` | Ejecuta validación de tipos y diagnósticos de Svelte con `svelte-check`. |
| `pnpm run build` | Genera el bundle de producción optimizado en `dist/`. |
| `pnpm run preview` | Previsualiza localmente el build de producción. |

---

## Despliegue en Vercel

El proyecto está listo para desplegarse en **Vercel** aprovechando automáticamente su **Edge Network (CDN global)**, compresión Brotli y HTTP/3:

1. Importa el repositorio en [vercel.com](https://vercel.com) (**Add New → Project**).
2. Verifica la configuración detectada:
   - **Framework Preset**: `Vite`
   - **Build Command**: `pnpm run build`
   - **Output Directory**: `dist`
3. Agrega la variable de entorno `VITE_WEB3FORMS_ACCESS_KEY` (obtenida gratis en [web3forms.com](https://web3forms.com)) en **Project Settings → Environment Variables** para activar el Buzón de Bienvenida y Servicio.
4. Haz clic en **Deploy**.

> **Nota sobre caché de imágenes**: los archivos en `/assets/*` se sirven con caché inmutable de 1 año según `vercel.json`. Si reemplazas `exterior.avif` o `interior.avif` en el futuro, renombra los archivos (por ejemplo `exterior-v2.avif`) y actualiza la ruta en `src/lib/data/tripticoData.ts` y `index.html`.

---

## Reuniones Dominicales

- **Lugar**: Capilla Barrio La Cisterna — Fernández Albano 095, La Cisterna, Chile.
- **Horario**: Todos los domingos · 10:00 hrs (Reunión Sacramental y Clases).
- **Entrada**: Libre y gratuita · Todos son bienvenidos.
