# Fase 5 — Alcance validado del informe final

**Proyecto:** Dulce Miel — aseguramiento y evaluación de calidad  
**Validación del alcance:** 2026-12-02  
**Estado:** aprobado como estructura de elaboración; la redacción y auditoría final todavía están pendientes.

## Dictamen de alcance

La estructura propuesta es adecuada para organizar la entrega académica y hacer verificable la relación objetivo → requisito → prueba → resultado → evidencia. Se conserva el orden solicitado por clase. La sección **Resultados** incluirá un resumen breve por objetivo con hipervínculos a anexos; las tablas extensas, matrices y capturas permanecerán en los anexos y se citarán desde el cuerpo. La bibliografía no se usará como sustituto de la evidencia de ejecución: documentará la justificación técnica de la metodología y las herramientas.

La narración describirá lo que efectivamente se planificó, configuró, ejecutó, observó y registró en este equipo/proyecto. Se redactará en pasado y en forma impersonal o académica. No se introducirán fórmulas hipotéticas como “en una situación real se aplicaría”, ni se presentará una actividad pendiente como realizada. Las limitaciones conocidas se explicarán con su condición de desbloqueo.

La entrega **no podrá declarar cumplimiento global del 100%** mientras queden criterios sin evidencia suficiente. En particular, *defect leakage* permanece bloqueado/sin porcentaje por ausencia de release productivo y ventana de observación. La muestra de estabilidad 0/15 es válida solo para los 15 IDs, fingerprint, runner y entorno de sus tres ejecuciones controladas; el build 13-1 mantiene su propia tasa como no comparable. Estos estados no se rellenarán con cero.

## Estructura del informe final

1. **Carátula:** institución/curso, proyecto, autores, docente, fecha y versión/corte.
2. **Índice:** paginado y con hipervínculos internos. La entrada **Resultados** deberá enlazar su capítulo y sus anexos relacionados.
3. **Introducción:** problema, contexto, alcance, ambiente evaluado y límites de la evaluación.
4. **Objetivos:** objetivo general y específicos, transcritos desde la fuente aprobada y sin cambiar su numeración ni criterio.
5. **Metodología:** proceso realmente seguido, fases, criterios de selección, alcance de pruebas, entorno/datos sintéticos, fijación de SHA, ejecución CI, triage, reconciliación de resultados y reglas para valores cero/NA/null/vacíos. Incluir diagrama o tabla de fases si reduce texto, con enlace al plan versionado.
6. **Herramientas:** inventario funcional y técnico por herramienta: nombre/versión comprobada, propósito, motivo de selección, uso preciso y ubicación dentro del stack/pipeline, evidencia de que se usó, limitación y fuente que justifica su uso. Distinguir herramienta del producto bajo prueba, framework, motor/base de datos, automatización, CI/CD, análisis y gestión de casos.
7. **Resultados (hipervínculos):** síntesis relacionada con OE1–OE7; cada fila debe identificar denominador, resultado, interpretación, limitación y enlace al anexo verificable. Evitar reproducir capturas o tablas extensas dentro del capítulo.
8. **Conclusiones:** qué calidad quedó demostrada, con qué evidencia y hasta dónde puede generalizarse; estado por objetivo (cumplido, parcial, no cumplido o bloqueado), sin promedios inventados.
9. **Recomendaciones:** priorizadas por severidad/riesgo, causa, acción técnica, responsable funcional sugerido y criterio de verificación. Diferenciar propuesta de implementación ya verificada.
10. **Bibliografía:** referencias en un estilo consistente, citado desde el texto. Incluir documentación primaria de versiones/herramientas y literatura académica o técnica reconocida que fundamente las decisiones de metodología/calidad.
11. **Anexos:** artefactos completos y evidencia indexada, con ID, fecha, SHA/run, entorno y fuente. Redactar un índice de anexos y enlazar cada anexo desde Resultados.

## Trazabilidad exigida

La matriz del informe relacionará al menos:

`OE1–OE7 → HU/RF/RNF/CA → caso de prueba → precondición/datos/pasos → esperado/obtenido → estado → run/fecha/SHA → defecto/severidad (si aplica) → evidencia/anexo → conclusión del objetivo`.

