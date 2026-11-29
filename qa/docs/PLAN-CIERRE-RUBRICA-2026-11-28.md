# Plan de cierre de brechas de la rúbrica

**Proyecto:** Dulce Miel
**Preparado:** 28 de noviembre de 2026
**Punto de partida:** dictamen de rúbrica y métricas del GitHub Actions build 17, run `43420828985`.
**Propósito:** ordenar el trabajo necesario para lograr una entrega defendible, reproducible y alineada con la nueva rúbrica.

## Decisión de trabajo

No iniciar con el pulido del informe. Primero se debe fijar qué versión se está evaluando y restablecer una línea base que se pueda repetir. Después se corrigen los fallos observados, se amplía la evidencia que falta y se audita la trazabilidad completa. Solo entonces conviene ejecutar el pipeline de liberación y cerrar el informe con los resultados de esa versión.

La línea base actual es roja: 31/36 IDs automatizados aprobaron, cinco no aprobaron y 13/49 IDs no tienen resultado actual en el build 17. El rendimiento K6 sí aprobó sus seis perfiles. La automatización del catálogo está en 76,60%, por encima del umbral de 75%. No hay evidencia suficiente de una suite independiente de seguridad, y leakage/flaky rate de la versión de referencia no son calculables hoy. Estos valores son punto de partida, no resultados del cierre.

## Auditoría de valores cero y sin dato

En el resumen `quality-summary-build-17.json`, defect leakage tiene `rate_pct: null`: no hay número calculado. El motivo declarado es la falta de incidencias posliberación ligadas a una versión y ventana de observación. Por tanto, **el leakage actual no es 0%; está sin medir y no puede aceptarse como métrica cerrada**.

| Dato | Valor observado en build 17 | Clasificación | Tratamiento para el cierre |
|---|---:|---|---|
| Defect leakage | `null` | Sin numerador/denominador posrelease; no calculable. | Bloquea el cierre numérico del leakage. Liberar versión, abrir ventana y registrar incidencias vinculadas antes de calcularlo. |
| Flaky rate, commit build 17 | `null`; status `not_comparable`; casos repetidos/inestables `null` | No medido para el fingerprint actual. | Repetir casos del mismo SHA/entorno con protocolo controlado. |
| Flaky rate histórico | 0/8 = 0%, 3 corridas | Cero medido para otra versión y muestra pequeña; no atribuible al build 17. | Conservar como referencia histórica únicamente. |
| Errores de solicitud K6 | 0% en los seis perfiles | Cero observado durante los perfiles y el ambiente de esa ejecución; no es ausencia de datos. | Mantener las solicitudes, conteos, umbrales y resúmenes como evidencia; repetir en el candidato final. |
| Defectos nuevos SpotBugs | 0; 9 hallazgos existentes | Cero nuevo medido contra baseline de SpotBugs. | Mantener baseline, reporte y comparación del commit candidato. |
| Hallazgos TypeScript | 0; compilador y paso CI aprobados | Cero diagnóstico observado dentro del alcance de esa herramienta. | Mantener salida de compilador/versiones y volver a medir en el candidato. |
| Fallos/omitidos/bloqueados en suites aprobadas | 0 en las suites correspondientes | Conteos reportados por ejecuciones, no campos vacíos. Las suites de interfaz, Playwright y axe sí tienen fallos. | No ocultar esos conteos al agregarlos; conservar cada denominador y el estado de la suite. |
| Casos del catálogo sin resultado actual | 13/49; `no_status: 0` | Los 13 no están representados en el build. `no_status: 0` solo significa que no hay IDs con otro estado dentro del resumen generado; no significa que se ejecutaron los 49. | Ejecutar o justificar cada uno de los 13; no convertir faltantes en cero fallos ni aprobados. |
| Informe de publicación TestLink | `publication_report_file: null`; publicación `skipped` | No se publicó desde el evento pull request. No es un resultado vacío de la suite. | Si la rúbrica exige publicación, ejecutar publicación habilitada y conservar su reporte; si no, anexar `current-run.json` y explicar el skip. |
| Campo `note` de algunas suites | `null` | Nota opcional no diligenciada; los conteos y estados de esas suites sí están presentes. | Asegurar que cada suite tenga interpretación/unidad y referencia de artefacto en el informe final. |

### Regla obligatoria para el leakage

Calcular `defectos confirmados posliberación ÷ (defectos confirmados preliberación + defectos confirmados posliberación) × 100` solo cuando ambos conteos provengan de una versión identificada y de una ventana cerrada, con la misma política para severidad, deduplicación y vínculo con release. El resultado `0%` solo será válido si el numerador es cero **verificado** y el denominador es mayor que cero. Si faltan datos, la ventana no termina o el denominador es cero, informar `N/A` con causa y mantener la tarea abierta; nunca sustituirlo por 0 ni por una celda vacía.

