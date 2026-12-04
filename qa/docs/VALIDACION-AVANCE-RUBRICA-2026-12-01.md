# Validación de avance contra la rúbrica de calidad

**Proyecto:** Dulce Miel
**Fecha de corte:** 2026-12-01
**Base principal:** GitHub Actions run `46596559575` / commit candidato `a5db5e2d5caf39865b4256dc74587bbe869060ab`; la persona evaluadora reportó aprobados los retests manuales de Narrador en QA después del despliegue de ese candidato.
**Uso:** diagnóstico para iniciar fase 4; no es declaración de cumplimiento total ni reemplaza la matriz detallada de casos.

## Escala de dictamen

- **Demostrado:** hay artefacto/resultado verificable que satisface ese punto en el alcance indicado.
- **Parcial:** existe evidencia, pero hay fallos, casos no medidos, fuentes sin ratificar o limitaciones que impiden afirmar cumplimiento total.
- **Pendiente:** falta la herramienta, ejecución, resultado o documento de soporte.
- **Bloqueado con causa:** el indicador no puede medirse con datos válidos (por ejemplo leakage sin liberación). No se sustituye por cero.

## Resultado ejecutivo

La rúbrica tiene evidencia sustancial de pruebas, automatización, métricas y documentación. **No está cumplida al 100%.** Los dos retests manuales fueron reportados aprobados y sus defectos se cerraron. Permanecen análisis estático/dinámico para fases posteriores; defect leakage continúa bloqueado por ausencia de liberación productiva. `TC-F-026` está sincronizado con Excel v1.2 y adenda funcional; TestLink DM-50 permanece Draft. La estabilidad comparable cubre 15 IDs en tres corridas. Para accesibilidad faltan versiones exactas y evidencia sensorial adjunta.

## Criterio 1 — Tipos de pruebas, matriz, CI/CD, métricas y mejora