La matriz canónica de 50 casos conserva el detalle operativo de identificadores, requisitos, precondiciones, datos, pasos, resultados y evidencias. El informe principal puede mostrar una síntesis por objetivo y tipos de prueba, pero cada afirmación debe apuntar a la fila o al artefacto concreto del anexo. Resultados manuales, automatizados, históricos y del candidato final deben distinguirse claramente.

## Política para resultados, tablas e imágenes

- El cuerpo presenta conclusiones y pocas tablas resumidas, no una colección de capturas.
- Cada tabla/figura que respalde una conclusión lleva número, título, origen y referencia al anexo fuente.
- Las capturas se reservan para evidenciar interacción/resultado visual; archivos JSON, JUnit/XML, HTML, logs y reportes se enlazan como artefactos originales cuando aportan mejor verificabilidad.
- El anexo debe conservar los archivos auxiliares de un HTML (estilos/recursos relativos) y el hash del archivo principal cuando se recibió externamente.
- Una evidencia de una ejecución no se atribuye a otra versión, SHA, navegador o fecha.
- La ausencia de evidencia se registra como brecha; no se dibuja ni se infiere una captura.

## Inventario de herramientas que deberá justificarse

El levantamiento final debe confirmar nombre y versión desde los archivos de configuración/run, y vincular cada herramienta con prueba y evidencia real. La tabla es una guía de cobertura, no autoriza a afirmar uso si el artefacto no lo demuestra.

| Capa/uso | Herramientas a verificar contra el repositorio y artefactos | Evidencia típica a citar | Justificación que debe quedar sustentada |
|---|---|---|---|
| Framework y aplicación | Angular (frontend), Spring Boot/Java (backend), SQL Server | `frontend/package.json`, `backend/pom.xml`, configuración QA | Correspondencia con las funciones del producto, APIs/componentes y persistencia sometidos a calidad. |
| Entorno reproducible | Docker y Docker Compose | `compose.qa.yaml`, `compose.jenkins.qa.yaml`, logs y manifiestos de CI | Aislamiento, repetibilidad y control de servicios/datos de QA. |
| Control de versión/CI | Git y GitHub Actions como pipeline de referencia; Jenkins como ejecución complementaria documentada | `.github/workflows/`, `Jenkinsfile`, enlaces y artefactos de run | Integración continua, ejecución automática, trazabilidad de SHA y publicación de artefactos. No presentar dos pipelines como uno ni duplicar métricas. |
| Pruebas unitarias Java/cobertura | JUnit, Maven Surefire y JaCoCo | `pom.xml`, JUnit XML, reporte JaCoCo | Aislamiento de unidades y medición estructural por líneas/ramas/métodos. |
| Análisis estático Java/TypeScript | SpotBugs y compilador TypeScript | configuración Maven/CI, baseline/reportes | Detección y triage de patrones estáticos; distinguir severidad del analizador de severidad de defectos del producto. |
| Pruebas unitarias frontend | Jasmine, Karma/Istanbul | `package.json`, configuración Karma, cobertura, JUnit | Pruebas de componentes/servicios y cobertura frontend en su propio denominador. |
| Integración API y autorización | Newman/Postman collection y suite API de seguridad | colección/entorno sin secretos, JSON/JUnit, job CI | Aserciones reproducibles de contratos, respuestas, autenticación y autorización. |
| Aceptación/interfaz | Behave y Selenium; Playwright | features, runners, resultados JUnit/JSON, capturas | Recorridos de usuario y criterios de aceptación automatizables. Explicar cuándo se usó cada runner y evitar contar dos veces el mismo ID. |
| Accesibilidad | axe-core y Narrador/teclado (ejecución manual informada) | resumen/violations y acta/capturas de `TC-NF-ACC-003/011` | Combinar chequeos automáticos con validación manual de interacción/lectura asistiva; declarar límites de metadatos sensoriales faltantes. |
| Rendimiento/carga/estrés | k6 | scripts, perfiles, summary JSON, umbrales y run CI | Medir rendimiento en QA con perfiles y umbrales definidos; no inferir capacidad productiva. |
| Gestión de pruebas | TestLink | plan, builds, estado 50/50, reporte `TC-F-026` | Mantener catálogo, versiones, ejecuciones y resultados con trazabilidad al caso y build. |
| Calidad estática | SonarQube Community Build | JSON del análisis, captura/reportes, log del scanner | Identificar issues y explicar cobertura/precisión y funciones no cubiertas por la edición usada. |
| Seguridad web | OWASP ZAP 2.17.0 | baseline acotado, HTML suplementario, resumen JSON, plan/triage | Evaluación pasiva QA y análisis de alertas con alcance explícito; no confundir con pentest ni con el HTML suplementario de alcance mixto. |