## Matriz integral de cierre contra la rúbrica

Esta matriz convierte cada afirmación que debe hacer el entregable en una prueba de cierre y evita que un criterio quede solo mencionado en el informe.

| Criterio de rúbrica / calidad del sistema | Evidencia obligatoria al cierre | Tareas relacionadas | Condición de aprobación |
|---|---|---|---|
| Objetivo general y objetivos específicos al 100% | Inventario versionado de objetivos, requisitos/HU y criterios; trazabilidad requisito → caso → resultado → evidencia → conclusión; evidencia de funcionalidad implementada. | PLAN-01, PLAN-04, PLAN-09 | Todos los requisitos aplicables enlazados; sin criterios huérfanos; resultado actual demuestra cada objetivo. No inferir 100% desde conteos de pruebas. |
| Diseño de casos y matriz completa | Excel/exportación de los 49 casos con ID, requisito, precondición, datos, pasos, esperado, obtenido, evidencia, fecha, commit y estado. | PLAN-04 | Campos obligatorios completos y semánticamente revisados; cada resultado obtenido tiene evidencia real del run asociado. |
| Pruebas unitarias | Surefire/JUnit y Karma/Jasmine, cobertura de líneas y ramas, fallos y omitidos. | PLAN-06, PLAN-08 | Ejecución verde para el SHA de cierre; meta de cobertura por componente acordada y cumplida; ninguna prueba omitida sin razón aprobada. |
| Integración API y persistencia | Newman (solicitudes y aserciones separadas), SQL Server/Testcontainers, casos negativos y de reglas de negocio, IDs vinculados. | PLAN-04, PLAN-08 | Casos aplicables pasan y quedan enlazados a requisitos/IDs; artefactos reproducibles guardados. |
| Aceptación y pruebas funcionales | Behave/Selenium, Playwright y pruebas manuales necesarias, incluido resultado de aceptación por criterio. | PLAN-02, PLAN-03, PLAN-04, PLAN-08 | Todos los criterios de aceptación aplicables aprobados por evidencia actual; cualquier exclusión lleva justificación y aprobación. |
| Rendimiento, carga y estrés | K6 con perfiles, duración, usuarios, transacciones, latencias percentiles, errores y umbrales; hardware/ambiente registrado. | PLAN-08, PLAN-09 | Umbrales definidos antes de ejecutar y satisfechos en el entorno acordado; informe limita la conclusión al perfil medido. |
| Seguridad | Controles negativos Newman y OWASP ZAP Baseline temporal en QA aislado: autenticación, autorización/propiedad de recursos, entradas y exposición web según arquitectura. | PLAN-05, PLAN-08 | Sin vulnerabilidades críticas/altas nuevas abiertas; hallazgos restantes triados, con evidencia, severidad y decisión de tratamiento. |
| Accesibilidad, usabilidad y compatibilidad | axe-core, revisión manual de teclado/lector donde aplique, compatibilidad Playwright y capturas/reportes. | PLAN-02, PLAN-08 | Defectos conocidos cerrados o excepción aprobada; rutas y navegadores/dispositivos probados identificados; pendientes manuales informados. |
| Fiabilidad y estabilidad de pruebas | Registro de ejecuciones repetidas, fallos, retries, entorno, commit, semilla y regla de flaky rate. | PLAN-07, PLAN-08 | Flaky rate calculado para el fingerprint candidato con protocolo controlado; fallos intermitentes triados; retries no ocultan resultados. |
| Mantenibilidad y análisis estático | SpotBugs, TypeScript y SonarQube, con baseline, cobertura importada, nuevos/existentes separados y acción sobre hallazgos. | PLAN-06, PLAN-08, PLAN-12 | Resultado del candidato comparado con baseline; cambios nuevos triados; Quality Gate y reporte conservados. |
| Inspección del software y calidad de las pruebas | Revisión del código del SHA candidato y síntesis de cobertura, defectos, casos fallidos, severidad, trazabilidad y riesgos pendientes. | PLAN-08, PLAN-11, PLAN-09 | El informe explica qué muestran las pruebas sobre el producto, qué no cubren y qué riesgos quedan; cada conclusión enlaza a código, requisito, resultado o evidencia. |
| Integridad de datos y comportamiento del negocio | Casos con catálogo, inventario/stock, carrito, pedidos, roles y estados; datos de prueba aislados y resultados persistidos comprobables. | PLAN-01, PLAN-04, PLAN-08 | Flujos críticos y reglas de negocio verificados contra datos conocidos; sin corrupción o contaminación entre ejecuciones. |
| Automatización y CI/CD | Jenkins como CI oficial, ejecución de suites, gate, artefactos, logs y SHA. | PLAN-05, PLAN-08 | Jenkins ejecuta suites del alcance de forma reproducible, conserva resultados aun con fallos y termina verde en el candidato. |
| Métricas, defectos y leakage | Definiciones, fórmulas, numerador/denominador, severidad, tasa de aprobación, cobertura, automation, leakage y flaky rate; registro deduplicado. | PLAN-07, PLAN-09, PLAN-10 | Cifras del mismo commit y corrida cuando aplique; cero respaldado por evidencia; faltantes explícitos y no contados como cero. Leakage solo cierra con ventana/release verificadas y denominador > 0. |
| Análisis de causas y mejoras | RCA para fallos relevantes, riesgos residuales, acciones priorizadas y evidencia de retest. | PLAN-02, PLAN-03, PLAN-09 | Cada fallo se clasifica como producto, prueba, datos o entorno; la mejora propuesta enlaza a evidencia y tiene resultado de verificación. |
| Informe técnico final y anexos | Objetivos, requisitos, matriz, suites, herramientas, CI/CD, métricas, evidencias/reportes, análisis, conclusiones y limitaciones. | PLAN-09 | Informe y anexos coherentes con el build candidato; enlaces/archivos abren; fechas, IDs, versiones y denominadores concuerdan. |

