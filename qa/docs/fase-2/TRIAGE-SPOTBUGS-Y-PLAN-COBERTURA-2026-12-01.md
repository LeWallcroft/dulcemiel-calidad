# Triage SpotBugs y propuesta de cobertura de ramas

**Candidato de análisis:** `619921f397c0441147ae4780d0cf7af9c35ebc92`, GitHub Actions run `46579427327`, build 11.  
**Fuentes:** `evidencia-ci-2026-12-01/spotbugs-build-11.xml`, `github-quality-summary-build-11.json`, `jacoco-html-build-11/jacoco.csv`, `jacoco-build-11.xml` y `frontend-coverage-build-11/`.

## SpotBugs

La corrida contiene 9 observaciones P2 del analizador: 8 `EI_EXPOSE_REP2` y 1 `CT_CONSTRUCTOR_THROW`. El resumen del build compara las nueve como existentes con la línea base de run `43408870524`; registra 0 nuevas. P2 es prioridad del analizador y no severidad confirmada del producto. No hay evidencia para contarlas como nueve defectos de producto.

| Regla | Clases observadas | Contexto en fuente | Dictamen y tratamiento |
|---|---|---|---|
| `EI_EXPOSE_REP2` (8) | `AuthController`, `CarritoController`, `DashboardController`, `ImagenesController`, `PedidosController`, `ProductosController`, `PromocionesController`, `SitioController` | Los controladores conservan dependencias de constructor en campos `final`, principalmente `JdbcTemplate` y beans de servicios (`AuthSupport`, `ImageUrlService`, `JwtService`, `ResponseService`). Son referencias compartidas gestionadas por Spring; no son colecciones/arrays mutables expuestos como respuesta o propiedad de dominio. | Aceptación contextual de bajo riesgo para este patrón de inyección. Sin supresión global ni conversión a copia defensiva: copiar servicios o `JdbcTemplate` no sería una mitigación válida. Mantener baseline y revisar si una observación futura señala un DTO, colección o array retornado/aceptado por una ruta de producto. |
| `CT_CONSTRUCTOR_THROW` (1) | `JwtService` | El constructor normaliza el secreto y llama `Keys.hmacShaKeyFor(...)`; una configuración de clave inválida puede arrojar excepción durante la creación del bean. | Riesgo de configuración/startup, no vulnerabilidad demostrada. Mantener abierto como hardening de configuración: validar presencia, longitud en bytes UTF-8 y expiración positiva con mensaje explícito, sin rellenar secretos débiles; cubrir secreto ausente/corto y valores válidos con pruebas. No suprimir hasta implementar esa validación y volver a analizar. |

**Límite de procedencia:** el resumen registra la baseline usada y la clasificación del build, pero la revisión local no pudo resolver el commit `c658f57e687c7549992883801b0a3f607ed46a9f` citado dentro del archivo de línea base en este checkout. Por ello se conserva la clasificación reproducida por CI (0 nuevas / 9 existentes) y se recomienda mantener el artefacto del run de baseline junto a futuras comparaciones; no se declara una revisión independiente de toda la historia de la línea base.

## Cobertura de ramas observada

| Módulo | Ramas cubiertas / totales | Cobertura | Ramas no cubiertas |
|---|---:|---:|---:|
| Backend Java | 115 / 366 | 31,42 % | 251 |
| Frontend Angular/Karma | 18 / 39 | 46,15 % | 21 |

La cobertura mide ejecución estructural y no equivale a corrección ni a aprobación de la rúbrica. La rúbrica pide métricas, análisis y mejora sustentada; en el texto recibido no fija umbral mínimo de ramas. Además, el proyecto ya tiene una política interna en `qa/metrics/coverage-targets.json`: siguiente incremento de **+5 puntos porcentuales** sobre la baseline por componente y revisión, sin gate de aprobación todavía.

| Componente | Baseline guardada (build 16) | Siguiente objetivo de la política | Build 11 medido | Distancia orientativa al objetivo |
|---|---:|---:|---:|---:|
| Java · líneas | 50,11 % | 55,11 % | 51,65 % | 3,46 pp |
| Java · ramas | 28,73 % | 33,73 % | 31,42 % | 2,31 pp |
| Angular · líneas | 73,40 % | 78,40 % | 70,95 % | 7,45 pp |
| Angular · ramas | 56,00 % | 61,00 % | 46,15 % | 14,85 pp |

