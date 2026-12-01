# Inventario versionado de requisitos — Dulce Miel

**Versión:** 1.0 · **Fecha de corte:** 1 de diciembre de 2026 · **Rama:** qa/phase2-coverage.
**Candidato funcional con CI:** 619921f397c0441147ae4780d0cf7af9c35ebc92 (GitHub Actions run 46579427327, build 11). El HEAD local 9ed86726dee6861af0d8b67f570c5ba6ace9e165 solo agrega documentación; frontend no difiere del candidato. El frontend QA se reconstruyó el 2026-12-01, backend y SQL quedaron intactos, y http://127.0.0.1:4202/ respondió HTTP 200 tras iniciar.

## Fuentes y control de versión

- Informe fuente: Informe_Final_ENTREGA_2026-11-13.docx; SHA-256 ebe89336fa5843e799f257f3b799cc8806afd7ca7011e1a1d82f4b6c3d29def9. Requisitos de Anexo A, historias/criterios de Anexo C.
- Libro de casos fuente: Informe/Registro_Casos_Prueba_Dulce_Miel_ACTUAL.xlsx; SHA-256 previamente verificado 12b95ca32f18a48119c3f72cb3f815c255b90e71b1b94c797cfb955c9464846f. Contiene 49 casos; TC-F-026 fue añadido después.
- Matriz ejecutada: MATRIZ-INTEGRAL-50-CASOS-2026-11-30.md; corte 619921f, build 11.
- TestLink, proyecto Dulce Miel / suite Casos de prueba - Dulce Miel: TC-F-026 creado como DM-50, versión 1, estado Draft, prioridad alta, ejecución manual. El ID interno se verificó en la base TestLink de solo lectura: testcaseid 238, version node 239, external ID numérico 50.

## Resumen

| Familia | IDs | Cantidad | Con al menos un caso enlazado |
|---|---|---:|---:|
| Historias de usuario | HU01–HU09 | 9 | 9/9 |
| Criterios de aceptación | CA01–CA34 | 34 | 34/34 |
| Requisitos funcionales | RF01–RF09 | 9 | 9/9 |
| Requisitos no funcionales | RNF01–RNF06 | 6 | 6/6 |

**Denominador canónico: 58 IDs** (9 HU + 34 CA + 9 RF + 6 RNF). El enlace a un caso no prueba aprobación ni pondera el objetivo.

**Trazabilidad de diseño en la matriz: 58/58 requisitos base (100 %) tienen al menos un caso relacionado.** Esta es cobertura de vínculo requisito→caso; no es porcentaje de ejecución, aprobación ni cumplimiento funcional. Los dos casos manuales de accesibilidad continúan fallidos y el cambio WhatsApp se conserva aparte del denominador canónico.

## Historias de usuario

