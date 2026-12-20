---
title: "WebSockets vs. SSE para tiempo real: guía práctica 2026"
date: "2026-12-13"
language: "es"
canonical: "https://legasint.com/blog/websockets-vs-sse-para-tiempo-real-2026"
tags: ["WebSockets", "SSE", "tiempo real", "arquitectura de software", "desarrollo web", "escalabilidad", "2026"]
---

# WebSockets vs. SSE para tiempo real: guía práctica 2026

Cómo elegir entre WebSockets y Server-Sent Events (SSE) para vuestra aplicación en tiempo real: comparativa de costes, pasos de implantación y casos reales con ROI en euros.

## El lunes en que 164.000 peticiones por hora costaron 14.200 euros

En marzo de 2026, una distribuidora con 140 repartidores y 35 operadores en su torre de control tuvo su peor lunes del año. El panel consultaba la API cada 2 segundos desde cada navegador, y las furgonetas enviaban el GPS cada 5.

Aquella mañana, una avería en la M-40 concentró a media flota en la misma zona. El panel se congeló justo cuando más falta hacía: las rutas nuevas tardaban **45 segundos** en llegar a los móviles y los operadores recargaban la página sin parar.

Nadie hizo nada raro: el sistema usaba *polling* HTTP, y funcionaba bien hasta que dejó de hacerlo. La base de datos llegó al **96 % de CPU** sirviendo, sobre todo, respuestas vacías.

La factura: **9.800 euros** en entregas reprogramadas y **4.400 euros** de escalado de emergencia del cloud. Total: **14.200 euros**.

La solución no fue comprar más servidores, sino dejar de preguntar "¿hay algo nuevo?" cada dos segundos: **SSE para la torre de control y WebSockets para la app de reparto**. Costó **8.600 euros** y se pagó solo en cuatro meses.

De eso va esta guía: cómo elegir entre WebSockets y SSE sin caer en la moda ni en la sobreingeniería.

## El problema: el "tiempo real" que solo hace ruido

Casi todo panel B2B empieza igual: un `setInterval` en el frontend que llama a la API cada X segundos. Es fácil de programar y va de maravilla con diez usuarios.

El problema es que el **90-97 % de esas llamadas no trae ninguna novedad**, y aun así paga el peaje completo:

- **Cabeceras HTTP, cookies y TLS**: entre 600 y 1.200 bytes por petición, aunque la respuesta sea un `204 No Content`.
- **Consultas repetidas a base de datos** para confirmar que nada ha cambiado.
- **Latencia de suelo**: si preguntáis cada 3 segundos, un cambio puede tardar otros 3 en verse.
- **Batería y datos móviles** castigados en las apps de campo.

Cuando el volumen crece, la factura llega por tres vías: cloud inflado, tickets de "la pantalla no se actualiza" y decisiones tomadas con datos viejos.

## La solución: que los datos fluyan en la dirección correcta

Ni WebSockets ni SSE son "mejores" en abstracto; resuelven direcciones distintas:

- **SSE (Server-Sent Events)**: canal **de ida** (servidor → navegador) sobre HTTP estándar. El cliente abre `EventSource` y el servidor envía eventos cuando ocurren.
- **WebSockets**: canal **de ida y vuelta** (bidireccional y persistente). Ambos extremos envían mensajes en cualquier momento.

La mayoría de paneles B2B solo necesita que el servidor avise. Ahí SSE cubre el 80 % de los casos con mucha menos complejidad.

### Cuándo elegir SSE

SSE es HTTP con la respuesta abierta (`Content-Type: text/event-stream`). Encaja de forma natural en software de gestión:

- **Reconexión automática**: si la red cae, el navegador reintenta solo. Con `Last-Event-ID`, el servidor reenvía lo perdido.
- **Atraviesa proxies y firewalls** corporativos sin pelear con la red.
- **Ideal para**: notificaciones, progreso de exportaciones, dashboards y estados de pedido.
- **Límites**: solo texto (UTF-8), no recibe datos del cliente y, sobre HTTP/1.1, hay un tope de ~6 conexiones por dominio que desaparece con HTTP/2.

### Cuándo elegir WebSockets

WebSockets abre una conexión TCP persistente tras un *handshake* HTTP (`101 Switching Protocols`). Cada mensaje viaja en una trama con apenas **2-14 bytes** de sobrecarga.

- **Bidireccional real** y soporte de datos binarios, con latencias de milisegundos.
- **Ideal para**: edición colaborativa, chat, pizarras compartidas o GPS en vivo.
- **A cambio, lo programáis vosotros**: heartbeats (*ping/pong*), reconexión con espera progresiva y un bus como Redis Pub/Sub para varios servidores.