Las distancias son orientación aritmética frente a los valores guardados, no atribución de mejora entre versiones: la baseline es build 16/commit `2569f435...`, cuyo objeto no está en el repositorio local, y las suites/código evaluados no tienen un fingerprint común demostrado. Antes de declarar el incremento alcanzado, recuperar esa evidencia o congelar una nueva baseline comparable y medir la suite siguiente en el mismo componente/herramienta.

### Orden de mejora basado en JaCoCo build 11

| Prioridad | Área / evidencia de ramas faltantes | Casos de prueba a diseñar | Justificación |
|---|---|---|---|
| 1 | `SitioController`: 52 ramas sin cubrir de 52; `PromocionesController`: 34/34 | Autorización ausente/no-admin/admin; campos requeridos nulos/vacíos; recurso existente/inexistente; carga ausente/vacía/no admitida y persistencia correcta. Mockear dependencias y verificar códigos y ausencia de escrituras en rechazos. | Rutas administrativas con validación y escritura; buenos candidatos para combinar autorización y clases límite. |
| 2 | `AuthController`: 38 sin cubrir de 53; `ProductosController`: 12 sin cubrir de 36; `DashboardController`: 2/2 | Registro válido, correo duplicado, encoder/JWT y fallos de persistencia; producto inválido, imagen opcional/ausente, identificador inexistente, permisos; dashboard con sesión inválida y rol permitido. | Autenticación/autorización y validación de entrada afectan límites de seguridad y de datos. |
| 3 | `ImagenesController`: 10/10; `ImageUrlService`: 14/14 | Imagen inexistente, extensión/content-type y URL persistida válida/no válida, de acuerdo con contrato actual; asegurar manejo controlado de 404 y datos de imagen. | Ambas clases están esencialmente sin ejercicio en ramas; validar primero el comportamiento contractual antes de agregar aserciones. |
| 4 | `CarritoController`: 2 de 23; `PedidosController`: 22 de 58 | Carrito vacío/inexistente, cantidad y stock límite; pedido propio/no propio, vacío, conflicto de stock, rollback/error SQL y estados de administración. | Ramas cercanas a integridad transaccional. Ya hay buena cobertura relativa en carrito; añadir solo los caminos de rechazo y fallo identificados. |
| 5 | `SecurityConfig`: 2 de 4; `AuthSupport`: 2 de 8; `JwtService`: 1 de 6 | Rutas públicas/protegidas, rol inválido, token expirado/mal formado y secreto/configuración inválida. | Ayuda a demostrar denegación segura, no solo acceso correcto. |

### Acciones y medición

1. Crear primero pruebas unitarias pequeñas con mocks para ramas de validación, rechazo y ausencia, priorizando `SitioController`, `PromocionesController` y autenticación/productos.
2. Dejar integración SQL para ramas transaccionales de pedido/carrito, verificando que la excepción no deje cambios parciales.
3. Agregar pruebas Karma solo para condicionales de componentes/servicios Angular que el reporte HTML muestre como rojos; el resumen agregado por sí solo no identifica qué componente conviene tocar.
4. Ejecutar CI en el mismo runner y candidato de código; guardar JaCoCo XML/HTML y `coverage-final.json`; comparar fracciones cubiertas/total por módulo. Añadir casos de prueba no justificados solo para subir porcentaje no mejora la evidencia.
5. No fijar meta de 100% en código legado. Acordar umbral de ramas para módulos críticos y evitar regresiones con un delta verificable en cada corte.

## Aplicación a la rúbrica

- **Sí aplica** porque la rúbrica exige reportar cobertura y analizar problemas/proponer mejoras con evidencia técnica; JaCoCo y Karma ya aportan la línea base y este análisis identifica las áreas concretas.
- **No fija explícitamente** un porcentaje de ramas ni exige cero hallazgos SpotBugs. Las coberturas 31,42 %/46,15 % son resultados, no un fallo automático de rúbrica.
- **Sí existe** una meta interna de +5 pp para la siguiente iteración de revisión (`report-and-review`). Esa meta orienta y debe atenderse para afirmar mejora del plan interno, pero no es un quality gate obligatorio aún; el candidato no demuestra haberla alcanzado de forma comparable.
- El trabajo de pruebas adicional no reemplaza la evidencia obligatoria de resultados ni cierra los defectos manuales de Narrador. Al implementarlo, debe volver a ejecutarse CI; los valores de build 11 no se alteran retrospectivamente.