| Elemento de rúbrica | Evidencia actual | Dictamen | Brecha/acción para fase 4 |
|---|---|---|---|
| Pruebas unitarias | Build 11: Maven/Surefire 31/31 y Angular/Karma 10/10. Build 12 CI también reportó 31/31 y 10/10. | Demostrado para las suites ejecutadas | Mantener el run/commit como fuente por cada métrica; crecer ramas justificadamente (Java 31,42%; Angular 46,15% en build 12). |
| Integración API | Build 11 contiene 12 métodos con SQL Server aislado dentro de los 31 Maven; Newman 33/33 aserciones en 32 solicitudes. | Demostrado en alcance QA | No sumar dos veces los métodos de integración; enlazar XML/API al mismo run final. |
| Aceptación y funcionales | Behave 10/10 y Playwright 15/15 en el candidato documentado; 48 IDs automatizados únicos aprobados. La persona evaluadora reportó `TC-NF-ACC-003` y `TC-NF-ACC-011` aprobados en QA actualizado. | Demostrado con limitación documental | Mantener el acta y reporte manual; anexar versiones/evidencia sensorial si se exige auditoría reproducible. |
| No funcionales: rendimiento, carga y estrés | Build 11/12: seis perfiles K6 y cinco umbrales por perfil aprobados en QA. | Demostrado para los perfiles y entorno registrados | Preservar resúmenes, datos de perfil y límites; no extrapolar a producción. |
| No funcionales: seguridad | Pruebas API RNF02 6/6 en CI; SpotBugs y revisión `npm audit` aportan señales parciales. No se halló SonarQube ni escaneo dinámico web ZAP configurado. | Parcial | Ejecutar SonarQube y DAST pasivo OWASP ZAP (o herramienta definida en clase), guardar artefactos, triage y límites. RNF02 no sustituye SAST/DAST. |
| Matriz completa de casos | [Matriz integral](fase-2/MATRIZ-INTEGRAL-50-CASOS-2026-11-30.md) contiene 50 IDs y coincide con el Excel v1.2 y la adenda; 48 automatizados y dos resultados manuales reportados aprobados. | Parcial | DM-50 sigue Draft en TestLink; completar su revisión/publicación y mantener documentada la limitación de versiones/evidencia sensorial. |
| Automatización y CI/CD Jenkins o GitHub Actions | Workflow `.github/workflows/quality.yml` ejecutable; GitHub Actions build 11/12 con Quality Gate SUCCESS y artefactos. Jenkins conserva ejecuciones históricas. | Demostrado para GitHub Actions | Tomar GitHub Actions como CI vigente; no atribuir a Jenkins la corrida actual ni duplicar plataforma. |
| Cobertura | Build 12: JaCoCo Java 51,65% líneas / 31,42% ramas; Karma Angular 70,95% líneas / 46,15% ramas. | Demostrado como medición; mejora parcial | Aumentar ramas críticas con casos justificados y comparar misma instrumentación/fingerprint. SonarQube no reemplaza JaCoCo/Karma. |
| Tasa de aprobación | Catálogo: 50/50 aprobados reportados (100%); CI: 48/48 IDs automatizados aprobados (100% sobre IDs automatizados), 2/50 son resultados manuales reportados por la persona evaluadora. | Demostrado en el alcance y fuente indicada | Mantener denominadores separados; no confundir pass rate con cumplimiento de todos los objetivos. |
| Defectos y severidad | Registro versionado: 14 únicos, 14 cerrados, 0 abiertos; los dos defectos Alta de accesibilidad se cierran tras retest manual reportado y CI. | Demostrado, con limitación de artefactos manuales | Conservar severidad original e IDs/casos; no extrapolar la ausencia de defectos abiertos a release/leakage. |
| Defect leakage | Registro y documentos lo conservan bloqueado/null: no hay release productivo ni periodo posliberación observable. | Bloqueado con causa legítima | No asignar 0%. Desbloquear solo con release versionada, fecha/commit, ventana y fuente verificable de defectos antes/después. |
| Pruebas inestables | Tres corridas comparables del candidato `a5db5e2`, mismo fingerprint frontend/backend/prueba, QA, Jenkins Python 3.13.5 y Playwright 1.58.0 con Chromium 145.0.7632.6: 15 IDs por corrida, 0 cambios de estado, 0 retries; flaky rate observado 0/15 = 0,0%. | Medido para la muestra, no extrapolable | Conservar resultados y JUnit por corrida; volver a medir si cambia el fingerprint. No incluye la aceptación manual de Narrador. |
| Análisis y mejoras sustentadas | Hay triage SpotBugs, métricas por suite, defectos, K6 y plan priorizado de ramas. La ejecución de mejoras adicionales y análisis Sonar/ZAP faltan. | Parcial | Añadir evidencias de análisis estático/dinámico y volver a medir después de acciones priorizadas. |

## Criterio 2 — 100% de objetivos y trazabilidad

| Objetivo/condición | Evidencia actual | Dictamen |
|---|---|---|
| OE1 — Requerimientos y trazabilidad | Inventario versionado de 58 requisitos; cambio WhatsApp formalizado en adenda funcional y Excel v1.2 versionado. | Parcial; TestLink DM-50 aún Draft y trazabilidad no equivale a aceptación funcional completa. |
| OE2 — Diseño de casos | Matriz de 50 IDs y copia Excel v1.2 incluyen `TC-F-026`; anexo funcional versionado. TestLink `DM-50` sigue Draft. | Parcial hasta revisión/publicación TestLink. |
| OE3 — Unitarias/integración/TDD | Suites ejecutadas y cobertura medida; los resultados de prueba pasan, pero la cobertura de ramas y alcance no prueban calidad integral del 100%. | Parcial como objetivo global; evidencia de ejecución demostrada. |
| OE4 — Funcionales/aceptación | 48 IDs automatizados aprobados; dos casos manuales de Narrador reportados aprobados tras el despliegue candidato. | Aceptación aprobada en el catálogo, con limitación documental. |
| OE5 — No funcionales | K6, compatibilidad, axe y RNF02 en CI; accesibilidad manual reportada aprobada; análisis DAST/SonarQube se difiere a fase posterior. | Parcial por análisis estático/dinámico pendiente. |
| OE6 — Automatización/CI-CD | GitHub Actions y clasificación del catálogo muestran 48 casos automatizados enlazados y dos manual-only; CI ejecuta suites y archiva evidencia. | Demostrado en el alcance documentado; revisar la publicación y sincronización final con TestLink. |
| OE7 — Métricas | Cobertura, aprobación, defectos/severidad, automatización, estabilidad y leakage están definidos; algunos datos son no comparables o bloqueados. No hay ponderación para inventar porcentaje global. | Parcial, con límites explicitados. |
| “Cumple el 100% de objetivos generales y específicos” | Persisten brechas de SonarQube/DAST, cobertura de ramas, TestLink Draft, evidencia sensorial/versiones y métricas bloqueadas por falta de release. | No demostrado; no afirmar 100%. |

