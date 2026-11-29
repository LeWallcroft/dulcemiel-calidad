# Validación de la nueva rúbrica del proyecto Dulce Miel

**Fecha de revisión:** 28 de noviembre de 2026
**Base evaluada:** GitHub Actions build 17, ejecución `43420828985`, commit de integración `3deb86ee89cd083c2a25b46dce7e07632a55f574`
**Entorno:** QA aislado en Docker; no producción.

## Dictamen

El paquete contiene evidencia amplia y trazable de pruebas, automatización, métricas y documentación. Sin embargo, **la evidencia disponible no permite declarar que se cumple el 100% de la nueva rúbrica ni que se alcanzó el 100% de los objetivos**. El build de referencia falló por casos funcionales y de accesibilidad; solo 36 de los 49 casos del catálogo tuvieron resultado en esa ejecución; no se presenta una suite de seguridad independiente con resultados verificables; y algunas métricas (leakage y flaky rate de la versión evaluada) no pueden calcularse con la evidencia actual. Este dictamen distingue el trabajo documentado de los criterios que aún requieren demostración.

La fuente cuantitativa principal es el resumen JSON y el informe del build 17. La matriz de trazabilidad OE1–OE7 ya reconoce las limitaciones de denominadores y evita equiparar cobertura de código, pass rate y cumplimiento de objetivos. Esta revisión no vuelve a ejecutar las suites ni altera resultados históricos.

## Validación por criterio de la rúbrica

| Criterio | Estado | Evidencia disponible | Brecha para declarar cumplimiento |
|---|---|---|---|
| Pruebas unitarias | **Parcial, resultados aprobados** | Maven/Surefire 26/26; Angular/Karma 8/8. | La cobertura Java de ramas es 104/362 (28,73%); los porcentajes de aprobación de las pruebas no implican cobertura total ni cumplimiento del objetivo al 100%. |
| Integración API | **Parcial, aserciones aprobadas** | Newman: 33/33 aserciones en 32 solicitudes. También existen pruebas de integración Maven con SQL Server/Testcontainers (7 métodos). | El reporte no separa un inventario completo de escenarios API por requisito y no demuestra seguridad como suite independiente. |
| Aceptación y funcionales | **No aprobado en el build de referencia** | Behave/Selenium 9/10; casos automatizados trazables: 31/36 aprobados. Playwright: 5/8. | Falló `TC-NF-INT-002`; fallaron `TC-NF-ACC-004`, `008`, `009` y `014`. Trece de los 49 IDs no recibieron resultado en esta corrida. |
| No funcionales: rendimiento, carga y estrés | **Aprobado dentro del alcance medido** | K6: 6/6 perfiles y 30/30 umbrales aprobados en QA. | Evidencia válida para perfiles, umbrales y entorno ejecutados; no prueba capacidad de producción ni otros patrones. |
| No funcionales: seguridad | **Sin evidencia suficiente** | Newman cubre API y el informe menciona seguridad como indicador de OE5. | No se encontró en el workflow, artefactos ni resumen una suite de seguridad separada, sus casos, resultados, herramienta y hallazgos. El resultado de pruebas API funcionales no debe presentarse como prueba de seguridad. |
| Matriz completa de casos | **Parcial; existe catálogo trazable** | Catálogo vigente de 49 IDs: `Informe/Registro_Casos_Prueba_Dulce_Miel_ACTUAL.xlsx`; mapa de IDs y resultados por caso. | La rúbrica exige que cada fila muestre ID, requisito, precondiciones, datos, pasos, esperado, obtenido y evidencia. El build permite validar estado y trazabilidad, pero no prueba por sí solo que todos los campos de las 49 filas estén completos y coherentes. Hacer auditoría campo por campo y actualizar obtenido/evidencia solo para casos ejecutados. |
| Automatización y CI/CD | **Cumple parcialmente; tasa supera umbral** | 36 automatizados de 47 aplicables = **76,60%** (meta ≥75%); workflow `.github/workflows/quality.yml`, `Jenkinsfile`, ejecución y artefactos de GitHub Actions. | El build 17 está en estado `failure`; por ello el pipeline funciona como detección/generación de evidencia, pero no como gate verde. Este build demuestra GitHub Actions; no equivale a una ejecución Jenkins actual. |
| Cobertura y aprobación | **Medido, con brechas** | JaCoCo Java: líneas 235/469 (50,11%), ramas 104/362 (28,73%). Angular: líneas 69/94 (73,40%), ramas 14/25 (56%). Pass rate de IDs únicos: 31/36 = **86,11%**. | Mantener denominadores por componente y unidad. No promediar ramas/líneas o métodos de suite en una única cifra sin fórmula aprobada. |
| Defectos y severidad | **Parcial, evidencia triada** | 4 defectos confirmados vinculados a la corrida: 3 Media y 1 Alta; tasa 11,11 defectos por 100 casos ejecutados. El caso de recarga sigue con causa raíz pendiente. | No contar todos los fallos de suites como defectos. Aclarar fecha/versión de detección allí donde el registro histórico indica `unknown`. |
| Defect leakage | **No calculable todavía** | Fórmula y motivo de N/A documentados. | Falta versión liberada, periodo de observación e incidencias posteriores vinculadas. N/A no significa cero. |
| Pruebas inestables | **No calculable para el commit de referencia** | Baseline histórica controlada: 0/8 casos inestables en 3 ejecuciones del commit `39bbd975c3bd9781d01a8754402373d0e90ee981`. | El fingerprint no coincide con build 17. Repetir casos con commit, runner, navegador, datos y configuración constantes para estimar la métrica de la versión actual. |
| Análisis, causas y mejoras | **Parcialmente cubierto** | Reportes distinguen fallos, defectos confirmados, límites de medición y recomendaciones para elevar cobertura. | Resolver los defectos abiertos, investigar `TC-NF-INT-002`, completar los casos sin resultado y presentar una nueva corrida integrada después de las correcciones. |
| Informe y evidencias | **Estructura amplia; cierre pendiente** | Informe build 17, matriz OE1–OE7, HTML/JSON de métricas, colección Postman, casos Gherkin, workflows, registro de defectos y evidencia de herramientas. | Consolidar el anexo de esta validación con el informe final, verificar la matriz Excel fila por fila y adjuntar/exportar artefactos accesibles de la corrida citada. El directorio de artefactos de build 17 no está incluido en este checkout; el JSON conserva referencias a los artefactos del run. |