Para cada fila, la **bibliografía** llevará una fuente oficial primaria (documentación de la versión o del fabricante) para sostener qué hace la herramienta y cómo se configura. Además se añadirá literatura académica/técnica sobre las decisiones de calidad que correspondan (pirámide/estrategia de pruebas, cobertura y sus límites, automatización/CI, pruebas de rendimiento, accesibilidad y análisis dinámico). Las citas deben respaldar la decisión y no atribuir a una fuente un resultado medido en el proyecto. La versión consultada y fecha de consulta quedarán registradas.

## Anexos propuestos

- **A.** Objetivos, requisitos y matriz integral de 50 casos.
- **B.** Pruebas unitarias e integración API, contratos, JUnit/Newman y cobertura por componente.
- **C.** Aceptación y funcionales (Behave/Selenium/Playwright) con resultados por ID y evidencia.
- **D.** No funcionales: accesibilidad automática/manual, compatibilidad y perfiles K6.
- **E.** CI/CD: workflow GitHub Actions como ejecución de referencia y evidencia complementaria Jenkins, con artefactos/run IDs.
- **F.** Métricas: cobertura, aprobación, defectos y severidad, automatización, estabilidad con fingerprint y *defect leakage* bloqueado.
- **G.** SonarQube y SpotBugs: reportes, triage y propuestas de mejora.
- **H.** ZAP: baseline original, informe GUI suplementario claramente delimitado, resumen/hash y plan de remediación.
- **I.** Procedimientos/actas de pruebas manuales y evidencia TestLink.
- **J.** Bibliografía técnica y académica, enlazada con las decisiones citadas.

Los IDs/letras definitivos podrán ajustarse al índice del documento final, preservando la trazabilidad. El reporte HTML ZAP GUI debe incluir sus CSS/recursos junto al HTML y mostrar en la nota del anexo el alcance mixto, para que no se interpreten resultados externos como alertas del producto.

## Puertas para cerrar fase 5

1. Verificar los objetivos aprobados, los requisitos fuente y la numeración vigente.
2. Congelar SHA, fecha, entorno y configuración del candidato de entrega antes de invocar una corrida final; comprobar que la corrida corresponde realmente a ese SHA. No reutilizar runs de otra versión como si fueran finales.
3. Construir la matriz OE1–OE7/requisitos/casos/resultados/anexos sin filas sin origen ni datos inventados.
4. Reconciliar de nuevo el número de casos, ejecuciones, fallos, defectos únicos, severidades, cobertura, automatización y estabilidad con fuentes canónicas.
5. Mantener *defect leakage* como bloqueado/sin porcentaje hasta una liberación productiva y una ventana de observación verificable. No declarar que el porcentaje actual equivale a cero.
6. Verificar los hipervínculos del índice y del capítulo de resultados; todos deben abrir evidencia versionada y conservarse en los anexos.
7. Consultar y citar documentación primaria y literatura académica/técnica; comprobar que cada referencia justifica una elección concreta y que cada afirmación de calidad tiene fuente de proyecto.
8. Revisar redacción en pasado, estructura completa, nombres/versiones, fechas, SHA, denominadores, capturas/tablas y límites; clasificar criterios como cumplido, parcial, no cumplido o bloqueado.
9. Entregar el informe y anexos versionados. El dictamen global será 100% solo si todos los criterios obligatorios tienen evidencia suficiente; de otro modo se informará el estado real por criterio.
