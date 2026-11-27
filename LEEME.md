# Antojitos Elissa — demo del sistema

Versión de la demo personalizada para **Antojitos Elissa** (primer prospecto). Sale de la demo genérica `Restaurante Demo/` (El Comal), que queda intacta para otros clientes.

Tomado de su Facebook y su fachada: logo (`img/logo.jpg`, recortado en `img/logo-circ.jpg`), colores (turquesa y crema del logo, rosa de la fachada), «Para comer aquí / Para llevar», menú de la pizarra y horario (lunes a jueves, sábado y domingo de 5:00 a 10:00 p. m.; viernes cerrado). Los reportes de ejemplo respetan ese horario.

## Estructura (desde 2026-11-26)

- `index.html` + `css/propuesta.css` + `js/propuesta.js`: la **propuesta** (lo que se abre en https://studiomonterroso.com/AntojitosElissa/), con recorrido en vivo de 5 pasos (teléfono del cliente + Mostrador, PIN automático) y planes con botón de IVA.
- `demo/index.html`: la página de Elissa y el sistema completo (antes estaba en la raíz). Entrada del personal en `demo/#/demo`.
- `documento/propuesta.html` → `Propuesta Antojitos Elissa.pdf` (6 hojas carta). Ninguno de los dos se sube al repo.
- Precios: Sistema completo Q 1,200.00 + Q 350.00/mes (recomendado) · Página + pedidos en línea Q 1,000.00 + Q 250.00/mes. Se cambian en `PLANES` de js/propuesta.js y en la hoja 4 y 6 del documento.

## Por confirmar con el cliente

- **Precios** leídos de la pizarra: tostadas Q8 (pollo, verdura, verdura con pollo, frijol, requesón) y Q9 (mixta, carne); panes Q10 (mixto, carne) y Q9 (pollo, frijol, requesón); enrolladas de pollo Q16 y mixtas Q14.
- **Aproximados** (no se leen bien o no aparecen): enrolladas de carne Q14, de verdura Q12, de frijol y requesón Q8; todos los frescos Q10 y cuáles sabores tienen.
- Cuántas mesas tienen (puse 6 + mostrador), zonas y costo de envío, qué formas de pago usan de verdad, WhatsApp del negocio y cuenta bancaria para transferencias (Administración → Ajustes).
- Fotos de los platillos: en el menú del sistema van dibujos; en la landing van recortes pequeños de su Facebook (`img/plato-*.jpg`, `img/curtido.jpg`, `img/fachada.jpg`). Pedirle las fotos originales para que se vean nítidas.
- Dirección, enlace de su Facebook y WhatsApp: se llenan en Administración → Ajustes y la landing los usa solos.

## Cómo abrirla

- En esta Mac: servidor `antojitos-elissa` (puerto 8961) → http://localhost:8961
- En cualquier compu: abrir `index.html` desde un servidor estático (necesita la carpeta `vendor/` para los QR).
- Los datos viven en el navegador. **Reiniciar demo** (en el inicio o en Ajustes) vuelve a los datos de ejemplo.

PIN de demo: mostrador **1111** · administración **0000**.

## Pantallas

| Ruta | Para quién | Qué hace |
|---|---|---|
| `#/` | Público | **Landing** del negocio: «abierto ahora» según el horario, menú en pizarras (sale del mismo menú del sistema), fotos, horario por día, cómo llegar, Facebook y WhatsApp |
| `#/demo` | Presentación | Entrada por rol y cifras del momento (también desde «Entrada del personal» al pie de la landing) |
| `#/presentar` | Presentación | Teléfono del cliente + cocina + caja en una sola pantalla, sincronizados |
| `#/mesa/m3` | Cliente (QR de la mesa) | Menú, opciones y notas, enviar a cocina, llamar al mesero, pedir la cuenta, dividirla, pagar con link |
| `#/pedir` | Cliente | Para llevar (hora de recogida) o a domicilio (zona con costo), pago con link o al recibir |
| `#/seguimiento/ID` | Cliente | Línea de tiempo del pedido, pago y WhatsApp |
| `#/mostrador` | Quien atiende (1–2 personas) | **Pantalla única** para un teléfono o tablet: «Nueva orden» (mesa, para llevar o domicilio; nombre opcional; «Cobrar ya» para el mostrador), «Por preparar» con un solo botón **Listo** (ahí se descuenta el inventario), mapa de mesas, «Entregar y cobrar» (avisos de mesas, mesas listas para servir, llevar y domicilio), cierre del día. En teléfono va por pestañas: Preparar / Mesas / Entregar |
| `#/caja` (oculta) | Si algún día crece | Mapa de mesas, avisos, cola de llevar y domicilio, cobro en efectivo (con cambio), tarjeta o link con QR, repartidores, turno con cuadre |
| `#/cocina` (oculta) | Cocina aparte, si contratan cocinera | Comandas Nuevos / Preparando / Listos con tiempos, filtros y sonido |
| `#/pago/CODIGO` | Cliente | Link de pago **simulado** (aprobar o rechazar, no pide datos de tarjeta) |
| `#/admin` | Dueño | Reportes (ventas, platillos, canal, forma de pago, horas pico, CSV), menú, inventario con recetas, mesas con QR imprimibles, ajustes |

## Ajustes para un negocio pequeño

- Una sola pantalla (Mostrador) en vez de caja + cocina; las pantallas separadas siguen existiendo para cuando crezca.
- Cobros: efectivo (con vuelto), **transferencia o depósito** (muestra la cuenta del negocio y guarda el número de boleta), tarjeta con POS y link de pago.
- Pedidos en línea: al confirmar, el cliente ve «Último paso: avísenos por WhatsApp» con el mensaje ya escrito (platillos, total, recoger o dirección, forma de pago, enlace de seguimiento). Elissa no tiene que estar mirando la pantalla.
- Domicilio sin repartidores registrados: solo «Salió a entregar» y «Entregado».
- Nunca se bloquea el cobro: si no se abrió el día, se abre solo con el primer cobro. El cierre del día cuadra efectivo, transferencias, tarjeta y link.
- Se mantiene el control completo (recetas que descuentan inventario, cierre con cuadre, reportes).

## Guion sugerido (5 minutos)

1. Enseñar la **landing** (`#/`) en el teléfono de la dueña: así la verían sus clientes.
2. Abrir **Modo presentación** (teléfono del cliente + Mostrador).
3. En el teléfono pedir 2 enrolladas de pollo y una limonada → aparece al instante en «Por preparar».
4. En el Mostrador: **Listo** (el inventario se descuenta) → «Servido».
5. En el teléfono: **Pedir la cuenta** → en el Mostrador cobrar con transferencia y anotar la boleta.
6. **Nueva orden → Para llevar → Cobrar ya** para enseñar una venta de mostrador en segundos.
7. Hacer un pedido en `#/pedir` con transferencia y enseñar el mensaje de WhatsApp listo.
8. Cerrar con **Cierre del día** y **Administración → Reportes**.

## Notas técnicas

- Un solo archivo (`index.html`), sin dependencias más que Google Fonts (Fredoka + Figtree), `vendor/qrcode.js` y el logo en `img/`.
- Las confirmaciones son ventanas propias del sistema, no avisos del navegador.
- La capa `db` usa los mismos nombres de tabla que tendría Supabase: `categorias, productos, opciones, mesas, pedidos, pagos, links_pago, insumos, movimientos_inventario, turnos_caja, repartidores, avisos, config`. Los renglones del pedido van dentro de `pedidos.items` (en Supabase pasarían a `pedido_items`).
- Las pestañas/ventanas del mismo navegador se sincronizan solas. Entre teléfonos distintos hace falta la base real.

## Para pasarlo a producción (pendiente)

- Conectar Supabase (tablas, RLS por rol, Realtime para cocina y caja).
- Pasarela real para los links (Recurrente, BAC, NeoNet u otra) con su webhook de confirmación.
- Fotos reales del menú.
- Landing page pública (queda aparte).
- Impresión de comandas/tickets si la cocina usa impresora.