## Métricas observadas del build 17

| Métrica | Resultado | Lectura correcta |
|---|---:|---|
| Casos del catálogo | 49 | IDs en el catálogo vigente. |
| IDs con resultado automatizado en esta corrida | 36/49 (73,47%) | Cobertura de ejecución del catálogo, no cobertura de código ni tasa de automatización. |
| Pass rate por ID único | 31/36 (86,11%) | Cinco IDs no aprobaron; los 13 IDs sin resultado se excluyen. |
| Tasa de automatización | 36/47 (76,60%) | Supera el mínimo de 75% por 1,60 puntos porcentuales. Dos casos exclusivamente manuales se excluyen del denominador; 11 automatizables siguen como brecha. |
| Defectos confirmados vinculados | 4; 3 Media, 1 Alta | El quinto caso fallido está pendiente de confirmar causa raíz. |
| K6 | 6/6 perfiles; 30/30 umbrales | Humo, baseline, moderado, estrés, pico y sostenido en QA aislado. |
| Defect leakage | N/A | Sin release y periodo posliberación observados. |
| Flaky rate del commit evaluado | N/A | La línea base histórica pertenece a otro fingerprint. |
| Resultado del pipeline | **FAILURE** | Las pruebas fallidas quedan visibles y el reporte se genera; no es una aprobación del producto. |

### Interpretación de ceros y campos sin dato

Los ceros del JSON del build 17 no son todos equivalentes. Los errores K6 en 0%, los hallazgos TypeScript en 0 y los hallazgos nuevos de SpotBugs en 0 son resultados medidos dentro de sus herramientas y alcance. También son conteos observados los fallos/omitidos/bloqueados en suites aprobadas. No deben extrapolarse más allá de esas corridas y baselines.

En cambio, `defect_leakage.rate_pct` es `null`: **leakage no medido; no es 0%**. `flaky_tests.rate_pct`, `cases_repeated` y `cases_flaky` para el commit actual también son `null`, con estado `not_comparable`; el 0% histórico corresponde a 8 IDs en otro commit, repetidos en tres corridas, por lo que no cierra la métrica actual. `testlink.publication_report_file` es `null` porque la publicación quedó `skipped`. Los `note: null` son notas opcionales ausentes y no borran los estados de suite.

