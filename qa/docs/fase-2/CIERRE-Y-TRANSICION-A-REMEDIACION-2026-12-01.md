# Cierre de fase 2 y transición a remediación — 2026-12-01

## Dictamen de la fase 2

La fase 2 se conserva como baseline original: el resultado reportado entonces fue 48 aprobados y 2 fallidos (96%) en el frontend `619921f`. Después, en Fase 3, se desplegó `a5db5e2` y la persona evaluadora informó aprobados `TC-NF-ACC-003` y `TC-NF-ACC-011`; los defectos `DEF-ACC-012` y `DEF-ACC-010` se cierran con las limitaciones documentales anotadas en el registro de Fase 3.

La observación manual se incorporó desde lo comunicado por la persona evaluadora. No se capturaron versiones de Narrador/navegador, SHA exacto observado durante locución, captura o audio; se conserva ese límite en la trazabilidad. No se atribuye la repetición a un SHA por inferencia. Build 11/run 46579427327 sigue siendo evidencia automatizada del candidato `619921f...`, en alcance independiente.

## Fase siguiente: remediación de accesibilidad y cierre de brechas

| Orden | Trabajo | Evidencia requerida | Puerta de salida |
| --- | --- | --- | --- |
| 1 | Diagnosticar login (error de credenciales y acceso válido) y seguimiento (Tab, tabla y detalle) en QA instrumentando foco, árbol accesible y eventos de interacción. | Acta con URL, SHA desplegado, versiones de navegador/Narrador, pasos, foco/anuncios observados y datos sintéticos sin secretos. | Causa técnica reproducible asociada a cada defecto. |
| 2 | Corregir mensajes de login para que Narrador anuncie error y resultado exitoso; permitir una pausa perceptible antes de navegación posterior al éxito. | Cambio fuente con pruebas de regresión de estructura, foco y navegación. | Ningún mensaje se pierde al montar/desmontar la región ni por la navegación. |
| 3 | Hacer explícito el punto de entrada por teclado a la tabla/listado/detalle de pedidos, con nombre accesible y contenido alcanzable. | Regresión Playwright que verifica que Tab alcanza tabla y navegación hasta volver; axe sin regresiones. | El recorrido automatizado pasa con teclado y DOM accesible. |
| 4 | Ejecutar CI completo sobre el commit de remediación y actualizar matriz, defectos, métricas y evidencia. | Run GitHub Actions/Jenkins, reportes de pruebas, cobertura, análisis estático, API, aceptación/funcional, K6 y métricas reproducibles. | Quality Gate verde; defectos de regresión reconciliados; sin sustituir evidencia manual. |
| 5 | Repetir `TC-NF-ACC-003` y `TC-NF-ACC-011` manualmente con Narrador sobre el mismo SHA que pasó CI. | Resultado y evidencia por caso, versiones de navegador/Narrador, palabras/estados anunciados y recorrido/foco. | Completado en Fase 3: ambos aprobados según reporte de la persona evaluadora sobre QA actualizado; defectos cerrados. Faltan como soporte auditable las versiones y la evidencia sensorial adjunta, registradas como limitación. |
| 6 | Completar pendientes de trazabilidad y métricas de rúbrica: aprobar formalmente `DM-50`/TC-F-026 y actualizar libro/anexo; estabilidad comparable; inventario de ceros, nulos, NA y campos vacíos; defect leakage. | Evidencia fuente enlazada, corridas repetidas del mismo fingerprint y revisión campo por campo. | No queda dato en `0`, `null`, `NA` o vacío sin respaldo/interpretación; leakage sigue bloqueado, sin porcentaje, hasta una liberación productiva y ventana observable. |

## Política de datos y métricas

- Un cero solo se conserva si la fuente demuestra un conteo o una medición real de cero; no sustituye “sin evidencia”.
- `null`, `NA`, vacío o bloqueado se explica por campo con causa, fuente requerida, responsable/etapa y criterio de desbloqueo; no se convierten a cero.
- `Defect leakage` no tiene porcentaje mientras no exista release productivo, versión/commit liberado, ventana posterior y fuente de defectos confirmados antes/después.
- Una suite verde, axe, DOM y Playwright no prueban lo que Narrador pronuncia ni cierran los dos hallazgos manuales.
- No sumar dos veces métodos de integración API dentro del total de unitarias/automatizadas.

## Cambios de remediación iniciados