| ID | Función | Necesidad | Criterios | Casos relacionados |
|---|---|---|---|---|
| HU01 | Registro de cliente | Como visitante, quiero crear una cuenta mediante un formulario accesible para acceder a las funciones de compra sin barreras de interacción. | CA01, CA02, CA20, CA21, CA32, CA33, CA34 | TC-F-001, TC-F-002, TC-F-025, TC-NF-ACC-001, TC-NF-ACC-002, TC-NF-ACC-013, TC-NF-ACC-014, TC-NF-ACC-015 |
| HU02 | Inicio de sesión | Como usuario registrado, quiero iniciar sesión mediante controles comprensibles y operables para acceder a las funciones correspondientes a mi rol. | CA03, CA04, CA22 | TC-F-003, TC-F-004, TC-NF-ACC-003, TC-NF-ACC-013, TC-NF-ACC-014, TC-NF-ACC-015 |
| HU03 | Consulta de catálogo | Como visitante, quiero consultar un catálogo accesible para conocer los productos, precios y disponibilidad independientemente de la forma en que navegue. | CA05, CA06, CA23, CA24 | TC-F-005, TC-F-006, TC-NF-ACC-004, TC-NF-ACC-005, TC-NF-ACC-013, TC-NF-ACC-014, TC-NF-ACC-015 |
| HU04 | Detalle del producto | Como visitante, quiero revisar el detalle de un producto con información perceptible y comprensible para conocer su descripción, precio y disponibilidad. | CA07, CA08, CA25 | TC-F-007, TC-F-008, TC-NF-ACC-006, TC-NF-ACC-013, TC-NF-ACC-014, TC-NF-ACC-015 |
| HU05 | Gestión del carrito | Como cliente, quiero añadir, modificar y eliminar productos mediante controles accesibles para preparar mi compra de forma autónoma. | CA09, CA10, CA11, CA26, CA27 | TC-F-009, TC-F-010, TC-F-011, TC-F-012, TC-F-021, TC-F-022, TC-F-023, TC-NF-ACC-007, TC-NF-ACC-008, TC-NF-ACC-013, TC-NF-ACC-014, TC-NF-ACC-015 |
| HU06 | Registro de pedido | Como cliente, quiero confirmar mi pedido mediante un proceso accesible y con validaciones comprensibles para registrar correctamente la compra. | CA12, CA13, CA28, CA29 | TC-F-013, TC-F-014, TC-F-023, TC-F-026, TC-NF-ACC-009, TC-NF-ACC-010, TC-NF-ACC-013, TC-NF-ACC-014, TC-NF-ACC-015 |
| HU07 | Seguimiento de pedido | Como cliente, quiero consultar mis pedidos mediante una estructura accesible para conocer su estado y detalle sin depender únicamente de elementos visuales. | CA14, CA15, CA30 | TC-F-015, TC-F-016, TC-NF-ACC-011, TC-NF-ACC-013, TC-NF-ACC-014, TC-NF-ACC-015 |
| HU08 | Gestión de productos | Como administrador, quiero crear y actualizar productos incluyendo información comprensible y alternativas textuales para mantener un catálogo correcto y accesible. | CA16, CA17, CA31 | TC-F-017, TC-F-018, TC-F-024, TC-NF-ACC-012, TC-NF-ACC-013, TC-NF-ACC-014, TC-NF-ACC-015 |
| HU09 | Gestión de pedidos | Como administrador, quiero actualizar el estado de los pedidos mediante controles operables y claramente identificados para reflejar su atención sin introducir barreras de uso. | CA18, CA19, CA31, CA32, CA33, CA34 | TC-F-019, TC-F-020, TC-NF-ACC-012, TC-NF-ACC-013, TC-NF-ACC-014, TC-NF-ACC-015 |

## Criterios de aceptación

