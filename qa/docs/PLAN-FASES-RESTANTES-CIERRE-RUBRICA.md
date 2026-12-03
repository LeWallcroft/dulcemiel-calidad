# Plan de fases restantes para concluir la rúbrica de calidad

**Proyecto:** Dulce Miel
**Actualizado:** 2026-12-01
**Rama de trabajo:** `qa/phase2-coverage`
**Propósito:** recuperar en un solo documento el orden de trabajo, pendientes y puertas de salida desde el estado actual hasta la entrega final. Este plan no cambia resultados históricos ni convierte campos sin evidencia en cero.

## Estado actual y decisión de corte

- **Fase 0 — Entorno, alcance y baseline:** realizada como base de trabajo. Se conserva GitHub Actions como pipeline actual y Docker/QA para ejecuciones; Jenkins es evidencia complementaria si se usa, no se agrega como requisito paralelo. SonarQube y el escaneo dinámico se incorporan como análisis sobre el entorno existente, no como migración del pipeline ni reemplazo de las pruebas.
- **Fase 1 — Inventario y preparación de pruebas:** cerrada como preparación; se versionó el inventario de requisitos y la matriz de casos. Las brechas de trazabilidad que aparecieron después siguen en fase 4 de este plan.
- **Fase 2 — Ejecución y diagnóstico:** cerrada administrativamente como baseline. La matriz reporta 48/50 aprobados y 2/50 fallidos (96%). No representa aceptación completa ni 100% de rúbrica.
- **Candidato de remediación:** `a5db5e2d5caf39865b4256dc74587bbe869060ab`; GitHub Actions run `46596559575` (build 12) aprobó sus suites automatizadas. La persona evaluadora reportó aprobados los dos retests manuales después del despliegue QA de ese candidato.
- **Defectos de accesibilidad:** `DEF-ACC-012` / `TC-NF-ACC-003` y `DEF-ACC-010` / `TC-NF-ACC-011`, severidad Alta al abrir, se registran cerrados tras la aceptación manual reportada y la corroboración CI. No se adjuntaron versiones exactas ni evidencia sensorial; se conserva como limitación auditable.
- **Defect leakage:** bloqueado y sin porcentaje porque no hay release productivo ni ventana de observación con fuente de incidentes.

## Fases restantes

### Fase 3 — Remediación y aceptación manual de accesibilidad

**Objetivo:** resolver los dos defectos confirmados y validar el comportamiento real con teclado y Narrador sobre el mismo SHA que pasa CI.

1. **Reproducir y fijar el entorno de prueba.** Abrir QA local `http://127.0.0.1:4202/`; anotar SHA desplegado, navegador y versión, Windows/Narrador y versión, cuenta/datos sintéticos usados. Limpiar o preparar estado reproducible.
2. **Ejecutar `TC-NF-ACC-003` (login).** Probar credenciales inválidas y válidas; con teclado verificar foco, error accesible y anuncio del resultado de autenticación. Guardar resultado por escenario, texto anunciado, foco y evidencia.
3. **Ejecutar `TC-NF-ACC-011` (seguimiento).** Navegar únicamente con teclado desde la página hasta la lista, entrar al pedido y recorrer su detalle. Registrar si Tab alcanza tabla/datos, posición del foco, anuncio del Narrador y retorno.
4. **Si falla cualquiera, diagnosticar y corregir.** Mantener el defecto abierto; añadir/regresar pruebas automáticas para la causa y probar sin ocultar el fallo cambiando el criterio.
5. **Ejecutar el pipeline completo** en el commit candidato; archivar run y artefactos, comprobar que CI y prueba manual corresponden al mismo SHA.
6. **Repetir ambos casos manuales** sobre el SHA aprobado por CI. Registrar fecha, resultado, versiones y capturas/notas de audio o transcripción permitida.
7. **Actualizar matriz y registro de defectos.** Cerrar un defecto solo si su caso pasa con evidencia manual y automatizada coherente; en caso contrario registrar el resultado fallido y la siguiente acción.

**Puerta de salida:** ambos casos manuales aprobados según la persona evaluadora en el candidato QA que pasa CI; resultados y defectos reconciliados. Se conservan como limitación los metadatos de versión y la evidencia sensorial que no se adjuntaron; no se rellenan con valores supuestos ni se usan para revertir el resultado informado.