En el árbol de trabajo basado en `aef132712f2b5560263917262969d1eab3cc3ba5` se hizo una primera corrección candidata: regiones de feedback persistentes y enfocables para login, espera de 3 s antes de la navegación tras acceso correcto, y tablas de lista/detalle con foco por teclado y nombre accesible. El caso Playwright `TC-NF-ACC-015` ahora exige llegar por Tab a la tabla del detalle. La compilación Angular terminó con código 0; luego se ejecutó en una pila temporal aislada la suite Playwright seleccionada: **15/15 aprobados**, JUnit sin fallos y capturas por caso en [evidencia de remediación local](evidencia-remediacion-local-2026-12-01/). La corrida `remediation-1b406c5a`, 2026-12-01 07:10 UTC, se ejecutó sobre el árbol de trabajo modificado sin SHA de commit para esos cambios; sus resultados son evidencia local preliminar, no un CI completo ni Narrador real. No cierra los defectos: el retest manual y CI del commit inmutable siguen pendientes.

### Verificación CI del commit de remediación

El commit quedó fijado y publicado en la rama `qa/phase2-coverage`: [`a5db5e2d5caf39865b4256dc74587bbe869060ab`](https://github.com/LeWallcroft/dulcemiel-calidad/commit/a5db5e2d5caf39865b4256dc74587bbe869060ab). GitHub Actions build 12, [run 46596559575](https://github.com/LeWallcroft/dulcemiel-calidad/actions/runs/46596559575), finalizó **SUCCESS** el 2026-12-01 07:43 UTC. Backend/Surefire 31/31, Angular/Karma 10/10, Newman 33/33 aserciones, Behave 10/10, Playwright dirigido 15/15, RNF02 6/6, compatibilidad 1/1 y axe 9/9; los 48 IDs automatizados únicos pasaron. Los 2 casos manuales no formaron parte de ese denominador.

Los seis perfiles K6 pasaron 5/5 umbrales cada uno y registraron 0% errores en QA: humo 1 VU/30 s p95 6,36 ms; línea base 3 VU/120 s p95 7,27 ms; moderada 8 VU/180 s p95 5,77 ms; estrés 600 VU/241 s p95 7,57 ms; pico 1000 VU/51 s p95 146,55 ms; sostenida 100 VU/601 s p95 5,57 ms. Son mediciones del entorno de prueba, no una garantía de capacidad productiva.

JaCoCo: 51,65% líneas y 31,42% ramas Java. Karma: 70,95% líneas y 46,15% ramas Angular. SpotBugs: nueve hallazgos existentes, cero nuevos; TypeScript: cero diagnósticos nuevos. La métrica de inestabilidad permanece **no comparable** porque el fingerprint no coincide con las corridas previas. Defect leakage permanece **bloqueado, sin porcentaje** (no hay release productivo ni ventana de incidentes). El registro conserva los 2 defectos manuales abiertos, Alta: el run no los contó como fallos automatizados ni debe confundirse su `0/48` con “cero defectos”.

Artefactos oficiales descargados: [reporte de calidad HTML](evidencia-ci-remediacion-run-46596559575/dulce-miel-quality-12-1/qa/metrics/reports/46596559575/quality-report.html), [resumen JSON](evidencia-ci-remediacion-run-46596559575/dulce-miel-quality-12-1/qa/metrics/reports/46596559575/quality-summary.json), [resultados TestLink generados pero no publicados](evidencia-ci-remediacion-run-46596559575/dulce-miel-quality-12-1/qa/testlink/results/current-run.json) y [artefactos completos del run](evidencia-ci-remediacion-run-46596559575/).

En TestLink se creó en el plan existente el build QA **8**, `Narrador-manual-2026-12-01-pre-fix-sin-SHA`, con release date vacío y descripción que identifica los dos fallos reportados, ausencia de SHA/versions y condición no productiva. No se registraron ejecuciones contra casos porque el árbol visible del plan no permitió confirmar una asignación inequívoca para los IDs `TC-NF-ACC-003` y `TC-NF-ACC-011`; así se evita aplicar resultados a casos distintos. La matriz y el registro de defectos quedan como la fuente del resultado manual hasta reconciliar el vínculo exacto con TestLink.

## Conclusión

Fase 2: cerrada como baseline de validación, **no** como cierre de calidad. La siguiente fase de remediación tiene un commit CI verde y regresiones automatizadas aprobadas, pero aún requiere que una persona repita ambos casos con Narrador sobre ese SHA, registre la evidencia sensorial y cierre los defectos solo si pasan. Deben completarse además las brechas de TestLink/fuentes, estabilidad comparable e inventario de valores cero/null/NA/vacíos antes de afirmar cumplimiento total de la nueva rúbrica.

El plan secuenciado de las fases restantes, sus evidencias y puertas de salida está en [PLAN-FASES-RESTANTES-CIERRE-RUBRICA.md](../PLAN-FASES-RESTANTES-CIERRE-RUBRICA.md).
