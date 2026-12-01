# Verificación manual de lector de pantalla

**Entorno:** `http://127.0.0.1:4202/` apunta al proxy del stack QA local `dmqa-phase2`. El 2026-12-01 se reconstruyó y recreó únicamente el frontend desde un checkout cuyo árbol `frontend` coincide con el candidato `619921f397c0441147ae4780d0cf7af9c35ebc92`; la raíz de checkout estaba en el commit documental `9ed8672`. Backend y SQL no se recrearon para preservar datos/cuentas. La respuesta HTTP 200 y hashes de árbol están en [evidencia de despliegue local](evidencia-local-2026-12-01/despliegue-qa-619921f.json). Azure no es sustituto, ya que puede servir otra versión y no es productivo. Datos exclusivamente sintéticos; no registrar contraseñas en capturas ni actas.

## Preparación

1. En Windows, abrir Narrador con **Windows + Ctrl + Enter**. Anotar la versión de Windows/Narrador y la versión de Chrome o Edge.
2. Abrir el enlace QA. Usa la cuenta cliente `qa_cliente@example.test` indicada en [`credenciales-manuales.qa.json`](../../infra/credenciales-manuales.qa.json) para estos casos. Las cuentas `qa_admin@example.test` y `qa_empleado@example.test` quedan disponibles para pruebas de rol. Son sintéticas y exclusivas de esta base local aislada; las cuentas y contraseñas de `docs/AZURE_DEPLOYMENT.md` son diferentes. No incluir contraseñas en actas ni capturas.
3. Para `TC-NF-ACC-011`, agregar un producto QA y confirmar un pedido de prueba con datos sintéticos. Anotar únicamente el número de pedido.

## `TC-NF-ACC-003` · inicio de sesión

1. Abrir **Iniciar Sesión**. Recorrer con Tab y Shift+Tab todos los campos y el botón. Registrar el nombre y la función que pronuncia Narrador, y si el foco sigue un orden lógico.
2. Enviar correo o contraseña inválidos. Registrar literalmente o resumir el mensaje audible y el lugar del foco.
3. Corregir con la cuenta QA y enviar. Verificar que el resultado de autenticación sea perceptible sin usar el mouse.
4. **Aprobar** solo si los campos y botón se identifican, los errores y el resultado se comunican y no hay bloqueo de foco. Si una parte falla, registrar el paso y lo escuchado.

**Resultado manual recibido (línea base, 2026-11-30):** **Fallido.** El botón, las etiquetas y las letras escritas fueron reconocidos; los estados/mensajes de validación para error y acceso no fueron anunciados por Narrador. La asociación programática es un hallazgo histórico distinto, cerrado como `DEF-ACC-004`; la salida hablada sigue abierta en `DEF-ACC-012`. La implementación añadió regiones `role=alert/status`, pero requiere retest real. Versiones de Narrador/navegador y grabación no se proporcionaron.

## `TC-NF-ACC-011` · seguimiento de pedidos

1. Con la cuenta QA autenticada y un pedido existente, entrar a **Mis pedidos**. Recorrer encabezados y lista con Narrador y teclado. Registrar cómo se anuncian el título, número, estado y enlace al detalle.
2. Abrir el detalle con Enter. Recorrer todos sus datos y acciones en orden; comprobar que Narrador pronuncia la información del pedido y que se puede continuar o volver.
3. **Aprobar** solo si la jerarquía, estados, datos y controles son comprensibles y el enlace no bloquea el recorrido. El bloqueo histórico debe revisarse expresamente.

**Resultado manual recibido (línea base, 2026-11-30):** **Fallido.** Con teclado y Narrador solo se pudo recorrer la barra superior con pedidos, usuario, carrito y logo; el contenido de seguimiento/detalle no quedó accesible por el recorrido reportado. Sigue abierto `DEF-ACC-010`. El candidato `619921f` espera a que el encabezado de detalle exista tras la respuesta API y lo enfoca; la automatización CI debe aprobar antes del retest hablado. Versiones de Narrador/navegador y grabación no se proporcionaron.

## Acta mínima por cada ID

`ID | fecha/hora America/Bogota | commit desplegado confirmado | URL QA | Windows/Narrador versión | navegador versión | datos QA usados sin credenciales | pasos observados | resultado esperado | resultado obtenido (palabras escuchadas y foco) | aprobado/fallido | captura/audio y ruta | defecto nuevo o existente`.

La captura sirve para documentar pantalla/foco, pero no sustituye evidencia de lo hablado. Puede adjuntarse grabación o un acta firmada por la persona que escuchó el lector. Sin esa observación, el estado permanece **pendiente**, aunque axe-core y el DOM aprueben.
