# Inventario canónico de objetivos y requisitos

**Fuente:** `Proyecto Final - Dulce Miel/Informe/Informe_Final_ENTREGA_2026-11-13.docx`, apartado 2.2–2.3 y anexos A y C.
**Corte:** 29 de noviembre de 2026. Esta transcripción no asigna estados de cumplimiento.

## Objetivo general

Evaluar la calidad de una versión identificada de la plataforma web Dulce Miel mediante una auditoría trazable de sus recorridos críticos y atributos priorizados, registrando cobertura, estados de ejecución, hallazgos y métricas frente a los requerimientos funcionales y no funcionales, los criterios de aceptación y las condiciones de accesibilidad basadas en WCAG 2.2 nivel AA, en coherencia con el enfoque inclusivo del ODS 10.

## Objetivos específicos

| ID | Objetivo |
|---|---|
| OE1 | Revisar las historias HU01–HU09 y los criterios CA01–CA34 frente a los requisitos y la versión evaluada, y registrar en una matriz su claridad, consistencia, prioridad, trazabilidad y ajustes necesarios. |
| OE2 | Diseñar y documentar casos positivos, negativos y de límite ligados a historias, criterios y riesgos, con precondiciones, datos, pasos, resultados esperados, ambiente y cobertura identificable. |
| OE3 | Diseñar, ejecutar y reportar pruebas unitarias y de integración para frontend y backend, incluyendo casos límite y cobertura; verificar la evidencia de TDD disponible y documentar un ciclo Red–Green–Refactor solo si se realiza desarrollo nuevo autorizado y separado de la medición de la versión auditada. |
| OE4 | Ejecutar y registrar pruebas funcionales y de aceptación de los recorridos priorizados, vinculando cada resultado aprobado, fallido, bloqueado u omitido con su criterio, ambiente, evidencia y defecto cuando corresponda. |
| OE5 | Evaluar accesibilidad, rendimiento, seguridad básica, compatibilidad y usabilidad mediante protocolos y umbrales definidos antes de medir, registrando resultados, hallazgos y límites de interpretación. |
| OE6 | Implementar y documentar herramientas de automatización y un flujo de integración continua y entrega continua para ejecutar pruebas reproducibles, integrar Docker cuando corresponda, gestionar casos y evidencias con TestLink y conservar resultados verificables por build. |
| OE7 | Medir y analizar la calidad del software mediante métricas estáticas, dinámicas y de pruebas, incluyendo cobertura, tasa y severidad de defectos, pass/fail rate, defect leakage, pruebas inestables y automatización. Interpretar cada resultado con su unidad, numerador, denominador, fuente de evidencia, límites y relación con los objetivos específicos. |

## Requisitos funcionales

| ID | Requerimiento | Trazabilidad principal |
|---|---|---|
| RF01 | Registro de cliente: permitir crear una cuenta con datos válidos y rechazar de forma comprensible un correo ya registrado. | HU01 / CA01–CA02, CA20–CA21 |
| RF02 | Inicio de sesión y control de acceso: autenticar cuentas activas con credenciales válidas, habilitar las opciones del rol y rechazar credenciales incorrectas o cuentas inactivas sin revelar información sensible. | HU02 / CA03–CA04, CA22 |
| RF03 | Consulta de catálogo: mostrar productos publicados con nombre, precio, disponibilidad e imagen o información equivalente, e impedir que un producto agotado o discontinuado sea tratado como disponible para compra. | HU03 / CA05–CA06, CA23–CA24 |
| RF04 | Detalle del producto: presentar descripción, precio, stock, categoría e imagen o alternativa textual; ante un identificador inexistente, informar la situación y mantener una navegación recuperable.<br> | HU04 / CA07–CA08, CA25 |
| RF05 | Gestión del carrito: permitir añadir, modificar y eliminar productos; las cantidades deben respetar el stock y el total debe recalcularse sin valores negativos. | HU05 / CA09–CA11, CA26–CA27 |
| RF06 | Registro de pedido: con carrito válido y datos de entrega completos, generar número único, conservar detalle y total, actualizar stock y vaciar carrito; si faltan condiciones, no registrar la operación. | HU06 / CA12–CA13, CA28–CA29 |
| RF07 | Seguimiento de pedidos: permitir al cliente consultar únicamente sus pedidos y acceder a productos, cantidades, subtotales, datos de entrega y estado. | HU07 / CA14–CA15, CA30 |
| RF08 | Administración de productos: permitir al administrador crear y actualizar productos con precio y stock no negativos; usuarios sin permisos no deben modificar información protegida. | HU08 / CA16–CA17, CA31 |
| RF09 | Administración de pedidos: permitir al administrador actualizar únicamente estados válidos; estados no permitidos o pedidos inexistentes deben rechazarse sin alterar registros. | HU09 / CA18–CA19, CA31 |