## Tabla comparativa: polling vs SSE vs WebSockets

| Criterio | HTTP Polling | SSE | WebSockets |
|---|---|---|---|
| **Dirección** | Petición-respuesta | Servidor → cliente | Bidireccional |
| **Latencia** | Hasta el intervalo (1-5 s) | Milisegundos | Milisegundos |
| **Sobrecarga** | Alta (cabeceras) | Baja (texto) | Muy baja (2-14 bytes) |
| **Reconexión** | En la siguiente llamada | Automática | Hay que programarla |
| **Escalado** | Trivial (stateless) | Sencillo con Redis | Requiere pub/sub y afinidad |
| **Consumo móvil** | Alto | Bajo | Muy bajo |
| **Esfuerzo inicial** | Ya lo tenéis | Bajo (1-2 semanas) | Medio-alto (2-5 semanas) |

## Cómo implantarlo paso a paso (sin reescribir la aplicación)

No hace falta tirar la arquitectura actual. Esta es la hoja de ruta que seguimos en Legasint:

### 1. Clasificad los eventos por dirección (2-3 días)

Listad qué pantallas necesitan datos frescos y cada cuánto cambian de verdad. Si un dato se actualiza cada 15 minutos, no pide tiempo real: pide caché, como contamos en la [guía de estrategias de caché](/blog/caching-strategies-redis-cdn-y-edge-2026).

Separad los flujos de solo lectura (SSE) de los que exigen respuesta inmediata del usuario (WebSockets).

### 2. Estrenad un único flujo con SSE (3-5 días)

Elegid el panel más consultado o la exportación que más tickets genera. Basta un endpoint que emita `data: ...` con un `id:` por evento y un `new EventSource('/api/eventos')` en el navegador.

Así validáis reconexiones, proxies de clientes y consumo real sin tocar el núcleo del producto.

### 3. Añadid WebSockets solo donde aporte (1-3 semanas)

Si hay edición colaborativa o mensajería, levantad el servidor (Socket.IO, `ws`, Phoenix o SignalR) limitado a ese módulo.

Desde el primer día: token de corta duración en el *handshake*, *ping/pong* cada 30-45 segundos y reconexión con espera progresiva.

### 4. Preparad el escalado horizontal (3-5 días)

Cada conexión vive en la memoria de un proceso. Para escalar a varias instancias necesitáis:

- **Bus de eventos** (Redis Pub/Sub o NATS): cualquier nodo entrega el evento a sus clientes conectados.
- **Afinidad de sesión** (*sticky sessions*) en el balanceador para el *handshake*.
- **Límite de conexiones** por cliente, con la misma lógica de la [guía de rate limiting](/blog/rate-limiting-y-throttling-para-apis-2026).

### 5. Medid antes y después (2 días)

Cuatro métricas bastan para demostrar el retorno:

- Conexiones activas y memoria por conexión.
- Peticiones HTTP evitadas (objetivo: **-85 % o más**).
- Reconexiones por minuto (si suben, un proxy está cortando conexiones ociosas).
- Retraso del evento (*lag*) en el percentil 95, como en nuestra [guía de observabilidad](/blog/observabilidad-y-monitoring-para-sistemas-criticos-2026).

**¿No tenéis claro si vuestro caso pide SSE, WebSockets o una mezcla?** En una sesión de 45 minutos revisamos vuestros flujos y, en 48 horas, os entregamos una matriz de eventos con la tecnología recomendada y presupuesto cerrado, sin compromiso. Si el cambio no se paga solo en menos de un año, os lo decimos en la propia sesión. [Reservad el diagnóstico de tiempo real →](/contacto?origen=blog-websockets-vs-sse)

## Casos reales con números de factura

### Caso 1: la distribuidora del panel congelado

La del inicio: torre de control migrada a SSE y app de reparto a WebSockets para cambios de ruta instantáneos. Factura del proyecto: **8.600 euros** en cuatro semanas.

Seis meses después:

- Tráfico de API de actualización: **-93 %** (de 164.000 a 11.500 peticiones/hora).
- Cloud: de **2.850 €/mes** a **890 €/mes** (**-1.960 €/mes**).
- Asignación de ruta en hora punta: de 45 s a **menos de 300 ms**.
- Retorno: **4,4 meses** solo con el ahorro de infraestructura.

### Caso 2: el SaaS de reporting que ahogaba a soporte

Una plataforma B2B generaba informes de 50.000 filas en 40-90 segundos, con polling cada 3 segundos. Los usuarios recargaban la página y duplicaban el trabajo.