**Estado:** cerrada. La persona evaluadora confirmó que repitió ambos casos y que la aprobación se mantuvo estable en QA del candidato `a5db5e2`; navegador Brave 1.100.59. La versión de Narrador/Windows, cantidad exacta de repeticiones y evidencia sensorial no están disponibles y quedan documentadas como limitaciones, no como resultados inventados. El acta está en [`FASE-3-REGISTRO-ACC-003-ACC-011-2026-12-01.md`](fase-2/FASE-3-REGISTRO-ACC-003-ACC-011-2026-12-01.md).

**Dependencia:** resuelta para la aceptación de esos dos casos según retest reportado. El cumplimiento global de la rúbrica continúa condicionado a las brechas de fases posteriores.

### Fase 4 — Trazabilidad, catálogo y reconciliación de métricas

**Objetivo:** hacer coincidir requisitos fuente, casos, TestLink, ejecución y cifras del informe.

**Estado:** iniciada el 2026-12-01 con la validación criterio por criterio de la rúbrica en [`VALIDACION-AVANCE-RUBRICA-2026-12-01.md`](VALIDACION-AVANCE-RUBRICA-2026-12-01.md). Esta validación confirma brechas, no un porcentaje global de cumplimiento.

1. Cambio CHG-WA-001 formalizado mediante adenda funcional versionada, que preserva la numeración CA01–CA34.
2. Libro actualizado y versionado en copia v1.1 para incluir `TC-F-026` y v1.2 para reconciliar también las aprobaciones manuales de ACC-003/ACC-011; ambas tienen 50 casos, el original de 49 se conserva intacto.
3. Correspondencia de `TC-NF-ACC-003` y `TC-NF-ACC-011` confirmada por ID interno de TestLink (117 y 152). Sus campos `testcaseexternalid` siguen vacíos como brecha de metadatos. Mantener el build QA 8 como registro pre-fix y usar un build distinto para resultados actuales.
4. Revisar inventario de requisitos v1.0 y relación requisito↔casos con las fuentes aprobadas. Calcular cobertura solo usando denominador canónico versionado y requisito realmente verificado; el vínculo diseñado no significa aceptación aprobada.
5. Reconciliar para un mismo run los resultados por ID, suites, defectos únicos, severidad, intentos/retries y artefactos. Separar fallas de pruebas de defectos confirmados y no duplicar integración dentro del total de unitarias.
6. Completar un inventario de valores `0`, `null`, `NA`, bloqueado y vacío: para cada campo guardar valor, definición, fuente, cálculo/denominador, motivo, responsable/etapa y criterio para desbloquear. Cero requiere evidencia de cero real; ausencia de dato no es cero.
7. **Muestra controlada completada para 15 IDs:** tres ejecuciones comparables, mismo fingerprint aplicación/prueba y entorno, 0 cambios de estado y 0 retries (0/15 flaky observado). Esta medición sí es válida para la muestra y fingerprint fijados en `qa/metrics/stability-baseline.json`; no se transfiere al build 13-1, que no coincide con el fingerprint y conserva la tasa del candidato como no comparable. Recalcular la muestra solo si cambia el fingerprint; no representa todo el catálogo.
8. Mantener defect leakage como “bloqueado/sin porcentaje” hasta contar con release productivo identificable, fecha/commit, ventana posterior y registro verificable de defectos pre y posliberación.
9. Aplicar el plan de cobertura de ramas en `fase-2/TRIAGE-SPOTBUGS-Y-PLAN-COBERTURA-2026-12-01.md`: escoger ramas críticas, agregar pruebas justificadas y comparar baseline/candidato con herramienta y alcance equivalentes. La rúbrica pide análisis; no fijar 100% ni presentar la mejora interna de +5 pp como umbral oficial.
10. Ejecutar **SonarQube** sobre el mismo commit candidato, incluyendo backend y frontend si la configuración lo permite. Registrar servicio/servidor, versión del scanner, perfiles/reglas, commit, Quality Gate, bugs, vulnerabilidades, code smells, duplicación y cobertura importada. La cobertura JaCoCo/Karma debe corresponder al mismo SHA; SonarQube no sustituye esos reportes ni el triage de severidad. No reutilizar la acción de demostración sin validar destino y credenciales reales.
11. Ejecutar **OWASP ZAP Baseline** (o el escáner web de seguridad definido en clase) contra el entorno QA, acotado al host del proyecto y con análisis pasivo como primera pasada. Registrar versión/configuración, rutas alcanzadas, alertas con riesgo, evidencias y triage de falsos positivos. No escanear producción ni realizar pruebas activas destructivas; una pasada pasiva no equivale a pentest. El baseline acotado está archivado. El reporte GUI complementario `evidencia-zap-gui-2026-12-01/` se analizó y conservó, pero incluye orígenes externos y carece de SHA/modo/configuración; queda como evidencia suplementaria, no como sustituto ni retest comparable.
12. Mantener separadas las pruebas de autorización API RNF02 ya incluidas en CI (6 casos en el reporte del build 12): son pruebas de seguridad funcionales y no sustituyen DAST. Revisar también `npm audit`, triando advisory, dependencia directa/transitiva y exposición; una alerta de dependencia no se convierte automáticamente en defecto confirmado.
13. Reejecutar CI después de los cambios y conservar JaCoCo/Karma, SonarQube, SpotBugs/TypeScript, resultados de seguridad API/ZAP, Newman, Behave, Playwright, axe, compatibilidad y K6 asociados al mismo build/commit.