El campo `counts_not_in_denominator.no_status: 0` no significa que los 49 casos se ejecutaron: el mismo resumen indica 13 IDs del catálogo no representados en esta corrida. Esos casos siguen pendientes de ejecución o justificación.

Para calcular leakage, registrar versión/release, periodo cerrado, total de defectos confirmados preliberación y posliberación, IDs de incidencias y política de deduplicación. Solo se acepta una tasa numérica cuando el denominador sea mayor que cero. Un 0% exige numerador cero verificado por una fuente de incidencias completa para esa versión y ventana; un valor faltante, N/A o denominador cero mantiene el criterio abierto.

## Trazabilidad de objetivos

La matriz `fase-4/MATRIZ-OE1-OE7-BUILD-17.md` relaciona evidencia y límites por OE. Para este dictamen, OE6 es el único donde la meta numérica puede compararse directamente: la tasa de automatización de 76,60% supera 75%. No se afirma 100% de OE1–OE5 porque faltan resultados completos o hay fallos abiertos; tampoco se inventa un porcentaje global de OE7, ya que la rúbrica no especifica ponderaciones. En particular, 49 casos no equivale a 100% de requisitos cubiertos y 31 aprobados no equivale a 100% de aceptación.

## Acciones para cerrar las brechas

1. Corregir y volver a ejecutar `TC-NF-ACC-004`, `TC-NF-ACC-008`, `TC-NF-ACC-009` y `TC-NF-ACC-014`; conservar evidencia antes/después y actualizar el estado de cada defecto.
2. Diagnosticar `TC-NF-INT-002` capturando solicitudes/respuestas del navegador, consola, almacenamiento de sesión y carga tras recarga; clasificar causa y repetir el caso.
3. Ejecutar los 13 IDs sin resultado en build 17, o documentar individualmente por qué no aplican/bloquean y la evidencia alternativa.
4. Agregar una suite explícita de seguridad con alcance, herramienta, casos (autenticación/autorización, validación de entradas y dependencias), umbrales, resultados y artefactos vinculados a IDs. No atribuir seguridad a las 33 aserciones Newman sin revisar su contenido.
5. Auditar las 49 filas de la matriz contra los siete campos requeridos y contra los requisitos fuente. Incorporar identificadores de requisito consistentes y resultados obtenidos/evidencia por ejecución.
6. Elevar la cobertura de ramas del backend con pruebas de validaciones y caminos alternos; conservar líneas y ramas separadas para Java y Angular.
7. Ejecutar el pipeline tras las correcciones y buscar un resultado final verde. Mantener artefactos de unidad, API, interfaz, no funcionales, seguridad y reportes de cobertura.
8. Para leakage y flaky rate, definir respectivamente release/ventana de observación e protocolo de repeticiones controladas antes de publicar una cifra.

## Conclusión

El proyecto demuestra una base madura de aseguramiento de calidad: catálogo de casos, pruebas unitarias e integración, API, interfaz, rendimiento, accesibilidad, análisis estático, automatización superior al umbral de OE6 y reportes vinculados al pipeline. La calidad alcanzada es **parcial y medible**, no aprobación integral: el build de referencia es rojo, quedan defectos abiertos y casos sin resultado, y falta evidencia específica de seguridad. Para afirmar que el producto final satisface la nueva rúbrica se requiere atender las acciones anteriores y repetir la validación sobre una versión identificada y un pipeline aprobado.

## Fuentes internas

- [Informe de métricas del build 17](fase-3/CI-BUILD-17-METRICAS-2026-11-13.md)
- [Matriz de trazabilidad OE1–OE7, build 17](fase-4/MATRIZ-OE1-OE7-BUILD-17.md)
- [Resumen estructurado de calidad, build 17](fase-4/quality-summary-build-17.json)
- [Informe visual de métricas, build 17](fase-4/metricas-calidad-build-17.html)
- [Workflow GitHub Actions](../../.github/workflows/quality.yml)
- [Pipeline Jenkins](../../Jenkinsfile)
- [Registro de defectos](../metrics/defect-register.json)
- [Clasificación de automatización](../metrics/automation-classification.json)
- Matriz operativa: `Informe/Registro_Casos_Prueba_Dulce_Miel_ACTUAL.xlsx` en el paquete de entrega.
