---
title: "Rate limiting y throttling para APIs: guía práctica 2026"
date: "2026-12-07"
language: "es"
canonical: "https://legasint.com/blog/rate-limiting-y-throttling-para-apis-2026"
tags: ["rate limiting", "throttling", "APIs", "seguridad", "escalabilidad", "api-gateway"]
---

# Rate limiting y throttling para APIs: guía práctica 2026

Cómo proteger vuestra API con rate limiting y throttling: algoritmos, límites por plan, headers 429 y casos reales con ROI en euros.

## La noche en que 2,4 millones de llamadas costaron 11.300 euros

En marzo de 2026, una distribuidora mayorista con plataforma de pedidos a medida se fue a dormir tranquila. A las 3:12, el script de inventario de uno de sus partners entró en un bucle: **2,4 millones de peticiones en seis horas** contra su API pública.

Nadie atacó nada. Fue un `while` sin pausa en una integración recién desplegada. Pero sin límites, la API lo aceptó todo: la base de datos se saturó y los pedidos de clientes legítimos devolvieron timeouts durante **3 horas y 40 minutos** en plena mañana laboral.

La factura: **11.300 euros** de infraestructura ese mes (un 340 % más de lo habitual), **18.000 euros** en pedidos no procesados y una conversación tensa con el partner culpable. Todo por no decir una palabra: "basta".

Esa palabra, en el mundo de las APIs, se llama rate limiting. De eso va esta guía.

## El problema: una API sin límites es un cheque en blanco

Cuando publicáis una API, cada endpoint acepta peticiones de cualquiera con una credencial válida. Sin límites, tres cosas pueden pasar:

- **El accidente**: un bucle sin espera, un retry mal configurado, un cron que se dispara dos veces. No hay mala intención; pasa todas las semanas.
- **El abuso deliberado**: scraping de precios, fuerza bruta contra el login, enumeración de IDs de clientes (lo cubrimos en la [guía de seguridad mínima para aplicaciones empresariales](/blog/seguridad-aplicaciones-empresariales-minimo-2026)).
- **El vecino ruidoso**: un cliente grande consume el 70 % de la capacidad y el resto sufre latencias.

Y el coste no es solo técnico:

- Facturas de cloud que se disparan sin avisar.
- Caídas en horario de negocio y SLAs incumplidos.
- Datos diferenciales expuestos a quien los recoge con paciencia.