La calidad del sistema se revisa como un conjunto: corrección funcional, seguridad, rendimiento y escalabilidad dentro del alcance, accesibilidad/usabilidad, compatibilidad, fiabilidad, integridad de datos y mantenibilidad. Cada atributo debe tener requisitos o criterios de aceptación, pruebas aplicables y evidencia; si no aplica, documentar la razón en vez de dejarlo implícito.

## Orden de ejecución

| Fase | Prioridad | Resultado de salida | Bloquea |
|---|---|---|---|
| 0. Acordar versión, alcance y datos | P0 | Commit, requisitos, entorno y datos de prueba identificados y congelados. | Todo el trabajo posterior. |
| 1. Reparar fallos que ya se conocen | P0 | Defectos reproducidos, corregidos y aprobados por regresión; causa de integración aclarada. | Aceptación funcional y gate verde. |
| 2. Cerrar cobertura del catálogo y trazabilidad | P0 | 49 casos auditados y ejecutados o justificados, con requisitos canónicos vinculados. | Declaraciones de cumplimiento OE1, OE2 y OE4. |
| 3. Completar seguridad y brechas de cobertura | P1 | Suite de seguridad ejecutable; pruebas adicionales para ramas críticas con resultados reportados. | OE3, OE5 y OE7 completos. |
| 4. Repetición controlada y pipeline final | P0 | Una ejecución integrada y verde en el commit candidato; estabilidad medida en el mismo fingerprint. | Aprobación técnica del producto. |
| 5. Cierre de métricas e informe | P0 | Informe final coherente con artefactos, defectos, objetivos y limitaciones. | Entrega académica. |
| 6. Observación posliberación | P1, posterior al despliegue | Leakage calculado para una versión y ventana definidas. | Cierre empírico de leakage. |

## Versión candidata, alcance y datos de QA

### Candidato acordado

| Campo | Valor |
|---|---|
| Commit candidato acordado | `70e9995ea4585075117bc68eaa3ef5b38b170fa2` |
| Rama local | `qa/phase3-metrics-ci` |
| Commit padre / punta remota observada | `955b7e694d4c96730b9b33592597eb0d46d5505e` (`origin/qa/phase3-metrics-ci`) |
| Diferencia local/remota observada | El candidato está un commit por delante de la referencia remota local. |
| Motivo de selección | Es el `HEAD` local posterior al build 17 y contiene cambios dirigidos a formularios accesibles, nombres/estados accesibles y contraste. El build 17 probó código anterior y falló parcialmente en accesibilidad. |
| Estado de aprobación | **Versión candidata acordada para validar; todavía no aprobada.** No hay una corrida integral de este SHA en la evidencia revisada. |

El SHA queda acordado como candidato de evaluación. Antes de iniciar la corrida oficial, debe estar disponible en la fuente SCM que consulta Jenkins. Si se modifica cualquier archivo de aplicación o configuración de pruebas, el candidato cambia: se registra el nuevo SHA y se vuelve a ejecutar todo el cierre sobre ese nuevo SHA. Los documentos de planificación de esta tarea están sin seguimiento en el worktree y no forman parte de este commit de aplicación.

### Veredicto del entorno