## Criterio 3 — Resultados, análisis causal, mejoras y conclusiones

- **Resultados por suite y por run:** disponibles en informes y artefactos de GitHub Actions; no combinar valores de distintos builds como si fueran una sola corrida.
- **Problemas conocidos al baseline previo:** ACC-003 y ACC-011 fallaron en `619921f`; la persona evaluadora reportó que ambos pasan en el QA actualizado `a5db5e2`. El reporte no incluyó versiones ni transcripciones de locución.
- **Causas y mejoras:** análisis de ramas prioriza controladores de rutas administrativas, autenticación, catálogo y pedidos; el diagnóstico de foco de Playwright no sustituye instrumentar Narrador real.
- **Seguridad:** RNF02 valida autorización de API; falta el análisis SonarQube solicitado y una inspección dinámica web de QA, más la clasificación actualizada de dependencias.
- **Conclusión de calidad:** las suites automatizadas configuradas aprueban y los dos retests manuales se reportaron aprobados; estabilidad observada 0/15 flaky en la muestra repetida. SonarQube/DAST, cobertura de ramas, TestLink Draft y defect leakage sin release mantienen la calidad global como parcial. No se calcula porcentaje global de objetivos sin regla de ponderación.

**Dictamen:** parcial. La evidencia permite identificar problemas y proponer acciones; los dos defectos fueron cerrados tras el retest reportado. Restan análisis estáticos/dinámicos, cobertura de ramas y revisión/publicación de TestLink; se conserva la limitación de evidencia manual adjunta.

## Criterio 4 — Informe, evidencias y coherencia documental

| Requisito | Evidencia/documento | Dictamen |
|---|---|---|
| Objetivos, requisitos y matriz | Inventario v1.0, matriz de 50 casos, Excel v1.2 y adenda CHG-WA-001 | Parcial: TestLink DM-50 sigue Draft; los resultados manuales carecen de versiones/artefactos sensoriales adjuntos. |
| Pruebas y herramientas | Informes por build; `.github/workflows/quality.yml`; scripts QA; reportes HTML/JSON/XML/JUnit | Demostrado para ejecuciones guardadas; SonarQube y escaneo web se difieren a sus fases del plan. |
| Métricas y defectos | `quality-summary.json`, JaCoCo/Karma, registro de defectos, estado de release y estabilidad | Parcial: leakage bloqueado hasta release; estabilidad comparable 0/15 en tres repeticiones, alcance limitado. |
| Capturas y resultados manuales | Capturas automatizadas por caso, estado del QA a5db5e2 y aprobación manual reportada | Parcial: faltan versiones exactas y captura/audio/transcripción sensorial de los retests. |
| Trazabilidad objetivo→requisito→caso→run→defecto→evidencia | Inventario, matriz, mapa TestLink y registros CI | Parcial: completar sync fuentes/TestLink y enlazar cada evidencia del corte final. |
| Conclusiones claras y técnicamente sustentadas | Informe cierre técnico fase 2 y este dictamen | Parcial; actualizar tras fase 4 y la reconciliación de TestLink. |

## Dictamen de transición

La sincronización documental de `TC-F-026` se realizó en Excel v1.2 y adenda funcional; la estabilidad se midió en tres repeticiones comparables; los retests de ACC-003/ACC-011 se reportaron aprobados y la fase 3 queda cerrada. DM-50 permanece Draft en TestLink para revisión/publicación. SonarQube y defect leakage siguen para sus fases posteriores según el plan acordado.

La Fase 3 está cerrada con ambos retests reportados aprobados. La Fase 4 continúa con TestLink DM-50, inventario de ceros/NA/null/vacíos, análisis SonarQube/DAST y mejora de cobertura. Defect leakage queda bloqueado hasta una liberación productiva. No se declara 100% global mientras persistan esas brechas.