**Puerta de salida:** trazabilidad consistente y auditable; estados y métricas reconciliados con sus fuentes; SonarQube y seguridad dinámica ejecutados o marcados bloqueados con motivo y evidencia requerida; ningún `0/NA/null/vacío` sin explicación; limitaciones (leakage, estabilidad o cobertura) declaradas en vez de maquilladas.

**Estado de cierre (actualizado 2026-12-02):** fase 4 cerrada para el criterio de rúbrica de análisis: resultados SonarQube/ZAP identificados, causas y alcance explicados, y mejoras propuestas con sustento en los reportes. TestLink está reconciliado en 50/50; `TC-F-026` quedó Final, asociado y aprobado con evidencia del run CI 46759584485. SonarQube confirmó seis issues abiertos de confiabilidad. ZAP cuenta con baseline pasivo acotado y un reporte GUI adicional analizado con límites. La muestra controlada de estabilidad mide 0/15 casos inestables en tres ejecuciones del fingerprint documentado; el candidato del build 13-1 no es comparable con esa muestra. Defect leakage sigue bloqueado/sin porcentaje por ausencia de release productivo. Las correcciones Sonar/ZAP quedan como seguimiento recomendado, no como requisito de salida de esta fase. Ver [`REPORTE-FASE-4-2026-12-01.md`](fase-4/REPORTE-FASE-4-2026-12-01.md) y [`validación de alcance de fase 5`](fase-5/ALCANCE-INFORME-FINAL-Y-VALIDACION-2026-12-02.md).

### Fase 5 — Informe final, auditoría de rúbrica y entrega

**Objetivo:** demostrar con evidencia qué objetivos cumplen, cuáles siguen parciales y qué límites permanecen.

1. Congelar commit/versión candidata, ambiente, fecha y configuración; ejecutar una última corrida completa de GitHub Actions y conservar URL/run ID y artefactos.
2. Actualizar la matriz integral con esperado/obtenido, estado, evidencia enlazada y resultado por caso; dejar manuales y automatizados diferenciados.
3. Construir tabla de trazabilidad **objetivo (OE1–OE7) → requisito/HU/CA → caso → ejecución/run → defecto → evidencia → dictamen**. Usar la numeración oficial vigente de la rúbrica.
4. Reportar por denominador explícito: aprobación/fallos/omitidos, cobertura de ejecución del catálogo, cobertura de código por módulo, automatización, defectos únicos y severidad, análisis estático, estabilidad y resultados no funcionales.
5. Incluir evidencias reproducibles: links de CI, JSON/JUnit/XML/HTML, cobertura, registros TestLink, capturas y actas manuales. Identificar fecha, versión y SHA en cada resultado.
6. Analizar causas y riesgos abiertos; priorizar mejoras sustentadas en pruebas y métricas. No promediar métricas con unidades distintas ni calcular porcentaje global de un OE si la rúbrica no especifica ponderación/fórmula.
7. Documentar defect leakage como no medible hasta liberación productiva cuando aplique; explicitar este límite y el evento que permitirá medirlo.
8. Realizar revisión final de completitud documental, consistencia de números y links; marcar cada criterio como cumplido, parcial, no cumplido o bloqueado con justificación verificable.
9. Entregar informe y anexos versionados en el repositorio y vincularlos al PR/commit final.