**Se conserva Jenkins + Docker Compose QA como entorno oficial de evaluación.** Es el camino más corto porque el `Jenkinsfile` y la configuración QA ya implementan las etapas y herramientas centrales. El workflow demostrativo de SonarQube para GitHub Actions queda excluido; si SonarQube se usa, será una etapa complementaria dentro de Jenkins. Para evitar confusión de fuentes, los resultados finales de la rúbrica se obtendrán de una sola corrida Jenkins del SHA acordado. GitHub Actions build 17 queda como antecedente histórico, no como aprobación del candidato.

**Decisión sobre análisis estático y métricas:** sí se recomienda SonarQube como complemento de inspección estática, porque aporta un informe unificado de bugs, mantenibilidad, vulnerabilidades y security hotspots; no sustituye la evaluación de pruebas. SonarQube muestra cobertura importada, pero no genera esa cobertura ni sustituye los resultados JUnit/Karma, fallos por ID, severidad del registro de defectos, trazabilidad o riesgos pendientes. Se conservan JaCoCo/Karma, Newman y los reportes JSON/HTML para esas métricas, y se ejecutan SpotBugs/TypeScript/SonarQube bajo el mismo SHA para comparar hallazgos y evitar conclusiones contradictorias.

Hay una configuración SonarQube en otra copia del proyecto (`Desarrollo/dulcemiel-web`), pero no está en el worktree del candidato. Antes del gate se debe integrar/revisar esa configuración en la rama candidata y añadir un paso SonarScanner en Jenkins, no reutilizar el workflow demostrativo de GitHub. La configuración existente apunta a `frontend/coverage/sonarqube-lcov.info`, mientras Karma genera `frontend/coverage/lcov.info`; ese path debe corregirse. También se debe hacer accesible el servidor SonarQube desde Jenkins y guardar su token como credencial, no como archivo o variable versionada.

La pila QA seguirá aislada y efímera: Jenkins lanza SQL Server 2022, aplica `backend/database/schema.sql` y `qa/infra/seed.sql`, inicia Spring Boot y Angular en una red Docker privada, ejecuta las pruebas dentro de esa red y elimina únicamente los recursos de esa corrida. No se conecta a producción ni a datos reales. SQL Server usa actualmente la etiqueta `2022-latest`; se registra esa etiqueta en el resultado y se fija su digest antes de una corrida repetible final si se requiere reproducibilidad estricta.

| Uso | Herramientas existentes o seleccionadas | Ejecución dentro del entorno acordado |
|---|---|---|
| Unitarias, integración y cobertura | JUnit/Mockito, SQL Server/Testcontainers, Jasmine/Karma, JaCoCo/Karma Coverage | Etapas existentes de Jenkins y reportes XML/HTML. |
| API y aceptación/funcionales | Postman/Newman, Behave/Selenium, Playwright | Desde el agente Jenkins contra `backend` y `frontend` por la red privada. |
| Accesibilidad y compatibilidad | axe-core, Playwright y revisión manual de teclado/lector cuando aplique | Automatización en QA; capturas e informes guardados por corrida. |
| Rendimiento, carga y estrés | k6 | Usar los seis perfiles existentes; conservar resumen, umbrales, duración y carga. Los resultados representan este host QA académico, no capacidad de producción. |
| Seguridad | Pruebas negativas Newman de autenticación/autorización/propiedad y OWASP ZAP Baseline temporal | Agregar ZAP como ejecución de una sola corrida conectada a la red privada, con escaneo pasivo y artefactos; no se añade un servicio persistente. |
| Análisis estático | SpotBugs, compilador TypeScript y SonarQube | SpotBugs/TypeScript ya están en Jenkins; SonarQube se integra como análisis complementario después de pruebas y reportes de cobertura. |
| Métricas y evidencia | Generador JSON/HTML, TestLink opcional, archivo de artefactos Jenkins | Todas las métricas comparten run, SHA y entorno. Si TestLink no se publica, se anexan resumen y XML/JSON del run. |

**Condiciones antes de ejecutar:** Jenkins debe poder revisar el SHA acordado, acceder al socket Docker autorizado, resolver la red privada, descargar las imágenes necesarias y conservar artefactos. Las credenciales TestLink se mantienen como credenciales Jenkins y la publicación se deja desactivada salvo que se requiera para el cierre. La credencial SQL/JWT se genera por corrida; las cuentas y datos de prueba son sintéticos. No se registra ningún secreto en capturas o reportes.

### Alcance funcional incluido

