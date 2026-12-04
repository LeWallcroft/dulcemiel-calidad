# Corte del candidato y resultados por objetivo

**Fecha de corte:** 2026-12-03 (America/Bogota)  
**Candidato técnico congelado:** `a683a13a6f0a225d099a6ccef86181f768909610`  
**Tag publicado en el remoto `personal`:** `qa-final-candidate-2026-12-03` → `a683a13a6f0a225d099a6ccef86181f768909610`  
**Entorno de ejecución CI:** QA aislado en Docker Compose. Azure no se considera producción.

## Elección y verificación CI

`a683a13` es el último commit que cambió el conjunto técnico de pruebas/código antes de los commits documentales posteriores. El diff desde ese commit hasta `69041731550d59f93fb6c996db914ccaa78d2636` y los cambios locales actuales no modifican `backend`, `frontend`, `.github`, `Jenkinsfile`, Compose ni `qa/tests` en el alcance de código de producto/ejecución. Por ello el corte técnico conserva el candidato asociado a la última corrida completa aprobada, sin atribuir a los commits documentales una ejecución nueva.

La consulta directa de GitHub Actions confirmó el [run 46759584485](https://github.com/LeWallcroft/dulcemiel-calidad/actions/runs/46759584485): `headSha=a683a13a6f0a225d099a6ccef86181f768909610`, estado `completed`, conclusión `success`, iniciado el 2026-12-01 a las 22:25:40 UTC y terminado a las 22:56:46 UTC. Los pasos de backend, frontend, Newman, Behave/Selenium, Playwright, axe-core, seguridad API, seis perfiles k6, resumen y Quality Gate concluyeron `success`. El paso de publicación TestLink en ese workflow fue `skipped`; la reconciliación de TestLink se hizo posteriormente en el entorno QA y tiene evidencia separada. El resumen versionado del run está en [`quality-summary.json`](../fase-4/evidencia-ci-46759584485/quality-summary.json) y la lista de 48 resultados por ID en [`current-run-ci.json`](../fase-4/evidencia-ci-46759584485/current-run-ci.json).

El tag fue publicado en `https://github.com/LeWallcroft/dulcemiel-calidad.git` y apunta al SHA verificado. Los documentos de fase 4/5 modificados después del run no son parte del commit técnico probado; el informe distingue esos cambios documentales del candidato de aplicación.

## Métricas del candidato y límites

| Medida | Resultado verificable | Fuente y lectura |
| --- | ---: | --- |
| Casos automatizados únicos | 48/48 aprobados; 0 fallidos | [`quality-summary.json`](../fase-4/evidencia-ci-46759584485/quality-summary.json); denominador de IDs automatizados con resultado, no de aserciones/suites. |
| Catálogo con resultado automatizado en CI | 48/50 = 96 % | Dos casos de Narrador son manuales y se registraron por separado. |
| Casos del plan TestLink al corte reconciliado | 50/50 aprobados | [`TC-F-026` y métricas del plan](../fase-4/testlink-TC-F-026-sincronizacion-2026-12-01.json); la ejecución TestLink de `TC-F-026` usa evidencia CI, no una nueva repetición manual. |
| Automatización de casos aplicables | 48/48 = 100 % | 2 manuales excluidos del denominador; [`clasificación`](../../metrics/automation-classification.json). |
| Backend JaCoCo | 279/484 líneas = 57,64 %; 147/366 ramas = 40,16 % | Denominadores Java; no se promedian con frontend. |
| Frontend Karma/Istanbul | 105/148 líneas = 70,95 %; 18/39 ramas = 46,15 % | Denominadores Angular; la cobertura global Sonar no contiene este valor. |
| Unitarias/integración backend y frontend | 44/44 backend; 10/10 frontend | Unidades de cada suite, no 54 casos únicos del catálogo. |
| Integración API | 33/33 aserciones Newman en 32 solicitudes | Aserciones, no IDs únicos; adicionalmente 6/6 comprobaciones de autorización API. |
| Aceptación/interfaz y seleccionados | 10/10 escenarios Behave; 15/15 Playwright | Unidades de runner que pueden solaparse con IDs del catálogo. |
| Accesibilidad automatizada | 9/9 rutas axe-core | No sustituye la prueba manual de Narrador. |
| Rendimiento | 6/6 perfiles k6; 5/5 umbrales por perfil | QA aislado; incluye humo, base, carga moderada, estrés, pico y sostenida. |
| Defectos del run | 0 confirmados vinculados a 48 casos automatizados fallidos; 0 fallos | Es una medición acotada al run, no ausencia universal de defectos. El registro histórico contiene 14 defectos verificados cerrados: 5 Alta, 9 Media. |
| Estabilidad | 0/15 inestables en 3 repeticiones de muestra controlada | [`stability-baseline.json`](../../metrics/stability-baseline.json); el build 13-1 tiene otro fingerprint y su tasa queda `null`/no comparable. |
| Defect leakage | Bloqueado; sin porcentaje | [`release-observation.json`](../../metrics/release-observation.json); no hay release productivo ni fuente/ventana posliberación. |

## Matriz de objetivos del informe

Las metas OE1–OE7 proceden del [`objective-map.json`](../../metrics/objective-map.json). Los dictámenes siguientes se limitan a la evidencia disponible y no convierten automáticamente una prueba aprobada en un porcentaje global del objetivo. La [matriz de 50 casos](MATRIZ-OBJETIVOS-CASOS-CANDIDATO-A683A13.md) conserva requisito, precondiciones, datos, pasos, esperado, obtenido, defecto y evidencia por ID.

| Objetivo | Requisitos y casos trazables | Resultado sustentado | Dictamen para informe final |
| --- | --- | --- | --- |
| **OE1** Historias de usuario y criterios | HU01–HU09, CA01–CA34, RF01–RF09, RNF01–RNF06 → 50 casos; [inventario](../fase-2/INVENTARIO-REQUISITOS-V1.0-2026-12-01.md) | 58/58 IDs base tienen al menos un caso vinculado. Es cobertura de diseño, no de aceptación funcional. | **Cumplido en trazabilidad de diseño**; la calidad/aceptación se evalúa en OE4/OE5. |
| **OE2** Diseño de casos | 50 IDs en la [matriz integral](MATRIZ-OBJETIVOS-CASOS-CANDIDATO-A683A13.md), con requisitos, precondiciones, datos, pasos, esperado, obtenido y evidencia | 50 filas reconciliadas; 48 resultados CI y 2 manuales con origen explícito. | **Cumplido en estructura y reconciliación**; revisar semántica de cada variante durante la auditoría editorial final. |
| **OE3** Unitarias, integración y TDD | JUnit/Surefire, Karma, Newman; casos con vínculo de integración indicado en la matriz | 44/44 backend, 10/10 frontend, 33/33 aserciones API; cobertura JaCoCo/Karma indicada arriba. La existencia de una clase llamada `CarritoCa11TddTest` no demuestra por sí sola el ciclo rojo-verde-refactor. | **Parcial** para la meta completa si TDD requiere evidencia histórica del ciclo; pruebas y cobertura sí están demostradas. |
| **OE4** Funcionales y aceptación | TC-F-001–TC-F-026 y escenarios de interfaz; [matriz](MATRIZ-OBJETIVOS-CASOS-CANDIDATO-A683A13.md) | 48/48 IDs automatizados aprobados; TestLink 50/50 tras sincronización; Behave 10/10. | **Cumplido para el catálogo ejecutado** con la evidencia CI/TestLink disponible; no inferir ausencia de defectos fuera del alcance. |
| **OE5** No funcionales | RNF01–RNF06, casos TC-NF, axe, Narrador, k6, seguridad API, SonarQube y ZAP | 9/9 rutas axe; 2/2 casos manuales aprobados según acta con metadatos incompletos; 6/6 perfiles k6; 6/6 seguridad API. ZAP/Sonar registran hallazgos y planes sin remediación verificada. | **Parcial** para la calidad no funcional integral; los umbrales/casos ejecutados pasan, con riesgos y límites documentados. |
| **OE6** Automatización y CI/CD | 48 casos automatizables, GitHub Actions, Docker, artefactos; [workflow](../../../.github/workflows/quality.yml) | 48/48 = 100 % de casos clasificados aplicables; run y Quality Gate `success`. Jenkins es evidencia complementaria, no se mezcla en el denominador. | **Cumplido** frente a la meta interna ≥75 % y pipeline funcional verificado. |
| **OE7** Métricas de calidad | Cobertura, aprobación, defectos/severidad, automatización, estabilidad, leakage y análisis estático/dinámico | Denominadores y fuentes anteriores; 14 defectos históricos cerrados, 0 del run actual; estabilidad controlada 0/15, build actual no comparable; leakage bloqueado. | **Parcial/bloqueado por métrica**. No hay fórmula oficial para convertir indicadores en un porcentaje global OE7; no declarar alcanzada la meta ≥50 % mediante promedio arbitrario. |

## Cierre documental de fase 5

El [informe final](INFORME-FINAL-CALIDAD-DULCE-MIEL-2026-12-03.md), su [DOCX](entregables/Informe_Final_Calidad_Dulce_Miel_2026-12-03.docx) y el [Excel v1.3 de 50 casos](entregables/Registro_Casos_Prueba_Dulce_Miel_FINAL_v1.3_2026-12-03.xlsx) consolidan objetivos, método, herramientas, resultados, defectos históricos, análisis SonarQube/ZAP, conclusiones y anexos. Se auditaron 128 enlaces Markdown; no quedaron rutas locales inexistentes. El Excel preserva las columnas de estado/evidencia anterior y añade el resultado del corte por ID. El documento de noviembre se mantiene íntegro.

El run 46759584485 continúa asociado al candidato técnico `a683a13`; los archivos documentales posteriores no constituyen un nuevo build de aplicación. Se preparó un [workflow Sonar manual](../../../.github/workflows/sonarqube.yml), separado del Quality Gate ya probado. Su ejecución queda pendiente de una URL Sonar alcanzable desde GitHub y un secreto de análisis; no se registra como éxito. El escaneo local sí está documentado en fase 4.

**Dictamen de rúbrica:** la documentación y trazabilidad de fase 5 quedan completas para el alcance evaluado. El 100 % global de objetivos/calidad no se declara: *defect leakage* carece de liberación productiva, la tasa de inestabilidad del SHA final carece de repetición comparable, no existe evidencia histórica suficiente de Red–Green–Refactor y las mejoras Sonar/ZAP no tienen retest de remediación. Estos límites son resultados explícitos, no ceros implícitos ni datos omitidos.
