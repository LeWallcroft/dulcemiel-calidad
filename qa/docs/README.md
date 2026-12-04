# Índice de informes de calidad

Este índice organiza los documentos del expediente sin duplicar resultados. Los archivos originales de cada ejecución se conservan por separado bajo `qa/artifacts/` y `qa/metrics/reports/<runId>/`.

## Fase 1 — diseño y ejecución de casos

- Registro vigente: `../../../../Informe/Registro_Casos_Prueba_Dulce_Miel_ACTUAL.xlsx` (carpeta Informe, hermana de `Desarrollo`).
- Procedimiento de ejecución: `../../../../Informe/GUIA_EJECUCION_PENDIENTES_FASE1.md`.
- Cierre y criterios de la fase: `../../../../Informe/CIERRE_FASE_1_CASOS_DE_PRUEBA.md`.
- Las versiones anteriores del Excel se conservan bajo `../../../../Informe/Historicos/Casos-de-prueba/`.

## Fase 2 — diagnóstico de fallos

- `CIERRE-FASE-2-DIAGNOSTICO-FALLOS-2026-11-13.md`: diferencia fallos de producto, prueba, datos y entorno, y enlaza evidencia reproducible.

## Fase 3 — métricas de calidad

- `FASE-3-METRICAS-OE1-OE7-2026-11-13.md`: esquema y línea base histórica de métricas.
- `ESQUEMA-METRICAS-CALIDAD.md`: definiciones, denominadores, reglas de clasificación y evidencia exigida.
- `fase-3/CI-BUILD-15-METRICAS-2026-11-13.md`: lectura detallada y trazada a OE del build 15; se conserva como evidencia histórica del candidato con correcciones.
- `fase-3/CI-BUILD-16-METRICAS-2026-11-13.md`: corte anterior, conservado como histórico para comparar la variación entre builds.
- `fase-3/CI-BUILD-17-METRICAS-2026-11-13.md`: corte actual; explica unidades, numeradores, denominadores, severidad, fallos, límites y vínculo con cada OE, incluidos los valores K6 de esta corrida.
- `fase-2/INVENTARIO-REQUISITOS-V1.0-2026-12-01.md`: inventario versionado de 9 HU, 34 CA, 9 RF y 6 RNF con casos relacionados y cambio WhatsApp separado.
- `fase-2/TRIAGE-SPOTBUGS-Y-PLAN-COBERTURA-2026-12-01.md`: clasificación contextual de hallazgos SpotBugs, evidencia JaCoCo/Karma y plan priorizado de mejora de ramas frente a la rúbrica.
- `INFORME-LINEA-BASE-METRICAS-2026-11-12.md` y los informes de builds anteriores: antecedentes históricos; no reemplazan un build actual.
- Los registros fuente están en `qa/metrics/` y sus copias por corrida en `qa/metrics/reports/<runId>/`.

## Fase 4 — informe final y matriz OE1–OE7

- El informe académico editable y sus versiones se conservan en `../../../../Informe/`.
- La matriz del build 17 está en `fase-4/MATRIZ-OE1-OE7-BUILD-17.md` y vincula cada resultado con su objetivo, fórmula, interpretación, evidencia y límite. La del build 16 se conserva como histórico.
- El HTML actual está en `fase-4/metricas-calidad-build-17.html` y el JSON fuente en `fase-4/quality-summary-build-17.json`; el build 16 queda como comparación histórica.
- La matriz se vincula con `qa/metrics/objective-map.json`; no se calcula un porcentaje global de OE si la rúbrica no define ponderaciones.
- El HTML y el JSON de cada build se generan juntos a partir del mismo resumen; ambos deben referir al mismo build, commit y entorno.

## Regla para interpretar resultados

Cada porcentaje debe mostrar numerador, denominador, unidad y corrida fuente. Toda cifra debe explicar qué representa, qué permite concluir y qué no demuestra. Un `N/A` explica la falta de base de medición; nunca equivale a cero. Un caso no aprobado no se convierte en defecto confirmado hasta que se clasifique y se deduplique con evidencia.