[Cloudflare Radar](https://radar.cloudflare.com/bots) sitúa el tráfico automatizado en torno al **39 % de todas las peticiones**, y una parte creciente apunta a APIs. Sin rate limiting, ese tráfico llega directo a vuestra base de datos.

## La solución: decidir quién, cuánto y a qué velocidad

Rate limiting y throttling son primos, no gemelos:

- **Rate limiting**: cuando alguien supera su cuota, la petición se rechaza (HTTP 429, "Too Many Requests") hasta que se reinicia la ventana.
- **Throttling**: en lugar de rechazar, se frena: las respuestas se retardan, se encolan o se degrada el servicio de forma controlada.

| | Rate limiting | Throttling |
|---|---|---|
| Qué hace | Rechaza lo que excede la cuota | Frena o degrada el exceso |
| Respuesta | 429 + `Retry-After` | Latencia añadida, colas |
| Ideal para | Proteger recursos, planes de pago | Suavizar picos, partners "pesados" |
| Riesgo si se hace mal | Bloquear a clientes legítimos | Colas que crecen sin límite |

En la práctica se combinan: rate limiting como frontera dura y throttling como amortiguador para los casos límite.

### Algoritmos de rate limiting: cuál elegir y cuándo

| Algoritmo | Cómo funciona | Ventaja | Punto débil | Usadlo cuando |
|---|---|---|---|---|
| **Ventana fija** | Cuenta llamadas por franja (100/min) | Trivial de implementar | Ráfagas en el borde: 200 llamadas en 2 segundos | Límites internos, bajo riesgo |
| **Ventana deslizante** | Cuenta sobre los últimos N segundos exactos | Justo y preciso | Más memoria y cómputo | Facturación por uso |
| **Token bucket** | Cubo de tokens que se rellena a ritmo constante | Permite ráfagas controladas | Hay que explicar la metáfora al equipo | Opción por defecto en la mayoría de APIs |
| **Leaky bucket** | Cola que gotea a ritmo fijo | Salida perfectamente uniforme | Las ráfagas legítimas esperan | Partners con picos brutales |

Nuestra recomendación para software a medida B2B: **token bucket por cliente y por endpoint**, con límites distintos por plan. Es el patrón por defecto en APIs como Stripe y GitHub, y hay implementaciones maduras en Redis, Kong, NGINX y cualquier API gateway serio.

### Los headers que convierten un 429 en una conversación educada

Un rate limiting bien hecho no castiga: informa. Cada respuesta debería incluir:

- `X-RateLimit-Limit`: la cuota total.
- `X-RateLimit-Remaining`: lo que queda.
- `X-RateLimit-Reset`: cuándo se reinicia.
- En el 429, `Retry-After` con los segundos exactos de espera.

Con esos cuatro headers, la mayoría de los clientes bien programados se autorregulan solos. El 429 deja de ser un castigo y pasa a ser una señal de tráfico.

**¿No sabéis cuánto tráfico real consume cada cliente de vuestra API?** Esa es exactamente la primera pregunta que respondemos en la sesión de diagnóstico de 45 minutos que hacemos en Legasint: revisamos vuestros logs y os lleváis una propuesta de límites con coste cerrado. Sin coste y sin compromiso comercial. [Reservad la sesión de diagnóstico →](/contacto?origen=blog-rate-limiting)

## Cómo implantar rate limiting en 7 pasos (con tiempos reales)

### 1. Medid antes de limitar (1 semana)

Activad logging por API key: llamadas por minuto, por endpoint, por franja horaria. Sin esos datos, cualquier límite es un número inventado que o bloquea a clientes o no protege nada.

### 2. Calculad el coste por endpoint (1-2 días)

No todas las llamadas cuestan lo mismo. Un `GET /estado` que lee caché no es un `POST /informe` que recorre tres tablas. Clasificad endpoints en baratos, medios y caros, y asignad pesos: una llamada cara puede contar como diez baratas.

### 3. Definid límites por plan, no globales (1 día de acuerdo comercial)

Ejemplo típico de un SaaS B2B:

- Plan básico: 60 req/min, 10.000/día.
- Plan pro: 300 req/min, 100.000/día.
- Partners con integración: límites a medida, contractualizados.

Que los límites aparezcan en el contrato: el rate limiting mal vendido es un conflicto comercial; bien vendido, es una característica del producto.

### 4. Elegid dónde vive el límite (2-5 días)

- **Gateway o WAF** (Cloudflare, Kong, AWS API Gateway): lo más rápido de implantar; protege incluso antes de llegar a vuestro código.
- **Middleware propio con Redis**: máxima flexibilidad para límites por plan y por endpoint.

Regla práctica: la primera barrera, gruesa y anti-abuso, en el gateway; la fina, por plan y endpoint, en middleware.

### 5. Estrenad en modo "shadow" (2 semanas)

Configurad todo para registrar qué se habría bloqueado sin bloquear nada. Ajustad los límites con esos datos. Así descubriréis al cliente legítimo que hace polling cada dos segundos antes de cortarle el grifo.

### 6. Activad, monitorizad y alertad

- Dashboard de 429s por cliente y endpoint.
- Alerta si un cliente supera de forma sostenida el 80 % de su cuota: es candidato a subir de plan, no a enfadarse.
- Revisad límites cada trimestre: el negocio crece y las cuotas de 2024 se quedan pequeñas.

### 7. Documentad y comunicad

Página pública de límites, changelog, email a los clientes afectados con 30 días de antelación y ejemplos de código que respetan `Retry-After`. La documentación de Stripe es el estándar a imitar: clara, con ejemplos, sin letra pequeña. Y si además versionáis la API, aplicad los límites por versión: lo detallamos en [API versioning sin romper clientes](/blog/api-versioning-sin-romper-clientes-2026).

## Casos reales con facturas

### Caso 1: la distribuidora del script en bucle

La de la introducción. Tras el incidente, implantaron token bucket en Kong (límites por API key), headers de cuota y dos semanas de modo shadow. Proyecto: **7.400 euros** en tres semanas.

Doce meses después:

- Factura de infraestructura: **-38 % de media mensual** frente al pico (~4.100 euros/mes ahorrados).
- Caídas por saturación de API: de 5 en el año anterior a **cero**.
- El partner culpable migró su integración en una semana usando `Retry-After`, sin ayuda de nadie.

### Caso 2: la SaaS logística con un partner "pesado"

Un operador logístico tenía un cliente haciendo polling de estados cada 3 segundos: el 22 % de todo el tráfico. En lugar de bloquearle, le ofrecieron webhooks más throttling suave (respuestas con 2 segundos de retardo pasada la cuota).

- Tráfico de polling: **-81 %** en un mes.
- Ahorro en base de datos: **~1.900 euros/mes**.
- El cliente firmó el plan Enterprise con webhooks incluidos: **+14.000 euros/año** de facturación.

### Caso 3: la fintech y el scraping de la competencia

Una fintech detectó que un competidor extraía su catálogo de tipos de cambio con 40.000 llamadas diarias desde 200 IPs rotatorias. Rate limiting por huella del cliente (API key y patrón de comportamiento, no solo IP) y una regla en el WAF:

- Tráfico de scraping: **-94 %**.
- Coste del proyecto: **5.800 euros**, amortizado en dos meses solo con el ahorro de infraestructura.

## Preguntas frecuentes

### ¿Cuál es la diferencia exacta entre rate limiting y throttling?

El rate limiting impone una cuota y rechaza lo que la excede (429). El throttling modula la velocidad: retrasa, encola o degrada. Se usan juntos: cuota dura con rate limiting y amortiguación con throttling.

### ¿Qué número pongo de límite? No tengo ni idea.

No lo inventéis: medid. Una semana de logs os da el percentil 95 de uso por cliente. Poned el límite un 30-50 % por encima y ajustad tras el modo shadow. Los límites se calibran, no se adivinan.

### ¿Devuelvo 429 o 503?

**429 (Too Many Requests)** es el código correcto para superar cuota, siempre con `Retry-After`. El 503 reservadlo para cuando el servidor entero está saturado. Mezclarlos confunde a los clientes y a sus reintentos automáticos.

### ¿No voy a enfadar a mis clientes limitándolos?

Solo si lo hacéis de sorpresa. Con headers informativos, modo shadow, aviso previo y límites por encima del uso real, casi nadie lo nota. Y quien lo nota suele ser el que necesitaba un plan mayor: conversación comercial, no conflicto.

### ¿Lo implemento en el gateway o en mi código?

Ambos, con roles distintos. El gateway pone la barrera anti-abuso gruesa y barata; el middleware con Redis, los límites finos por plan y endpoint, que necesitan conocer vuestra lógica de negocio.

### ¿Cuánto cuesta implantar esto?

En nuestros proyectos, entre **5.000 y 9.000 euros** para una API B2B típica: análisis de tráfico, gateway, límites por plan, headers, modo shadow y documentación. Frente a una sola factura de cloud disparada de 11.000 euros, el retorno llega con el primer incidente evitado. Si queréis entender cómo se presupuestan proyectos así, tenéis nuestra [guía de cuánto cuesta el software a medida](/blog/cuanto-cuesta-software-a-medida-2026).

## Conclusión

Una API sin rate limiting no es generosa: es un cheque en blanco firmado por todos vuestros clientes y partners, con la letra pequeña escrita por el primer bucle infinito que aparezca.

La solución es conocida y barata: medir, poner cuotas por plan, informar con headers y estrenar en modo shadow. Los casos de arriba —4.100 euros mensuales de ahorro, 94 % del scraping eliminado, cero caídas en un año— son el resultado normal cuando hay método.

**¿Qué pasaría si mañana un cliente multiplicara por 100 sus llamadas?** Reservad una sesión de diagnóstico de 45 minutos: revisamos vuestro tráfico actual, identificamos los endpoints más expuestos y, si encaja, en una semana tenéis el análisis completo y la propuesta de límites con coste cerrado. [Reservad la sesión de diagnóstico →](/contacto?origen=blog-rate-limiting)

Compartid este artículo con quien mantenga un script de integración "que nunca da problemas".

---

*Publicado el 7 de diciembre de 2026. Las cifras de los casos proceden de proyectos reales anonimizados de Legasint; cada situación técnica es distinta y los resultados pueden variar.*