| ID | HU | Condición verificable (Dado / Cuando / Entonces) | Casos relacionados |
|---|---|---|---|
| CA01 | HU01 | Dado un correo no registrado y datos válidos; Cuando el visitante completa y envía el formulario de registro; Entonces el sistema crea la cuenta, confirma el registro con un mensaje comprensible y mantiene disponible la información necesaria para continuar. | TC-F-001, TC-F-025 |
| CA02 | HU01 | Dado un correo que ya pertenece a una cuenta; Cuando el visitante intenta registrarlo nuevamente; Entonces el sistema rechaza la operación, conserva los datos que puedan reutilizarse y comunica el error de forma comprensible. | TC-F-002 |
| CA03 | HU02 | Dado un usuario activo con credenciales válidas; Cuando inicia sesión; Entonces el sistema autentica al usuario, habilita únicamente las opciones de su rol y permite identificar la sección a la que fue dirigido. | TC-F-003 |
| CA04 | HU02 | Dadas credenciales incorrectas o una cuenta inactiva; Cuando se intenta iniciar sesión; Entonces el acceso es rechazado, se informa el problema sin revelar información sensible y el usuario puede volver a intentar la operación. | TC-F-004 |
| CA05 | HU03 | Dado que existen productos publicados; Cuando el visitante abre el catálogo; Entonces visualiza nombre, precio, disponibilidad e imagen o información equivalente de cada producto, sin perder datos esenciales para comprender la oferta. | TC-F-005 |
| CA06 | HU03 | Dado que un producto está agotado o discontinuado; Cuando se consulta el catálogo público; Entonces el sistema comunica su condición y no permite tratarlo como disponible para la compra ni depende únicamente del color para indicar ese estado. | TC-F-006 |
| CA07 | HU04 | Dado un identificador de producto existente; Cuando el visitante abre su detalle; Entonces visualiza descripción, precio, stock, categoría e imagen o alternativa textual correspondientes al producto. | TC-F-007 |
| CA08 | HU04 | Dado un identificador inexistente; Cuando se solicita el detalle; Entonces el sistema informa que el producto no fue encontrado mediante un mensaje comprensible y mantiene una navegación recuperable. | TC-F-008 |
| CA09 | HU05 | Dado un cliente autenticado y un producto disponible; Cuando añade una cantidad válida al carrito; Entonces el producto aparece una sola vez con la cantidad y precio correctos, y el cambio puede ser percibido por el usuario. | TC-F-009 |
| CA10 | HU05 | Dado un producto contenido en el carrito; Cuando el cliente modifica o elimina la cantidad; Entonces el carrito refleja el cambio, recalcula el total sin valores negativos y comunica el resultado sin depender solo de una señal visual. | TC-F-010, TC-F-011, TC-F-021, TC-F-022 |
| CA11 | HU05 | Dada una cantidad mayor que el stock disponible; Cuando el cliente intenta guardarla; Entonces el sistema rechaza la cantidad, explica la restricción de forma comprensible y conserva una vía operable para corregirla. | TC-F-012, TC-F-021, TC-F-022, TC-F-023 |
| CA12 | HU06 | Dado un cliente autenticado con carrito válido y datos de entrega completos; Cuando confirma el pedido; Entonces el sistema genera un número único, registra los detalles, calcula el total, vacía el carrito y presenta una confirmación perceptible y comprensible. | TC-F-013, TC-F-023 |
| CA13 | HU06 | Dado un carrito vacío o datos de entrega incompletos; Cuando el cliente intenta confirmar; Entonces el pedido no se registra y las validaciones identifican qué dato debe corregirse sin utilizar únicamente el color. | TC-F-014 |
| CA14 | HU07 | Dado un cliente autenticado con pedidos registrados; Cuando abre la sección de seguimiento; Entonces solo visualiza sus pedidos con número, fecha, total y estado mediante una estructura que permite identificar cada dato y su relación. | TC-F-015 |
| CA15 | HU07 | Dado un pedido perteneciente al cliente; Cuando abre su detalle; Entonces visualiza productos, cantidades, subtotales, datos de entrega y estado del pedido con una organización comprensible y navegable. | TC-F-016 |
| CA16 | HU08 | Dado un administrador autenticado y datos válidos de producto; Cuando crea o actualiza el producto; Entonces el catálogo conserva los cambios, respeta precio y stock no negativos y permite registrar una descripción o alternativa textual para la imagen informativa. | TC-F-017, TC-F-024 |
| CA17 | HU08 | Dado un usuario sin permisos administrativos; Cuando intenta utilizar una operación protegida de productos; Entonces el sistema rechaza la solicitud, no modifica información y comunica la restricción de acceso sin exponer datos sensibles. | TC-F-018 |
| CA18 | HU09 | Dado un administrador autenticado y un pedido existente; Cuando selecciona un estado permitido; Entonces el pedido conserva el nuevo estado, este puede consultarse posteriormente y el cambio se comunica de forma perceptible. | TC-F-019 |
| CA19 | HU09 | Dado un estado no permitido o un pedido inexistente; Cuando se intenta actualizar; Entonces el sistema rechaza la operación, no altera los pedidos registrados y presenta un mensaje comprensible que permite continuar. | TC-F-020 |
| CA20 | HU01 | Dado un visitante que utiliza únicamente el teclado; Cuando recorre y completa el formulario de registro; Entonces puede alcanzar, completar y enviar todos los campos y controles en un orden lógico, sin utilizar el mouse y con foco visible. | TC-NF-ACC-001 |
| CA21 | HU01 | Dado un visitante que utiliza una tecnología de asistencia; Cuando accede a los campos o provoca una validación del registro; Entonces cada campo posee un nombre accesible y cada error identifica el campo afectado y la corrección requerida. | TC-NF-ACC-002 |
| CA22 | HU02 | Dado un usuario que utiliza teclado o lector de pantalla; Cuando accede al inicio de sesión e intenta autenticarse; Entonces los campos, el botón de ingreso, los errores y el estado del proceso pueden identificarse y utilizarse sin depender exclusivamente de información visual. | TC-NF-ACC-003 |
| CA23 | HU03 | Dado un visitante que consulta el catálogo con lector de pantalla; Cuando recorre los productos publicados; Entonces las imágenes informativas disponen de alternativa textual útil y los enlaces o botones comunican claramente su propósito. | TC-NF-ACC-004 |
| CA24 | HU03 | Dado un visitante que consulta precios, disponibilidad, promociones o estados del catálogo; Cuando se presenta información mediante color, iconos o estilos visuales; Entonces la misma información dispone también de texto, etiqueta u otro medio que permita comprenderla sin depender exclusivamente del color. | TC-NF-ACC-005 |
| CA25 | HU04 | Dado un visitante que navega mediante teclado; Cuando accede al detalle del producto y a sus acciones; Entonces puede recorrer y activar todos los controles interactivos con teclado, manteniendo un orden de foco lógico y visible. | TC-NF-ACC-006 |
| CA26 | HU05 | Dado un cliente que utiliza teclado o tecnología de asistencia; Cuando modifica cantidades, elimina productos o continúa con la compra; Entonces todas las acciones del carrito son operables sin mouse y cada control comunica su nombre, función y estado. | TC-NF-ACC-007 |
| CA27 | HU05 | Dado que cambia la cantidad o se elimina un producto; Cuando cambia el total u otra información relevante del carrito; Entonces el cambio puede ser percibido por el usuario y no se comunica exclusivamente mediante una modificación visual. | TC-NF-ACC-008 |
| CA28 | HU06 | Dado un cliente que completa los datos de entrega; Cuando existe un campo obligatorio, inválido o incompleto; Entonces el campo posee una etiqueta comprensible y el error indica qué debe corregirse, sin utilizar únicamente el color para señalarlo. | TC-NF-ACC-009 |
| CA29 | HU06 | Dado un cliente que navega únicamente mediante teclado; Cuando completa el proceso desde el carrito hasta la confirmación del pedido; Entonces puede realizar el recorrido completo sin bloqueos de teclado ni pérdida injustificada del foco. | TC-NF-ACC-010 |
| CA30 | HU07 | Dado un cliente que utiliza lector de pantalla; Cuando consulta la lista y el detalle de sus pedidos; Entonces títulos, estados, datos y controles presentan una estructura semántica que permite comprender y recorrer la información. | TC-NF-ACC-011 |
| CA31 | HU08-HU09 | Dado un administrador que utiliza únicamente el teclado; Cuando utiliza formularios, tablas y acciones administrativas de productos o pedidos; Entonces las operaciones esenciales son accesibles mediante teclado, presentan foco visible y los controles poseen nombres que describen su propósito. | TC-NF-ACC-012 |
| CA32 | HU01-HU09 | Dado cualquier usuario de la plataforma; Cuando aumenta el zoom del navegador hasta 200 %; Entonces el contenido de los recorridos evaluados continúa siendo legible y operable sin pérdida de información o funcionalidad esencial. | TC-NF-ACC-013 |
| CA33 | HU01-HU09 | Dado cualquier usuario de la plataforma; Cuando utiliza textos, botones, campos, enlaces, mensajes o indicadores necesarios para completar una tarea; Entonces los elementos evaluados mantienen el contraste aplicable de WCAG 2.2 nivel AA respecto de su fondo y el contenido sigue siendo comprensible. | TC-NF-ACC-014 |
| CA34 | HU01-HU09 | Dado que el usuario navega por cualquiera de los recorridos seleccionados; Cuando cambia entre páginas y funciones principales; Entonces la estructura, los títulos, los controles y el orden de navegación son consistentes y permiten identificar la ubicación actual y cómo continuar. | TC-NF-ACC-015 |

