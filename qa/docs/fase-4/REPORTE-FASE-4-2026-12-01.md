# Fase 4 — Resultados, trazabilidad y análisis de calidad

**Proyecto:** Dulce Miel  
**Corte:** 2026-12-01  
**Rama:** `qa/phase2-coverage`
**Candidato funcional y SHA del CI:** `GitHub-Actions-13-1` · `a683a13a6f0a225d099a6ccef86181f768909610`
**Entorno:** QA aislado. Azure no se considera producción.

## Dictamen

Se ejecutaron y archivaron la corrida CI del candidato, el análisis SonarQube, la publicación/sincronización de resultados en TestLink y el triage de ZAP. `TC-F-026` se reconcilió, pasó a Final y se asoció al plan; las métricas de TestLink quedaron en 50/50. **Dictamen: fase 4 cerrada respecto a los criterios de analizar resultados, identificar problemas, explicar sus causas y proponer mejoras sustentadas en evidencia.** La rúbrica no exige que todos los hallazgos queden corregidos para satisfacer estos criterios de análisis; por tanto, las remediaciones quedan como mejoras recomendadas para seguimiento, no como condición de cierre de esta fase. Las limitaciones de métricas generales de release y estabilidad permanecen registradas y no se convierten en 0 ni se declaran resueltas.

El *defect leakage* sigue **bloqueado / sin porcentaje**: no hay versión productiva liberada ni ventana/fuente de incidentes. La estabilidad del candidato actual sigue **no comparable** porque el fingerprint difiere de la línea base. Ninguno se presenta como 0%.

### Base del cierre frente a la rúbrica

| Criterio evaluado | Evidencia y resultado |
|---|---|
| Identifica problemas | SonarQube: 6 issues abiertos Medium de confiabilidad en el proyecto Dulce Miel. ZAP: 1 alerta alta, 4 medias, 3 bajas y 2 informativas en el baseline QA. |
| Explica causas y alcance | Para SonarQube se identifican las reglas y ubicaciones de las promesas no gestionadas y la regex; para ZAP se describen respuestas observadas, entorno, cobertura omitida y veredicto de triage por alerta. |
| Propone mejoras sustentadas | Planes SonarQube y ZAP incluyen acciones técnicas priorizadas y criterios observables para verificar una eventual corrección. Son propuestas, no cambios implementados. |
| Aporta resultados verificables | Reporte SonarQube y registro del análisis, baseline pasivo ZAP con artefactos originales, y estado final de TestLink 50/50 con `TC-F-026` trazado a CI. |

La rúbrica en este criterio requiere **analizar**, **identificar causas** y **proponer mejoras**; no establece que todos los hallazgos deban quedar corregidos para cerrar esta fase. Por eso el cierre es válido para el trabajo de evaluación/documentación realizado, manteniendo visible el estado abierto de cada hallazgo.

## Candidato y corrida CI