- **Cliente:** registro e inicio/cierre de sesión; catálogo, búsqueda/filtros y detalle de productos; disponibilidad/stock; carrito (agregar, cambiar cantidad y quitar); checkout, creación y consulta/seguimiento de pedidos.
- **Administrador:** acceso protegido al dashboard y operaciones administrativas presentes en la aplicación para productos, pedidos, promociones, sitio/portada y usuarios. Validar autorización tanto en la interfaz como directamente en API; no asumir que un guard visual protege el backend.
- **Persistencia/API:** controladores de autenticación, carrito, catálogo/productos, pedidos, dashboard, imágenes, promociones y sitio; validación de datos y persistencia SQL Server.
- **Cualidades transversales:** unitarias, integración, API, aceptación e interfaz; seguridad; accesibilidad/usabilidad; compatibilidad; rendimiento, carga y estrés; fiabilidad/repetibilidad; análisis estático y trazabilidad de defectos.
- **Fuera de alcance de esta validación:** datos reales de clientes, servicios de pago reales, correo/SMS real, pruebas destructivas o de carga contra producción y cualquier flujo externo no configurado en QA. Marcar cada exclusión y su justificación en la matriz.

### Dataset y aislamiento

La fuente ya existente es `qa/infra/seed.sql`, aplicada sobre una base SQL Server efímera `DulceMielBD` iniciada por `qa/infra/bootstrap.ps1` en `127.0.0.1:14333`. La semilla contiene el producto sintético `Miel QA`, categoría `Alimentos`, precio `12.50` y stock `5`, además de un usuario administrador sintético `qa_admin@example.test` con contraseña almacenada como hash. No copiar contraseñas, hashes ni secretos a informes, logs o capturas.

| Dato de prueba | Uso | Regla para la corrida candidata |
|---|---|---|
| Producto semilla `Miel QA`, stock 5, precio 12.50 | Catálogo, detalle, carrito, límites de stock, pedido y carga K6. | Confirmar existencia una sola vez por base efímera. Para límites, usar cantidades 1 y 5 válidas, 6 mayor al stock y 0 inválida; verificar las reglas aplicables sin contaminar corridas concurrentes. |
| Administrador sintético `qa_admin@example.test` | Operaciones administrativas y pruebas negativas de autorización. | Inyectar la credencial de QA desde secreto/configuración local protegida; no incluir credencial en Git. Verificar rol y permisos desde backend/API. |
| Usuarios clientes de prueba | Registro, login, duplicado, compra, propiedad y seguimiento de pedidos. | Generar email único bajo dominio reservado `.test` por `run_id`; usar contraseñas aleatorias; probar duplicado solo dentro de la misma corrida. |
| Pedidos/carritos | Flujos válidos, vacíos, límites y aislamiento entre usuarios. | Crear por corrida con IDs aislados; confirmar persistencia y propiedad; reiniciar/eliminar únicamente la base efímera al terminar, no usar base compartida. |
| Entradas negativas | Email malformado/duplicado, credenciales incorrectas, cantidad cero/exceso, pedido vacío, rol insuficiente y acceso a recurso ajeno. | Usar valores sintéticos y no destructivos; observar código HTTP, mensaje, estado persistido y logs sin secretos. |
| Dataset de rendimiento | Perfiles K6 sobre flujos de lectura y rutas previstas por el script. | Fijar tamaño/semilla, perfil, VUs, duración y umbrales antes de ejecutar; identificar que una carga de prueba no es un dato de capacidad de producción. |

**Precondiciones de datos:** una base exclusiva de la corrida; esquema del mismo commit; semilla aplicada sin duplicados; versiones y configuración registradas; servicios apuntando solo al entorno QA aislado; usuarios y pedidos de la corrida etiquetados con `run_id`; captura de conteos iniciales/finales; procedimiento de limpieza limitado a esa instancia efímera. Si la semilla no es idempotente, crear una base vacía para cada corrida en vez de volver a insertar sobre una base existente.

## Fase 0 — Congelar alcance y evidencia fuente

**Responsables sugeridos:** líder de QA y responsable del producto.

- [x] Acordar candidato de evaluación: `70e9995ea4585075117bc68eaa3ef5b38b170fa2`; registrar rama y relación con `origin`.
- [x] Seleccionar Jenkins + Docker Compose efímero como el entorno oficial de evaluación; excluir el workflow demostrativo de GitHub Actions.
- [x] Hacer disponible el SHA acordado en la fuente SCM que consulta Jenkins. El repositorio propio privado y el job `DulceMiel-QA` apuntan al candidato; se verificó `git ls-remote` desde Jenkins.
- [x] Registrar ficha preliminar del entorno, versiones observadas, base semilla, variables requeridas y configuración en `FASE-0-LINEA-BASE-2026-11-29.md`. El run final debe añadir digest de imágenes, JDK/Maven y versiones efectivas de ejecución.
- [x] Publicar el inventario canónico de OE1–OE7, RF01–RF09, RNF01–RNF06, HU01–HU09 y CA01–CA34 en `FASE-0-REQUISITOS-CANONICOS-2026-11-29.md`.
- [x] Reconciliar estructuralmente las 49 filas con `case-id-map.json`: mismos 49 IDs únicos y presencia de enlaces a todos los IDs fuente. La revisión semántica, TestLink activo y escenarios ejecutables siguen en PLAN-04.
- [x] Crear `FASE-0-REGISTRO-EJECUCION-2026-11-29.json` con SHA y estado `not_started`; los estados anteriores del build 17 no se reutilizan como resultado del candidato.

