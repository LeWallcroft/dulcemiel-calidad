# Fase 4 — Reconciliación de trazabilidad y análisis de calidad

**Proyecto:** Dulce Miel  
**Corte:** 2026-12-01  
**Rama documental:** `qa/phase2-coverage`  
**Candidato funcional:** `a5db5e2d5caf39865b4256dc74587bbe869060ab`  
**Alcance:** reconciliar las mediciones existentes; inventariar ceros y datos ausentes; ejecutar DAST pasivo en QA; revisar SonarQube, TestLink y trazabilidad. No cambia código del producto.

## Dictamen del corte

La Fase 4 queda **parcial con el trabajo técnico ejecutado y documentado**. SonarQube se conserva expresamente para el último paso, cuando la persona evaluadora abra la autenticación en el navegador. También falta una ejecución CI del candidato que contiene las nuevas pruebas de ramas y la publicación/verificación real en TestLink; ambas requieren esos accesos/ejecuciones para dejar evidencia final. La persona evaluadora confirmó que repitió `TC-NF-ACC-003` y `TC-NF-ACC-011` y que el resultado aprobado se mantuvo estable; el retest se atribuye al QA del candidato `a5db5e2`. El navegador fue Brave 1.100.59. No se conoce la versión de Narrador/Windows ni se adjuntaron transcripción o captura/audio, limitaciones preservadas explícitamente.

No se calcula `defect leakage`: no hay una liberación productiva, ventana posterior ni fuente de incidentes. Los campos nulos conservan ese estado; no se convierten en 0. El ZAP pasivo sí produjo un reporte verificable y alertas que requieren triage; no equivale a un pentest ni confirma por sí solo vulnerabilidades explotables. SonarQube no pudo analizar el proyecto porque la instancia local requiere autenticación y no se encontró una sesión/token autorizado; queda para el último paso, según lo solicitado.

## Reconciliación cuantitativa

| Indicador | Resultado verificable | Alcance y lectura |
|---|---:|---|
| Build 12 de GitHub Actions | 48/48 aprobados; 0 fallidos; tasa de aprobación 100% | IDs automatizados presentes en `current-run.json`; no incluye los dos casos manuales. Run `46596559575`, SHA `a5db5e2`. |
| Catálogo de casos del build 12 | 48/50 representados; cobertura de ejecución 96% | Los dos no representados son casos manuales; no confundir cobertura de ejecución con tasa de automatización. |
| Cobertura backend | 51,65% líneas; 31,42% ramas | JaCoCo, build 12, 250/484 líneas y 115/366 ramas. |
| Cobertura frontend | 70,95% líneas; 46,15% ramas | Karma/Istanbul, build 12, 105/148 líneas y 18/39 ramas. |
| Cobertura backend tras pruebas de ramas | 57,64% líneas; 40,16% ramas | Verificación local posterior: JaCoCo 0.8.13, 279/484 líneas y 147/366 ramas; 44 pruebas, 0 fallos/errores/omisiones. No atribuir al run de GitHub build 12. La nueva ejecución es local y su entorno/JDK difiere del runner. |
| Cambio de ramas backend frente a build 12 | +8,74 puntos porcentuales | Comparación orientativa: denominador de ramas 366 constante y JaCoCo 0.8.13; nueva corrida local, por lo que no sustituye una corrida CI reproducible del candidato. |
| Pruebas añadidas para ramas | 13/13 aprobadas | `AuthControllerBranchTest` (7) y `PromocionesControllerBranchTest` (6); suite backend completa también aprobada en la verificación local. |
| Estabilidad comparable | 0/15 inestables (0%) en 3 repeticiones; 0 retries | Fingerprint y entorno controlados según `stability-baseline.json`; solo representa esa muestra. El resumen del build 12 marca su propia métrica como no comparable y no se mezcla con esta medición posterior. |
| Defectos en corrida CI | 0 confirmados vinculados a fallos de los 48 IDs; 2 abiertos en el snapshot de esa corrida | El campo `triaged_confirmed_open_total=2` es histórico respecto al retest manual. El registro actual lista 14 cerrados (5 Alta, 9 Media) y ninguno abierto. No se edita el snapshot histórico. |
| Defect leakage | **Bloqueado / sin porcentaje** | Azure es QA/no productivo; sin versión liberada, ventana ni fuente de incidentes. |
| Ceros / nulos / vacíos | 93 ceros, 32 nulos, 48 vacíos, 0 valores textuales `NA` en el alcance auditado | El anexo JSON enumera cada ocurrencia por archivo y JSON Pointer. La guía semántica explica cada familia; ausencia de dato no significa cero. |

## Accesibilidad manual y correspondencia de versiones

La persona evaluadora confirma la repetición de ambos casos y que los resultados se mantuvieron aprobados. El acta [`despliegue-qa-a5db5e2.json`](../fase-2/evidencia-local-2026-12-01/despliegue-qa-a5db5e2.json) identifica el candidato y el QA HTTP 200. El nuevo registro manual conserva el resultado informado y sus límites:

- **Resultado comunicado:** aprobado para `TC-NF-ACC-003` y `TC-NF-ACC-011`.
- **Entorno reportado:** QA `http://127.0.0.1:4202/`, candidato `a5db5e2d5caf39865b4256dc74587bbe869060ab`, Brave 1.100.59 y Narrador de Windows (versión no disponible).
- **Estatus:** ambos aprobados en repetición manual reportada; `DEF-ACC-012` y `DEF-ACC-010` permanecen cerrados. El artefacto [`evidencia-manual-retest-2026-12-01.json`](evidencia-manual-retest-2026-12-01.json) documenta lo declarado; no se reconstruyen cantidad exacta de repeticiones, transcripción ni medios ausentes.
- La corrida antigua de TestLink `Narrador-manual-2026-12-01-pre-fix-sin-SHA` se conserva como pre-fix; el nuevo conjunto tiene un nombre/build separado para evitar sobrescribir historia.

## Seguridad dinámica — OWASP ZAP

Se ejecutó ZAP 2.17.0 contra `http://127.0.0.1:4202/` el 2026-12-01 a las 18:43 UTC. El spider encontró 41 URLs; el resumen del reporte registra 11 endpoints observados. El análisis fue pasivo, no autenticado y limitado al host de QA. No se ejecutó `activeScan`. El log reporta 1 error y 2 advertencias de ZAP, que deben revisarse antes de repetir una medición limpia.

El reporte lista 10 alertas: 1 alta, 4 medias, 3 bajas y 2 informativas. Entre ellas:

- Alerta alta de librería vulnerable: `@angular/core` 17.3.12 en `vendor.js`, asociada por ZAP a `CVE-2026-52725`, `CVE-2026-50557`, `CVE-2026-32635`, `CVE-2026-88057`, `CVE-2026-27970` y `CVE-2026-54267`.
- Medias: directivas/CSP, política cross-domain y falta de defensa anti-clickjacking.
- Bajas: encabezados `Server` y `X-Powered-By`, y falta de `X-Content-Type-Options`.
- Informativas: detección de aplicación web moderna y comentarios sospechosos.

**Triage estático:** la alerta de Angular queda `needs_review`: el artefacto servido y el lockfile contienen 17.3.12, pero la alerta agrupada no prueba que la aplicación satisfaga los prerrequisitos de explotación de cada CVE. Las señales de cabeceras/CORS también quedan `needs_review` para el producto: están observadas en el servidor frontend local de QA, pero no se estableció que ese servidor ni su configuración sean el despliegue productivo. No se marca ninguna alerta como defecto confirmado solo por el reporte. No hay `SECURITY.md` de política en la raíz del proyecto.

