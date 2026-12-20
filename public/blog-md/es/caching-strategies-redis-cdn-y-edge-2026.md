---
title: "Caching strategies: Redis, CDN y edge — guía práctica 2026"
date: "2026-12-10"
language: "es"
canonical: "https://legasint.com/blog/caching-strategies-redis-cdn-y-edge-2026"
tags: ["caché", "Redis", "CDN", "edge computing", "rendimiento", "escalabilidad", "2026"]
---

# Caching strategies: Redis, CDN y edge — guía práctica 2026

Cómo diseñar una estrategia de caché en capas con Redis, CDN y edge: qué cachear en cada nivel, invalidación sin sustos, tablas comparativas y casos reales con ROI cuantificado en euros.

## El catálogo que tardaba 12 segundos y costó 31.000 euros

En mayo de 2026, una distribuidora industrial con e-commerce B2B a medida lanzó su campaña anual. El catálogo: **42.000 referencias** con precios por cliente, stock en tres almacenes y portes calculados al vuelo.

Cada visita a una ficha recomponía todo desde cero: **27 consultas a la base de datos**, tres llamadas al ERP y un cálculo de tarifa que jamás cambia dentro de la misma hora. El primer lunes de campaña, con 380 usuarios concurrentes, la base de datos al **98 % de CPU** y las fichas de 2 a **12 segundos** de carga.

El balance de esa semana: **31.000 euros en pedidos abandonados**, 64 llamadas de clientes enfadados y **6.200 euros** de infraestructura de emergencia que no resolvió nada. ¿La solución que aplicaron en caliente? Escalar la base de datos. ¿La que funcionó? Cachear.

El rediseño completo con caché en tres niveles costó **9.600 euros**. Se recuperó en cuatro semanas.

De eso va esta guía: qué cachear, dónde y cómo invalidar sin sustos.

## El problema: recalcular lo ya calculado cuesta dos veces

Recalcular lo ya calculado es el despilfarro silencioso de casi toda plataforma en crecimiento. Los síntomas llegan antes que el diagnóstico:

- **Páginas que se degradan con la concurrencia**, no con el volumen de datos.
- **Facturas de base de datos** que crecen mes a mes aunque el tráfico no lo haga.
- **Picos previsibles** —campañas, cierres de mes, envíos de newsletter— que tumban el sistema justo el día que más visitas llegan.

La raíz casi siempre es la misma: datos que cambian cada hora o cada día se recalculan en **cada petición**, para cada usuario, una y otra vez.

Y el coste no es solo de infraestructura:

- Horas de equipo apagando fuegos durante picos que estaban en el calendario.
- Conversión que se evapora con cada segundo de carga extra.
- Clientes que leen la lentitud como poca solvencia técnica.

La buena noticia: cachear es de las pocas mejoras de rendimiento con **retorno medible en semanas**, no en trimestres. Complementa, por cierto, al trabajo sobre índices y consultas de la [guía de optimización de bases de datos](/blog/database-optimization-indices-queries-escalado-2026).

## La solución: una estrategia de caché en capas (navegador, CDN, Redis, edge)

"Caché" no es un producto; es una **arquitectura de varias capas**, cada una con su trabajo:

| Capa | Qué cachea | TTL típico | Latencia | Inversión |
|---|---|---|---|---|
| **Navegador** | Assets, respuestas con `Cache-Control` | Días/meses | 0 ms | Cero |
| **CDN** | Assets, páginas completas, APIs estáticas | Minutos/horas | 10-50 ms | Baja (0-200 €/mes) |
| **Edge (workers)** | Personalización ligera, A/B, geo-redirecciones | Segundos/minutos | 20-60 ms | Media |
| **Redis / in-memory** | Sesiones, permisos, datos calculados | Minutos/horas | 0,5-2 ms | Media |
| **Base de datos** | Consultas repetidas, agregados | Segundos | 1-10 ms | Ya la tenéis |

La regla práctica: **cuanto más cerca del usuario, mejor; cuanto más cerca del dato, más fresco**. El arte está en decidir qué va en cada nivel.

### Qué cachear en cada nivel (y qué no)

**CDN — lo estático y lo "igual para todos":**

- Imágenes, JS, CSS y fuentes: `Cache-Control` largo con fingerprinting (`app.a1b2c3.js`).
- Páginas completas de catálogo, artículos o landing: servidas desde el punto de presencia más cercano.
- Lo que **no**: respuestas personalizadas por usuario o datos que cambian cada minuto (stock crítico, precios en vivo).

**Redis — lo calculado y lo caliente:**

