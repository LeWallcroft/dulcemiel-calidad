# Hallazgos de confiabilidad SonarQube y plan de remediación

**Proyecto SonarQube:** Dulce Miel  
**Instancia:** SonarQube Community Build `26.11.0.134175` en localhost  
**Revisión:** 2026-12-01  
**Estado de calidad observado:** Quality Gate aprobado; 6 issues abiertos de confiabilidad Medium (5 TypeScript y 1 Java), 0 issues de seguridad, 0 hotspots nuevos. Los issues permanecen abiertos; este documento no representa una remediación.

## Evidencia visual y verificabilidad

La lista filtrada en SonarQube mostró exactamente seis issues abiertos de `Dulce Miel`: uno en `SecurityConfig.java` y cinco en los archivos frontend indicados abajo. La captura de la sesión de revisión quedó adjunta al hilo Codex del 2026-12-01. La instancia local no permitió descargar/guardar la captura como archivo del repositorio durante esta sesión, por lo que no se declara una captura versionada. La evidencia reproducible es el listado del proyecto en [SonarQube Issues](http://localhost:9000/issues?issueStatuses=OPEN%2CCONFIRMED&projects=Dulce-Miel), sujeto a que la instancia local continúe disponible.

El listado general de SonarQube contiene 14 issues en tres proyectos, incluyendo un demo de Sonar y Aula Nova. Los conteos de este análisis se limitan a `Dulce Miel` (6) y no mezclan los otros proyectos.

## Inventario y significado

| Hallazgo | Ubicación observada | Qué significa / riesgo | Severidad y veredicto |
|---|---|---|---|
| Regex con retroceso superlineal (`java:S8786`) | `backend/src/main/java/com/dulcemiel/backend/config/SecurityConfig.java:40`; `replaceAll("/+$", "")` | El motor de regex podría consumir tiempo superlineal ante una entrada patológica. El valor observado es configuración `frontendUrl`, no entrada directa de una petición; el riesgo de explotación remota no está demostrado. Aun así, evitar la regex elimina el patrón y reduce fragilidad. | Medium, Reliability; issue abierto |
| Promesa sin gestión (`typescript:S9383`) | `frontend/src/app/autenticaciones/admin.guard.ts:12` | `router.navigate()` devuelve una promesa iniciada por el guard pero no esperada ni gestionada; un rechazo puede quedar sin tratamiento y el guard puede concluir antes de la navegación. | Medium, Reliability; abierto |
| Promesa sin gestión (`typescript:S9383`) | `frontend/src/app/autenticaciones/auth.guard.ts:12` | Mismo patrón en redirección de autenticación. | Medium, Reliability; abierto |
| Promesa sin gestión (`typescript:S9383`) | `frontend/src/app/autenticaciones/auth.service.ts:80` | La limpieza/redirección de sesión inicia navegación sin propagar ni gestionar su promesa. | Medium, Reliability; abierto |
| Promesa sin gestión (`typescript:S9383`) | `frontend/src/app/modules/productos/detalle-producto/detalle-producto.component.ts:66` | El flujo de identificador de producto inválido inicia navegación y no gestiona el resultado asíncrono. | Medium, Reliability; abierto |
| Promesa sin gestión (`typescript:S9383`) | `frontend/src/app/modules/seguimiento/detalle-pedido/detalle-pedido.component.ts:71` (la UI actual muestra línea 71; el inventario anterior reportó 74) | El flujo de identificador de pedido inválido inicia navegación sin manejar la promesa. La diferencia 71/74 puede deberse a un análisis/candidato distinto; confirmar línea al tomar nuevo baseline del SHA que se remediará. | Medium, Reliability; abierto |

Sonar clasifica estos issues como **Reliability**, no vulnerabilidades de seguridad confirmadas. Un Quality Gate aprobado no significa que no haya issues: significa que se cumplieron las condiciones configuradas para ese gate.

## Plan priorizado

| ID | Prioridad | Trabajo propuesto | Criterios de cierre verificables |
|---|---|---|---|
| SQ-REL-01 | P1 | En los dos guards, retornar `UrlTree` (`router.parseUrl(...)`) en la rama de redirección en vez de disparar `navigate()` y devolver `false`. Preservar autorización, destino y query params que apliquen. | Pruebas unitarias para acceso permitido, no autenticado/no autorizado y destino; build/unit CI verde; nuevo análisis del mismo SHA marca ambos issues corregidos o resueltos. |
| SQ-REL-02 | P1 | Revisar el contrato y todos los llamadores de `AuthService.limpiarSesion`. Propagar/esperar resultado de navegación si forma parte del contrato; si no, tratar rechazo explícitamente con registro y comportamiento de respaldo. No silenciar con `void` sin justificar. | Pruebas de logout/expiración (navegación exitosa y rechazo controlado); tipos de retorno coherentes en los llamadores; CI verde y issue resuelto por análisis nuevo. |
| SQ-REL-03 | P2 | Para identificadores inválidos en detalle de producto y pedido, preferir guard/resolver que retorne `UrlTree`; como alternativa local, gestionar Promise y error de navegación explícitamente. | Pruebas de rutas válidas/invalidas, navegación y fallback; CI verde y ambos issues resueltos en análisis nuevo. |
| SQ-REL-04 | P2 | Sustituir `replaceAll("/+$", "")` por una rutina lineal que recorte los `/` finales (tras `strip`) y defina qué hacer ante cadena vacía. | Pruebas unitarias: sin slash, uno/múltiples slashes, whitespace, vacío y solo slashes; CI verde y `java:S8786` resuelto en análisis nuevo. |

**Responsables sugeridos por función, no asignados:** mantenedor frontend para SQ-REL-01/02/03; mantenedor backend para SQ-REL-04; QA para pruebas y evidencia de cierre. No se atribuyen responsables personales ni fechas no acordadas.

## Secuencia de verificación

1. Fijar el SHA de implementación y confirmar líneas/rules en SonarQube para evitar mezclar fingerprints.
2. Implementar los cambios sin alterar las reglas de autorización ni los mensajes de navegación.
3. Añadir pruebas unitarias/regresión que cubran ramas correctas, redirecciones, fallos de navegación y valores de configuración límite.
4. Ejecutar CI y guardar reportes de pruebas.
5. Analizar exactamente el mismo SHA en SonarQube; registrar fecha, Quality Gate, cobertura, issues restantes y enlaces/capturas descargables.
6. Cerrar issues solo si el análisis nuevo los marca corregidos y las pruebas relacionadas pasan. Si una regla no aplica, justificar y documentar la decisión en SonarQube; no degradar la severidad para elevar métricas.

## Interpretación y límites

En el análisis archivado para el candidato de CI, la cobertura de `50.1%` corresponde al backend incluido (484 líneas); el frontend no aportó `lcov.info`, así que no debe interpretarse como cobertura global del sistema. En nueva revisión, comprobar alcance y archivos incluidos. La UI de issues mostró dos copias adicionales de hallazgos bajo el proyecto demo de SonarQube; no son hallazgos adicionales de la aplicación evaluada.

Las recomendaciones concuerdan con la guía de Sonar para regex con retroceso y promesas no gestionadas: [reglas JavaScript/TypeScript de SonarSource](https://github.com/SonarSource/SonarJS/blob/master/packages/analysis/src/jsts/rules/README.md), [historial de la regla S9383](https://github.com/SonarSource/SonarJS/blob/master/packages/analysis/src/jsts/rules/CHANGELOG.md), [no-floating-promises](https://typescript-eslint.io/rules/no-floating-promises/) y [regexes y backtracking](https://www.sonarsource.com/blog/crafting-regexes-to-avoid-stack-overflows/).