**Salida verificable:** documento versionado de requisitos/criterios; commit candidato; ficha de ambiente y datos; catálogo reconciliado de casos.

## Fase 1 — Corregir y cerrar los fallos conocidos

**Responsables sugeridos:** frontend, backend y QA.

| Caso / defecto | Trabajo | Evidencia para cerrar |
|---|---|---|
| `TC-NF-ACC-004` / `DEF-ACC-001` | Dar nombre accesible a búsqueda y selector de categoría. | Caso aprobado; salida axe antes/después; defecto enlazado a commit. |
| `TC-NF-ACC-008` / `DEF-ACC-002` | Anunciar el cambio de cantidad del carrito con estado accesible. | Caso aprobado con comprobación DOM/lector; captura o reporte exportado. |
| `TC-NF-ACC-009` / `DEF-ACC-003` | Asociar etiquetas programáticas a controles de checkout. | Caso aprobado; no basta con validar el mensaje visual del formulario. |
| `TC-NF-ACC-014` / `DEF-ACC-006` | Corregir contrastes detectados en detalle y checkout. | axe sin la violación correspondiente; valores de contraste guardados. |
| `TC-NF-INT-002` / `DEF-INT-006` | Reproducir la recarga autenticada con captura de red del navegador, consola, estado de sesión y respuesta API; localizar si falla aplicación, datos, prueba o runner. | Causa raíz registrada; corrección o ajuste de prueba justificado; caso repetido y aprobado. |

- [ ] Confirmar que las correcciones resuelven el problema en origen y no solo silencian la aserción.
- [ ] Ejecutar pruebas de regresión de cada módulo afectado y registrar cualquier nuevo defecto.
- [ ] Actualizar el registro de defectos con estado, severidad, commit de corrección y evidencia de verificación; mantener el historial anterior.

**Salida verificable:** cero defectos críticos/altos abiertos para el alcance; cinco IDs fallidos de la baseline aprobados o reclasificados con evidencia y aprobación explícita.

## Fase 2 — Completar casos y trazabilidad

**Responsables sugeridos:** QA funcional y responsable de requisitos.

- [ ] Auditar las 49 filas de `Informe/Registro_Casos_Prueba_Dulce_Miel_ACTUAL.xlsx` contra estos campos: ID, requisito/HU/criterio, precondición, datos, pasos, resultado esperado, resultado obtenido y evidencia.
- [ ] Completar una hoja de trazabilidad de objetivos y atributos de calidad: objetivo/atributo → requisito y criterio → caso → herramienta/run → evidencia → conclusión. Registrar explícitamente atributos no aplicables y su motivo.
- [ ] Comprobar que cada requisito y criterio canónico tiene uno o más casos. Reportar `requisitos cubiertos / requisitos aplicables`; no usar el total de casos como sustituto.
- [ ] Comprobar variedad positiva, negativa y de límites donde aplique; identificar casos no pertinentes con justificación y aprobación.
- [ ] Completar 13 IDs no representados en el build 17. Cada uno debe quedar ejecutado con estado actual o tener razón de no aplicabilidad/bloqueo, evidencia alternativa y responsable. “No ejecutado” no se cuenta como aprobado.
- [ ] Para los 36 IDs que sí se ejecutaron, guardar el resultado actual y enlazar el artefacto específico. No copiar el estado del build viejo como “obtenido”.
- [ ] Validar correspondencia exacta entre ID del catálogo, archivo ejecutable, mapa TestLink, XML/JSON de salida e informe.
- [ ] Clasificar por separado pruebas unitarias, integración API, aceptación y funcionales para no sumar unidades incompatibles.

**Salida verificable:** matriz sin campos obligatorios vacíos; cobertura requisito/caso calculable; todos los casos aplicables con resultado reciente o bloqueo explicado; exportación final de la matriz.

## Fase 3 — Completar seguridad y fortalecer cobertura

**Responsables sugeridos:** responsable de seguridad de aplicación, backend y QA.

### Seguridad

- [ ] Acordar alcance seguro y acotado al entorno QA aislado; no ejecutar escaneos contra producción.
- [ ] Añadir OWASP ZAP Baseline como etapa Jenkins temporal en la red privada de QA, fijar versión/configuración y conservar el reporte.
- [ ] Incluir casos trazables de autorización (anónimo/cliente/admin), manipulación de recursos ajenos, validación de entradas, manejo de secretos/configuración y dependencias vulnerables. Añadir pruebas específicas según rutas y controles existentes.
- [ ] Registrar hallazgos con regla, evidencia, severidad del producto, estado, caso asociado y criterio de aceptación; separar hallazgos preexistentes de nuevos.
- [ ] Definir umbral de gate (por ejemplo, ningún hallazgo crítico/alto nuevo) antes de ejecutar; no cambiar umbrales después de ver el resultado.