## Requisitos funcionales

| ID | Descripción | Trazabilidad fuente | Casos relacionados |
|---|---|---|---|
| RF01 | Registro de cliente: permitir crear una cuenta con datos válidos y rechazar de forma comprensible un correo ya registrado. | HU01 / CA01–CA02, CA20–CA21 | TC-F-001, TC-F-002, TC-F-025, TC-NF-ACC-001, TC-NF-ACC-002, TC-NF-ACC-013, TC-NF-ACC-014, TC-NF-ACC-015 |
| RF02 | Inicio de sesión y control de acceso: autenticar cuentas activas con credenciales válidas, habilitar las opciones del rol y rechazar credenciales incorrectas o cuentas inactivas sin revelar información sensible. | HU02 / CA03–CA04, CA22 | TC-F-003, TC-F-004, TC-NF-ACC-003, TC-NF-ACC-013, TC-NF-ACC-014, TC-NF-ACC-015 |
| RF03 | Consulta de catálogo: mostrar productos publicados con nombre, precio, disponibilidad e imagen o información equivalente, e impedir que un producto agotado o discontinuado sea tratado como disponible para compra. | HU03 / CA05–CA06, CA23–CA24 | TC-F-005, TC-F-006, TC-NF-ACC-004, TC-NF-ACC-005, TC-NF-ACC-013, TC-NF-ACC-014, TC-NF-ACC-015 |
| RF04 | Detalle del producto: presentar descripción, precio, stock, categoría e imagen o alternativa textual; ante un identificador inexistente, informar la situación y mantener una navegación recuperable. | HU04 / CA07–CA08, CA25 | TC-F-007, TC-F-008, TC-NF-ACC-006, TC-NF-ACC-013, TC-NF-ACC-014, TC-NF-ACC-015 |
| RF05 | Gestión del carrito: permitir añadir, modificar y eliminar productos; las cantidades deben respetar el stock y el total debe recalcularse sin valores negativos. | HU05 / CA09–CA11, CA26–CA27 | TC-F-009, TC-F-010, TC-F-011, TC-F-012, TC-F-021, TC-F-022, TC-F-023, TC-NF-ACC-007, TC-NF-ACC-008, TC-NF-ACC-013, TC-NF-ACC-014, TC-NF-ACC-015 |
| RF06 | Registro de pedido: con carrito válido y datos de entrega completos, generar número único, conservar detalle y total, actualizar stock y vaciar carrito; si faltan condiciones, no registrar la operación. | HU06 / CA12–CA13, CA28–CA29 | TC-F-013, TC-F-014, TC-F-023, TC-NF-ACC-009, TC-NF-ACC-010, TC-NF-ACC-013, TC-NF-ACC-014, TC-NF-ACC-015 |
| RF07 | Seguimiento de pedidos: permitir al cliente consultar únicamente sus pedidos y acceder a productos, cantidades, subtotales, datos de entrega y estado. | HU07 / CA14–CA15, CA30 | TC-F-015, TC-F-016, TC-NF-ACC-011, TC-NF-ACC-013, TC-NF-ACC-014, TC-NF-ACC-015 |
| RF08 | Administración de productos: permitir al administrador crear y actualizar productos con precio y stock no negativos; usuarios sin permisos no deben modificar información protegida. | HU08 / CA16–CA17, CA31 | TC-F-017, TC-F-018, TC-F-024, TC-NF-ACC-012, TC-NF-ACC-013, TC-NF-ACC-014, TC-NF-ACC-015 |
| RF09 | Administración de pedidos: permitir al administrador actualizar únicamente estados válidos; estados no permitidos o pedidos inexistentes deben rechazarse sin alterar registros. | HU09 / CA18–CA19, CA31 | TC-F-019, TC-F-020, TC-NF-ACC-012, TC-NF-ACC-013, TC-NF-ACC-014, TC-NF-ACC-015 |

