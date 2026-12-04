# Triage y plan de remediación OWASP ZAP — 2026-12-01

**Proyecto:** Dulce Miel  
**Candidato inspeccionado:** `a5db5e2d5caf39865b4256dc74587bbe869060ab`  
**Destino:** QA local `http://127.0.0.1:4202/`  
**Ejecución:** OWASP ZAP 2.17.0, spider limitado + passive scan, sin autenticación ni `activeScan`; 41 URLs vistas, 11 endpoints en el resumen; 1 error y 2 advertencias.  
**Evidencia fuente:** [`zap-baseline-2026-12-01.html`](evidencia-zap-2026-12-01/zap-baseline-2026-12-01.html), [`zap-baseline-summary.json`](evidencia-zap-2026-12-01/zap-baseline-summary.json), [`zap-baseline-2026-12-01.log`](zap-baseline-2026-12-01.log).

## Alcance y política

El reporte demuestra respuestas y recursos servidos por QA en ese momento; no representa configuración productiva de Azure ni cubre API directamente, rutas autenticadas, usuario real o todos los flujos. No es pentest ni escaneo activo. No se encontró `SECURITY.md` aplicable en el repositorio; se usa el alcance de QA del reporte y no se asume un estándar del producto que no esté versionado.

Las categorías de abajo separan **severidad del scanner** de **veredicto de triage**. `confirmed` indica que la condición descrita se observa en la respuesta de QA, no que exista explotación. `needs_review` conserva incertidumbre material. Las recomendaciones son cambios propuestos; no se han desplegado ni se consideran corregidos.

## Hallazgos por severidad

| ZAP | Severidad / confianza | Evidencia y triage estático | Prioridad y acción propuesta |
|---|---|---|---|
| Librería JavaScript vulnerable: `@angular/core 17.3.12`, 6 CVE agrupados | Alta / media; **needs_review** | `frontend/package-lock.json` fija Angular 17.3.12. Los advisories oficiales incluyen esa rama/version en rangos afectados; sin embargo las precondiciones descritas para los CVE agrupados no se encontraron en `frontend/src`: no hay atributos `i18n-*`/mensajes ICU, compilación de plantillas o componentes dinámicos desde entradas externas, `@HostBinding` con URLs no confiables ni bootstrap SSR/hydration. Esto reduce evidencia de ruta explotable; la dependencia sigue desactualizada y el triage estático no prueba todos los caminos de ejecución. | **P1.** Identificar una versión Angular mantenida con parches aplicables, revisar breaking changes y dependencias, actualizar core/compiler/CLI de forma coordinada, regenerar lockfile, revisar advisories y repetir cobertura, build, CI y ZAP. No subir solo `@angular/core` aisladamente. |
| CSP: directiva sin fallback | Media; **confirmed para la respuesta observada** | En `GET /favicon.ico` (404) ZAP vio `Content-Security-Policy: default-src 'none'` sin `frame-ancestors`, `form-action` ni `base-uri`, que no heredan `default-src`. Este resultado describe el error de favicon, no la política de todas las rutas. | **P2.** Acordar una política segura con los recursos reales de la SPA; agregar explícitamente `base-uri`, `form-action` y `frame-ancestors`. Revisar también el 404 para que aplique la misma política. |
| CSP no configurada | Media; **confirmed en `/` de QA** | Respuesta raíz observada sin cabecera `Content-Security-Policy`; en cambio el 404 anterior sí llevaba `default-src 'none'`. | **P1.** Implementar primero `Content-Security-Policy-Report-Only`, revisar violaciones con recursos legítimos del frontend/API, luego hacer cumplir la política. Evitar `unsafe-inline`/`unsafe-eval` salvo evidencia técnica y excepción documentada. |
| Configuración Cross-Domain | Media; **wildcard confirmado en recursos públicos de QA; impacto sobre datos/API no demostrado** | El baseline detectó `Access-Control-Allow-Origin: *` en `vendor.js`. El informe GUI suplementario también lo observa en `/`, `runtime.js` y un chunk JS compilado, con múltiples instancias del mismo comportamiento. Son recursos públicos de la SPA; la repetición de la cabecera no es una cantidad equivalente de defectos. El backend define una lista de orígenes y credenciales en `backend/src/main/java/com/dulcemiel/backend/config/SecurityConfig.java`, pero ninguno de los informes demuestra que se probó directamente la API. No se extrapola el hallazgo estático al API. | **P2.** Confirmar si el proxy agrega CORS globalmente y restringir o retirar el wildcard en recursos estáticos si no se necesita. Retestar preflight/orígenes contra API autenticada y no autenticada en QA; conservar una allowlist exacta y mínima para API si la aplicación lo requiere. |
| Falta de defensa anti-clickjacking | Media; **confirmed como hardening gap en `/` de QA** | Respuesta raíz sin `X-Frame-Options` ni `frame-ancestors` de CSP. El proyecto tiene UI de autenticación y cuenta. No se observó una explotación concreta. | **P1.** Definir si la aplicación necesita ser embebida. Si no, usar `frame-ancestors 'none'` y `X-Frame-Options: DENY`; si se necesita, permitir solo orígenes concretos con `frame-ancestors` y validar flujos embebidos. |
| Divulgación de `X-Powered-By` | Baja; **confirmed en QA** | Respuesta observada expone `X-Powered-By: Express`; permite inferir una capa de servidor, sin revelar por sí sola datos o acceso. | **P3.** Quitar el encabezado del servidor/proxy que sirve la SPA o migrar QA a servir el bundle estático de la misma forma que el despliegue destino. |
| Divulgación de versión `Server` | Baja; **confirmed en QA** | Respuesta observada expone `Server: nginx/1.31.10`; no se halló la configuración de ese proxy en este repositorio. | **P3.** En el host/proxy que termina la petición, desactivar banner/version tokens y verificar la respuesta externa. Es una acción de configuración del entorno, no un cambio demostrable en el código de aplicación. |
| Falta `X-Content-Type-Options` | Baja; **confirmed en el recurso de QA reportado** | ZAP encontró recurso(s) sin `X-Content-Type-Options`; algunas respuestas, como el 404 de favicon, sí lo tenían (`nosniff`), lo que sugiere configuración inconsistente por ruta. | **P2.** Agregar `X-Content-Type-Options: nosniff` en el nivel común del servidor/proxy para HTML, JavaScript, CSS y errores; retestar rutas correctas y 404. |
| Aplicación web moderna | Informativa; **not_actionable** | Identificación de tecnología, sin defecto asociado. | No requiere corrección; preservar como dato del scanner. |
| Comentarios sospechosos | Informativa; **not_actionable en la evidencia actual** | La coincidencia fue `// create error before stack unwound to get useful stacktrace later` en `runtime.js`, comentario de código de runtime empaquetado; no se identificaron secretos ni información de operación. | Cerrar como falso positivo/no accionable para esta observación. Revisar de nuevo solo si aparece comentario con credenciales, rutas internas o datos sensibles. |