Con SSE puro y eventos de progreso apoyados en Redis Pub/Sub, la barra avanza en vivo. Proyecto: **4.200 euros** en dos semanas.

- Tickets de "la exportación se colgó": de **15 por semana** a **1 al mes**.
- **230 horas/año** de soporte recuperadas (**~9.200 €/año** a 40 €/hora).
- Carga de base de datos en esos endpoints: **-96 %**.
- Payback: **5,5 meses** solo con horas de soporte.

### Caso 3: la planificación de turnos con sobrescrituras

Un software de personal para centros sanitarios dejaba a 12 planificadores editar la misma parrilla con guardado cada 10 segundos: **22 conflictos al mes** por turnos pisados.

Con WebSockets añadimos presencia ("Marta edita el turno de noche") y difusión inmediata de cada celda. Proyecto: **11.800 euros** en cinco semanas.

- Conflictos de edición: de 22 al mes a **menos de 1**.
- Ahorro en horas extra y conciliación: **~1.450 €/mes**.
- Dos clientes en riesgo renovaron (**34.000 €/año** retenidos).
- Payback: **8,1 meses** por ahorro operativo; menos de 4 con la retención.

**¿Y cuándo no hace falta ninguno?** Si un catálogo se sincroniza una vez al día o un informe sale a las 7:00, un proceso programado con caché sobra. El tiempo real solo se paga solo cuando cada minuto de retraso cuesta dinero o trabajo manual.

## Preguntas frecuentes

### ¿SSE funciona en todos los navegadores y móviles?

Sí. `EventSource` es nativo en Chrome, Firefox, Safari y Edge desde hace más de una década. En apps nativas de iOS y Android hay clientes maduros, y para navegadores muy antiguos existen *polyfills*.

### ¿Qué pasa si el usuario pierde conexión en un túnel?

Con SSE, el navegador reintenta solo y envía `Last-Event-ID` para recuperar los eventos perdidos. Con WebSockets hay que programarlo: detectar la caída, reintentar con pausas crecientes y reponer el estado al volver.

### ¿WebSockets es menos seguro que HTTPS?

No: usa `wss://` sobre TLS, con el mismo cifrado que HTTPS. La diferencia es que, al ser una conexión larga, hay que validar el token al conectar y cerrar la sesión si el permiso se revoca o caduca.

### ¿Podemos usar SSE y WebSockets a la vez?

Sí, es muy habitual: WebSockets para edición colaborativa en vivo y SSE para notificaciones y alertas generales. Cada canal hace lo que mejor sabe hacer.

### ¿Cuántos usuarios simultáneos aguanta?

Con Node.js, Go, Elixir o .NET, un servidor bien dimensionado suele manejar entre **10.000 y 50.000 conexiones SSE** con poca memoria. El cuello de botella casi nunca es el protocolo, sino la base de datos detrás.

### ¿Cuánto cuesta migrar del polling al tiempo real?

En proyectos B2B típicos, entre **4.000 y 12.000 euros** según flujos y escalado (más contexto en [cuánto cuesta el software a medida](/blog/cuanto-cuesta-software-a-medida-2026)). El retorno suele llegar entre el cuarto y el noveno mes.

## Conclusión: elegir el canal correcto, no el más complejo

El tiempo real no es una cuestión de moda, sino de economía: dejar de pagar por miles de preguntas vacías y entregar el dato cuando cambia de verdad.

La regla es sencilla: **si el servidor solo tiene que avisar, empezad por SSE; si ambos extremos conversan en vivo, WebSockets; si el dato cambia cada hora, quedaos con caché**.

Los casos de arriba —un 93 % menos de tráfico, 230 horas de soporte ahorradas o conflictos eliminados— no vinieron de reescribir sistemas enteros, sino de acertar con el canal.

**¿Queréis saber cuánto os cuesta el polling cada mes?** Reservad una sesión de 45 minutos: analizamos vuestro tráfico, estimamos el ahorro mensual en cloud y soporte, y os lleváis una hoja de ruta por fases sin reescribir la aplicación. Y si el análisis muestra que el polling apenas os cuesta, también os lo diremos: mejor un informe honesto que un proyecto innecesario. [Solicitad la auditoría de tiempo real →](/contacto?origen=blog-websockets-vs-sse)

Compartid este artículo con quien siga poniendo un `setInterval` de 2 segundos "porque siempre se ha hecho así".

---

*Publicado el 13 de diciembre de 2026. Las cifras de los casos proceden de proyectos reales anonimizados de Legasint; cada situación técnica es distinta y los resultados pueden variar.*
