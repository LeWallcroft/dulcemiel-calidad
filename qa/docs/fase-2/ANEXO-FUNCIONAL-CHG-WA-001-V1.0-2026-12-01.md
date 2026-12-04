# Adenda funcional — coordinación de pago por WhatsApp

**Identificador de cambio:** `CHG-WA-001`
**Criterio de aceptación de cambio:** `CHG-WA-CA-001`
**Versión:** 1.0 · 2026-12-01
**Requisito relacionado:** HU06 / RF06 (registro de pedido)
**Caso de prueba:** `TC-F-026` · TestLink `DM-50`, `testcaseid=238`
**Aprobación del alcance:** confirmación del usuario en esta conversación: después de registrar la compra, la coordinación del pago se realiza por WhatsApp al número comercial indicado.

## Cambio funcional

Después de que el sistema registre correctamente un pedido, presenta una acción accesible para coordinar el pago con el negocio por WhatsApp, al número **+51 969 892 789** (`wa.me/51969892789`). La acción abre WhatsApp en una nueva pestaña con un borrador que el cliente puede revisar y enviar por su cuenta.

El borrador incluye el número del pedido, los productos/cantidades y el total confirmado. No incluye teléfono del cliente, dirección, correo ni notas de entrega. El sitio confirma el registro del pedido y la coordinación pendiente; no procesa el pago ni envía mensajes automáticamente. El vínculo al seguimiento del pedido continúa disponible.

Este cambio se mantiene como adenda identificada; no renumera ni reescribe el catálogo preexistente `CA01–CA34`.

## Criterio de aceptación `CHG-WA-CA-001`

**Dado** que un cliente autenticado tiene productos en el carrito y completa los datos requeridos, **cuando** confirma el pedido, **entonces**:

1. El pedido queda registrado antes de presentar la acción de coordinación.
2. Se muestra un enlace con nombre accesible que apunta al número comercial `51969892789`, abre una pestaña nueva y usa `rel="noopener noreferrer"`.
3. El texto precargado contiene el número de pedido, productos/cantidades y total confirmado.
4. El texto precargado omite teléfono, dirección, email y notas u otros datos personales de entrega innecesarios.
5. El sistema no afirma que el pago ya se efectuó, no cobra ni envía el mensaje por el usuario.
6. El cliente puede continuar al seguimiento del pedido.

## Datos y resultado verificado

- **Datos de prueba:** QA aislado; cuenta y pedido sintéticos; producto `Miel QA`, cantidad 1, total S/ 12,50.
- **Resultado automatizado:** aprobado en GitHub Actions build 12, run [46596559575](https://github.com/LeWallcroft/dulcemiel-calidad/actions/runs/46596559575), caso Playwright `TC-F-026`. El test comprueba enlace visible, `target=_blank`, `rel=noopener`, host/path del número comercial, número de pedido, producto y total en el texto y ausencia de teléfono/dirección/notas; no transmite el mensaje.
- **Repetibilidad complementaria:** `TC-F-026` aprobó en las tres corridas Playwright de estabilidad del 2026-12-01; ver `qa/metrics/stability-baseline.json` y `qa/docs/fase-3/evidencia-estabilidad-a5db5e2/`.
- **Límite:** el resultado es de QA; no constituye transacción de pago ni evidencia productiva.

## Trazabilidad y control de versiones

`CHG-WA-001` → `CHG-WA-CA-001` → HU06/RF06 → `TC-F-026` → build 12/run `46596559575` y corridas de estabilidad 1–3 → evidencia automatizada y fila añadida al libro de casos versión 1.1.

El libro fuente original de 49 casos se conserva sin sobrescribir. La versión v1.1 de 50 casos formalizó inicialmente este cambio; la versión v1.2 del 2026-12-01 mantiene `TC-F-026` y sincroniza además los resultados manuales recientes de accesibilidad. Ambas están en la carpeta `Informe` del proyecto. TestLink conserva el caso como `DM-50`/`testcaseid=238`, estado Draft; requiere completar la revisión/publicación del caso y asociar resultados mediante el mapeo confirmado, sin atribuir ejecuciones a otro ID.
