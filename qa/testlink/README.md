# Publicación de resultados a TestLink

El publicador envía resultados por XML-RPC únicamente cuando se ejecuta con `--publish`. Sin esa opción valida el resumen y el mapa de casos sin contactar al servidor.

## Entrada de una corrida

`results/current-run.json` debe ser generado por la misma ejecución de Jenkins. Tiene este formato:

```json
{
  "project": "Dulce Miel",
  "plan": "Plan de pruebas - Dulce Miel",
  "build": "Jenkins",
  "results": [
    {
      "case_id": "TC-F-001",
      "status": "p",
      "tool": "JUnit",
      "detail": "Resultado observado en esta ejecución",
      "evidence": "backend/target/surefire-reports/TEST-example.xml"
    }
  ]
}
```

Estados TestLink: `p` aprobado, `f` no aprobado, `b` bloqueado. No se deben copiar resultados históricos a `current-run.json`.

El mapa `results/case-id-map.json` enlaza los IDs funcionales con TestLink. Un caso nuevo debe tener el `testcaseid` numérico interno confirmado y `testcaseexternalid` visible en TestLink antes de publicar resultados; no se deben inventar IDs. `TC-F-026` está registrado como `DM-50` (versión 1, `testcaseid=238`) y fue promovido a `Final` tras reconciliarlo con el anexo funcional `CHG-WA-001` y la matriz integral de 50 casos. Se agregó desde **Test Plan → Add/Remove Test Cases** al plan `Plan de pruebas - Dulce Miel`, build `GitHub-Actions-13-1-a683a13`, y se registró como aprobado el 2026-12-01 (ejecución TestLink 184). La nota de ejecución atribuye el resultado a la evidencia Playwright del GitHub Actions run 46759584485 y aclara que no fue una nueva repetición manual. El reporte `General Test Plan Metrics` verificó 50 total, 50 aprobados, 0 fallidos, 0 bloqueados y 0 sin ejecutar. La interfaz “Add Test Case Version to Test Plans” no listó planes, pero el flujo de administración del plan sí permitió incorporarlo; prevalece la verificación del plan y sus métricas.

## Credenciales Jenkins

- Secreto de texto con ID `testlink-devkey` para la clave de desarrollador.
- Variable de entorno `TESTLINK_URL` con el endpoint XML-RPC de la instancia.

El resumen de corrida y el reporte de publicación son artefactos locales del build y no se deben confirmar al repositorio.