## Fuentes

- [Informe de validación técnica de fase 2](fase-2/INFORME-CIERRE-RUBRICA-2026-11-30.md)
- [Matriz integral de 50 casos](fase-2/MATRIZ-INTEGRAL-50-CASOS-2026-11-30.md)
- [Inventario versionado de requisitos](fase-2/INVENTARIO-REQUISITOS-V1.0-2026-12-01.md)
- [Registro Fase 3, ACC-003 y ACC-011](fase-2/FASE-3-REGISTRO-ACC-003-ACC-011-2026-12-01.md)
- [Plan de fases restantes](PLAN-FASES-RESTANTES-CIERRE-RUBRICA.md)
- [Workflow GitHub Actions](../../.github/workflows/quality.yml)
- `qa/metrics/defect-register.json`, `automation-classification.json`, `stability-baseline.json`, `release-observation.json`

## Actualización de Fase 4 — corte 2026-12-01

El análisis dinámico pasivo OWASP ZAP 2.17.0 se ejecutó sobre QA local y generó 10 alertas; todas las señales requieren triage y el reporte no se interpreta como defecto confirmado ni como pentest. SonarQube 26.11.0.134175 está disponible localmente, pero no autenticado, por lo que la medición queda bloqueada. La corrida de CI build 12 sigue siendo 48/48 aprobados para los IDs automatizados; cobertura del catálogo 48/50. La cobertura de ramas registrada es 31,42% backend y 46,15% frontend; el cambio frente a la baseline build 16 es +2,69 pp y −9,85 pp, respectivamente.

El inventario acotado encuentra 93 ceros, 32 nulos, 48 cadenas vacías y ningún `NA` literal. No se interpreta ningún campo ausente como cero. La reconciliación descubrió que el acta de despliegue sitúa el retest manual reportado como aprobado antes del despliegue `a5db5e2`; falta acreditar una repetición posterior sobre ese SHA. TestLink mantiene el build manual pre-fix y 48 external IDs sin valor; `DM-50` continúa Draft. Defect leakage permanece bloqueado por falta de release productivo. El dictamen vigente de fase 4 y las evidencias están en [`REPORTE-FASE-4-2026-12-01.md`](fase-4/REPORTE-FASE-4-2026-12-01.md).


## Addendum de Fase 4 — actualización de cierre (2026-12-01)

La persona evaluadora confirmó que repitió `TC-NF-ACC-003` y `TC-NF-ACC-011` y que ambos se mantuvieron aprobados. Entorno reportado: QA del candidato `a5db5e2`, Brave 1.100.59 y Narrador de Windows; la versión de Narrador/Windows, número exacto de repeticiones y transcripción/captura/audio no fueron reportados. El registro actualizado está en [`evidencia-manual-retest-2026-12-01.json`](fase-4/evidencia-manual-retest-2026-12-01.json).

La suite backend completa pasó localmente (44 pruebas); nuevas pruebas focalizadas de ramas pasaron 13/13. La medición local JaCoCo 0.8.13 obtuvo 57,64% líneas y 40,16% ramas (147/366), +8,74 pp respecto a build 12 en ramas. No se presenta como resultado GitHub Actions: falta ejecutar CI en el candidato que contiene estas pruebas. El simulacro TestLink validó 50 casos, 50 IDs internos, 50 aprobados y 0 pendientes; no se enviaron resultados al servidor porque no hay credenciales configuradas. Los 48 external IDs vacíos son una brecha de metadatos, no bloquean el simulacro. `DM-50` sigue requiriendo revisión/publicación en sesión TestLink.

ZAP pasivo generó artefactos reproducibles y sus alertas se analizaron como señales no confirmadas; la revisión de configuración/impacto sigue como mejora técnica recomendada. SonarQube queda deliberadamente para el último paso, a la espera de que la persona evaluadora abra la autenticación del navegador. Defect leakage continúa **bloqueado/sin porcentaje** hasta una liberación productiva y periodo de observación; no se reporta como 0%. Por tanto, la fase 4 mantiene estado parcial hasta completar publicación/revisión TestLink y respaldar en CI la mejora de ramas; SonarQube se ejecutará como último punto tras abrirse la autenticación. La rúbrica global sigue parcial.
