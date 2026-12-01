# Fase 3 — Registro de remediación y retest de accesibilidad

**Proyecto:** Dulce Miel
**Inicio de fase:** 2026-12-01
**Ambiente indicado:** QA local, `http://127.0.0.1:4202/`
**Estado:** retests manuales aprobados según reporte de la persona evaluadora; `DEF-ACC-012` y `DEF-ACC-010` cerrados con limitación de evidencia sensorial; quedan pendientes de fase posterior SonarQube y defect leakage.
**Fuente de observación más reciente:** resultados narrados por la persona evaluadora en esta conversación.

## Dictamen de avance

La persona evaluadora informó el 2026-12-01 que **las pruebas quedan aprobadas** tras repetirlas en el QA actualizado; para `TC-NF-ACC-011` precisó que el detalle del producto se detecta según su jerarquía. Se actualizan ambos resultados a aprobado y se cierran los defectos, tomando la evaluación manual comunicada como resultado observado. La automatización CI/regresión aporta corroboración técnica, no reemplaza la locución manual.

La repetición inicial fallida ocurrió antes de la actualización y corresponde al frontend `619921f`. El retest aprobado se comunicó después de que QA se actualizara al candidato `a5db5e2`. La repetición adicional se informó estable y aprobada en Brave 1.100.59. No aparece disponible la versión de Narrador y no se informó la versión de Windows ni se adjuntaron captura, audio o transcripción; las limitaciones se conservan sin inventar esos datos. Ver `../fase-4/evidencia-manual-retest-2026-12-01.json`.

**Actualización QA:** el 2026-12-01 se reconstruyó y recreó únicamente el servicio frontend. El contenido coincide con el árbol frontend de `a5db5e2` (`a4d3d37c8d8c66d53a3df6537ba8d2acd72ccaad`); SHA-256 de componentes se comparó entre checkout e imagen. `http://127.0.0.1:4202/` respondió HTTP 200. Backend y SQL/datos quedaron intactos. [Evidencia del despliegue](evidencia-local-2026-12-01/despliegue-qa-a5db5e2.json). La persona evaluadora repitió y aprobó los casos después del despliegue; se inspeccionó además en QA la página de detalle con título, estado y tabla semántica de productos.

## Registro por caso

| ID / requisito | Defecto | Resultado reportado | Evidencia disponible | Faltantes para retest trazable |
|---|---|---|---|---|
| `TC-NF-ACC-003` · RNF01, login | `DEF-ACC-012` · Alta · Cerrado | **Aprobado en el retest reportado el 2026-12-01** tras actualizar QA a `a5db5e2`; la persona evaluadora confirmó que las pruebas quedan aprobadas. No se incluyeron locuciones textuales ni resultado separado por credenciales inválidas/válidas. | Reporte manual de la persona evaluadora en esta conversación; despliegue a5db5e2 documentado; GitHub Actions run 46596559575 y automatización del flujo login. Sin audio/captura/transcripción ni versión de Narrador/Windows. | Ninguno para mantener el resultado aprobado; anexar versiones y evidencia sensorial si se requieren para auditoría formal más estricta. No guardar contraseñas. |
| `TC-NF-ACC-011` · RNF01/CA30, seguimiento de pedidos | `DEF-ACC-010` · Alta · Cerrado | **Aprobado en el retest reportado el 2026-12-01.** La persona evaluadora informó que el detalle del producto se detecta siguiendo su jerarquía. | Reporte manual; inspección DOM en QA muestra título, estado, tabla semántica con encabezados/producto; GitHub Actions run 46596559575 y regresión TC-NF-ACC-015. Sin audio/captura; Narrador/Windows sin versión reportada; Brave 1.100.59. | Ninguno para mantener el resultado aprobado; conservar la limitación de evidencia sensorial y versiones. No incluir datos personales. |

## Evidencia técnica del candidato (separada del resultado manual)