## Orden de corrección y criterios de cierre

1. **Congelar el perímetro:** identificar qué proxy entrega QA y qué servicio corresponde al despliegue Azure; recuperar configuración versionable. No atribuir headers de localhost a Azure.
2. **P1 — riesgo XSS/dependencias:** acordar y probar actualización Angular a una rama soportada/parcheada; ejecutar pruebas unitarias, funcionales, accesibilidad y build en CI. Resolver el finding de dependencia con inventario de advisories y dependencias transitivas.
3. **P1 — CSP y framing:** publicar CSP en modo Report-Only, revisar reportes de violación, definir `base-uri`, `form-action`, `frame-ancestors` y fuentes estrictamente necesarias; pasar a enforcement tras pruebas. Agregar defensa anti-frame en todas las respuestas.
4. **P2 — headers y CORS:** hacer consistentes `nosniff`, revisar `Access-Control-Allow-Origin` por endpoint y método/preflight en API, eliminar cabeceras globales excesivas.
5. **P3 — banners:** retirar versiones/tecnologías del proxy y de Express; documentar la limitación si el servidor de desarrollo solo es usado en QA.
6. **Regresión de seguridad:** añadir checks de cabeceras y CORS al pipeline; repetir OWASP ZAP Baseline pasivo en QA tras cada remediación. Revisar errores/advertencias del scanner y cubrir rutas/API autenticadas con cuenta sintética antes de ampliar alcance. Escaneo activo requiere alcance y aprobación separados.
7. **Evidencia final:** guardar commit, entorno, configuración, run CI, reporte ZAP previo/posterior, triage actualizado, resultados de regresión y decisión por finding. Cerrar solo hallazgos corregidos y verificados; los restantes permanecen abiertos con motivo/plan.

## Registro operativo para dar seguimiento

Este plan queda **concluido como producto de revisión y recomendación**, no como remediación ejecutada. A la fecha de esta revisión no se asignaron personas ni fechas; las funciones indicadas son sugerencias de coordinación y deben ser asignadas por el equipo.