Fuentes primarias de referencia para triage: [advisories de Angular](https://github.com/angular/angular/security/advisories), [CVE-2026-32635](https://github.com/advisories/GHSA-g93w-mfhg-p222), [CVE-2026-50557](https://github.com/advisories/GHSA-f3m7-gqxr-g87x), [CVE-2026-52725](https://github.com/advisories/GHSA-692r-grfm-v8x7) y [CVE-2026-54267](https://github.com/advisories/GHSA-rgjc-h3x7-9mwg).

Artefactos: [`zap-baseline-2026-12-01.html`](evidencia-zap-2026-12-01/zap-baseline-2026-12-01.html), [`zap-baseline-2026-12-01.log`](zap-baseline-2026-12-01.log) y [`zap-baseline-2026-12-01.yaml`](zap-baseline-2026-12-01.yaml). La API RNF02 (6 casos aprobados en CI) sigue siendo prueba funcional de autorización y no sustituye DAST.

## Análisis estático con SonarQube

La instancia local responde como SonarQube `26.11.0.134175`, pero `/api/authentication/validate` devuelve `valid=false`. No se encontró `SONAR_TOKEN` en el entorno, ni etapa Sonar en el `Jenkinsfile`, ni resultado previo para este candidato en el servidor. El análisis queda **bloqueado por autenticación**, no en cero y no aprobado. Para ejecutar se necesita un token de análisis autorizado ya configurado en Jenkins o entregado mediante el mecanismo aprobado; no se creó ni se expuso ningún secreto.

El scanner local 8.0.1 está instalado, pero sin token válido no se puede asociar el candidato, Quality Gate, reglas, bugs, vulnerabilidades, code smells, duplicación ni cobertura importada. Los resultados de JaCoCo y Karma anteriores se conservan como cobertura independiente y válida para build 12.

## TestLink y trazabilidad

- El mapa tiene 50 IDs y `testcaseid` internos confirmados. En 48 registros `testcaseexternalid` está vacío; los dos con external ID son `TC-F-001` (`DM-1`, interno 4) y `TC-F-026` (`DM-50`, interno 238). Es una brecha de metadatos externos, pero no bloquea el simulacro del publicador, que usa los IDs internos existentes.
- `TC-F-026` continúa en Draft. No se promueve a Final: la etapa de revisión del criterio fuente no está acreditada en TestLink.
- La corrida histórica build 12 reporta publicación omitida y `publication_report_file=null`; el valor correcto es “no publicado”, no cero resultados.
- La simulación actual del publicador pasó: **50 casos en mapa, 50 registrados, 0 pendientes; 50 aprobados, 0 no aprobados**. Se archivó el conjunto en [`testlink-results-a5db5e2-2026-12-01.json`](testlink-results-a5db5e2-2026-12-01.json) y el resultado reproducible del simulacro en [`testlink-dry-run-2026-12-01.json`](testlink-dry-run-2026-12-01.json). No se envió a TestLink: `TESTLINK_URL` y `TESTLINK_DEVKEY` no están configurados en este entorno. Publicación real y verificación de `DM-50` Draft siguen pendientes de sesión/credenciales autorizadas; el build pre-fix no se sobrescribe y la sesión visible de TestLink aún estaba seleccionada en ese build al verificarla.

## Inventario de valores sin dato

El anexo [`inventario-valores-metricas-2026-12-01.json`](inventario-valores-metricas-2026-12-01.json) registra todas las ocurrencias `0`, `null`, `NA` y cadena vacía encontradas en los JSON del alcance: métricas versionadas, resumen y resultados del build 12 y mapa TestLink. Sus interpretaciones son:

- `0` en fallos, bloqueos, omitidos, defectos confirmados vinculados al build, retries, inestabilidad de la muestra, errores K6 o hallazgos nuevos: conteo medido igual a cero para esa métrica y ese alcance; no representa calidad global ni leakage.
- `null` en release/leakage: cálculo bloqueado sin liberación y observación productiva. En `flaky_tests` del build 12: fingerprint no comparable; usar la línea base aparte solo para su muestra. En `publication_report_file`: publicación omitida. En `first_observed_on`: fecha histórica no registrada. En `cwe`: CWE no asignado al patrón. En `note`: campo narrativo opcional vacío.
- Cadena vacía en external IDs: 48 campos de TestLink sin external ID, aunque existe ID interno. Registrar como metadato pendiente; la simulación valida la publicación con IDs internos. La sesión real también debe confirmar que el contenido/caso de `DM-50` ya está listo para salir de Draft.
- No se encontraron valores textuales `NA` en las fuentes incluidas. Fuera del alcance enumerado no se afirma que no existan vacíos.

## Mejoras técnicas priorizadas

1. Con sesión autorizada de TestLink, publicar el build nuevo en modo real y verificar los resultados; revisar los external IDs vacíos y el estado Draft de `DM-50` sin sobrescribir el build pre-fix.
2. Conservar como evidencia manual el retest reportado para ACC-003/ACC-011; completar versión de Narrador/Windows y una transcripción/captura si después se dispone de esos datos, sin invalidar los aprobados actuales.
3. Revisar la versión Angular 17.3.12 con advisories oficiales y compatibilidad del proyecto; identificar qué CVE aplica a la configuración antes de fijar una actualización. Luego regenerar, escanear dependencias y repetir CI.
4. Revisar configuración real de cabeceras y CORS del despliegue, distinguiendo servidor QA y Azure; aplicar CSP, `frame-ancestors`, `X-Content-Type-Options` y CORS mínimo donde corresponda, y retestar.
5. Habilitar SonarQube con token existente y acceso limitado; analizar el mismo SHA, importar reportes JaCoCo/Karma coincidentes, guardar reglas/perfil y Quality Gate.
6. Cobertura de ramas backend mejorada con pruebas focalizadas: build 12 31,42% → medición local posterior 40,16% (+8,74 pp; 147/366 ramas, 44/44 pruebas backend aprobadas). Ejecutar el mismo candidato en CI para fijar la evidencia reproducible; la cobertura frontend build 12 (46,15%) no cambió en esta medición.
7. Repetir DAST pasivo tras corregir configuración y revisar los 3 avisos del scanner; añadir análisis autenticado solo después de definir una cuenta sintética y un alcance seguro. No enviar ZAP activo a producción.
8. Mantener leakage bloqueado hasta release real y ventana de observación con registro de incidencias confirmadas.

## Estado de salida

**Fase 4: trabajo técnico completado con tres verificaciones externas pendientes.** Se completaron inventario de valores faltantes, retest manual reportado, simulación TestLink para 50/50 casos, escaneo pasivo ZAP con triage inicial y pruebas de ramas con suite backend verde. La publicación real TestLink aún espera sesión autorizada; 48 external IDs vacíos son una brecha de metadatos y no impiden el simulacro. ZAP conserva alertas `needs_review`, que no se clasifican como vulnerabilidades confirmadas. La publicación real TestLink requiere habilitar credenciales/sesión, CI debe ejecutar el candidato de pruebas nuevo, y SonarQube se ejecutará como último punto cuando la persona evaluadora habilite su autenticación en el navegador. Defect leakage sigue bloqueado y sin porcentaje hasta una liberación productiva; no se computa como cero. Por estas limitaciones, no se afirma cumplimiento global del 100%.