## Requisitos no funcionales

| ID | Atributo y condición | Base de verificación | Casos relacionados |
|---|---|---|---|
| RNF01 | Accesibilidad e inclusión: recorridos operables por teclado, foco visible y orden lógico, nombres y mensajes comprensibles, funcionalidad con zoom al 200 %, información no dependiente solo del color y contraste aplicable de WCAG 2.2 nivel AA. | CA20–CA34; ODS 10 | TC-NF-ACC-001, TC-NF-ACC-002, TC-NF-ACC-003, TC-NF-ACC-004, TC-NF-ACC-005, TC-NF-ACC-006, TC-NF-ACC-007, TC-NF-ACC-008, TC-NF-ACC-009, TC-NF-ACC-010, TC-NF-ACC-011, TC-NF-ACC-012, TC-NF-ACC-013, TC-NF-ACC-014, TC-NF-ACC-015 |
| RNF02 | Seguridad y autorización: usar los controles definidos con Spring Security y JWT, restringir operaciones por rol y evitar exposición de información sensible o modificaciones no autorizadas. | CA03–CA04, CA17, CA19 | TC-F-003, TC-F-004, TC-F-018, TC-F-020, TC-NF-SEG-001 |
| RNF03 | Rendimiento: como meta inicial de verificación, observar percentil 95 de respuesta de hasta 3 s en páginas y hasta 2 s en API bajo la carga académica definida. | Métricas de calidad | TC-NF-REN-001, TC-NF-REN-002, TC-NF-REN-003, TC-NF-REN-004, TC-NF-REN-005 |
| RNF04 | Compatibilidad y usabilidad: mantener los recorridos esenciales en navegadores principales y diseño adaptable, con formularios, mensajes y controles comprensibles. | Alcance; CA32–CA34 | TC-NF-COM-001 |
| RNF05 | Integridad de datos: mantener restricciones de precio, stock, cantidad, estado y rol; el pedido debe conservar cabecera y detalle, descontar stock y vaciar carrito de forma consistente. | Base de datos; CA09–CA19 | TC-F-009, TC-F-010, TC-F-011, TC-F-012, TC-F-013, TC-F-014, TC-F-019, TC-F-021, TC-F-022, TC-F-023, TC-NF-INT-001 |
| RNF06 | Integración: el frontend Angular debe comunicarse mediante HTTP y JSON con la API REST de Spring Boot y esta persistir la información requerida en SQL Server, manteniendo coherencia entre interfaz, servicios y datos. | Arquitectura y pruebas API | TC-F-023, TC-NF-INT-001, TC-NF-INT-002 |

