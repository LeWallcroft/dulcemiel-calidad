# Cierre de fase 2 y transición a remediación — 2026-12-01

## Dictamen de la fase 2

Se cierra la fase 2 como un corte verificable de cobertura y resultados, con transferencia explícita de hallazgos abiertos. No se declara aceptación integral ni cumplimiento del 100% de la rúbrica: la matriz queda en 48 aprobados y 2 fallidos (96%). Los fallos son `TC-NF-ACC-003` y `TC-NF-ACC-011`, repetidos manualmente el 2026-12-01. Permanecen abiertos y Alta `DEF-ACC-012` y `DEF-ACC-010`.

La observación manual se incorporó desde lo comunicado por la persona evaluadora. No se capturaron versiones de Narrador/navegador, SHA exacto observado durante locución, captura o audio; se conserva ese límite en la trazabilidad. No se atribuye la repetición a un SHA por inferencia. Build 11/run 46579427327 sigue siendo evidencia automatizada del candidato `619921f...`, en alcance independiente.

## Fase siguiente: remediación de accesibilidad y cierre de brechas

| Orden | Trabajo | Evidencia requerida | Puerta de salida |
| --- | --- | --- | --- |
| 1 | Diagnosticar login (error de credenciales y acceso válido) y seguimiento (Tab, tabla y detalle) en QA instrumentando foco, árbol accesible y eventos de interacción. | Acta con URL, SHA desplegado, versiones de navegador/Narrador, pasos, foco/anuncios observados y datos sintéticos sin secretos. | Causa técnica reproducible asociada a cada defecto. |
| 2 | Corregir mensajes de login para que Narrador anuncie error y resultado exitoso; permitir una pausa perceptible antes de navegación posterior al éxito. | Cambio fuente con pruebas de regresión de estructura, foco y navegación. | Ningún mensaje se pierde al montar/desmontar la región ni por la navegación. |
| 3 | Hacer explícito el punto de entrada por teclado a la tabla/listado/detalle de pedidos, con nombre accesible y contenido alcanzable. | Regresión Playwright que verifica que Tab alcanza tabla y navegación hasta volver; axe sin regresiones. | El recorrido automatizado pasa con teclado y DOM accesible. |
| 4 | Ejecutar CI completo sobre el commit de remediación y actualizar matriz, defectos, métricas y evidencia. | Run GitHub Actions/Jenkins, reportes de pruebas, cobertura, análisis estático, API, aceptación/funcional, K6 y métricas reproducibles. | Quality Gate verde; defectos de regresión reconciliados; sin sustituir evidencia manual. |
| 5 | Repetir `TC-NF-ACC-003` y `TC-NF-ACC-011` manualmente con Narrador sobre el mismo SHA que pasó CI. | Resultado y evidencia por caso, versions de navegador/Narrador, palabras/estados anunciados y recorrido/foco. | Ambos casos pasan; solo entonces cerrar DEF-ACC-012/010 y actualizar la tasa integral. |
| 6 | Completar pendientes de trazabilidad y métricas de rúbrica: aprobar formalmente `DM-50`/TC-F-026 y actualizar libro/anexo; estabilidad comparable; inventario de ceros, nulos, NA y campos vacíos; defect leakage. | Evidencia fuente enlazada, corridas repetidas del mismo fingerprint y revisión campo por campo. | No queda dato en `0`, `null`, `NA` o vacío sin respaldo/interpretación; leakage sigue bloqueado, sin porcentaje, hasta una liberación productiva y ventana observable. |

## Política de datos y métricas

- Un cero solo se conserva si la fuente demuestra un conteo o una medición real de cero; no sustituye “sin evidencia”.
- `null`, `NA`, vacío o bloqueado se explica por campo con causa, fuente requerida, responsable/etapa y criterio de desbloqueo; no se convierten a cero.
- `Defect leakage` no tiene porcentaje mientras no exista release productivo, versión/commit liberado, ventana posterior y fuente de defectos confirmados antes/después.
- Una suite verde, axe, DOM y Playwright no prueban lo que Narrador pronuncia ni cierran los dos hallazgos manuales.
- No sumar dos veces métodos de integración API dentro del total de unitarias/automatizadas.

## Cambios de remediación iniciados

En el árbol de trabajo basado en `aef132712f2b5560263917262969d1eab3cc3ba5` se hizo una primera corrección candidata: regiones de feedback persistentes y enfocables para login, espera de 3 s antes de la navegación tras acceso correcto, y tablas de lista/detalle con foco por teclado y nombre accesible. El caso Playwright `TC-NF-ACC-015` ahora exige llegar por Tab a la tabla del detalle. La compilación Angular terminó con código 0; luego se ejecutó en una pila temporal aislada la suite Playwright seleccionada: **15/15 aprobados**, JUnit sin fallos y capturas por caso en [evidencia de remediación local](evidencia-remediacion-local-2026-12-01/). La corrida `remediation-1b406c5a`, 2026-12-01 07:10 UTC, se ejecutó sobre el árbol de trabajo modificado sin SHA de commit para esos cambios; sus resultados son evidencia local preliminar, no un CI completo ni Narrador real. No cierra los defectos: el retest manual y CI del commit inmutable siguen pendientes.

## Conclusión

Fase 2: cerrada como baseline de validación, **no** como cierre de calidad. Siguiente trabajo activo: remediar y verificar las dos fallas de accesibilidad, y completar las brechas restantes antes de afirmar cumplimiento total de la nueva rúbrica.
