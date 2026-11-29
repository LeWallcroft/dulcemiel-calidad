# Fase 0: línea base y alcance de evaluación

**Corte:** 29 de noviembre de 2026. **Estado:** línea base definida; ejecución y métricas del candidato aún pendientes.

## Versión y repositorio

- Repositorio fuente bajo la cuenta del proyecto: `https://github.com/LeWallcroft/dulcemiel-calidad` (privado).
- Rama de evaluación: `qa/phase3-metrics-ci`.
- Commit candidato del software: `70e9995ea4585075117bc68eaa3ef5b38b170fa2`.
- Se copiaron las ramas Git conservando los SHA. El remoto original `HeyKanX/dulcemiel-web` sigue disponible como antecedente; el repositorio propio es la nueva fuente para Jenkins.
- Jenkins `DulceMiel-QA` quedó apuntando al repositorio propio por una clave de despliegue **solo lectura** y a `qa/phase3-metrics-ci`. Se verificó `git ls-remote` desde el contenedor: devuelve el SHA candidato. La modificación de configuración del job tiene copia `config.xml.pre-phase0` en el volumen de Jenkins.
- Los informes de fase 0 se mantienen en una rama documental separada. Así, el SHA candidato no cambia al documentar. Un cambio posterior de código, pruebas o configuración exige registrar otro SHA y repetir la evidencia.

## Entorno decidido

**Jenkins local + Docker Compose QA efímero** sigue siendo el entorno de evaluación. GitHub conserva código e historial. SonarQube Community local complementará el análisis estático en Jenkins; no sustituye JaCoCo, Karma, las suites ni el registro de defectos. El workflow GitHub Actions del build 17 se conserva como antecedente, no como gate final. No se cambia la arquitectura de pruebas.

| Elemento | Estado observado en el host el 29-11-2026 | Uso de la medición |
|---|---|---|
| Docker Engine / Compose | 29.8.1 / v5.5.1 | Orquestación QA; registrar imagen y digest en cada run. |
| Jenkins | Contenedor `jenkins` activo, imagen local `dulcemiel-jenkins:local`; job `DulceMiel-QA` | Fuente del gate final y artefactos por build. |
| SonarQube / PostgreSQL | `sonarqube:26.11.0.134175-community` y `postgres:17` activos | Análisis estático complementario, aún sin etapa validada para este SHA. |
| TestLink | Contenedores locales activos | Catálogo y eventual publicación de resultados; no se presume publicación. |
| Agente Jenkins, herramientas observadas | Node 20.19.2, Python 3.13.5, Git 2.47.3, Docker CLI 29.9.3, k6 2.3.0, Chromium 156.0.8078.73 | Captura preliminar; el run final debe registrar versiones e imágenes efectivamente usadas. |
| Stack QA | `compose.qa.yaml`: SQL Server, inicialización, backend y frontend en red aislada | Datos sintéticos; no producción. |

La imagen SQL declarada es `mcr.microsoft.com/mssql/server:2022-latest`: la etiqueta es mutable, por lo que el digest efectivo debe quedar registrado antes de comparar corridas. Las variables de contraseña SQL y JWT se suministran por ejecución; una invocación de `docker compose config` sin ellas no representa una ejecución válida. Maven se invoca con `backend/mvnw` en el pipeline; la versión y el JDK de la ejecución final se capturarán en ese agente y sus contenedores, no se deducen del JDK instalado en Windows.

## Datos de prueba

La base semilla `qa/infra/seed.sql` inserta un producto sintético `Miel QA` (precio 12.50, stock 5, categoría Alimentos) y una cuenta administrativa `qa_admin@example.test` con hash bcrypt. Los clientes de prueba usan direcciones `.test` únicas por corrida. SQL Server es efímero y se inicializa desde `backend/database/schema.sql` y la semilla. Cada resultado debe vincularse al identificador de corrida y a estos datos o a las variaciones explícitas de cada caso. No se reutilizan estados del build 17 como si provinieran del candidato.

## Denominadores canónicos

El documento fuente `Informe_Final_ENTREGA_2026-11-13.docx` contiene **un objetivo general, OE1–OE7, RF01–RF09, RNF01–RNF06, HU01–HU09 y CA01–CA34**. Su transcripción versionada está en [inventario de requisitos](FASE-0-REQUISITOS-CANONICOS-2026-11-29.md). Una tabla preliminar menciona `PE8/OE8`, pero el apartado de objetivos específicos formula solo siete; se registra como inconsistencia editorial y no se inventa un octavo objetivo.

La auditoría estructural de `Registro_Casos_Prueba_Dulce_Miel_ACTUAL.xlsx` encontró 49 filas con 49 IDs únicos. El `case-id-map.json` de TestLink contiene los mismos 49 IDs, sin faltantes ni extras. Los vínculos textuales de la matriz mencionan los 9 RF, 6 RNF, 9 HU y 34 CA, sin IDs fuente ausentes. Esto demuestra **presencia de enlaces**, no cobertura efectiva de cada condición ni resultado aprobado. Las diez columnas existentes no tienen celdas vacías en las 49 filas. Sin embargo, `Datos` está combinado con `Precondición`, y `Resultado obtenido`/`Evidencia` están dentro de `Detalle / evidencia observada`: se deben separar y validar contra artefactos del run final. Los estados históricos son 34 `Aprobado` y 15 `No aprobado`; no son el pass rate del candidato.

## Estado de los indicadores sin dato

El build 17 es referencia histórica de otro SHA. Sus 13/49 casos sin resultado actual, `defect_leakage.rate_pct: null`, `flaky_tests.rate_pct: null` y publicación TestLink omitida siguen siendo brechas; ningún `null`, `N/A` o caso ausente se convierte en cero. Un leakage de 0 % solo será admisible con ventana posliberación cerrada, fuente de incidencias revisada, cero defectos confirmados posliberación y denominador positivo. La tasa flaky requiere repeticiones del mismo SHA y entorno. La política y la lista de ceros medidos están en [plan de cierre](PLAN-CIERRE-RUBRICA-2026-11-28.md).

## Próxima puerta de calidad

La fase 0 fija versión, fuente, entorno, datos y denominadores. Para empezar la fase 1 todavía hay que ejecutar por primera vez el pipeline Jenkins sobre el SHA candidato y guardar un registro de corrida con SHA, versiones, artefactos y resultados por caso. La configuración SonarQube existente en otra copia debe incorporarse y corregir la ruta LCOV antes de afirmar un resultado Sonar de esta versión. El objetivo de 100 % de la rúbrica permanece abierto hasta cerrar las pruebas, los defectos, la trazabilidad semántica y la ventana de leakage.
