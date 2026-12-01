# PROTOCOL: ZERO — sitio de presentación

Web interactiva hecha con Next.js 16 + TypeScript para presentar el prototipo de PROTOCOL: ZERO (Godot 4.7.2).

## Arranque

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`.

Producción:

```bash
npm run build
npm run start
```

## Qué incluye

- **Hero** con la sinopsis real del juego y terminal animada.
- **Consola de misión**: los cinco objetivos del Sector 01; marcarlos cambia el estado de la red y de seguridad.
- **Paso a paso** de ejecución del build de Windows.
- **Mejoras CAM-01 a CAM-07** de la Tarea 3.
- **Panel de controles** interactivo (WASD, E, Espacio, Shift, Esc, H).
- **Galería** con las 8 capturas reales del motor, filtros, lightbox y navegación por teclado.
- **Enlaces** al repositorio y a las releases.

## Origen del contenido

Todo el texto y las imágenes vienen del proyecto Godot:

- `README.md`: sinopsis, controles y requisitos.
- `EVIDENCIAS_TAREA_3/INFORME_IMPLEMENTACION.md`: mejoras y resultados de prueba.
- `EVIDENCIAS_TAREA_3/DESPUES/DESPUES_0*.png`: capturas copiadas a `public/captures/`.
- `img/fondo menu principal.png`: copiado a `public/fondo-menu.png`.
- `scenes/menu/main_menu.tscn` y `scenes/ui/hud.tscn`: paleta de color extraída de los literales `Color(...)`.

### Paleta

| Rol | Color |
|---|---|
| Fondo | `#05080B` |
| Panel | `#0D1721` |
| Rojo principal | `#E61C24` |
| Rojo claro | `#FF4D54` |
| Cian | `#52C7E8` / `#6BE6FF` |
| Verde | `#59E673` |
| Texto | `#E8EDF2` |

## Nota de versión

La release pública corresponde a la exportación del 15/10/2026. Las mejoras de la Tarea 3 están documentadas con capturas del 22/11/2026 y todavía no tienen una exportación propia. Los enlaces apuntan siempre a la release, nunca a un archivo local.