### Cobertura

- [ ] Priorizar ramas backend sin cubrir en validación de carrito, autorización, stock, creación de pedido y errores; la baseline de ramas Java es 28,73%.
- [ ] Añadir pruebas unitarias/de integración para esos caminos y revisar si el resultado observado cambia el comportamiento de negocio.
- [ ] Mantener cobertura de línea y rama por Java y Angular separadas; fijar umbrales de cierre explícitos con el equipo antes del gate.
- [ ] Confirmar que los casos de integración SQL/Testcontainers son reproducibles en el pipeline sin depender de la base local del desarrollador.
- [ ] Integrar SonarQube en Jenkins desde la configuración del proyecto, corregir la ruta de cobertura LCOV, importar JaCoCo/LCOV del mismo run y establecer Quality Gate para nuevos hallazgos sin convertir el historial completo en un bloqueo inicial.

**Salida verificable:** suite de seguridad con reporte archivado y casos trazables; análisis de hallazgos; nueva cobertura reportada contra la misma herramienta y versión; decisiones documentadas sobre hallazgos aceptados o corregidos.

## Fase 4 — Medir estabilidad y ejecutar el candidato final

**Responsables sugeridos:** DevOps/CI y QA.

- [ ] Ejecutar al menos cinco repeticiones controladas de los casos automatizados candidatos con mismo commit, imagen/runner, navegador, semilla de datos y configuración; desactivar retries que oculten el primer resultado.
- [ ] Calcular flaky rate como casos cuyo estado cambia entre repeticiones / casos repetidos únicos; publicar numerador, denominador, repeticiones y fingerprint. Informar si fallos iniciales conocidos se excluyen o no, con la regla fijada antes.
- [ ] Ejecutar el pipeline integral Jenkins en el commit candidato. GitHub Actions build 17 queda como antecedente y no como aprobación de este SHA.
- [ ] Confirmar que pruebas unitarias, integración, Newman, Behave, Playwright, compatibilidad, axe, seguridad y perfiles K6 corren en QA aislado y publican sus artefactos aunque falle una suite.
- [ ] Revisar el gate: no debe haber fallos sin triage, secretos expuestos, artefactos ausentes ni resultados publicados con IDs incorrectos.
- [ ] Repetir la ejecución si hay cambios de código o configuración: cada cambio invalida el resultado previo del candidato.

**Salida verificable:** ejecución final verde vinculada a SHA; artefactos íntegros y descargables; pass rate y flaky rate calculados con reglas documentadas; cobertura y análisis estático del mismo commit.

## Fase 5 — Cerrar métricas y actualizar el informe

**Responsables sugeridos:** líder de QA y redactor del informe.

- [ ] Actualizar una sola fuente de verdad para el informe: matriz de casos, mapa de IDs, registro de defectos, resumen de calidad y run final.
- [ ] Publicar pass rate por IDs únicos y por suite con unidad explícita; cobertura de ejecución del catálogo; cobertura de código; tasa de automatización; defectos por severidad; análisis estático; flaky rate; seguridad y resultados no funcionales.
- [ ] Mantener `N/A` para leakage si todavía no hay release/ventana válida, explicar la fórmula y declarar el seguimiento futuro. No sustituir N/A por 0% para aparentar cierre.
- [ ] Para afirmar leakage numérico, liberar una versión identificada y fijar con el equipo una ventana de observación y un proceso que vincule defectos posliberación a esa versión. Calcular `defectos confirmados posliberación / (defectos preliberación + posliberación) × 100` usando la misma política de deduplicación.
- [ ] No cerrar leakage mientras el valor esté ausente, la ventana siga abierta o el denominador sea cero. Si el numerador medido resulta cero, adjuntar la fuente de incidencias que lo demuestra.
- [ ] Relacionar evidencia con cada OE y comparar metas solo donde la rúbrica define denominador y fórmula. Para el umbral OE7 de 50%, pedir o dejar explícita la fórmula de ponderación; no inventarla.
- [ ] Incluir análisis de causas y decisiones: fallos detectados, arreglos, riesgo residual y limitaciones del ambiente. Adjuntar o enlazar reportes, capturas, logs y resumen del pipeline.
- [ ] Realizar inspección integral del SHA candidato: revisar los cambios de código frente a RF/RNF; leer cobertura de líneas/ramas; clasificar los casos fallidos como producto, prueba, datos o entorno; deduplicar defectos y severidad; comprobar trazabilidad y enumerar riesgos pendientes con impacto, evidencia y acción recomendada.
- [ ] Verificar consistencia final entre informe, matriz, HTML/JSON y enlace al build por SHA/run.

