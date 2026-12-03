# Informe final de calidad del software Dulce Miel

**Facultad:** Facultad de Ingeniería  
**Carrera:** Ingeniería de Sistemas Computacionales  
**Proyecto:** Dulce Miel  
**Autores:** Enríquez Pacheco, Erick Diego; Guerrero Vargas Hyrum; Vela Horna, Cosme Vicente  
**Curso:** Calidad y Pruebas de Software  
**Docente:** Víctor Piero Milcar Tumba Burgos  
**Lugar y periodo:** Trujillo, Perú; 2026-2  
**Fecha de corte:** 3 de diciembre de 2026  
**Versión evaluada:** `a683a13a6f0a225d099a6ccef86181f768909610`  
**Entorno:** QA aislado; Azure aún sin usuarios productivos  
**Estado del informe:** versión de trabajo para auditoría final de enlaces, fuentes y presentación.

## Índice

1. [Introducción](#introducción)
2. [Objetivos](#objetivos)
3. [Metodología](#metodología)
4. [Herramientas](#herramientas)
5. [Resultados](#resultados)
6. [Conclusiones](#conclusiones)
7. [Recomendaciones](#recomendaciones)
8. [Bibliografía](#bibliografía)
9. [Anexos](#anexos)

## Introducción

Se evaluó la calidad de Dulce Miel mediante pruebas automatizadas y manuales, análisis estático, análisis dinámico pasivo y métricas con fuentes versionadas. El corte técnico fue el último candidato de aplicación y pruebas con una corrida completa aprobada de GitHub Actions. El entorno fue QA aislado; el despliegue Azure no se clasificó como liberación productiva porque no había usuarios naturales ni una ventana de incidentes posliberación.

El resultado central fue la aprobación de los 48 casos automatizados del candidato y el registro de aprobación de los dos casos manuales de Narrador. El análisis dejó riesgos abiertos de confiabilidad, seguridad y cobertura. Las conclusiones se limitan a las versiones, rutas y condiciones observadas; el detalle operativo y los archivos originales se citan en los anexos.

## Objetivos

**Objetivo general aprobado en el informe fuente.** Evaluar la calidad de una versión identificada de la plataforma web Dulce Miel mediante una auditoría trazable de sus recorridos críticos y atributos priorizados, registrando cobertura, estados de ejecución, hallazgos y métricas frente a los requerimientos funcionales y no funcionales, los criterios de aceptación y las condiciones de accesibilidad basadas en WCAG 2.2 nivel AA, en coherencia con el enfoque inclusivo del ODS 10.

**Objetivos específicos aprobados en el informe fuente:**

1. **OE1.** Revisar HU01–HU09 y CA01–CA34 frente a los requisitos y la versión evaluada, y registrar claridad, consistencia, prioridad, trazabilidad y ajustes necesarios.
2. **OE2.** Diseñar y documentar casos positivos, negativos y de límite ligados a historias, criterios y riesgos, con precondiciones, datos, pasos, esperados, ambiente y cobertura identificable.
3. **OE3.** Diseñar, ejecutar y reportar pruebas unitarias y de integración para frontend y backend, incluidos casos límite y cobertura; verificar la evidencia de TDD disponible y documentar un ciclo Red–Green–Refactor solo si se realiza desarrollo nuevo autorizado y separado de la versión auditada.
4. **OE4.** Ejecutar y registrar pruebas funcionales y de aceptación de los recorridos priorizados, con criterio, ambiente, evidencia y defecto cuando corresponda.
5. **OE5.** Evaluar accesibilidad, rendimiento, seguridad básica, compatibilidad y usabilidad con protocolos y umbrales definidos antes de medir, registrando resultados, hallazgos y límites.
6. **OE6.** Implementar y documentar automatización y CI/CD para ejecutar pruebas reproducibles, integrar Docker cuando corresponda, gestionar casos/evidencias con TestLink y conservar resultados por build.
7. **OE7.** Medir y analizar métricas estáticas, dinámicas y de pruebas: cobertura, defectos y severidad, pass/fail, *defect leakage*, inestabilidad y automatización, con unidades, numeradores, denominadores, fuentes, límites y vínculo a objetivos.

Las metas resumidas en el [mapa del proyecto](../../metrics/objective-map.json) son 100 % para OE1–OE5, ≥75 % para OE6 y ≥50 % para OE7. El mapa no define una fórmula de agregación para OE7, por lo que este informe no calcula un porcentaje global artificial. Las formulaciones anteriores conservan el sentido del informe fuente, cuya versión íntegra se mantiene en el expediente académico original.

## Metodología

El equipo organizó el trabajo por fases y mantuvo un [plan versionado](../PLAN-FASES-RESTANTES-CIERRE-RUBRICA.md). Primero identificó 9 historias, 34 criterios de aceptación, 9 requisitos funcionales y 6 no funcionales. La relación requisito–caso quedó registrada en el [inventario](../fase-2/INVENTARIO-REQUISITOS-V1.0-2026-12-01.md) y se incorporó el cambio funcional de coordinación por WhatsApp mediante una [adenda](../fase-2/ANEXO-FUNCIONAL-CHG-WA-001-V1.0-2026-12-01.md). Después se diseñaron 50 casos con precondiciones, datos, pasos y resultados esperados; la [matriz reconciliada](MATRIZ-OBJETIVOS-CASOS-CANDIDATO-A683A13.md) enlaza cada caso con su resultado y evidencia.

Las pruebas se ejecutaron en un stack QA preparado con Docker Compose y datos sintéticos. GitHub Actions construyó y probó backend y frontend; levantó un entorno QA efímero, ejecutó integración API, aceptación, funcionales, accesibilidad automática, autorización API y seis perfiles de carga/rendimiento; archivó resultados y aplicó un Quality Gate. Esa entrega automatizada a QA se eliminó al cerrar el job y no fue una liberación productiva. Se clasificaron los fallos antes de registrarlos como defectos para evitar contar errores de datos, entorno o prueba como defectos del producto. El catálogo se reconcilió con TestLink por ID y build.

Dos casos de accesibilidad exigieron prueba con teclado y Narrador. La persona evaluadora comunicó retests aprobados en Brave 1.100.59 sobre la versión de aplicación `a5db5e2`; el [acta](../fase-4/evidencia-manual-retest-2026-12-01.json) conserva los metadatos y límites. Entre esa versión y el candidato CI `a683a13` cambiaron pruebas backend, sin cambios del código de producto en `backend/src/main` ni `frontend/src`. Se preservó la diferencia entre evidencia manual informada y resultados automatizados.

La medición utilizó denominadores por unidad: ID único del catálogo, prueba JUnit, aserción Newman, escenario Behave, página axe, rama o línea cubierta y perfil k6. Los ceros medidos se distinguieron de `null` y `N/A` mediante el [inventario de valores](../fase-4/inventario-valores-metricas-2026-12-01.json). La estabilidad se calculó únicamente en tres repeticiones con fingerprint constante; la corrida actual no heredó esa tasa. El *defect leakage* quedó sin porcentaje al no existir una liberación productiva con fuente y ventana de incidentes.

El análisis estático combinó compilador TypeScript, SpotBugs y SonarQube; la revisión dinámica usó OWASP ZAP pasivo en QA. Los hallazgos se interpretaron por alcance, severidad y evidencia, sin convertir alertas del scanner en defectos confirmados automáticamente. Un segundo HTML ZAP se conservó como evidencia suplementaria con orígenes externos separados y cabeceras de clave redactadas.

La combinación de pruebas funcionales y estructurales responde a la evidencia experimental de que las técnicas pueden detectar clases de fallos distintas; la cobertura aislada no prueba corrección [Basili y Selby](https://www.cs.umd.edu/users/basili/publications/journals/J34.pdf). El uso de CI y automatización se apoyó en [estudios empíricos de proyectos con CI](https://arxiv.org/abs/2202.04068), además de la configuración y los resultados observados en Dulce Miel. Estas fuentes justifican la elección metodológica, no sustituyen las métricas del proyecto.

## Herramientas

La siguiente tabla indica por qué se usó cada herramienta, dónde intervino y qué documento técnico sustenta su función. Las versiones exactas se obtienen de `pom.xml`, `package-lock.json`, configuraciones y reportes del run, según corresponda; no se infieren de la versión actual de una página web.

| Herramienta | Justificación y uso en Dulce Miel | Evidencia de uso / documentación primaria |
| --- | --- | --- |
| Angular, TypeScript, Jasmine y Karma | La SPA y sus servicios se probaron con la configuración existente del frontend; Karma/Istanbul informó cobertura separada. | [`package.json`](../../../frontend/package.json), [guía Angular](https://angular.dev/guide/testing) y [proyecto Karma](https://github.com/karma-runner/karma). La guía actual de Angular describe Vitest como valor por defecto de proyectos nuevos; este proyecto conserva Karma. |
| Spring Boot, Java, JUnit y Maven Surefire | La API, servicios y controladores se probaron por unidades e integración con SQL QA. | [`pom.xml`](../../../backend/pom.xml), [pruebas Spring Boot](https://docs.spring.io/spring-boot/reference/testing/spring-boot-applications.html), [JUnit 5](https://docs.junit.org/5.14.5/overview.html). |
| SQL Server y Docker Compose | SQL alojó los datos sintéticos y Compose aisló backend, frontend y base durante el run. | [`compose.qa.yaml`](../../../compose.qa.yaml), [documentación Compose](https://docs.docker.com/compose/). |
| JaCoCo | Midió líneas, ramas, instrucciones y métodos Java; cada indicador conservó su denominador. | [resumen CI](../fase-4/evidencia-ci-46759584485/quality-summary.json), [contadores JaCoCo](https://www.jacoco.org/jacoco/trunk/doc/counters.html). |
| SpotBugs y compilador TypeScript | Revisaron patrones estáticos y diagnósticos sin ejecutar recorridos de usuario; sus resultados se triaron por separado de defectos funcionales. | [informe fase 4](../fase-4/REPORTE-FASE-4-2026-12-01.md), [SpotBugs](https://spotbugs.readthedocs.io/en/latest/). |
| Newman/Postman | Ejecutó solicitudes y aserciones reproducibles de integración API. | [run CI](https://github.com/LeWallcroft/dulcemiel-calidad/actions/runs/46759584485), [Newman](https://learning.postman.com/docs/collections/using-newman-cli/command-line-integration-with-newman/). |
| Behave y Selenium | Automatizaron escenarios de aceptación sobre la interfaz y criterios funcionales. | [resumen CI](../fase-4/evidencia-ci-46759584485/quality-summary.json), [Behave](https://behave.readthedocs.io/en/stable/), [Selenium WebDriver](https://www.selenium.dev/documentation/webdriver/). |
| Playwright | Ejecutó casos funcionales, accesibilidad seleccionada y compatibilidad del navegador con artefactos por caso. | [resultados por ID](../fase-4/evidencia-ci-46759584485/current-run-ci.json), [Playwright](https://playwright.dev/docs/intro). |
| axe-core y Narrador | axe examinó nueve rutas; el teclado y Narrador comprobaron manualmente anuncio y navegación en dos flujos. | [acta manual](../fase-4/evidencia-manual-retest-2026-12-01.json), [axe-core](https://www.deque.com/axe/core-documentation/), [WAI evaluación](https://www.w3.org/WAI/test-evaluate/). |
| k6 | Aplicó perfiles de humo, base, carga, estrés, pico y sostenida con umbrales declarados en QA. | [resumen CI](../fase-4/evidencia-ci-46759584485/quality-summary.json), [umbrales k6](https://grafana.com/docs/k6/latest/using-k6/thresholds/). |
| GitHub Actions, Git y Jenkins | Git fijó el SHA; Actions ejecutó la corrida de referencia y archivó resultados. Jenkins produjo evidencia complementaria, sin combinar denominadores. | [workflow](../../../.github/workflows/quality.yml), [run CI](https://github.com/LeWallcroft/dulcemiel-calidad/actions/runs/46759584485), [conceptos Actions](https://docs.github.com/en/actions/concepts), [Jenkins Pipeline](https://www.jenkins.io/doc/book/pipeline/). |
| TestLink | Mantuvo el plan, build y ejecución de 50 casos, incluyendo la reconciliación de `TC-F-026`. | [registro de sincronización](../fase-4/testlink-TC-F-026-sincronizacion-2026-12-01.json), [sitio del proyecto](https://testlink.org/). |
| SonarQube | Analizó calidad estática y Quality Gate del candidato; su cobertura global tuvo alcance propio. | [análisis](../fase-4/sonarqube-analysis-GitHub-Actions-13-1-a683a13-2026-12-01.json), [Quality Gates](https://docs.sonarsource.com/sonarqube-server/quality-standards-administration/managing-quality-gates/introduction-to-quality-gates). |
| OWASP ZAP | Revisó pasivamente respuestas de QA y apoyó el triage de riesgos web; el HTML GUI posterior se evaluó por sitio. | [plan ZAP](../fase-4/PLAN-REMEDIACION-SEGURIDAD-ZAP-2026-12-01.md), [ZAP Baseline Scan](https://www.zaproxy.org/docs/docker/baseline-scan/). |

## Resultados

El [acta del candidato](CORTE-CANDIDATO-Y-RESULTADOS-2026-12-03.md) contiene la tabla de métricas con numerador, denominador e interpretación. La [matriz de 50 casos](MATRIZ-OBJETIVOS-CASOS-CANDIDATO-A683A13.md) permite abrir el origen de cada estado. El [run CI 46759584485](https://github.com/LeWallcroft/dulcemiel-calidad/actions/runs/46759584485) terminó `success` para `a683a13`; el tag publicado `qa-final-candidate-2026-12-03` apunta a ese SHA.

| Objetivo | Resultado del corte | Dictamen y anexo |
| --- | --- | --- |
| OE1 | 58/58 IDs base con vínculo a caso; 9 HU, 34 CA, 9 RF, 6 RNF. | Trazabilidad de diseño cubierta; [inventario A](../fase-2/INVENTARIO-REQUISITOS-V1.0-2026-12-01.md). |
| OE2 | 50 casos con campos operativos y resultados reconciliados. | Estructura cubierta, revisión editorial final pendiente; [matriz B](MATRIZ-OBJETIVOS-CASOS-CANDIDATO-A683A13.md). |
| OE3 | 44/44 backend, 10/10 frontend; 33/33 aserciones API. JaCoCo 57,64 % líneas y 40,16 % ramas; Karma 70,95 % líneas y 46,15 % ramas. | Pruebas/cobertura verificadas; evidencia del ciclo TDD no acreditada solo por nombre de clase; [métricas C](CORTE-CANDIDATO-Y-RESULTADOS-2026-12-03.md). |
| OE4 | 48/48 IDs automatizados aprobados; 10/10 escenarios Behave; TestLink 50/50 tras reconciliar el caso 026. | Catálogo ejecutado aprobado; [run D](https://github.com/LeWallcroft/dulcemiel-calidad/actions/runs/46759584485) y [TestLink I](../fase-4/testlink-TC-F-026-sincronizacion-2026-12-01.json). |
| OE5 | 9/9 rutas axe; 2/2 casos manuales aprobados según acta; 6/6 perfiles k6 y 6/6 autorización API. Sonar/ZAP mantienen hallazgos con plan. | Parcial para calidad no funcional integral; [acta D](../fase-4/evidencia-manual-retest-2026-12-01.json), [seguridad H](../fase-4/PLAN-REMEDIACION-SEGURIDAD-ZAP-2026-12-01.md). |
| OE6 | 48/48 casos aplicables automatizados; workflow, despliegue QA efímero y Quality Gate aprobaron. | Meta de automatización ≥75 % superada; [CI E](https://github.com/LeWallcroft/dulcemiel-calidad/actions/runs/46759584485). El workflow de publicación Azure no forma parte de este run. |
| OE7 | Se registraron cobertura, aprobación, defectos, severidad, automatización, muestra de estabilidad y análisis. Leakage sigue bloqueado; estabilidad del build no comparable. | Parcial/bloqueado por métrica; [registro F](CORTE-CANDIDATO-Y-RESULTADOS-2026-12-03.md). No se calculó porcentaje global sin fórmula de ponderación. |

Los 14 defectos históricos están verificados como cerrados (5 Alta, 9 Media). La corrida del candidato tuvo cero defectos confirmados vinculados a sus casos automatizados fallidos porque no hubo casos fallidos en ese conjunto. Son poblaciones distintas. La muestra controlada de estabilidad registró 0/15 casos inestables en tres repeticiones; no representa la tasa del build `a683a13`. El *defect leakage* permanece sin valor numérico porque no existe liberación productiva y registro de incidentes posliberación.

SonarQube aprobó su Quality Gate y dejó seis issues de confiabilidad media abiertos; la cobertura global mostrada por Sonar no incluye la cobertura frontend Karma del cuadro anterior. El baseline ZAP acotado a QA registró 1 alerta alta, 4 medias, 3 bajas y 2 informativas. El informe GUI suplementario incluyó hosts Google; sus 15 registros se separaron en 12 de QA y 3 externos y no se usaron como tendencia del baseline. Los planes distinguen severidad del scanner, aplicabilidad y criterio de corrección.

## Conclusiones

El candidato demostró aprobación de los casos automatizados y de los umbrales de rendimiento definidos para QA, con trazabilidad de catálogo y un pipeline funcional. La aceptación manual comunicada completó los dos flujos de Narrador, aunque el acta carece de transcripción sensorial y versiones exactas de Windows/Narrador. Las métricas de cobertura muestran espacio de mejora, especialmente en ramas.

La evaluación produjo evidencia para los siete objetivos, pero el cumplimiento global del 100 % no está demostrado. OE3 requiere evidencia metodológica del ciclo TDD si ese criterio es obligatorio; OE5 conserva hallazgos abiertos y límites de cobertura dinámica; OE7 no puede medir *defect leakage* sin liberación productiva y no dispone de un flaky rate comparable para el build final. Estas condiciones se declaran como límites, sin sustituirlas por cero.

## Recomendaciones

1. Priorizar la revisión de Angular 17.3.12 y advisories asociados, actualizar la familia de dependencias de forma coordinada y repetir build, pruebas y ZAP sobre el SHA actualizado. [Plan H](../fase-4/PLAN-REMEDIACION-SEGURIDAD-ZAP-2026-12-01.md).
2. Definir CSP y defensa contra framing en el servidor/proxy QA, uniformar `nosniff`, revisar CORS de API directamente y retestar por ruta. El wildcard observado en recursos públicos de la SPA no demuestra exposición de la API. [Plan H](../fase-4/PLAN-REMEDIACION-SEGURIDAD-ZAP-2026-12-01.md).
3. Revisar las seis issues de confiabilidad SonarQube, gestionar explícitamente promesas y la regex señalada, y repetir análisis con classpath Java completo y cobertura frontend importable. [Plan G](../fase-4/PLAN-REMEDIACION-SONAR-RELIABILITY-2026-12-01.md).
4. Aumentar cobertura de ramas críticas con casos justificados por comportamiento, usando denominadores equivalentes antes/después. [Plan C](../fase-2/TRIAGE-SPOTBUGS-Y-PLAN-COBERTURA-2026-12-01.md).
5. Al liberar una versión productiva, fijar commit y fecha, fuente de bugs confirmados y ventana de observación para calcular *defect leakage*. Repetir una muestra de estabilidad en el fingerprint final si se requiere atribuir esa tasa al candidato.
6. Revisar las restricciones de la clave de API visible en el HTML ZAP original antes de compartirlo; la copia anexa reemplaza tres valores de cabecera y conserva hashes de fuente/copia.

## Bibliografía

- Angular. [Testing overview](https://angular.dev/guide/testing). Documentación oficial; consultada el 2026-12-03.
- Spring. [Testing Spring Boot Applications](https://docs.spring.io/spring-boot/reference/testing/spring-boot-applications.html). Documentación oficial; consultada el 2026-12-03.
- GitHub. [GitHub Actions concepts](https://docs.github.com/en/actions/concepts). Documentación oficial; consultada el 2026-12-03.
- Grafana. [k6 thresholds](https://grafana.com/docs/k6/latest/using-k6/thresholds/). Documentación oficial; consultada el 2026-12-03.
- JaCoCo. [Coverage counters](https://www.jacoco.org/jacoco/trunk/doc/counters.html). Documentación oficial; consultada el 2026-12-03.
- Microsoft Playwright. [Playwright introduction](https://playwright.dev/docs/intro). Documentación oficial; consultada el 2026-12-03.
- Docker. [Compose documentation](https://docs.docker.com/compose/). Documentación oficial.
- JUnit. [JUnit 5 User Guide](https://docs.junit.org/5.14.5/overview.html). Documentación oficial de la familia de pruebas Java.
- Karma. [Repositorio del proyecto](https://github.com/karma-runner/karma). Documentación primaria del runner configurado.
- Postman. [Newman CLI overview](https://learning.postman.com/docs/reference/newman-cli/command-line-integration-with-newman/). Documentación oficial.
- Behave. [Documentación de Behave](https://behave.readthedocs.io/en/stable/). Documentación primaria.
- Selenium. [WebDriver](https://www.selenium.dev/documentation/webdriver/). Documentación oficial.
- Deque. [axe-core documentation](https://www.deque.com/axe/core-documentation/). Documentación del fabricante.
- Jenkins. [Pipeline](https://www.jenkins.io/doc/book/pipeline/). Documentación oficial.
- SpotBugs. [Documentación](https://spotbugs.readthedocs.io/en/latest/). Documentación oficial.
- TestLink. [Sitio del proyecto](https://testlink.org/). Documentación primaria del gestor.
- W3C. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) y [evaluación de accesibilidad](https://www.w3.org/WAI/test-evaluate/). Estándar y guía primaria.
- SonarSource. [Understanding quality gates](https://docs.sonarsource.com/sonarqube-server/quality-standards-administration/managing-quality-gates/introduction-to-quality-gates). Documentación oficial; consultada el 2026-12-03.
- OWASP ZAP. [Baseline Scan](https://www.zaproxy.org/docs/docker/baseline-scan/). Documentación oficial; consultada el 2026-12-03.
- Basili, V. R., y Selby, R. W. [Comparing the Effectiveness of Software Testing Strategies](https://www.cs.umd.edu/users/basili/publications/journals/J34.pdf). Estudio experimental sobre técnicas funcionales y estructurales.
- [Test Automation Maturity Improves Product Quality](https://arxiv.org/abs/2202.04068). Estudio empírico de automatización en proyectos con CI.

La tabla de Herramientas enlaza documentación primaria adicional. Antes de presentar la versión académica final se verificará la referencia bibliográfica completa y la versión consultada de cada fuente, especialmente las herramientas de administración de casos y compatibilidad.

## Anexos

- **A — Requisitos:** [inventario HU/CA/RF/RNF](../fase-2/INVENTARIO-REQUISITOS-V1.0-2026-12-01.md) y [adenda WhatsApp](../fase-2/ANEXO-FUNCIONAL-CHG-WA-001-V1.0-2026-12-01.md).
- **B — Matriz completa:** [50 casos con pasos, esperado, obtenido, defecto y evidencia](MATRIZ-OBJETIVOS-CASOS-CANDIDATO-A683A13.md).
- **C — Pruebas y cobertura:** [resumen JSON CI](../fase-4/evidencia-ci-46759584485/quality-summary.json), [plan de ramas](../fase-2/TRIAGE-SPOTBUGS-Y-PLAN-COBERTURA-2026-12-01.md).
- **D — Funcionales, aceptación y no funcionales:** [run completo](https://github.com/LeWallcroft/dulcemiel-calidad/actions/runs/46759584485), [resultados por ID](../fase-4/evidencia-ci-46759584485/current-run-ci.json), [acta Narrador](../fase-4/evidencia-manual-retest-2026-12-01.json).
- **E — CI/CD:** [workflow](../../../.github/workflows/quality.yml) y [acta del candidato](CORTE-CANDIDATO-Y-RESULTADOS-2026-12-03.md).
- **F — Métricas y defectos:** [acta](CORTE-CANDIDATO-Y-RESULTADOS-2026-12-03.md), [registro de defectos](../../metrics/defect-register.json), [estabilidad](../../metrics/stability-baseline.json), [observación de release](../../metrics/release-observation.json).
- **G — Análisis estático:** [SonarQube](../fase-4/sonarqube-analysis-GitHub-Actions-13-1-a683a13-2026-12-01.json) y [plan de confiabilidad](../fase-4/PLAN-REMEDIACION-SONAR-RELIABILITY-2026-12-01.md).
- **H — Seguridad web:** [baseline ZAP](../fase-4/evidencia-zap-2026-12-01/zap-baseline-2026-12-01.html), [HTML GUI suplementario redactado](../fase-4/evidencia-zap-gui-2026-12-01/2026-12-01-ZAP-Report-.html), [alcance y hash](../fase-4/evidencia-zap-gui-2026-12-01/zap-gui-summary-2026-12-01.json), [plan](../fase-4/PLAN-REMEDIACION-SEGURIDAD-ZAP-2026-12-01.md).
- **I — Gestión de casos:** [sincronización TestLink 50/50](../fase-4/testlink-TC-F-026-sincronizacion-2026-12-01.json).