- Sesiones y tokens: expiran solos con TTL.
- Permisos y roles, que cambian cuando alguien los cambia, no en cada petición.
- Resultados de consultas caras: agregados de reporting, tarifas, configuradores.
- Contadores para rate limiting (lo vimos en la [guía de rate limiting y throttling](/blog/rate-limiting-y-throttling-para-apis-2026)).

**Edge — la lógica que hoy vive en vuestro servidor:**

- Personalización de cabeceras por país o idioma.
- Redirecciones, geolocalización, páginas de mantenimiento.
- A/B testing sin tocar el origen.

**Nunca cacheéis sin pensarlo dos veces:** carritos, pagos y cualquier dato donde servir algo de hace un minuto tenga coste legal o comercial. Ahí mandan el TTL corto y la invalidación por evento.

### El patrón que resuelve el 80 %: cache-aside

El esquema más usado con Redis es simple (en lenguaje de dirección: **preguntar primero en la memoria rápida; solo si falta, trabajar**):

1. La aplicación **pregunta a Redis** antes de tocar la base de datos.
2. Si está (hit), responde en milisegundos.
3. Si no está (miss), calcula, guarda en Redis con TTL y responde.

Con él, una ficha de producto de 27 consultas pasa a **0 consultas** en el 95 % de las visitas. El truco no es el patrón: es elegir bien el TTL y dominar la invalidación.

**¿No sabéis qué cachear primero ni dónde?** En Legasint hacemos auditorías de rendimiento: analizamos vuestros endpoints y consultas, y os devolvemos una lista priorizada de qué cachear, con qué patrón y con qué retorno estimado en euros. [Pedid la auditoría de caché →](/contacto)

## La guía paso a paso

### 1. Medid antes de tocar nada (2-3 días)

Sin baseline no hay ROI. Sacad de vuestro APM o de los logs:

- Los 10 endpoints más lentos y su peso en el tráfico total.
- Las 10 consultas SQL más repetidas y su coste.
- El hit ratio potencial: qué porcentaje de peticiones piden exactamente lo mismo en una ventana de 5 minutos.

Con eso basta para priorizar: normalmente el **10 % de los endpoints concentra el 80 % del coste**.

### 2. Cabeceras HTTP y fingerprinting (2-4 días, casi gratis)

- `Cache-Control` con `public, max-age` en assets versionados: **meses**.
- `ETag` y respuestas `304 Not Modified` en lo que cambia de vez en cuando.
- Versionado por hash en los nombres de archivo: poder cachear "para siempre" sin miedo a servir JS viejo.

### 3. CDN delante de lo estático (1 semana)

Cloudflare, CloudFront o Fastly delante de la web. Reglas de page cache para URLs anónimas y purga por API cada vez que publiquéis. Primer efecto visible: **el tráfico deja de llegar a vuestro servidor**.

### 4. Redis con cache-aside (2-3 semanas)

- Datos de lectura frecuente con TTL razonable (5-60 minutos según el negocio).
- Sesiones y rate limiting si aún no los tenéis cubiertos.
- Si usáis Laravel, Django, Spring o .NET, el soporte ya existe: es configuración y disciplina, no invento nuevo.

### 5. Invalidación sin sustos

Dos mecanismos complementarios (el **TTL** es el tiempo de vida que asignáis a cada dato en caché antes de caducar):

- **TTL**: caducidad automática, la red de seguridad por defecto.
- **Invalidación por evento**: al actualizar un producto o un precio, se borra la clave (o se sube de versión). El truco que evita carreras: **cache versioning** (`producto:123:v17`), publicar la versión nueva antes de borrar la vieja.

Y para las avalanchas tras una expiración masiva: **request coalescing** (una sola petición recalcula, las demás esperan) o **stale-while-revalidate** (servir lo viejo mientras se recalcula en segundo plano). El usuario jamás ve el pico.

### 6. Edge para lo que sobrenada (2-4 semanas, opcional)

Solo cuando CDN + Redis estén maduros: mover a workers de edge redirecciones, personalización ligera y A/B. El origen respira y el primer byte mejora para usuarios fuera de España (más contexto en [serverless y edge computing](/blog/serverless-edge-computing-cuando-tiene-sentido-2026)).

### 7. Monitorización del hit ratio

Lo que no se mide, se estropea en silencio:

- **Hit ratio de CDN**: objetivo > 90 % en assets, > 70 % en páginas.
- **Hit ratio de Redis**: objetivo > 85 %; si cae, los TTL son cortos o el patrón está mal elegido.
- Alertas cuando el hit ratio baja: suele ser la primera señal de un despliegue que rompe claves.

## Casos reales con facturas

### Caso 1: la distribuidora del catálogo de 12 segundos

La del inicio. Implantaron CDN para el catálogo anónimo, Redis con cache-aside para tarifas y stock, y stale-while-revalidate en fichas. Proyecto: **9.600 euros**, cuatro semanas.