**Puerta de salida:** informe reproducible y coherente con las fuentes; cada afirmación porcentual tiene denominador y evidencia; los objetivos parciales/bloqueados están identificados claramente. El proyecto solo se declara al 100% si cada criterio obligatorio de la rúbrica tiene evidencia suficiente y aprobada.

**Estado (2026-12-03):** cierre documental del corte realizado. El alcance se validó el 2026-12-02 en [`ALCANCE-INFORME-FINAL-Y-VALIDACION-2026-12-02.md`](fase-5/ALCANCE-INFORME-FINAL-Y-VALIDACION-2026-12-02.md). El candidato `a683a13` quedó congelado con tag publicado y CI verificado en [`CORTE-CANDIDATO-Y-RESULTADOS-2026-12-03.md`](fase-5/CORTE-CANDIDATO-Y-RESULTADOS-2026-12-03.md). La matriz de 50 casos, el [informe final](fase-5/INFORME-FINAL-CALIDAD-DULCE-MIEL-2026-12-03.md) y sus versiones DOCX/Excel están en `fase-5/entregables/`; se auditaron fuentes, enlaces, denominadores y procedencia de repositorios. El cierre documental no convierte en aprobado el 100 % de la rúbrica: *defect leakage* carece de release productivo, la estabilidad del candidato carece de muestra comparable y SonarQube/ZAP conservan hallazgos sin remediación verificada.

## Orden de ejecución recomendado

1. Congelar y registrar el commit, entorno y configuración que serán el candidato de entrega; comprobar si hubo cambios después del último run CI.
2. Actualizar la matriz integral y auditar trazabilidad OE1–OE7 → requisitos/HU/CA → casos → ejecución/CI/TestLink → defectos → evidencias.
3. Consolidar métricas verificables por denominador y fuente; mantener estabilidad como no comparable y defect leakage bloqueado/sin porcentaje hasta tener una liberación productiva y ventana de observación.
4. Vincular los reportes y artefactos ya producidos: CI, cobertura, funcionales/no funcionales, TestLink 50/50, SonarQube, ZAP y aceptación manual; explicitar sus alcances y límites.
5. Documentar defectos abiertos, severidad, causas, riesgos y mejoras propuestas; diferenciar recomendaciones de remediaciones ejecutadas y verificadas.
6. Auditar consistencia de cifras, SHA, fechas, enlaces, matriz, informe y anexos; clasificar cada criterio de rúbrica como cumplido, parcial o bloqueado con evidencia.
7. Versionar y entregar el informe final y sus anexos; declarar 100% solo si todos los criterios obligatorios tienen evidencia suficiente. Si la rúbrica requiere una métrica hoy bloqueada, mantenerla así y explicitar su condición de medición.

Las recomendaciones de remediación Sonar/ZAP pueden permanecer como riesgos abiertos en el informe de fase 5 si se declaran, justifican y priorizan; su implementación y retest son trabajo técnico posterior, salvo que el dictamen de la rúbrica o la revisión final determine un criterio de aprobación que los haga obligatorios.

## Fuentes de estado

- [Cierre y transición de fase 2](fase-2/CIERRE-Y-TRANSICION-A-REMEDIACION-2026-12-01.md)
- [Matriz integral de 50 casos](fase-2/MATRIZ-INTEGRAL-50-CASOS-2026-11-30.md)
- [Procedimiento de pruebas con Narrador](fase-2/PROCEDIMIENTO-NARRADOR.md)
- [Registro de Fase 3 para ACC-003 y ACC-011](fase-2/FASE-3-REGISTRO-ACC-003-ACC-011-2026-12-01.md)
- [Validación de avance contra la rúbrica](VALIDACION-AVANCE-RUBRICA-2026-12-01.md)
- [Inventario de requisitos v1.0](fase-2/INVENTARIO-REQUISITOS-V1.0-2026-12-01.md)
- [Triage SpotBugs y plan de cobertura](fase-2/TRIAGE-SPOTBUGS-Y-PLAN-COBERTURA-2026-12-01.md)
- [Informe de cierre de rúbrica de fase 2](fase-2/INFORME-CIERRE-RUBRICA-2026-11-30.md)
