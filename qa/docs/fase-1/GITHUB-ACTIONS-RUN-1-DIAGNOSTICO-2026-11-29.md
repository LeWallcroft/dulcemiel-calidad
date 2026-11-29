# Diagnóstico de la primera corrida GitHub Actions del candidato

**Fecha:** 29 de noviembre de 2026. **Ejecución:** [GitHub Actions #1](https://github.com/LeWallcroft/dulcemiel-calidad/actions/runs/46318833139), evento `pull_request` del PR #1. **Resultado:** `failure` por Quality Gate.

## Identidad de la versión

El PR tiene como `head` el candidato `70e9995ea4585075117bc68eaa3ef5b38b170fa2`. `actions/checkout` ejecutó el commit de fusión temporal `5f258d92ab6021f70734792b258fd09771f90e61`, registrado en `quality-summary.json`. Se comprobó que **ambos commits tienen el mismo árbol Git** `2d9421551e7128bbf3174f69da4de0158269853a`. Por tanto, esta corrida prueba los mismos archivos del candidato, aunque el SHA de ejecución sea el merge temporal. Se conserva la distinción de ambos SHA en toda referencia al run.

## Resultado verificable

| Indicador | Resultado de esta corrida | Lectura |
|---|---|
| Casos automatizados con resultado | 34 aprobados / 36 ejecutados = 94,44 % | Dos fallos; no se declara gate aprobado. |
| Casos del catálogo sin resultado en este run | 13 / 49 | Permanecen fuera del denominador de aprobación; requieren ejecución o justificación individual. |
| `TC-NF-ACC-009` | Falló | Playwright encontró `0/7` controles con etiqueta programática en checkout, aunque el formulario vacío mostró validación. Es el defecto de accesibilidad prioritario. |
| `TC-NF-INT-002` | Falló | Tras recargar `/productos` con sesión, el catálogo no mostró `Miel QA`; la consulta directa API devolvió 200 y el producto existía, pero el navegador no registró solicitud a `/api/productos`. La causa raíz sigue por localizar. |
| Unitarias, integración, API, compatibilidad y axe | Suites reportadas como aprobadas | Sus artefactos están en el archivo del run; la suite Playwright seleccionada y Behave fallaron. |
| k6 | 6/6 perfiles aprobaron sus umbrales | Válido para esta carga y entorno QA; no demuestra capacidad de producción. |
| Cobertura backend | Líneas 235/469 = 50,11 %; ramas 104/362 = 28,73 % | JaCoCo del run. |
| Cobertura frontend | Líneas 69/94 = 73,40 %; ramas 14/25 = 56 % | Karma/Istanbul del run. |
| Automatización del catálogo | 36/47 aplicables = 76,60 % | Supera el umbral de automatización, pero 11 casos automatizables siguen sin automatizar. |
| Defectos ligados a fallos | 1 confirmado de severidad Alta; 2 casos fallidos | El caso de integración sigue pendiente de causa; no se convierte cada fallo en defecto confirmado. |
| Defect leakage / flaky rate de esta versión | `null` / `null` | Sin ventana posliberación y sin repeticiones comparables, respectivamente; no son 0 %. |
| Publicación TestLink | Omitida | Se validó el mapeo; no se declara publicación. |

La evidencia estructurada se conserva en [quality-summary.json](gha-run-1-2026-11-29/quality-summary.json) y [current-run.json](gha-run-1-2026-11-29/current-run.json). El archivo completo del workflow contiene XML, capturas, logs y reportes de k6; puede descargarse desde la ejecución enlazada. Los pasos individuales del workflow usan `continue-on-error`, por lo que sus iconos verdes no sustituyen al Quality Gate ni al resumen por ID.

## Decisión de trabajo

1. Reproducir y corregir `TC-NF-ACC-009`, conservando la comprobación de nombre programático de los siete controles y la captura del retest.
2. Diagnosticar `TC-NF-INT-002` en el arranque/ruta de Angular con red, consola y estado de sesión. La API directa ya descarta que el producto sintético no exista en la base.
3. Volver a ejecutar ambos casos y las suites afectadas; cualquier cambio de código o prueba crea un nuevo SHA candidato y exige un nuevo run completo.
4. Ejecutar Jenkins con el mismo SHA para la evidencia del entorno oficial. GitHub Actions se conserva como evidencia CI adicional, no se descarta.
5. Después, completar los 13 IDs sin resultado, seguridad, SonarQube y métricas pendientes según el plan de cierre.

**Límite:** esta corrida aún no cierra la rúbrica ni la fase 1. El resultado es una línea base de fallos para priorizar la corrección.
