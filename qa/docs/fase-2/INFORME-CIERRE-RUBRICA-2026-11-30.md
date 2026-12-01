# Informe de validación y cierre técnico de fase 2

**Proyecto:** Dulce Miel
**Actualización:** 1 de diciembre de 2026
**Versión de aplicación evaluada:** `619921f397c0441147ae4780d0cf7af9c35ebc92`
**CI:** GitHub Actions, build 11, [run 46579427327](https://github.com/LeWallcroft/dulcemiel-calidad/actions/runs/46579427327), Quality Gate **SUCCESS**.
**Entorno:** QA aislado en Docker Compose, datos sintéticos. Azure es no productivo y no tiene usuarios naturales.

## Dictamen

La verificación automatizada del candidato terminó correctamente: 48/48 IDs automatizados aprobados, las suites y seis perfiles K6 aprobaron, y el Quality Gate quedó verde. El 2026-12-01 se repitieron manualmente `TC-NF-ACC-003` y `TC-NF-ACC-011` y ambos volvieron a fallar; se registran como dos defectos altos abiertos. **Dictamen: fase 2 cerrada como corte de validación documentado y transferencia a remediación**, con 48 aprobados y 2 fallidos (96%). No equivale a cumplimiento total de aceptación ni de la rúbrica.

## Identificación y fuentes de evidencia

| Elemento | Identificador y fuente |
| --- | --- |
| Commit y rama | `619921f397c0441147ae4780d0cf7af9c35ebc92`, `qa/phase2-coverage` |
| Quality Gate | [GitHub Actions run 46579427327](https://github.com/LeWallcroft/dulcemiel-calidad/actions/runs/46579427327) |
| Resultados por ID | [current-run.json](evidencia-ci-2026-12-01/github-current-run.json) |
| Métricas JSON / HTML | [quality-summary.json](evidencia-ci-2026-12-01/github-quality-summary.json) · [quality-report.html](evidencia-ci-2026-12-01/github-quality-report.html) |
| Artefactos por suite | [build-11-3460cc0c](evidencia-ci-2026-12-01/build-11-3460cc0c/) |
| Matriz integral | [Matriz de 50 casos](MATRIZ-INTEGRAL-50-CASOS-2026-11-30.md) |
| Defectos reconciliados | [Registro de defectos](../../metrics/defect-register.json) |
| Release y leakage | [release-observation.json](../../metrics/release-observation.json) |
| Estabilidad | [stability-baseline.json](../../metrics/stability-baseline.json) y baseline histórico |
| Manual Narrador | [Procedimiento y resultados manuales](PROCEDIMIENTO-NARRADOR.md) |
| Automatización | [Workflow GitHub Actions](../../../.github/workflows/quality.yml) |
| Inventario versionado | [Inventario HU/CA/RF/RNF v1.0](INVENTARIO-REQUISITOS-V1.0-2026-12-01.md) |

El libro fuente `Registro_Casos_Prueba_Dulce_Miel_ACTUAL.xlsx` contiene 49 casos originales; el SHA-256 verificado es `12b95ca32f18a48119c3f72cb3f815c255b90e71b1b94c797cfb955c9464846f`. El inventario completo de 58 requisitos base (9 HU, 34 CA, 9 RF y 6 RNF) ya está versionado en `INVENTARIO-REQUISITOS-V1.0-2026-12-01.md`. `TC-F-026` quedó registrado en TestLink como `DM-50`, versión 1, Draft; el ID externo numérico es 50 y el ID interno `testcaseid` confirmado es 238. El mapa local ya apunta al caso registrado. Sigue pendiente actualizar el libro Excel externo y el anexo funcional fuente para formalizar CHG-WA-001/CHG-WA-CA-001.

## Pruebas integradas

| Tipo | Herramienta y resultado del build 11 | Evidencia y límite |
| --- | --- | --- |
| Unitarias backend | Maven/Surefire: 31/31 aprobadas | JUnit XML en `evidencia-ci-2026-12-01/surefire-build-11/`. Incluye pruebas de controladores, servicios y JWT. |
| Integración API/SQL | JUnit con SQL Server aislado: 12 métodos dentro de las 31; Newman: 33/33 aserciones | `ApiSqlServerIntegrationTest.xml` y `api/newman.json`. Los métodos SQL no se suman por segunda vez al total backend. |
| Unitarias frontend | Angular/Karma: 10/10 aprobadas | Cobertura HTML y log en `frontend-coverage-build-11/`. |
| Aceptación y funcionales | Behave/Selenium 10/10; Playwright 15/15; 48/48 IDs únicos del catálogo automatizados aprobados | [current-run por ID](evidencia-ci-2026-12-01/github-current-run.json), XML y capturas dentro de `build-11-3460cc0c/`. `TC-F-026` aprobó el contrato del enlace y la privacidad del borrador WhatsApp. |
| Accesibilidad automática | axe-core: 9/9 rutas sin violaciones reportadas; casos Playwright de teclado/foco aprobados | El DOM, axe y teclado no acreditan por sí solos qué anuncia Narrador. |
| Compatibilidad | Playwright multi-browser/viewport: 1/1 prueba compuesta | Informe `compatibility/` dentro de los artefactos. |
| Seguridad API | RNF02: 6/6 aprobadas | `security/junit.xml`, `security/results.json`; alcance descrito en [SEGURIDAD-RNF02.md](SEGURIDAD-RNF02.md). |
| Carga, rendimiento y estrés | K6: 6 perfiles, 5/5 umbrales cada uno (30/30) | Resúmenes completos `k6-*/summary.json` en los artefactos. Solo representa los patrones medidos en QA. |
| Estática | SpotBugs: 9 hallazgos existentes, 0 nuevos; TypeScript: 0 diagnósticos | [SpotBugs XML](evidencia-ci-2026-12-01/spotbugs-build-11.xml), [TypeScript JSON](evidencia-ci-2026-12-01/typescript-analysis-build-11.json). Las nueve alertas heredadas requieren triage; prioridad del analizador no equivale a severidad de producto. |
| Pipeline | GitHub Actions: todas las suites y Quality Gate en SUCCESS. Jenkins #11 solo corresponde a un commit anterior | TestLink contiene `DM-50` en Draft y el mapa actualizado pasa la simulación para 48/48 resultados registrados. El build 11 no se publicó retroactivamente en TestLink. No se presenta Jenkins como validación del commit actual. |

## Métricas verificables

| Indicador | Resultado | Interpretación |
| --- | ---: | --- |
| Casos automatizados ejecutados | 48/48 = **100% aprobados** | Tasa de esta corrida sobre IDs automatizados únicos. |
| Cobertura automatizada del catálogo | 48/50 = **96%** | Dos casos exigen observación humana con lector de pantalla. |
| Resultado integral incluyendo manuales | 48 aprobados, 2 fallidos; **48/50 = 96% aprobados** | Resultado posterior a la repetición manual del 2026-12-01; ambos fallos permanecen transferidos y abiertos. |
| Automatización de casos aplicables | 48/48 = **100%**; brechas de automatización: 0; manual-only: 2 | Mide la clasificación del catálogo, no el resultado aprobado del catálogo completo. |
| Backend Java JaCoCo | Líneas 250/484 = **51,65%**; ramas 115/366 = **31,42%**; instrucciones 38,53%; métodos 53,70% | La cobertura de ramas es la prioridad de mejora de pruebas. Fuente: `jacoco-html-build-11/`. |
| Frontend Angular Karma | Líneas 105/148 = **70,95%**; ramas 18/39 = **46,15%**; statements 72,44%; funciones 58,62% | Fuente: `frontend-coverage-build-11/`. |
| Defectos del registro | 14 únicos: **12 cerrados, 2 abiertos**; abiertos: 2 Alta, 0 Media, 0 Baja | `DEF-ACC-012` (anuncio hablado de login) y `DEF-ACC-010` (recorrido con Narrador en pedidos). El foco tras carga API sí pasó Playwright; falta validación Narrador para cerrar. |
| Defectos confirmados enlazados a fallos automatizados del build | 0/48 = 0 observados en esta corrida | No es el total de defectos abiertos ni una métrica de leakage. Los 2 abiertos provienen de resultados manuales. |
| Estabilidad del candidato | **No comparable / tasa N/A** | El fingerprint del candidato difiere de las muestras repetidas previas. La muestra más reciente fue 0/14 en 3 repeticiones sobre `b1908caf55c472608dd8ef1d32c6e3562c59cbaf`; la histórica anterior fue 0/8 en 3 repeticiones sobre `39bbd975c3bd9781d01a8754402373d0e90ee981`. Ninguna tasa se atribuye a `619921f`; no extrapolar. |
| Defect leakage | **Bloqueado; porcentaje no calculado** | No existe versión productiva liberada, ventana cerrada ni fuente de incidencias confirmadas. El JSON conserva `rate_pct`, numerador y denominador en `null`; no significa 0%. |

### Rendimiento medido

| Perfil | VUs máximos / duración | p95 de solicitud | Errores | Umbrales |
| --- | ---: | ---: | ---: | ---: |
| Humo | 1 / 30 s | 5,49 ms | 0% | 5/5 |
| Línea base | 3 / 2 min | 6,87 ms | 0% | 5/5 |
| Moderado | 8 / 3 min | 5,92 ms | 0% | 5/5 |
| Estrés progresivo | 600 / 4 min | 10,08 ms | 0% | 5/5 |
| Pico | 1000 / 51 s | 335,13 ms | 0% | 5/5 |
| Sostenido | 100 / 10 min | 4,89 ms | 0% | 5/5 |

Son valores del entorno QA aislado y de los perfiles ejecutados; no predicen capacidad productiva.

## Trazabilidad y defectos reconciliados

| Defecto | Casos / requisito | Estado y evidencia |
| --- | --- | --- |
| `DEF-ACC-004` | `TC-NF-ACC-002` | Cerrado para el hallazgo histórico de nombres programáticos. Separado de la falla de salida hablada. |
| `DEF-ACC-012` | `TC-NF-ACC-003`, RNF01 | Abierto, Alta: repetición del 01-12 confirma que Narrador no anuncia el error de usuario/credenciales ni el resultado de acceso correcto. No se informaron versiones/commit exacto ni audio/captura. |
| `DEF-ACC-010` | `TC-NF-ACC-011`, RNF01/CA30 | Abierto, Alta: repetición del 01-12 confirma que Tab solo recorre controles superiores; no entra a tabla/detalle y Narrador no anuncia el pedido. `TC-NF-ACC-015` aprobado en CI valida otro alcance (foco DOM automatizado), no cierra la falla manual. |
| `TC-F-026` | HU06, flujo de coordinación WhatsApp | Playwright y pruebas unitarias validan número comercial, número de pedido, productos/total y ausencia de datos de entrega; no envía automáticamente. TestLink `DM-50`/`testcaseid 238` creado en Draft; falta formalizar el criterio en el libro/anexo fuente y avanzar la revisión del caso. |

La corrida anterior 46575641635 había fallado porque el detalle renderiza su título después de la respuesta API y el foco se intentaba antes de que existiera. La evidencia del diagnóstico y captura está en `evidencia-ci-2026-11-30/build-10-TC-NF-ACC-015-failure.json` y `github-build-10-TC-NF-ACC-015.png`. El candidato `619921f` espera el título con un `MutationObserver`; build 11 aprobó el caso que cubre lista→detalle→volver.

## Riesgos y mejoras técnicas basadas en evidencia

- **Cobertura de ramas:** JaCoCo reporta 31,42% en Java y Karma 46,15% en Angular. La política interna define +5 puntos porcentuales como siguiente meta report-and-review por componente; build 11 no demuestra el incremento comparable frente a la baseline guardada. Priorizar ramas no ejercitadas en validación, autorización, concurrencia y errores de integración según el [plan técnico](TRIAGE-SPOTBUGS-Y-PLAN-COBERTURA-2026-12-01.md), y medir de nuevo después de agregar casos.
- **Análisis estático:** los nueve hallazgos SpotBugs existentes se triaron en [triage y mejora de cobertura](TRIAGE-SPOTBUGS-Y-PLAN-COBERTURA-2026-12-01.md). Los ocho `EI_EXPOSE_REP2` corresponden a referencias de beans Spring inyectados en controladores y se aceptan como patrón contextual de inyección, con riesgo residual bajo y sin supresión global; `CT_CONSTRUCTOR_THROW` se mantiene como hardening pendiente de validación de secreto JWT y pruebas de configuración. TypeScript reportó cero nuevos diagnósticos.
- **Dependencias:** el análisis `npm audit --omit=dev` previo señaló ocho paquetes Angular de producción (cuatro altos, cuatro moderados y cero críticos); requiere revisión de exposición/ruta y actualización mayor controlada antes de una liberación. Evidencia: `evidencia-seguridad-2026-11-30/frontend-npm-audit-prod.json`.
- **Interfaz/compilación:** la compilación Angular local terminó con código 0, pero avisó que el SCSS de listado-productos supera el presupuesto por 1,42 kB y que dos selectores `.form-floating>~label` no se pudieron procesar. Corregir o justificar para quitar advertencias antes del próximo corte.
- **Estabilidad:** ejecutar de nuevo las tres repeticiones controladas en el mismo SHA `619921f`, runner, navegador y semilla QA; hasta entonces la tasa del candidato es N/A.

## Estado de los objetivos

| Objetivo | Estado de evidencia | Dictamen |
| --- | --- | --- |
| OE1 · trazabilidad a historias, criterios y requisitos | Inventario v1.0; 58/58 requisitos base tienen al menos un vínculo con los 50 casos de la matriz | Parcial: el cambio WhatsApp CHG-WA-001/CHG-WA-CA-001 falta ratificar en el documento fuente; vínculo requisito→caso demuestra trazabilidad de diseño, no aprobación de todos los criterios. |
| OE2 · diseño y documentación de casos | Matriz con 50 IDs; `TC-F-026` también creado en TestLink como DM-50 con resumen, precondiciones, pasos y esperado | Parcial: el libro Excel fuente aún conserva 49 y el caso TestLink permanece Draft; promover tras incorporar el criterio al documento fuente. |
| OE3 · unitarias, integración y métricas de cobertura | 31 backend, 12 métodos SQL incluidos, 10 frontend aprobados; JaCoCo/Karma medidos | Evidencia completa del resultado actual; elevar ramas Java (31,42%) y frontend (46,15%) es mejora prioritaria. |
| OE4 · funcionales y aceptación | CI: 48/48 aprobados; resultados manuales: ACC003 y ACC011 fallidos | No cumple aún 100% de aceptación mientras los dos manuales no se aprueben después del arreglo. |
| OE5 · no funcionales | Seguridad, axe, compatibilidad y K6 aprobaron; dos validaciones manuales de lector siguen fallidas | Alcance automatizado aprobado; accesibilidad real asistida permanece abierta. |
| OE6 · automatización y CI/CD | GitHub Actions build 11 ejecutó suites, publicó artefactos y aprobó Quality Gate | Cumplido para GitHub Actions; publicación TestLink fue omitida y Jenkins es evidencia histórica, no del candidato. |
| OE7 · métricas y análisis | Cobertura, tasa, defectos/severidad, análisis estático, carga, estabilidad y leakage documentados con límites | Parcial: estabilidad del candidato y leakage productivo no medibles aún; no se inventa un total ponderado de rúbrica. |

## Acciones necesarias para cierre integral

1. **Siguiente fase — remediación de accesibilidad:** reproducir en QA instrumentando DOM/foco/teclado y Narrador; corregir y añadir regresiones automatizadas para anuncios de login y acceso tabulado al pedido. Después volver a ejecutar CI y repetir manualmente ambos casos registrando versiones, commit, palabras anunciadas, foco y evidencia. No cerrar defectos solo por DOM/axe/Playwright.
2. Actualizar/versionar el libro fuente de 49 a 50 casos y su anexo funcional con CHG-WA-001/CHG-WA-CA-001; después revisar/aprobar DM-50 en TestLink y publicar resultados si la integración está configurada.
3. Cotejar el inventario v1.0 y su matriz requisito↔casos con responsables del requisito fuente; después calcular cobertura de requisitos aprobados por ID y no solo existencia de vínculo.
4. Repetir tres corridas controladas de estabilidad en el commit/fingerprint final y entorno fijo antes de publicar una tasa de pruebas inestables del candidato.
5. Mantener el triage y priorizar la mejora de ramas propuesta en `TRIAGE-SPOTBUGS-Y-PLAN-COBERTURA-2026-12-01.md`; volver a ejecutar CI para medir el cambio cuando se incorporen pruebas/correcciones.
6. Tras una liberación productiva real, registrar versión, commit, fecha, ventana de observación y fuente de incidentes; solo entonces calcular defect leakage con numerador y denominador observables.

**Conclusión y transición:** el candidato `619921f` supera las suites automatizadas configuradas y el Quality Gate en su alcance; la repetición manual demuestra que accesibilidad de login y seguimiento sigue sin cumplir. La fase 2 se cierra administrativamente como baseline, con 2 defectos altos abiertos y 96% de aprobación integral documentada. Se inicia la fase de remediación y cierre de brechas de rúbrica: corregir los dos flujos, agregar regresiones, repetir CI y Narrador, completar ratificación del caso WhatsApp en fuentes, estabilidad comparable y demás pendientes. La rúbrica aún no está al 100%; defect leakage permanece bloqueado y sin porcentaje hasta que exista liberación productiva.