## Requisitos no funcionales

| ID | Requerimiento | Base de verificación |
|---|---|---|
| RNF01 | Accesibilidad e inclusión: recorridos operables por teclado, foco visible y orden lógico, nombres y mensajes comprensibles, funcionalidad con zoom al 200 %, información no dependiente solo del color y contraste aplicable de WCAG 2.2 nivel AA. | CA20–CA34; ODS 10 |
| RNF02 | Seguridad y autorización: usar los controles definidos con Spring Security y JWT, restringir operaciones por rol y evitar exposición de información sensible o modificaciones no autorizadas. | CA03–CA04, CA17, CA19 |
| RNF03 | Rendimiento: como meta inicial de verificación, observar percentil 95 de respuesta de hasta 3 s en páginas y hasta 2 s en API bajo la carga académica definida. | Métricas de calidad |
| RNF04 | Compatibilidad y usabilidad: mantener los recorridos esenciales en navegadores principales y diseño adaptable, con formularios, mensajes y controles comprensibles. | Alcance; CA32–CA34 |
| RNF05 | Integridad de datos: mantener restricciones de precio, stock, cantidad, estado y rol; el pedido debe conservar cabecera y detalle, descontar stock y vaciar carrito de forma consistente. | Base de datos; CA09–CA19 |
| RNF06 | Integración: el frontend Angular debe comunicarse mediante HTTP y JSON con la API REST de Spring Boot y esta persistir la información requerida en SQL Server, manteniendo coherencia entre interfaz, servicios y datos. | Arquitectura y pruebas API |

## Historias de usuario

| ID | Función | Historia de usuario |
|---|---|---|
| HU01 | Registro de cliente | Como visitante, quiero crear una cuenta mediante un formulario accesible para acceder a las funciones de compra sin barreras de interacción. |
| HU02 | Inicio de sesión | Como usuario registrado, quiero iniciar sesión mediante controles comprensibles y operables para acceder a las funciones correspondientes a mi rol. |
| HU03 | Consulta de catálogo | Como visitante, quiero consultar un catálogo accesible para conocer los productos, precios y disponibilidad independientemente de la forma en que navegue. |
| HU04 | Detalle del producto | Como visitante, quiero revisar el detalle de un producto con información perceptible y comprensible para conocer su descripción, precio y disponibilidad. |
| HU05 | Gestión del carrito | Como cliente, quiero añadir, modificar y eliminar productos mediante controles accesibles para preparar mi compra de forma autónoma. |
| HU06 | Registro de pedido | Como cliente, quiero confirmar mi pedido mediante un proceso accesible y con validaciones comprensibles para registrar correctamente la compra. |
| HU07 | Seguimiento de pedido | Como cliente, quiero consultar mis pedidos mediante una estructura accesible para conocer su estado y detalle sin depender únicamente de elementos visuales. |
| HU08 | Gestión de productos | Como administrador, quiero crear y actualizar productos incluyendo información comprensible y alternativas textuales para mantener un catálogo correcto y accesible. |
| HU09 | Gestión de pedidos | Como administrador, quiero actualizar el estado de los pedidos mediante controles operables y claramente identificados para reflejar su atención sin introducir barreras de uso. |

## Criterios de aceptación