La ejecución de GitHub Actions [46759584485](https://github.com/LeWallcroft/dulcemiel-calidad/actions/runs/46759584485) terminó `success` en `qa/phase2-coverage` para el SHA indicado. Pasó el Quality Gate del pipeline. El artifact del run conserva logs, reportes, capturas y resultados completos; el resumen y los resultados TestLink originales también se archivan en [`evidencia-ci-46759584485`](evidencia-ci-46759584485/).

| Tipo / herramienta | Resultado de la corrida | Alcance medido |
|---|---:|---|
| JUnit/Surefire backend | 44/44 aprobadas | Unitarias e integración backend ejecutada en CI |
| Angular/Karma | 10/10 aprobadas | Unitarias frontend |
| Newman API | 33/33 aserciones; 32 solicitudes | Integración API |
| Behave/Selenium | 10/10 escenarios | Aceptación/interfaz automatizada |
| Playwright | 15/15 | Funcionalidad y accesibilidad seleccionadas |
| Autorización API RNF02 | 6/6 | Autenticación/roles y denegación de acceso |
| axe-core | 9/9 rutas | Accesibilidad automática; no sustituye Narrador |
| Compatibilidad Playwright | 1/1 | Perfil configurado en el workflow |
| k6 | 6/6 perfiles y 5/5 umbrales por perfil | Humo, base, carga moderada, estrés, pico y sostenida |

Los conteos de suites tienen unidades diferentes y no se suman como si fueran casos únicos. En el catálogo, CI reportó **48/48 casos automatizados aprobados**, 0 fallidos, tasa de aprobación 100%, cobertura de ejecución 48/50 = 96%. La tasa de automatización reportada es 48/48 = 100% de los casos clasificados como automatizables; hay dos casos de ejecución manual.

Las ejecuciones de `TC-NF-ACC-003` y `TC-NF-ACC-011` fueron comunicadas como aprobadas y repetibles por la persona evaluadora, con teclado y Narrador de Windows en Brave 1.100.59. La versión de Narrador/Windows, transcripción literal, capturas y número exacto de repeticiones no se reportaron. Se mantienen como evidencia manual informada, separada de CI. El commit de ese retest fue `a5db5e2`; entre este y el SHA CI solo se añadieron pruebas backend y documentación, sin cambios de código de producto en `backend`/`frontend`.

### Cobertura y análisis estático CI

| Componente/herramienta | Líneas o statements | Ramas | Otros |
|---|---:|---:|---:|
| Backend — JaCoCo | 279/484 líneas = 57,64% | 147/366 = 40,16% | instrucciones 45,27%; métodos 61,11% |
| Frontend — Karma/Istanbul | 105/148 líneas = 70,95%; statements 72,44% | 18/39 = 46,15% | funciones 58,62% |
| SpotBugs | 9 hallazgos P2 ya presentes en la baseline | 0 nuevos | 1 `CT_CONSTRUCTOR_THROW`, 8 `EI_EXPOSE_REP2` |
| TypeScript Compiler | 0 hallazgos | — | 0 nuevos contra baseline |

La cobertura frontend y backend se informa por separado; no se promedia entre herramientas. La propuesta de ramas añadió 13 pruebas backend focalizadas y la suite backend de CI pasó completa. La cobertura sigue dejando áreas sin ejercitar, en especial ramas y frontend; priorizar casos sobre ramas de negocio aún no cubiertas y mantener denominador/fingerprint constantes en cada comparación.

### Rendimiento — k6

Todos los perfiles pasaron sus 5 umbrales, sin errores de petición observados. La corrida incluye hasta 1.000 VU en el perfil pico y 600 VU en estrés. El perfil pico alcanzó p95 435,90 ms y p99 737,37 ms; los demás perfiles y sus métricas completas se conservan en `quality-summary.json` y en el artifact CI. Esto acredita los umbrales declarados para ese entorno QA, no capacidad de producción.

### Defectos y estabilidad

En el resumen de esta corrida hay 0 defectos confirmados vinculados a sus 48 casos automatizados, 0 casos fallidos y 0 defectos abiertos triados para ese alcance. No es una afirmación de que el producto no tenga defectos; el registro histórico conserva sus propios estados. La distribución de severidad de defectos confirmados ligados a fallos de esta corrida queda vacía porque no hubo fallos triados como defectos.

El registro deduplicado de defectos del proyecto conserva **14 defectos verificados cerrados: 5 de severidad Alta y 9 Media; 0 abiertos** al último corte reconciliado (GitHub Actions run `46596559575`, SHA `a5db5e2`). Es una distribución histórica, distinta del conteo ligado a fallos del run actual `46759584485`; no se suman ambos ni se usa para calcular defect leakage.

La métrica de inestabilidad actual es `null` / **no comparable**: tres ejecuciones históricas usan otro fingerprint. La referencia histórica 0/8 en tres repeticiones pertenece al SHA `39bbd975c3bd9781d01a8754402373d0e90ee981`; solo describe esa muestra antigua y no se traslada al candidato actual.

## TestLink — publicación y verificación

Se creó el build `GitHub-Actions-13-1-a683a13` en el plan `Plan de pruebas - Dulce Miel` sin tocar el build histórico pre-fix. Se publicaron **49 resultados aprobados de 49 casos asociados al plan**. TestLink → Reports and Metrics → General Test Plan Metrics mostró 49 total, 49 aprobados, 0 fallidos, 0 bloqueados y 0 no ejecutados. El informe de publicación y el conjunto remitido están en [`testlink-publication-report`](testlink-publication-report-GitHub-Actions-13-1-a683a13-2026-12-01.json) y [`testlink-results`](testlink-results-GitHub-Actions-13-1-a683a13-2026-12-01.json).

**Seguimiento actualizado (2026-12-01):** reconcilié `TC-F-026` con el anexo `CHG-WA-001`, el inventario y la matriz; `DM-50` (ID interno 238, versión 1) quedó en `Final`, asociado al plan mediante **Test Plan → Add/Remove Test Cases** y ejecutado como aprobado en el build existente `GitHub-Actions-13-1-a683a13`. TestLink muestra ejecución 184; su nota señala que el veredicto se importó desde evidencia Playwright del run 46759584485 y que no representa una nueva repetición manual. `General Test Plan Metrics` confirma **50 total, 50 aprobados, 0 fallidos, 0 bloqueados, 0 sin ejecutar (100%)**. El primer diálogo de asociación no listaba planes; la vía de administración del plan sí completó la asociación. Evidencia de reconciliación: [`testlink-TC-F-026-sincronizacion-2026-12-01.json`](testlink-TC-F-026-sincronizacion-2026-12-01.json). El artefacto original de la publicación API de 49 permanece sin modificar como registro histórico; las métricas de 50 corresponden al estado final de TestLink.

La corrida CI tenía `publish_testlink=false` y el paso de publicación del workflow fue omitido por falta de secretos TestLink en GitHub; la publicación de 49 se realizó después desde el entorno QA autorizado. No se guardó la clave API en los artefactos del repositorio.

## SonarQube — análisis estático

El análisis de `Dulce-Miel` quedó asociado a la versión `GitHub-Actions-13-1-a683a13` y al SHA candidato. El Quality Gate resultó **Passed**. Evidencia visible en [dashboard local](http://localhost:9000/dashboard?id=Dulce-Miel) y [registro sin secretos](sonarqube-analysis-GitHub-Actions-13-1-a683a13-2026-12-01.json). El token de análisis temporal fue revocado al finalizar.

- Código nuevo: 0 issues, 86,1% cobertura sobre 20 líneas, 0% duplicación y 0 hotspots nuevos.
- Código global: 0 issues de seguridad (rating A), 6 de confiabilidad de severidad media (rating C), 0 de mantenibilidad (rating A), 50,1% en las 484 líneas reportadas para cobertura, 0 hotspots.
- Los seis issues de confiabilidad están en `SecurityConfig.java` (regex con riesgo de retroceso superlineal) y cinco promesas sin manejo explícito en guards/servicios/componentes Angular. Constan abiertos; revisar intención y corregir/justificar uno por uno.
- El listado autenticado filtrado por proyecto confirmó 6 issues abiertos en `Dulce Miel`; los otros 8 visibles en la lista global pertenecen a un demo Sonar y Aula Nova. La captura se mostró en la sesión del 2026-12-01, pero no pudo guardarse como archivo local versionado. El plan de remediación con significado, impacto, propuesta y criterios verificables está en [`PLAN-REMEDIACION-SONAR-RELIABILITY-2026-12-01.md`](PLAN-REMEDIACION-SONAR-RELIABILITY-2026-12-01.md).
- El tablero reporta `+4 issues` frente al análisis del 19-nov. La lectura más probable es el alcance ampliado a frontend esta vez, pues cinco de los seis hallazgos nuevos visibles están allí; debe confirmarse al comparar los parámetros de ambos análisis, no se atribuye como regresión de código.
- La instancia Community Build advierte que no analiza inyecciones críticas como SQLi/XSS; además el scanner reportó librerías/tipos Java sin resolver. Por tanto el Quality Gate aprobado no es evidencia de seguridad exhaustiva. Cobertura Sonar global excluye el frontend al no existir `lcov.info` en el artifact; la cobertura frontend válida se informa por Karma/Istanbul arriba. No comparar ese 50,1% como cobertura completa del producto.
- Community Build muestra el proyecto mediante una entrada de rama principal; el SHA/versión se registra para trazabilidad, pero no hubo comparación de ramas Sonar.

## OWASP ZAP — seguridad dinámica

El baseline pasivo ZAP 2.17.0 fue no autenticado y contra QA local (`http://127.0.0.1:4202/`), no contra Azure productivo; rastreó 41 URLs y reportó 11 endpoints observados. No se hizo active scan ni pentest. El baseline tiene 1 alerta alta, 4 medias, 3 bajas y 2 informativas. Después se recibió un reporte adicional de la interfaz de ZAP (v2.17.0, generado el 2026-12-01 a las 23:41:41), preservado en [evidencia ZAP GUI suplementaria](evidencia-zap-gui-2026-12-01/). Ese HTML incluye QA local y dos orígenes Google; no registra SHA de la aplicación, modo de escaneo, estado de autenticación ni configuración de ejecución. Por tanto **no sustituye el baseline ni es comparable para inferir una tendencia**. El resumen por sitio separa 12 alertas de `127.0.0.1:4202` (1 alta, 3 medias, 3 bajas, 5 informativas) y 3 de `content-autofill.googleapis.com` (1 baja y 2 informativas); `clientservices.googleapis.com` está listado sin alertas. Las observaciones de dominios externos se excluyen de los resultados de calidad del producto. El triage y las recomendaciones existentes se mantienen; **la implementación de remediaciones sigue pendiente**.

Prioridades técnicas propuestas:

1. **Alta — dependencia Angular 17.3.12 reportada vulnerable:** verificar CVE/versión afectada y prerrequisitos contra advisories oficiales y uso real; planificar actualización compatible, actualizar lockfile, ejecutar CI/DAST y confirmar que alerta desaparece. El reporte agrupado no prueba por sí solo explotabilidad.
2. **Media — CSP y anti-clickjacking:** definir CSP con `frame-ancestors`, `form-action`, `base-uri` y fallback aplicable; desplegar `X-Frame-Options` si corresponde y retestar en el servidor correcto.
3. **Media — CORS wildcard en recurso estático:** revisar CORS del API en rutas reales, no extrapolar el hallazgo estático a endpoints API; restringir orígenes si el backend lo requiere.
4. **Baja — banners/headers:** quitar `X-Powered-By`/versión de `Server` y uniformar `X-Content-Type-Options: nosniff` en la configuración del host QA/deployment correspondiente.
5. Repetir baseline pasivo después del cambio y revisar el error/las dos advertencias del escáner. Ejecutar escaneo autenticado/activo solo con alcance acordado y cuenta de prueba; nunca en producción.

El reporte del baseline no fue convertido directamente en defectos confirmados: las alertas quedan triadas `needs_review` hasta validar aplicabilidad, host/configuración y explotabilidad. El reporte GUI suplementario repite señales ya observadas y aporta nuevas instancias de cabeceras/tecnología en QA; su propia tabla incluye tráfico de un origen externo. No se suman sus instancias a defectos únicos ni a los conteos del baseline. En tres registros de la petición externa se observó una cabecera `X-Goog-Api-Key`; la copia versionada del HTML reemplaza sus valores por `[REDACTED]`. El original sigue sin modificación en la carpeta de entrega que lo proporcionó; revisar las restricciones de esa clave en la consola del proveedor y no distribuir el original hasta confirmar que está restringida o rotada. El HTML versionado tiene hash propio y el resumen conserva el SHA-256 de la fuente original. El título personalizado menciona “Checkmarx”, pero la cabecera atribuye la generación a OWASP ZAP 2.17.0; no prueba una integración ni un escaneo de Checkmarx.

## Seguimiento posterior y límites de la conclusión global

| Pendiente | Estado/evidencia que lo bloquea | Acción de cierre |
|---|---|---|
| Asociación y resultado de `TC-F-026` en TestLink | Cerrado en TestLink: Final, asociado, Pass respaldado por CI; métricas generales 50/50 | Verificar que las fuentes versionadas concuerden; documentado en addendum TestLink |
| Mejoras ZAP recomendadas | Hallazgos identificados, causas/alcance analizados y plan sustentado en baseline pasivo más reporte GUI suplementario; no se implementaron cambios | Mantener el plan como trabajo posterior. Para una tendencia comparable, generar un nuevo reporte con solo QA, contexto y modo explícitos, SHA identificado y log de ejecución |
| Mejoras SonarQube recomendadas | Seis issues abiertos de confiabilidad, identificados y explicados con propuesta técnica; no se implementaron cambios | Considerar el plan de remediación como trabajo posterior; no es bloqueo del criterio de análisis de fase 4 |
| Precisión análisis Java Sonar | Dependencias/tipos no resueltos en scanner | Proveer classpath/librerías del build y ejecutar análisis limpio |
| Cobertura frontend importable en Sonar | Artifact CI solo contiene HTML Karma, no `lcov.info` | Publicar `lcov.info` en CI, reanalizar e importar sin excluir frontend |
| Estabilidad del SHA actual | Fingerprint distinto; valor no comparable | Repetir suite fijando SHA, navegador/runner, datos y semilla, registrar repeticiones y artefactos |
| Defect leakage | Sin liberación productiva y sin ventana/fuente de bugs | Mantener bloqueado; medir solo tras liberar y observar la ventana acordada |
| Prueba manual asistiva completa | Brave conocido; versión Narrador, versión Windows, transcripción/capturas no reportadas | Completar metadatos/evidencia si están disponibles; conservar resultado comunicado actual sin inventar datos |

## Evidencias versionadas

- Resumen CI y resultados originales: [`evidencia-ci-46759584485`](evidencia-ci-46759584485/); artefactos completos y logs: [GitHub Actions run 46759584485](https://github.com/LeWallcroft/dulcemiel-calidad/actions/runs/46759584485).
- Publicación/TestLink: [`testlink-results-GitHub-Actions-13-1-a683a13-2026-12-01.json`](testlink-results-GitHub-Actions-13-1-a683a13-2026-12-01.json), reporte original de publicación API de 49, e historial final de sincronización 50/50 en [`testlink-TC-F-026-sincronizacion-2026-12-01.json`](testlink-TC-F-026-sincronizacion-2026-12-01.json). El reporte original de API se conserva como evidencia histórica; la métrica de 50 procede del UI TestLink final.
- SonarQube: [`sonarqube-analysis-GitHub-Actions-13-1-a683a13-2026-12-01.json`](sonarqube-analysis-GitHub-Actions-13-1-a683a13-2026-12-01.json); token temporal revocado.
- SonarQube: plan detallado de las seis issues: [`PLAN-REMEDIACION-SONAR-RELIABILITY-2026-12-01.md`](PLAN-REMEDIACION-SONAR-RELIABILITY-2026-12-01.md). La captura de la lista filtrada se mostró en el hilo Codex; no quedó archivada como PNG versionado.
- ZAP baseline original: [`PLAN-REMEDIACION-SEGURIDAD-ZAP-2026-12-01.md`](PLAN-REMEDIACION-SEGURIDAD-ZAP-2026-12-01.md) y [`evidencia-zap-2026-12-01/`](evidencia-zap-2026-12-01/).
- ZAP GUI suplementario, recibido desde la carpeta de entrega del proyecto: [`2026-12-01-ZAP-Report-.html`](evidencia-zap-gui-2026-12-01/2026-12-01-ZAP-Report-.html), recursos relativos y [`zap-gui-summary-2026-12-01.json`](evidencia-zap-gui-2026-12-01/zap-gui-summary-2026-12-01.json). La fuente recibida tiene SHA-256 `0160E362EE34C442DBAF41EE7DA383B5556366E218DF06A01A9B5F464989BC22`; la copia versionada, con los tres valores de `X-Goog-Api-Key` redactados, tiene SHA-256 `BE2DD1C48460BAD18120F1005773236E9D8FBCB1A255DFE648095360FEAB1D5A`.
- Accesibilidad manual: [`evidencia-manual-retest-2026-12-01.json`](evidencia-manual-retest-2026-12-01.json).
- Inventario de ceros, nulos, `NA` y vacíos: [`inventario-valores-metricas-2026-12-01.json`](inventario-valores-metricas-2026-12-01.json). Los nulos de leakage/inestabilidad siguen semánticamente bloqueados; no se sustituyen por 0.

**Conclusión de fase 4:** se evidencia la ejecución revisada, la trazabilidad de `TC-F-026` y la medición final de TestLink 50/50. Para SonarQube y ZAP, se documentaron hallazgos, causas, severidad/alcance, significado y propuestas de mejora vinculadas a los resultados observados, incluidos los límites del nuevo reporte GUI. Con esto se satisface el criterio de análisis de problemas y propuesta de mejoras de la rúbrica. Las correcciones de Sonar/ZAP quedan recomendadas para una iteración posterior; no se afirma que estén hechas. La métrica de estabilidad sí cuenta con una muestra controlada válida de **0/15 casos inestables en tres ejecuciones**, limitada al fingerprint y entorno documentados en `qa/metrics/stability-baseline.json`; el build actual no es comparable con esa muestra y conserva su tasa en `null`. El *defect leakage* continúa bloqueado por ausencia de liberación productiva y fuente/ventana de incidentes. No se declara defect leakage igual a cero ni se presenta como 100% cumplida la rúbrica global.
