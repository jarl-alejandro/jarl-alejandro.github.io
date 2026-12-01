# Alejandro Rivas — Portfolio

Portfolio estático con Astro, Inter y JetBrains Mono autoalojadas. Negro y verde oliva, ilustración orbital CSS 3D, apariciones al hacer scroll y navegación móvil accesible. Sin framework cliente ni servicios externos requeridos.

## Desarrollo

```sh
pnpm install
pnpm exec astro dev --background
pnpm exec astro dev status
pnpm exec astro dev logs
pnpm exec astro dev stop
```

Sitio local: http://localhost:4321

```sh
pnpm check       # Diagnósticos Astro / TypeScript
pnpm build       # 5 páginas estáticas en dist/
pnpm format      # Formato de código
```

TypeScript se mantiene en 6.x porque `astro check` todavía requiere su API programática.

## Contenido

- `src/data/profile.ts`: email, GitHub, LinkedIn, experiencia, capacidades y notas.
- `src/pages/index.astro`: composición del portfolio.
- `src/pages/work/rivora.astro`: caso de producto.
- `src/pages/notes/[slug].astro`: artículos estáticos.
- `src/styles/global.css`: identidad y responsive.
- `src/scripts/motion.ts`: animación progresiva, parallax y menú.

## Antes de publicar

- Completar email, LinkedIn y GitHub confirmados en `profile.ts`. Mientras estén vacíos no se generan enlaces inventados.
- Confirmar empleadores, cargos y fechas. Sin estos datos, la sección Journey muestra áreas de evolución, no una experiencia laboral ficticia.
- Revisar y aprobar los tres textos iniciales de Engineering Notes, escritos como borradores editoriales.
- Revisar el caso Rivora y añadir demo/repositorio solo cuando sus URLs estén confirmadas. El dashboard ilustrado contiene datos de demostración.
- Configurar dominio, URL canónica y tarjeta social cuando exista destino de publicación.

## Movimiento y accesibilidad

Contenido visible sin JavaScript; IntersectionObserver activa las apariciones de forma progresiva. `prefers-reduced-motion` elimina animaciones, transiciones y scroll suave. El orbital se pausa fuera de pantalla. La navegación incluye enlace para saltar al contenido, estados de foco, menú con `aria-expanded` y cierre con Escape.
