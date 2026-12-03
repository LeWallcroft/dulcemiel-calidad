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
**Estado del informe:** corte académico consolidado; los límites de medición y riesgos abiertos se declaran de forma expresa.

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
| OE2 | 50 casos con campos operativos y resultados reconciliados. | Estructura y revisión editorial cubiertas; [matriz B](MATRIZ-OBJETIVOS-CASOS-CANDIDATO-A683A13.md). |
| OE3 | 44/44 backend, 10/10 frontend; 33/33 aserciones API. JaCoCo 57,64 % líneas y 40,16 % ramas; Karma 70,95 % líneas y 46,15 % ramas. | Pruebas/cobertura verificadas; evidencia del ciclo TDD no acreditada solo por nombre de clase; [métricas C](CORTE-CANDIDATO-Y-RESULTADOS-2026-12-03.md). |
| OE4 | 48/48 IDs automatizados aprobados; 10/10 escenarios Behave; TestLink 50/50 tras reconciliar el caso 026. | Catálogo ejecutado aprobado; [run D](https://github.com/LeWallcroft/dulcemiel-calidad/actions/runs/46759584485) y [TestLink I](../fase-4/testlink-TC-F-026-sincronizacion-2026-12-01.json). |
| OE5 | 9/9 rutas axe; 2/2 casos manuales aprobados según acta; 6/6 perfiles k6 y 6/6 autorización API. Sonar/ZAP mantienen hallazgos con plan. | Parcial para calidad no funcional integral; [acta D](../fase-4/evidencia-manual-retest-2026-12-01.json), [seguridad H](../fase-4/PLAN-REMEDIACION-SEGURIDAD-ZAP-2026-12-01.md). |
| OE6 | 48/48 casos aplicables automatizados; workflow, despliegue QA efímero y Quality Gate aprobaron. | Meta de automatización ≥75 % superada; [CI E](https://github.com/LeWallcroft/dulcemiel-calidad/actions/runs/46759584485). El workflow de publicación Azure no forma parte de este run. |
| OE7 | Se registraron cobertura, aprobación, defectos, severidad, automatización, muestra de estabilidad y análisis. Leakage sigue bloqueado; estabilidad del build no comparable. | Parcial/bloqueado por métrica; [registro F](CORTE-CANDIDATO-Y-RESULTADOS-2026-12-03.md). No se calculó porcentaje global sin fórmula de ponderación. |

Los 14 defectos históricos están verificados como cerrados (5 Alta, 9 Media). La corrida del candidato tuvo cero defectos confirmados vinculados a sus casos automatizados fallidos porque no hubo casos fallidos en ese conjunto. Son poblaciones distintas. La muestra controlada de estabilidad registró 0/15 casos inestables en tres repeticiones; no representa la tasa del build `a683a13`. El *defect leakage* permanece sin valor numérico porque no existe liberación productiva y registro de incidentes posliberación.

SonarQube aprobó su Quality Gate y dejó seis issues de confiabilidad media abiertos; la cobertura global mostrada por Sonar no incluye la cobertura frontend Karma del cuadro anterior. El baseline ZAP acotado a QA registró 1 alerta alta, 4 medias, 3 bajas y 2 informativas. El informe GUI suplementario incluyó hosts Google; sus 15 registros se separaron en 12 de QA y 3 externos y no se usaron como tendencia del baseline. Los planes distinguen severidad del scanner, aplicabilidad y criterio de corrección.

### Lectura técnica y comprensible de los indicadores

| Dato observado | Significado técnico | Lectura para quien usa el sistema |
| --- | --- | --- |
| 48/48 casos automatizados, 100 % de aprobación en ese conjunto | Cada ID ejecutable del catálogo tuvo resultado aprobado en el run 46759584485; el denominador no son las 33 aserciones Newman ni las 54 pruebas unitarias. | Las funciones incluidas en esas pruebas respondieron como se esperaba en ese entorno y versión. No se probaron todas las situaciones posibles. |
| 48/50, 96 % del catálogo con resultado CI | Los dos casos restantes requieren Narrador humano; 48/48 = 100 % de automatización de los casos clasificados automatizables. | Casi todo el catálogo se verifica automáticamente; dos experiencias de voz se comprobaron aparte. |
| 50/50 TestLink | Es la suma de 48 resultados CI vinculados por ID y dos retests manuales comunicados. `TC-F-026` se publicó posteriormente; el paso de publicación del run fue omitido. | El plan tiene resultado para cada caso, con una fuente clara y sin simular 50 ejecuciones automáticas. |
| 44/44 backend y 10/10 frontend | Son pruebas del runner; pueden cubrir varias condiciones de un mismo caso o una condición compartida. | La batería de componentes aprobó, pero no equivale a 54 funcionalidades distintas. |
| 33/33 aserciones en 32 solicitudes API | Una solicitud puede tener más de una comprobación; la tasa de aserciones aprobadas fue 100 % en esa colección. | Los datos y códigos de respuesta comprobados por la colección fueron los esperados. |
| 10/10 Behave, 15/15 Playwright, 9/9 rutas axe, 6/6 controles de autorización | Unidades distintas: escenarios, pruebas de navegador, páginas y controles de acceso. No se suman para crear un porcentaje global. | Los recorridos, páginas y reglas de acceso seleccionados aprobaron las comprobaciones configuradas. |
| 6/6 perfiles k6 y 5/5 umbrales por perfil | Cada perfil de humo, base, carga, estrés, pico y sostenida cumplió sus cinco umbrales definidos para QA. | El sistema soportó esas cargas de prueba; el resultado no predice capacidad productiva. |
| JaCoCo 279/484 líneas = 57,64 % y 147/366 ramas = 40,16 % | Quedaron sin ejecución 205 líneas y 219 ramas instrumentadas del backend. | Las pruebas alcanzan algo más de la mitad de las líneas Java y menos de la mitad de sus decisiones; hay rutas por probar. |
| Karma 105/148 líneas = 70,95 % y 18/39 ramas = 46,15 % | Quedaron sin ejecución 43 líneas y 21 ramas instrumentadas del frontend. | La interfaz tiene buena base de pruebas, con decisiones alternativas todavía poco ejercitadas. |
| SonarQube 50,1 % de cobertura global y 86,1 % en código nuevo; 484 líneas cubribles totales y 20 nuevas | `coverage` en Sonar combina líneas ejecutadas y condiciones evaluadas; no es 50,1 % de 484 líneas. La cifra importada tiene alcance backend y no incorpora `lcov.info` de Karma. Los dos porcentajes tienen poblaciones distintas. El Quality Gate pasó aunque persistieron 6 issues Medium. [Definición de Sonar](https://docs.sonarsource.com/sonarqube-community-build/user-guide/code-metrics/metrics-definition). | El aprobado indica que se cumplieron las reglas configuradas para código nuevo; no significa que desaparecieron todos los problemas ni que todo el sistema tiene 50,1 % de cobertura. |
| 14 defectos históricos cerrados: 5 Alta y 9 Media | El registro conserva fallos confirmados y retests; severidad mide impacto, no frecuencia. El run actual tuvo 0 fallos entre 48 IDs y, por ese criterio, 0 defectos nuevos confirmados ligados a fallos de esos IDs. | Se corrigieron problemas previos. Los ceros del run no garantizan ausencia de errores en funciones no observadas. |
| Estabilidad 0/15 casos inestables en 3 repeticiones | La muestra mantuvo fingerprint `ca22a...` y aplicación `a5db...`; el candidato `a683...` tiene otro fingerprint de pruebas. Su tasa comparable es **sin valor**, no 0 %. | Esos quince casos fueron estables en esa muestra; todavía no hay una medición repetida atribuible al candidato final. |
| *Defect leakage*: sin porcentaje | Requiere defectos confirmados antes y después de una liberación, versión, fecha, ventana y fuente de incidentes. No existe liberación productiva con usuarios naturales. | No se puede afirmar que «no se escaparon errores»: la etapa que permite medirlos aún no ocurrió. |

El percentil 95 (*p95*) indica que el 95 % de las mediciones de la operación seleccionada se completaron en ese tiempo o menos; el 5 % restante pudo tardar más. Los seis perfiles de [k6 del run](../fase-4/evidencia-ci-46759584485/quality-summary.json) usaron datos QA y dos solicitudes por iteración. La tabla conserva carga máxima, volumen y respuesta de página para que la aprobación de umbrales no se interprete como una capacidad de producción.

| Perfil | Carga y volumen | p95 de página | Resultado e interpretación |
| --- | --- | --- | --- |
| Humo | 1 usuario virtual; 30 s; 60 solicitudes | 3,42 ms | 5/5 umbrales; latencia de respuesta con carga mínima. |
| Base | 3 usuarios virtuales; 121 s; 720 solicitudes | 3,76 ms | 5/5; referencia de baja concurrencia. |
| Moderada | 8 usuarios virtuales; 180 s; 2.864 solicitudes | 3,66 ms | 5/5; el incremento de concurrencia no elevó el p95 en esta muestra. |
| Estrés progresivo | 600 usuarios virtuales; 241 s; 119.160 solicitudes | 24,59 ms | 5/5; el p95 creció frente a la base, sin cruzar el límite configurado. |
| Pico | 1.000 usuarios virtuales; 51 s; 63.912 solicitudes | 533,70 ms | 5/5; fue la latencia p95 más alta, 141,9 veces la base; aun bajo 3.000 ms. |
| Sostenida | 100 usuarios virtuales; 600 s; 119.400 solicitudes | 5,90 ms | 5/5; midió diez minutos de carga continua en el entorno QA. |

En conjunto hubo 306.116 solicitudes de esos seis perfiles y el reporte registró 0,0 % de errores de solicitud en cada uno y 100 % de checks configurados. Esos ceros son observados para solicitudes del escenario, no garantía de ausencia de fallos en rutas o datos no ejercitados. Los p95 corresponden a la métrica de página que el script definió, no al tiempo completo de una compra humana; la diferencia de duración y concurrencia entre perfiles impide tratarlos como una curva controlada de capacidad. El pico de 533,70 ms significa que, bajo ese patrón breve de QA, 95 de cada 100 mediciones de página terminaron dentro de aproximadamente medio segundo.

### Evolución y defectos históricos conservados

El informe de noviembre registró 49 casos, 36 ejecutados en el build 17, 31 aprobados, 5 fallidos y 13 sin resultado. La tasa de aprobación de ese corte fue 31/36 = 86,11 % entre ejecutados; 13/49 = 26,53 % estaban pendientes de ejecutar. Los cinco fallos no se borran por la aprobación posterior: identificaron problemas del carrito (acumulación de stock y cantidad cero), error 500 al crear un producto sin imagen, recarga del catálogo tras autenticación y accesibilidad. El [informe fuente](entregables/historico/Informe_Final_ENTREGA_2026-11-13.docx) permanece como registro histórico; el [registro de 14 defectos](../../metrics/defect-register.json) conserva ID, severidad, caso, causa/observación y evidencia de cierre. La evolución entre builds refleja cambios de producto, casos y cobertura; las tasas de noviembre y diciembre no se promedian.

Los dos fallos manuales `TC-NF-ACC-003` y `TC-NF-ACC-011` también permanecen en el historial. En el primero Narrador reconocía etiquetas y teclas, pero omitía el error y el resultado del acceso. En el segundo Tab se detenía en la barra superior y no alcanzaba la tabla/detalle. El retest informado aprobó ambos en Brave 1.100.59, y las regresiones de foco/DOM pasaron en CI. La versión de Narrador y la transcripción literal no constan. La conclusión de aprobación manual se atribuye a la persona evaluadora; no se presenta como una grabación o medición instrumental inexistente.

### SonarQube y procedencia de repositorios

El repositorio `HeyKanX/dulcemiel-web` es el origen histórico del código y de la entrega anterior. `LeWallcroft/dulcemiel-calidad` es el remoto personal usado para publicar la rama, fijar el tag del candidato y ejecutar el run auditable 46759584485 sin depender de permisos del repositorio original. El código evaluado se identifica por SHA, no por el nombre del propietario. Un tercer repositorio, [`LeWallcroft/calidad-sonarqube`](https://github.com/LeWallcroft/calidad-sonarqube), se creó para demostrar SonarQube en clase: su [workflow](https://github.com/LeWallcroft/calidad-sonarqube/blob/main/.github/workflows/sonarqube.yml) usa runner Windows autohospedado y el [run de demostración 44770983246](https://github.com/LeWallcroft/calidad-sonarqube/actions/runs/44770983246) terminó `success` el 2026-11-20 sobre el SHA `1bdaf2dba031255e9ac353ef8d60e973eca16af7`. En ese repositorio existen, por nombre, la variable `SONAR_HOST_URL` y el secreto `SONAR_TOKEN`; sus valores no se consultaron ni se transfirieron. Esa corrida no prueba el candidato `a683a13` ni integra su pipeline de calidad. La lista local de SonarQube contiene cuatro proyectos: `Dulce Miel` (`Dulce-Miel`, candidato), `Calidad SonarQube - Dulce Miel Demo` (`calidad-sonarqube`, demostración de clase), `Aula Nova` (ajeno) y `prueba` (sin análisis). Los issues de proyectos distintos no se suman.

El proyecto `Dulce Miel` muestra la versión `GitHub-Actions-13-1-a683a13`, Quality Gate aprobado, 6 issues abiertos Medium de confiabilidad (45 minutos de esfuerzo estimado por Sonar), 0 issues de seguridad, 0 de mantenibilidad, 0 hotspots y 0,0 % de duplicación sobre 5.572 líneas. Los cinco issues TypeScript son promesas de navegación sin gestionar en los guards, `auth.service` y detalles de producto/pedido; pueden dejar rechazos sin tratamiento o una transición incoherente. El issue Java es una regex de `SecurityConfig.java:40` con posible retroceso superlineal; la entrada observada viene de configuración y no se demostró explotación remota. Su plan propone `UrlTree`/gestión explícita de promesas y un recorte lineal de barras, con pruebas y nuevo análisis del mismo SHA. La pantalla muestra el último issue de pedido en línea 74; el plan anterior citó 71 y debe usarse la ubicación del análisis nuevo al corregirlo. [Detalle y criterios de cierre](../fase-4/PLAN-REMEDIACION-SONAR-RELIABILITY-2026-12-01.md).

La etiqueta `GitHub-Actions-13-1-a683a13` identifica el run de referencia, pero el escaneo archivado se ejecutó contra la instancia SonarQube local después de CI; el [workflow de calidad](../../../.github/workflows/quality.yml) de ese run no incluyó Sonar. Se preparó un [workflow Sonar independiente y manual](../../../.github/workflows/sonarqube.yml) que exige el SHA y run de calidad idénticos, descarga JaCoCo y falla si faltan configuración o conectividad. En `LeWallcroft/dulcemiel-calidad` no había secretos ni variables Sonar configurados al corte y no hay runner autohospedado. El remoto `HeyKanX/dulcemiel-web` tampoco registra variables Sonar; su único secreto visible por nombre corresponde al despliegue Azure. Los valores secretos no se consultaron. `localhost:9000` en un runner hospedado por GitHub apunta a ese runner, no al equipo QA. Por ello **el workflow Sonar no se ejecutó ni se cuenta como CI aprobado**; requiere un servidor alcanzable desde el runner y credenciales guardadas como secreto/variable. El CI funcional de pruebas ya está verificado por separado. [Parámetros del scanner](https://docs.sonarsource.com/sonarqube-community-build/analyzing-source-code/analysis-parameters/parameters-not-settable-in-ui).

### OWASP ZAP y significado de las alertas

El baseline ZAP 2.17.0 observó 41 URLs y 11 endpoints resumidos mediante spider limitado y escaneo pasivo sin autenticación; registró 1 error y 2 advertencias del propio scanner. Sus 10 **categorías de alerta** se reparten en 1 alta (10 %), 4 medias (40 %), 3 bajas (30 %) y 2 informativas (20 %). Estos porcentajes describen categorías del reporte, no probabilidad de ataque ni tasa de defectos. La alta agrupa seis CVE asociados a Angular 17.3.12 y queda `needs_review`: la versión está en el lockfile, pero no se demostró una ruta explotable en esta aplicación. Las medias señalan CSP ausente/incompleta, protección anti-frame ausente y CORS `*` en recursos públicos de la SPA; esta última observación no demuestra exposición de la API. Las bajas describen banners de Express/nginx y `nosniff` inconsistente. Las informativas identifican tecnología y un comentario de runtime sin secreto verificado. [Triage por alerta y plan](../fase-4/PLAN-REMEDIACION-SEGURIDAD-ZAP-2026-12-01.md).

El HTML GUI generado el 1 de diciembre a las 23:41:41 contiene 15 registros de riesgo: 12 del host QA (80 %) y 3 de un host Google externo (20 %); el segundo host Google no tiene alertas. La cifra mayor no demuestra deterioro: el alcance contiene hosts ajenos y no documenta SHA, modo ni configuración equivalentes. HSTS de Google y sus alertas quedan fuera del producto. La copia enlazada en el anexo oculta tres valores de `X-Goog-Api-Key`; el original aportado se conserva en su ruta local. Ni el baseline ni el HTML prueban rutas autenticadas, API directa o Azure productivo. Las correcciones del plan permanecen propuestas, sin retest de remediación verificada.

### Dictamen frente a la rúbrica

La matriz tiene 50/50 IDs con requisito, precondición, datos, pasos, esperado, obtenido y evidencia; CI/CD y herramientas de automatización son verificables. OE1, OE2, OE4 y OE6 cuentan con cumplimiento trazable para el alcance evaluado. OE3 conserva la limitación de evidencia histórica del ciclo TDD; OE5 tiene riesgos Sonar/ZAP y alcance dinámico delimitado; OE7 conserva *defect leakage* sin valor y estabilidad no comparable del candidato. Por tanto, la rúbrica está documentada y evaluada en todos sus apartados, pero no se afirma 100 % de calidad ni 100 % de objetivos demostrados donde faltan las precondiciones de medición o la remediación verificada.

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
- ISO/IEC. [ISO/IEC 25010:2023, modelo de calidad del producto](https://www.iso.org/standard/78176.html). Norma publicada en noviembre de 2023; se utiliza como marco de atributos, no como certificación del proyecto.
- SonarSource. [Parámetros de análisis y variables de entorno](https://docs.sonarsource.com/sonarqube-community-build/analyzing-source-code/analysis-parameters/parameters-not-settable-in-ui). Documentación oficial para `SONAR_TOKEN` y `SONAR_HOST_URL`.
- SonarSource. [Definición de métricas de cobertura](https://docs.sonarsource.com/sonarqube-community-build/user-guide/code-metrics/metrics-definition). Fórmulas oficiales de cobertura combinada, de líneas y de condiciones.
- W3C. [WCAG 2.2, recomendación del 5 de octubre de 2023](https://www.w3.org/TR/2023/REC-WCAG22-20231005/). Referencia normativa de accesibilidad aplicada a los casos.
- Basili, V. R. y Selby, R. W. (1987). [Comparing the Effectiveness of Software Testing Strategies](https://www.cs.umd.edu/users/basili/publications/journals/J34.pdf). *IEEE Transactions on Software Engineering*, SE-13(12), 1278–1296. DOI: 10.1109/TSE.1987.232881. Estudio experimental de técnicas funcionales y estructurales.
- Wang, Y., Mäntylä, M., Liu, Z. y Markkula, J. (2022). [Test Automation Maturity Improves Product Quality: Quantitative Study of Open Source Projects Using Continuous Integration](https://arxiv.org/abs/2202.04068). arXiv:2202.04068. Estudio de 37 proyectos Java de código abierto; su asociación observacional no se interpreta como prueba causal para Dulce Miel.

La tabla de Herramientas enlaza la documentación primaria adicional. Las fuentes académicas citadas apoyan el método; los resultados numéricos del proyecto proceden de los anexos de ejecución. El informe original de noviembre conserva sus referencias históricas y permanece anexado para auditoría de la evolución; una referencia que no sostiene directamente una afirmación de este corte no se usa para atribuirle un resultado.

## Anexos

- **A — Requisitos:** [inventario HU/CA/RF/RNF](../fase-2/INVENTARIO-REQUISITOS-V1.0-2026-12-01.md) y [adenda WhatsApp](../fase-2/ANEXO-FUNCIONAL-CHG-WA-001-V1.0-2026-12-01.md).
- **B — Matriz completa:** [50 casos con pasos, esperado, obtenido, defecto y evidencia](MATRIZ-OBJETIVOS-CASOS-CANDIDATO-A683A13.md) y [Excel final v1.3](entregables/Registro_Casos_Prueba_Dulce_Miel_FINAL_v1.3_2026-12-03.xlsx). El Excel conserva las columnas de estado/evidencia anterior y añade siete columnas del corte.
- **C — Pruebas y cobertura:** [resumen JSON CI](../fase-4/evidencia-ci-46759584485/quality-summary.json), [plan de ramas](../fase-2/TRIAGE-SPOTBUGS-Y-PLAN-COBERTURA-2026-12-01.md).
- **D — Funcionales, aceptación y no funcionales:** [run completo](https://github.com/LeWallcroft/dulcemiel-calidad/actions/runs/46759584485), [resultados por ID](../fase-4/evidencia-ci-46759584485/current-run-ci.json), [acta Narrador](../fase-4/evidencia-manual-retest-2026-12-01.json).
- **E — CI/CD:** [workflow](../../../.github/workflows/quality.yml) y [acta del candidato](CORTE-CANDIDATO-Y-RESULTADOS-2026-12-03.md).
- **F — Métricas y defectos:** [acta](CORTE-CANDIDATO-Y-RESULTADOS-2026-12-03.md), [registro de defectos](../../metrics/defect-register.json), [estabilidad](../../metrics/stability-baseline.json), [observación de release](../../metrics/release-observation.json).
- **G — Análisis estático:** [SonarQube local](../fase-4/sonarqube-analysis-GitHub-Actions-13-1-a683a13-2026-12-01.json), [plan de confiabilidad](../fase-4/PLAN-REMEDIACION-SONAR-RELIABILITY-2026-12-01.md) y [workflow GitHub preparado, no ejecutado](../../../.github/workflows/sonarqube.yml).
- **H — Seguridad web:** [baseline ZAP](../fase-4/evidencia-zap-2026-12-01/zap-baseline-2026-12-01.html), [HTML GUI suplementario redactado](../fase-4/evidencia-zap-gui-2026-12-01/2026-12-01-ZAP-Report-.html), [alcance y hash](../fase-4/evidencia-zap-gui-2026-12-01/zap-gui-summary-2026-12-01.json), [plan](../fase-4/PLAN-REMEDIACION-SEGURIDAD-ZAP-2026-12-01.md).
- **I — Gestión de casos:** [sincronización TestLink 50/50](../fase-4/testlink-TC-F-026-sincronizacion-2026-12-01.json).
- **J — Evolución documental:** [informe académico anterior de noviembre](entregables/historico/Informe_Final_ENTREGA_2026-11-13.docx) y [versión DOCX del corte final](entregables/Informe_Final_Calidad_Dulce_Miel_2026-12-03.docx). Se conservan los fallos y cifras de ambos cortes con su fecha.