## Cambio confirmado: pago coordinado por WhatsApp

El usuario confirmó que, después de registrar el pedido, la coordinación del pago continúa por WhatsApp al número comercial +51 969892789. El sistema prepara un borrador wa.me con número de pedido, productos y total, omite datos personales innecesarios, no procesa pago ni envía mensajes automáticamente. Se relaciona con HU06/RF06 y TC-F-026.

Para conservar la numeración fuente CA01–CA34, el cambio se controla como CHG-WA-001 y su condición como CHG-WA-CA-001. La adenda funcional versionada formaliza el flujo sin renumerar CA01–CA34. El caso `TC-F-026` se incorporó al Excel versionado v1.1 (actualizado a v1.2 para reconciliar los resultados manuales) y aprobó tres repeticiones Playwright en QA; TestLink DM-50 sigue en Draft y requiere revisión/publicación en esa herramienta antes de declararlo formalmente activo allí.

## Lectura de cobertura y pendientes

- Cada fila indica casos que declaran trazabilidad con el requisito. Para cobertura ejecutada hay que cruzar esos casos con github-current-run.json y conservar el resultado manual de ACC-003/ACC-011.
- HU06/RF06/CA12–CA13 describen el registro de pedido; no incorporan por sí mismos la coordinación de pago. CHG-WA-001 y CHG-WA-CA-001 quedan formalizados en la adenda funcional versionada; ver `ANEXO-FUNCIONAL-CHG-WA-001-V1.0-2026-12-01.md` y el Excel v1.2 del registro para el corte actual.
- TC-NF-ACC-003 y TC-NF-ACC-011 mantienen observación manual fallida y defectos abiertos. Defect leakage queda no calculable (null) porque no hay liberación productiva ni ventana de incidencias.