| ID | HU | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA01 | HU01 | Dado un correo no registrado y datos válidos | Cuando el visitante completa y envía el formulario de registro | Entonces el sistema crea la cuenta, confirma el registro con un mensaje comprensible y mantiene disponible la información necesaria para continuar. |
| CA02 | HU01 | Dado un correo que ya pertenece a una cuenta | Cuando el visitante intenta registrarlo nuevamente | Entonces el sistema rechaza la operación, conserva los datos que puedan reutilizarse y comunica el error de forma comprensible. |
| CA03 | HU02 | Dado un usuario activo con credenciales válidas | Cuando inicia sesión | Entonces el sistema autentica al usuario, habilita únicamente las opciones de su rol y permite identificar la sección a la que fue dirigido. |
| CA04 | HU02 | Dadas credenciales incorrectas o una cuenta inactiva | Cuando se intenta iniciar sesión | Entonces el acceso es rechazado, se informa el problema sin revelar información sensible y el usuario puede volver a intentar la operación. |
| CA05 | HU03 | Dado que existen productos publicados | Cuando el visitante abre el catálogo | Entonces visualiza nombre, precio, disponibilidad e imagen o información equivalente de cada producto, sin perder datos esenciales para comprender la oferta. |
| CA06 | HU03 | Dado que un producto está agotado o discontinuado | Cuando se consulta el catálogo público | Entonces el sistema comunica su condición y no permite tratarlo como disponible para la compra ni depende únicamente del color para indicar ese estado. |
| CA07 | HU04 | Dado un identificador de producto existente | Cuando el visitante abre su detalle | Entonces visualiza descripción, precio, stock, categoría e imagen o alternativa textual correspondientes al producto. |
| CA08 | HU04 | Dado un identificador inexistente | Cuando se solicita el detalle | Entonces el sistema informa que el producto no fue encontrado mediante un mensaje comprensible y mantiene una navegación recuperable. |
| CA09 | HU05 | Dado un cliente autenticado y un producto disponible | Cuando añade una cantidad válida al carrito | Entonces el producto aparece una sola vez con la cantidad y precio correctos, y el cambio puede ser percibido por el usuario. |
| CA10 | HU05 | Dado un producto contenido en el carrito | Cuando el cliente modifica o elimina la cantidad | Entonces el carrito refleja el cambio, recalcula el total sin valores negativos y comunica el resultado sin depender solo de una señal visual. |
| CA11 | HU05 | Dada una cantidad mayor que el stock disponible | Cuando el cliente intenta guardarla | Entonces el sistema rechaza la cantidad, explica la restricción de forma comprensible y conserva una vía operable para corregirla. |
| CA12 | HU06 | Dado un cliente autenticado con carrito válido y datos de entrega completos | Cuando confirma el pedido | Entonces el sistema genera un número único, registra los detalles, calcula el total, vacía el carrito y presenta una confirmación perceptible y comprensible. |
| CA13 | HU06 | Dado un carrito vacío o datos de entrega incompletos | Cuando el cliente intenta confirmar | Entonces el pedido no se registra y las validaciones identifican qué dato debe corregirse sin utilizar únicamente el color. |
| CA14 | HU07 | Dado un cliente autenticado con pedidos registrados | Cuando abre la sección de seguimiento | Entonces solo visualiza sus pedidos con número, fecha, total y estado mediante una estructura que permite identificar cada dato y su relación. |
| CA15 | HU07 | Dado un pedido perteneciente al cliente | Cuando abre su detalle | Entonces visualiza productos, cantidades, subtotales, datos de entrega y estado del pedido con una organización comprensible y navegable. |
| CA16 | HU08 | Dado un administrador autenticado y datos válidos de producto | Cuando crea o actualiza el producto | Entonces el catálogo conserva los cambios, respeta precio y stock no negativos y permite registrar una descripción o alternativa textual para la imagen informativa. |
| CA17 | HU08 | Dado un usuario sin permisos administrativos | Cuando intenta utilizar una operación protegida de productos | Entonces el sistema rechaza la solicitud, no modifica información y comunica la restricción de acceso sin exponer datos sensibles. |
| CA18 | HU09 | Dado un administrador autenticado y un pedido existente | Cuando selecciona un estado permitido | Entonces el pedido conserva el nuevo estado, este puede consultarse posteriormente y el cambio se comunica de forma perceptible. |
| CA19 | HU09 | Dado un estado no permitido o un pedido inexistente | Cuando se intenta actualizar | Entonces el sistema rechaza la operación, no altera los pedidos registrados y presenta un mensaje comprensible que permite continuar. |
| CA20 | HU01 | Dado un visitante que utiliza únicamente el teclado | Cuando recorre y completa el formulario de registro | Entonces puede alcanzar, completar y enviar todos los campos y controles en un orden lógico, sin utilizar el mouse y con foco visible. |
| CA21 | HU01 | Dado un visitante que utiliza una tecnología de asistencia | Cuando accede a los campos o provoca una validación del registro | Entonces cada campo posee un nombre accesible y cada error identifica el campo afectado y la corrección requerida. |
| CA22 | HU02 | Dado un usuario que utiliza teclado o lector de pantalla | Cuando accede al inicio de sesión e intenta autenticarse | Entonces los campos, el botón de ingreso, los errores y el estado del proceso pueden identificarse y utilizarse sin depender exclusivamente de información visual. |
| CA23 | HU03 | Dado un visitante que consulta el catálogo con lector de pantalla | Cuando recorre los productos publicados | Entonces las imágenes informativas disponen de alternativa textual útil y los enlaces o botones comunican claramente su propósito. |
| CA24 | HU03 | Dado un visitante que consulta precios, disponibilidad, promociones o estados del catálogo | Cuando se presenta información mediante color, iconos o estilos visuales | Entonces la misma información dispone también de texto, etiqueta u otro medio que permita comprenderla sin depender exclusivamente del color. |
| CA25 | HU04 | Dado un visitante que navega mediante teclado | Cuando accede al detalle del producto y a sus acciones | Entonces puede recorrer y activar todos los controles interactivos con teclado, manteniendo un orden de foco lógico y visible. |
| CA26 | HU05 | Dado un cliente que utiliza teclado o tecnología de asistencia | Cuando modifica cantidades, elimina productos o continúa con la compra | Entonces todas las acciones del carrito son operables sin mouse y cada control comunica su nombre, función y estado. |
| CA27 | HU05 | Dado que cambia la cantidad o se elimina un producto | Cuando cambia el total u otra información relevante del carrito | Entonces el cambio puede ser percibido por el usuario y no se comunica exclusivamente mediante una modificación visual. |
| CA28 | HU06 | Dado un cliente que completa los datos de entrega | Cuando existe un campo obligatorio, inválido o incompleto | Entonces el campo posee una etiqueta comprensible y el error indica qué debe corregirse, sin utilizar únicamente el color para señalarlo. |
| CA29 | HU06 | Dado un cliente que navega únicamente mediante teclado | Cuando completa el proceso desde el carrito hasta la confirmación del pedido | Entonces puede realizar el recorrido completo sin bloqueos de teclado ni pérdida injustificada del foco. |
| CA30 | HU07 | Dado un cliente que utiliza lector de pantalla | Cuando consulta la lista y el detalle de sus pedidos | Entonces títulos, estados, datos y controles presentan una estructura semántica que permite comprender y recorrer la información. |
| CA31 | HU08-HU09 | Dado un administrador que utiliza únicamente el teclado | Cuando utiliza formularios, tablas y acciones administrativas de productos o pedidos | Entonces las operaciones esenciales son accesibles mediante teclado, presentan foco visible y los controles poseen nombres que describen su propósito. |
| CA32 | HU01-HU09 | Dado cualquier usuario de la plataforma | Cuando aumenta el zoom del navegador hasta 200 % | Entonces el contenido de los recorridos evaluados continúa siendo legible y operable sin pérdida de información o funcionalidad esencial. |
| CA33 | HU01-HU09 | Dado cualquier usuario de la plataforma | Cuando utiliza textos, botones, campos, enlaces, mensajes o indicadores necesarios para completar una tarea | Entonces los elementos evaluados mantienen el contraste aplicable de WCAG 2.2 nivel AA respecto de su fondo y el contenido sigue siendo comprensible. |
| CA34 | HU01-HU09 | Dado que el usuario navega por cualquiera de los recorridos seleccionados | Cuando cambia entre páginas y funciones principales | Entonces la estructura, los títulos, los controles y el orden de navegación son consistentes y permiten identificar la ubicación actual y cómo continuar. |

## Nota de consistencia

La tabla preliminar de problemas del mismo documento incluye `PE8 → OE8`, pero el apartado 2.3 formula solo siete objetivos específicos. Para la cobertura de objetivos se usan OE1–OE7. La mención PE8/OE8 se conserva como inconsistencia documental pendiente de corrección en el informe fuente; no se infiere un objetivo adicional.