## Fase 4 — reconciliación y análisis de seguridad

- `fase-4/REPORTE-FASE-4-2026-12-01.md`: resultados actualizados de CI build 13-1, TestLink, SonarQube, ZAP, métricas, bloqueos y acciones para el cierre integral.
- `fase-4/inventario-valores-metricas-2026-12-01.json`: inventario auditable de ceros, nulos, campos vacíos y valores `NA` dentro de las fuentes delimitadas.
- `fase-4/evidencia-zap-2026-12-01/`: reporte HTML original y resumen JSON de OWASP ZAP 2.17.0 pasivo sobre QA; `fase-4/zap-baseline-2026-12-01.yaml` conserva el plan de ejecución.
- `fase-4/evidencia-zap-gui-2026-12-01/`: copia HTML ZAP con tres valores `X-Goog-Api-Key` redactados, recursos para visualizarlo y resumen con hashes de fuente/copia. Es suplementario: incluye orígenes Google junto con QA y no declara SHA/modo/configuración, por lo que no reemplaza ni se compara con el baseline acotado. El original no modificado sigue en la carpeta de entrega fuente; revisar restricciones de la clave antes de compartirlo.
- `fase-4/evidencia-ci-46759584485/`: resumen JSON/HTML y resultados originales asociados al run GitHub Actions [46759584485](https://github.com/LeWallcroft/dulcemiel-calidad/actions/runs/46759584485).
- La publicación API inicial de 49 casos y el estado final de TestLink se documentan en `fase-4/testlink-publication-report-GitHub-Actions-13-1-a683a13-2026-12-01.json` y `fase-4/testlink-TC-F-026-sincronizacion-2026-12-01.json`. `TC-F-026` quedó Final, asociado y Passed; el plan muestra 50/50 aprobados.
- El análisis SonarQube del candidato se registra en `fase-4/sonarqube-analysis-GitHub-Actions-13-1-a683a13-2026-12-01.json`; el token temporal fue revocado. Los detalles y límites de cobertura/seguridad se documentan en el informe.
- `fase-4/PLAN-REMEDIACION-SONAR-RELIABILITY-2026-12-01.md` documenta los seis hallazgos abiertos, su significado y criterios de remediación/cierre. La captura de la lista filtrada se mostró durante la revisión; no quedó almacenada en el repositorio.
- `fase-4/PLAN-REMEDIACION-SEGURIDAD-ZAP-2026-12-01.md` deja el plan de remediación ZAP priorizado, con roles sugeridos, estado y criterios para retest.
- **Fase 4 cerrada** para el criterio de rúbrica de análisis: hallazgos SonarQube/ZAP identificados, causas y alcance explicados, y mejoras propuestas con sustento en los reportes. El informe GUI nuevo queda analizado como evidencia suplementaria, no comparable por alcance mixto. La muestra controlada de estabilidad es 0/15 en tres corridas para su fingerprint delimitado; la tasa del build actual sigue no comparable. Defect leakage continúa bloqueado por falta de release y ventana de observación. Las correcciones quedan como recomendaciones de seguimiento, no como remediaciones ejecutadas.

## Fase 5 — informe final y entrega

- El alcance validado el 2026-12-02, la estructura académica, los enlaces a anexos, la política narrativa y las puertas de cierre están en `fase-5/ALCANCE-INFORME-FINAL-Y-VALIDACION-2026-12-02.md`. La aprobación de alcance no significa que el informe final ya esté redactado ni que se declare el cumplimiento global al 100%.
- El candidato técnico `a683a13` quedó congelado mediante el tag remoto `qa-final-candidate-2026-12-03` y el run CI 46759584485 aprobado. `fase-5/CORTE-CANDIDATO-Y-RESULTADOS-2026-12-03.md` documenta el corte, `fase-5/MATRIZ-OBJETIVOS-CASOS-CANDIDATO-A683A13.md` contiene 50 filas reconciliadas y `fase-5/INFORME-FINAL-CALIDAD-DULCE-MIEL-2026-12-03.md` sigue en auditoría editorial/de fuentes.
