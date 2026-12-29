# Animaciones Implementadas

Este directorio documenta las animaciones que han sido implementadas en el sitio web después de ser prototipadas con HyperFrames.

## Proceso de Animaciones

1. **Prototipado**: Se crea una composición en `hyperframes/compositions/`
2. **Revisión**: Se genera video en `hyperframes/output/` y se valida
3. **Implementación**: Se traduce a código CSS/JS en el proyecto
4. **Documentación**: Se registra aquí la animación implementada

## Animaciones Implementadas

### 1. Hero Double Photo Card Swap (`home-hero-photo-swap`)
- **Composición HyperFrames:** `hyperframes/compositions/home-hero-photo-swap.hf.html`
- **Componente / Página:** `Home` (`src/pages/Home.jsx` y `src/pages/Home.css`)
- **Tipo de animación:**
  - **Hover:** Elevación sutil (`translate3d(0, -6px, 0) scale(1.025)`) con zoom suave (`scale(1.04)`) sobre la fotografía frontal y micro-desplazamiento en la tarjeta trasera.
  - **Click:** Intercambio tipo deck entre tarjeta frontal y tarjeta trasera (`heroCardToFront` / `heroCardToBack`) con desplazamiento lateral, rotación (`-7deg` → `0deg`) y cambio progresivo de `z-index`.
- **Duración y easing:**
  - Hover: `420ms–480ms cubic-bezier(0.22, 1, 0.36, 1)`
  - Swap (Click): `560ms cubic-bezier(0.22, 1, 0.36, 1)` (lock de interacción `580ms`)
- **Accesibilidad:** Respeta `@media (prefers-reduced-motion: reduce)` desactivando keyframes y transformaciones de hover e intercambiando el estado de forma instantánea.
- **Fecha de implementación:** 2026-12-07

## Convenciones

- Usar design tokens del proyecto (colores Vane-Vas, tipografías Against/Spinnaker)
- Mantener accesibilidad AA (contraste, motion-reduce)
- Documentar cada animación con:
  - Nombre
  - Componente/página
  - Tipo de animación
  - Duración y easing
  - Fecha de implementación