- En la documentación de transición consta un candidato con ajustes a las regiones de mensajes de login y acceso por teclado a la tabla de pedido, además de regresiones Playwright.
- GitHub Actions build 12, run [46596559575](https://github.com/LeWallcroft/dulcemiel-calidad/actions/runs/46596559575), aprobó las suites automatizadas configuradas; el resumen enumera **48 IDs automatizados** y no incluye estos dos resultados manuales en ese denominador. Por tanto, no invalida el fallo manual.
- Existe una repetición previa manual fallida reportada el 2026-12-01 en la línea base de fase 2. No se mezclarán observaciones de ejecuciones distintas sin SHA/ambiente verificables.
- La página QA local devolvió HTTP 200 y se verificó que carga contenido web; esto no determina qué versión oyó Narrador ni aprueba los criterios de los dos casos.

## Cierre de los pendientes documentales y de estabilidad

- `TC-F-026` está incluido en la copia versionada `Registro_Casos_Prueba_Dulce_Miel_ACTUAL_v1.2_2026-12-01.xlsx` (50 casos; fila final, columnas completas) y en la adenda funcional `ANEXO-FUNCIONAL-CHG-WA-001-V1.0-2026-12-01.md`. El Excel original de 49 casos se conserva intacto como fuente histórica. La v1.2 sincroniza también los resultados aprobados reportados para ACC-003/ACC-011.
- TestLink conserva `DM-50` / `testcaseid=238` como **Draft** en el corte actual. Por ello, la sincronización Excel/anexo queda documentada, pero la aprobación/publicación en TestLink continúa pendiente y no se atribuyen resultados allí.
- Estabilidad medida sobre QA con tres corridas `phase3-stability-1/2/3`, 15 IDs por corrida, 0 cambios de estado y 0 retries: **0/15 = 0,0% flaky observado en esta muestra**. Evidencias JSON/JUnit/capturas: `../fase-3/evidencia-estabilidad-a5db5e2/`; cálculo: `../../metrics/stability-baseline.json`. No incluye la locución manual ni permite extrapolar al catálogo completo.
- Defect leakage y SonarQube se mantienen fuera del alcance de cierre de esta fase y se ejecutarán según las fases posteriores del plan. No se informa leakage como cero: no existe liberación productiva observada.
- El resultado manual de accesibilidad se acepta como aprobado porque lo reportó quien ejecutó la prueba y confirmó que la repetición se mantuvo estable. Se conocen Brave 1.100.59 y QA `a5db5e2`; quedan no informados (no cero) la versión de Narrador/Windows, repeticiones exactas y captura/audio/transcripción.

## Criterio de salida de fase 3

- QA quedó identificado en `a5db5e2`; GitHub Actions build 12 / run 46596559575 aprobó el candidato.
- `TC-NF-ACC-003` y `TC-NF-ACC-011` constan aprobados por reporte manual posterior al despliegue; `DEF-ACC-012` y `DEF-ACC-010` constan cerrados.
- Matriz, registro de defectos y acta reflejan el mismo resultado; Excel v1.2/adenda cubren el caso WhatsApp y los retests manuales, y las tres repeticiones comparables de estabilidad están archivadas.
- La fase 3 se cierra con una limitación documental explícita: faltan la versión de Narrador/Windows y evidencia sensorial adjunta; se conoce Brave 1.100.59. Esto no cambia el resultado informado, pero debe preservarse como limitación de la evidencia.

## ¿Se puede avanzar si los casos siguen fallando?

Las tareas documentales, inventario, SonarQube, escaneo de seguridad, cobertura, estabilidad y consolidación de métricas se realizan en sus fases. Los casos ya fueron reportados como aprobados en el retest del candidato.

Se declara cerrada la Fase 3 para estos dos casos, con base en la aprobación manual reportada y la corroboración automatizada del candidato. Esto no equivale a cumplimiento global del 100% de la rúbrica: SonarQube, seguridad dinámica, reconciliación final de TestLink y defect leakage siguen bajo sus fases/dependencias correspondientes.