**Salida verificable:** informe final que puede rastrearse desde objetivo → requisito → caso → resultado → evidencia → conclusión, sin porcentajes ambiguos.

## Puertas de aprobación

| Gate | Condición para avanzar |
|---|---|
| Gate A — Línea base | Commit candidato, requisitos canónicos, entorno y catálogo reconciliados. |
| Gate B — Producto | Casos fallidos corregidos/verificados; ningún defecto crítico/alto abierto en alcance; causas restantes triadas. |
| Gate C — Evidencia | Todos los casos aplicables con resultado actual o exclusión aprobada; matriz completa y suite de seguridad documentada. |
| Gate D — CI | Pipeline integral verde en el SHA candidato; resultados reproducibles y artefactos preservados. |
| Gate E — Entrega | Métricas con denominadores, límites y análisis; informe coherente con las fuentes; objetivos mapeados con evidencia. |
| Gate F — Seguimiento | Leakage calculado después de cumplir release y ventana acordadas; hasta entonces queda N/A explícito. |

## Criterios globales de término

El equipo puede concluir la entrega académica cuando Gates A–E estén aprobados y cada objetivo tenga evidencia revisable. Como el leakage es requisito de la rúbrica, la métrica no se considera cerrada hasta Gate F: un `N/A`, celda vacía o `0` sin evidencia verificable no satisface el criterio. Si la ventana posliberación no ha concluido, se puede entregar el resto del proyecto solo declarando expresamente que el cierre total de la rúbrica queda condicionado a esa medición. No se afirmará 100% de cumplimiento basándose solo en pass rate, número de pruebas o umbral de automatización.

## Tablero inicial

| ID | Tarea | Prioridad | Estado inicial | Dependencia |
|---|---|---:|---|---|
| PLAN-01 | Fijar commit, alcance, entorno y requisitos canónicos | P0 | Fase 0 documentada: SHA, repositorio propio, acceso SCM desde Jenkins, ficha de entorno y datos, inventario OE/RF/RNF/HU/CA, y 49 IDs reconciliados. Falta la primera corrida del candidato para obtener métricas actuales. | Ninguna |
| PLAN-02 | Corregir DEF-ACC-001/002/003/006 y verificar casos relacionados | P0 | Pendiente | PLAN-01 |
| PLAN-03 | Diagnosticar y cerrar DEF-INT-006 / TC-NF-INT-002 | P0 | Pendiente | PLAN-01 |
| PLAN-04 | Auditar matriz 49/49 y ejecutar/justificar 13 IDs ausentes | P0 | Pendiente | PLAN-01 |
| PLAN-05 | Integrar ZAP Baseline temporal y mapear controles de seguridad Newman | P1 | Pendiente | PLAN-01 |
| PLAN-06 | Ampliar cobertura de ramas backend y acordar umbrales | P1 | Pendiente | PLAN-01 |
| PLAN-07 | Repetir pruebas con fingerprint fijo y calcular flaky rate | P0 | Pendiente | PLAN-02, PLAN-03, PLAN-04, PLAN-05 |
| PLAN-08 | Correr pipeline integral y validar Gate D | P0 | Pendiente | PLAN-02 a PLAN-07 |
| PLAN-09 | Consolidar informe, matriz y evidencia del SHA final | P0 | Pendiente | PLAN-08 |
| PLAN-10 | Iniciar ventana posliberación y medir defect leakage | P1 | Pendiente | Release aprobada |
| PLAN-11 | Inspeccionar software y analizar calidad de las pruebas | P0 | Pendiente | PLAN-08 |
| PLAN-12 | Integrar SonarQube como análisis complementario de Jenkins | P1 | Recomendado; configuración y ruta LCOV por integrar | PLAN-01, PLAN-06 |

## Referencias

- [Validación de la nueva rúbrica](VALIDACION-RUBRICA-NUEVA-2026-11-28.md)
- [Informe de métricas del build 17](fase-3/CI-BUILD-17-METRICAS-2026-11-13.md)
- [Matriz OE1–OE7 del build 17](fase-4/MATRIZ-OE1-OE7-BUILD-17.md)
- [Resumen estructurado de calidad del build 17](fase-4/quality-summary-build-17.json)
- [Workflow GitHub Actions](../../.github/workflows/quality.yml)
- [Pipeline Jenkins](../../Jenkinsfile)
- Matriz vigente: `Informe/Registro_Casos_Prueba_Dulce_Miel_ACTUAL.xlsx` en el paquete del proyecto.