Seis meses después:

- Carga de ficha: de 12 s a **380 ms** en el percentil 95.
- CPU de base de datos: del 98 % a un **22 % estable**.
- Infra de emergencia cancelada: **-6.200 €/mes**.
- Campaña siguiente: facturación online **+38 % interanual**.

### Caso 2: el SaaS legal con picos los lunes a las 9:00

Un portal de gestión jurídica se caía cada lunes en la apertura: equipos entrando a la vez y el login masivo tumbaba el panel 20-30 minutos. Causa: permisos y árbol de expedientes recalculados por sesión.

Con Redis para sesiones y permisos (TTL de 15 minutos + invalidación por evento):

- Picos de lunes absorbidos al **100 %** desde el primer lunes en producción.
- **340 horas/año** de soporte y firefighting recuperadas (~17.000 €).
- Coste del proyecto: **7.400 euros**. Recuperado en **4 meses**.

### Caso 3: el hub de contenidos que pagaba de más por ancho de banda

Una empresa con portal editorial servía todo desde su origen en Madrid: usuarios de Latinoamérica con 800 ms de latencia y una factura de tráfico de **5.100 €/mes**.

Tras mover estáticos y páginas completas a CDN con purga automática al publicar:

- Latencia media en LATAM: de 800 ms a **120 ms**.
- Factura de tráfico: de 5.100 a **1.350 €/mes** (-73 %).
- El origen pasó de servir el 100 % del tráfico al **28 %**.

## Preguntas frecuentes

### ¿Qué TTL deberíamos poner?

Empieza conservador (5-15 minutos) y ajusta con datos: si el hit ratio se queda corto y recalcular es barato, sube el TTL. Para stock y precios en e-commerce, la combinación típica es TTL corto (1-5 minutos) + invalidación por evento al cambiar el dato.

### ¿Cómo invalidamos sin romper nada?

Invalidando por evento al escribir (borrar la clave o subir la versión) y dejando el TTL como red de seguridad. La prueba que lo valida todo: un test que escriba un dato, lo lea, lo modifique y confirme que la siguiente lectura devuelve lo nuevo. Sin ese test, la invalidación es una promesa, no un mecanismo.

### ¿Redis o Memcached?

Memcached sigue siendo válido para caché pura y simple. Redis añade estructuras de datos, persistencia opcional, replicación y un ecosistema maduro para sesiones, colas y rate limiting. En software a medida nuevo, Redis gana salvo casos muy concretos; y ya lo conocen la mayoría de equipos.

### ¿Un CDN no sirve solo para imágenes y CSS?

No. Con page rules y purga por API puede servir páginas HTML completas y respuestas de API estáticas. Donde el CDN no llega es la personalización por usuario: ahí entra Redis y, si hace falta, edge.

### ¿Qué riesgo hay de servir datos envejecidos?

Es el riesgo real, y se gestiona con diseño: TTL acordes al negocio, invalidación por evento en lo crítico y cabeceras `Cache-Control` coherentes con la sensibilidad del dato. Si servir un precio de hace tres minutos os puede costar dinero, ese dato lleva TTL de segundos y evento de invalidación, no un TTL generoso "por si acaso".

### ¿Cuánto cuesta implantar una estrategia de caché completa?

En nuestros proyectos, entre **8.000 y 14.000 euros** para una plataforma B2B típica (CDN + Redis + invalidación + monitorización). Los tres casos de arriba lo recuperaron en 2-5 meses entre infra ahorrada y conversión recuperada. Y la fase 1 sola —cabeceras + CDN— suele costar menos de 2.000 euros con efecto ya visible en la factura.

## Conclusión

La lentitud casi nunca es culpa de vuestra base de datos: es la costumbre de preguntarle lo mismo mil veces por minuto. Cachear bien no requiere magia: capas bien elegidas, TTL con criterio, invalidación probada y un hit ratio vigilado con la misma atención que la factura del cloud.

Los números de esta guía son los habituales cuando hay método: fichas que cargan en 380 ms, picos de los lunes absorbidos al completo, un 73 % menos de factura de tráfico. Nada exótico; todo repetible.

**¿Queréis saber cuánto os está costando no cachear?** En una sesión de diagnóstico de 45 minutos revisamos vuestros endpoints más lentos, estimamos el ahorro potencial en euros y os lleváis una hoja de ruta con prioridades y coste cerrado. [Reservad la sesión de diagnóstico →](/contacto)

Compartid este artículo con quien siga escribiendo "escalar la base de datos" en el roadmap.

---

*Publicado el 10 de diciembre de 2026. Las cifras de los casos proceden de proyectos reales anonimizados de Legasint; cada situación técnica es distinta y los resultados pueden variar.*
