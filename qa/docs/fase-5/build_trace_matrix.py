"""Reconcile the 50-case design matrix with the archived CI and manual results."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
DOCS = ROOT / "qa/docs"
SOURCE = DOCS / "fase-2/MATRIZ-INTEGRAL-50-CASOS-2026-11-30.md"
CI = DOCS / "fase-4/evidencia-ci-46759584485/current-run-ci.json"
MANUAL = DOCS / "fase-4/evidencia-manual-retest-2026-12-01.json"
DEFECTS = ROOT / "qa/metrics/defect-register.json"
OUTPUT = DOCS / "fase-5/MATRIZ-OBJETIVOS-CASOS-CANDIDATO-A683A13.md"
RUN_URL = "https://github.com/LeWallcroft/dulcemiel-calidad/actions/runs/46759584485"

source_rows = {}
for line in SOURCE.read_text(encoding="utf-8").splitlines():
    if line.startswith("| TC-"):
        cells = [cell.strip() for cell in line.strip().strip("|").split("|")]
        if len(cells) != 8:
            raise ValueError(f"Unexpected source row width: {cells[0]} ({len(cells)})")
        if any(not cell for cell in cells[:6]):
            raise ValueError(f"Missing design field in {cells[0]}")
        source_rows[cells[0]] = cells

ci = json.loads(CI.read_text(encoding="utf-8"))
manual = json.loads(MANUAL.read_text(encoding="utf-8"))
defects = json.loads(DEFECTS.read_text(encoding="utf-8"))
ci_rows = {row["case_id"]: row for row in ci["results"]}
manual_rows = {row["case_id"]: row for row in manual["results"]}
if len(source_rows) != 50 or len(ci_rows) != 48 or len(manual_rows) != 2:
    raise ValueError("Canonical denominators do not match 50/48/2")
if set(source_rows) != set(ci_rows) | set(manual_rows):
    raise ValueError("Case IDs differ between design and results")
if any(row["status"] != "p" for row in ci_rows.values()):
    raise ValueError("CI contains a case that is not approved")
if any(row["status"] != "passed" for row in manual_rows.values()):
    raise ValueError("Manual act contains a case that is not approved")

defect_by_case = {}
for defect in defects["defects"]:
    for case in defect.get("case_ids", []):
        defect_by_case.setdefault(case, []).append(
            f'{defect["defect_id"]} ({defect["severity"]}, {defect["status"]})'
        )

def clean(value):
    return str(value).replace("\n", " ").replace("|", "\\|")

lines = [
    "# Matriz de objetivos, casos y resultados del candidato a683a13",
    "",
    "**Candidato técnico congelado:** `a683a13a6f0a225d099a6ccef86181f768909610`. "
    f"**CI:** [GitHub Actions run 46759584485]({RUN_URL}), 2026-12-01, `success`. "
    "**Catálogo:** 50 IDs; 48 resultados automáticos del run y 2 aceptaciones manuales "
    "reportadas sobre `a5db5e2d5caf39865b4256dc74587bbe869060ab`. "
    "Entre ambos commits solo cambiaron pruebas backend, sin cambios de código de producto en `backend/src/main` o `frontend/src`.",
    "",
    "La matriz conserva precondiciones, datos, pasos y esperados del catálogo versionado. "
    "El resultado obtenido y el origen se sustituyen por el corte reconciliado; no se reutiliza como actual "
    "el resultado de build 11 que figura en la matriz de diseño histórica. "
    "La relación con OE se asigna por la naturaleza del caso y herramienta; OE1/OE2 cubren diseño y "
    "trazabilidad, OE3 pruebas de unidad/integración, OE4 funcional/aceptación, OE5 no funcional, "
    "OE6 automatización y OE7 medición. Un vínculo no demuestra por sí solo cumplimiento del objetivo.",
    "",
    "| ID | OE relacionados | Requisito | Precondiciones | Datos | Pasos | Esperado | Obtenido y estado | Origen | Defecto vinculado | Evidencia |",
    "| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |",
]

for case_id, row in source_rows.items():
    _, requirement, preconditions, data, steps, expected, _, _ = row
    defect_text = "; ".join(defect_by_case.get(case_id, [])) or "Sin defecto confirmado vinculado"
    if case_id in ci_rows:
        result = ci_rows[case_id]
        status = "Aprobado" if result["status"] == "p" else f'Estado {result["status"]}'
        obtained = f'{status}: {result.get("detail", "Resultado automatizado registrado.")}'
        origin = f'CI 46759584485 · {result.get("tool", "automatizado")}'
        evidence = (
            f'[run]({RUN_URL}); '
            '[resultado por ID](../fase-4/evidencia-ci-46759584485/current-run-ci.json); '
            f'`{result.get("evidence", "sin ruta de artefacto")}`'
        )
        oe = ["OE1", "OE2", "OE4" if case_id.startswith("TC-F-") else "OE5", "OE6", "OE7"]
        if "Maven" in result.get("tool", "") or "Newman" in result.get("tool", ""):
            oe.insert(2, "OE3")
    else:
        result = manual_rows[case_id]
        obtained = "Aprobado comunicado y repetido por la persona evaluadora; sin transcripción ni captura sensorial."
        origin = "Manual · Brave 1.100.59 y Narrador · a5db5e2"
        evidence = '[acta manual](../fase-4/evidencia-manual-retest-2026-12-01.json)'
        oe = ["OE1", "OE2", "OE5", "OE7"]
    values = [case_id, ", ".join(oe), requirement, preconditions, data, steps, expected,
              obtained, origin, defect_text, evidence]
    lines.append("| " + " | ".join(clean(value) for value in values) + " |")

lines += [
    "",
    "## Lectura y límites",
    "",
    "- **Resultado automático:** 48/48 IDs aprobados en el run 46759584485. No se suman las aserciones "
    "Newman, pruebas JUnit y escenarios Behave como IDs adicionales.",
    "- **Resultado manual:** 2/2 casos aprobados según el retest comunicado; la versión de Narrador/Windows, "
    "transcripción, captura y número de repeticiones permanecen sin dato. La equivalencia con el candidato CI "
    "se sustenta solo en ausencia de cambios de código de producto entre ambos commits.",
    "- **TestLink:** el plan `GitHub-Actions-13-1-a683a13` mostró 50/50 aprobados tras reconciliar "
    "`TC-F-026`; ver [registro de sincronización](../fase-4/testlink-TC-F-026-sincronizacion-2026-12-01.json).",
    "- **Defectos:** los identificadores de la tabla son históricos y están verificados como cerrados; "
    "no se suman como defectos abiertos del run actual. Ver [registro](../../metrics/defect-register.json).",
    "- **Defect leakage:** sin porcentaje por ausencia de liberación productiva y ventana de incidentes. "
    "**Estabilidad del build actual:** no comparable con la muestra controlada de 0/15 en tres corridas.",
]
OUTPUT.write_text("\n".join(lines) + "\n", encoding="utf-8")
print(f"Wrote {OUTPUT} with {len(source_rows)} cases")