| ID | Finding | Prioridad | Responsable funcional sugerido | Estado actual | Evidencia requerida para cerrar |
|---|---|---:|---|---|---|
| ZAP-01 | Angular 17.3.12 y advisories agrupados | P1 | Mantenedor frontend + QA | Pendiente de revisión de compatibilidad/actualización; triage `needs_review` | Versión soportada seleccionada, advisories revisados, lockfile, build/CI/regresión y nuevo ZAP en el SHA actualizado |
| ZAP-02 | CSP ausente en `/` | P1 | Responsable de servidor/proxy + frontend | Pendiente | Cabecera `Report-Only`, revisión de reportes, política aprobada, enforcement en rutas de aplicación y error |
| ZAP-03 | Anti-clickjacking ausente | P1 | Responsable de servidor/proxy | Pendiente | `frame-ancestors` (y `X-Frame-Options` si aplica) en rutas y errores, probado por cabeceras |
| ZAP-04 | Directivas CSP incompletas en respuesta 404 | P2 | Responsable de servidor/proxy | Pendiente | `base-uri`, `form-action`, `frame-ancestors` explícitas; repetir solicitud inexistente |
| ZAP-05 | CORS wildcard observado en `vendor.js`; API no inspeccionada | P2 | Backend + responsable de proxy + QA | Pendiente de retest de API; wildcard del estático no demostrado como exposición de datos | Preflight y origen permitido/rechazado en endpoints API, con y sin credenciales; verificar no reflexión arbitraria de Origin |
| ZAP-06 | `X-Content-Type-Options` inconsistente | P2 | Responsable de servidor/proxy | Pendiente | `nosniff` en HTML/assets/API/error aplicables y evidencia de respuesta por ruta |
| ZAP-07 | `X-Powered-By: Express` | P3 | Mantenedor de servidor/proxy | Pendiente | Cabecera ausente en respuesta externa QA |
| ZAP-08 | Banner `Server: nginx/1.31.10` | P3 | Responsable de host/proxy | Pendiente, requiere acceso al entorno | Banner/version omitido o riesgo residual aceptado y documentado |
| ZAP-09 | Aplicación web moderna | Informativo | QA | No accionable | Conservar clasificación informativa; sin corrección necesaria |
| ZAP-10 | Comentario de runtime clasificado sospechoso | Informativo | QA | No accionable para la evidencia revisada | No hay secreto ni dato operacional; reabrir solo ante evidencia distinta |

### Gate para el retest y cierre

- El escaneo original fue **pasivo y no autenticado** sobre QA local. La primera repetición debe usar el mismo alcance y versión comparable para medir cambio; después se agrega, por separado, cobertura de API autenticada con cuenta sintética.
- Adjuntar baseline y retest HTML/JSON/log, fecha/hora, SHA, URL/ambiente, configuración efectiva de proxy, advertencias/errores del scanner y una tabla de findings originales vs. nuevos.
- No declarar “sin alertas” si el scanner tuvo error, rutas omitidas o coverage insuficiente. Los hallazgos no reproducidos se marcan “no observados en retest”, no “corregidos”, salvo que evidencia de configuración/código confirme la remediación.
- Ninguna acción del plan se considera completada por este documento. Active scan/pentest queda fuera de alcance de esta ejecución y requiere una evaluación autorizada específica.

## Limitaciones y conclusión

El hallazgo de dependencia es la señal de mayor prioridad; los advisories asociados enumeran condiciones distintas y el análisis estático no halló los mecanismos específicos requeridos en el código frontend actual. Mantener `needs_review` hasta actualizar dependencias y confirmar ruta/build desplegado. Las cabeceras sin protección están verificadas en el servidor QA observado y requieren corrección en el proxy/configuración efectiva. CORS wildcard se observó en recurso estático público, mientras que el API no quedó dentro de la superficie escaneada. Las alertas informativas se clasifican sin defecto.

### Addendum del informe ZAP GUI recibido el 2026-12-02

El informe generado el 2026-12-01 a las 23:41:41 en ZAP 2.17.0 se conserva por separado en `evidencia-zap-gui-2026-12-01/`. Aporta las mismas señales de dependencia, CSP, anti-clickjacking, CORS y cabeceras del host local, pero su alcance también contiene `content-autofill.googleapis.com` y `clientservices.googleapis.com`. El primer dominio externo presenta tres alertas de bajo/informativo; el segundo no registra alertas. **Se excluyen de la evaluación del producto** y no se incorporan como defectos.

La tabla del sitio QA confirma el wildcard CORS en respuestas de la SPA (`/`, `runtime.js` y JavaScript compilado). El API sigue sin verificación dinámica directa, por lo que su configuración debe validarse aparte. El hallazgo HSTS del reporte corresponde al host externo de Google, no a Dulce Miel, y no genera una acción correctiva para el producto a partir de esta evidencia. Tampoco se cuenta el HTML nuevo como retest comparable: no registra el SHA de la aplicación, la configuración de escaneo ni el modo de ejecución.

El informe fuente muestra tres ocurrencias de una cabecera `X-Goog-Api-Key` en solicitudes al host externo. Para evitar divulgar valores, el archivo HTML versionado reemplaza esos tres valores; el archivo fuente entregado permanece intacto en su ubicación original. Antes de distribuir el reporte fuente, revisar que la clave esté restringida al uso esperado y rotarla si carece de restricciones efectivas.

Fuentes primarias: [Angular security advisories](https://github.com/angular/angular/security/advisories), [CVE-2026-52725](https://github.com/advisories/GHSA-692r-grfm-v8x7), [CVE-2026-50557](https://github.com/advisories/GHSA-f3m7-gqxr-g87x), [CVE-2026-32635](https://github.com/advisories/GHSA-g93w-mfhg-p222), [CVE-2026-88057](https://github.com/advisories/GHSA-hh8m-fm6v-7cvg), [CVE-2026-27970](https://github.com/advisories/GHSA-prjf-86w9-mfqv) y [CVE-2026-54267](https://github.com/advisories/GHSA-rgjc-h3x7-9mwg).
