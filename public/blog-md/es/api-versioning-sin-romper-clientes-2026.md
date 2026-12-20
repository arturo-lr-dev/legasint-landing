---
title: "API versioning sin romper clientes: guía práctica 2026"
date: "2026-12-04"
language: "es"
canonical: "https://legasint.com/blog/api-versioning-sin-romper-clientes-2026"
tags: ["API versioning", "APIs REST", "integraciones", "desarrollo a medida", "arquitectura software", "2026"]
---

# API versioning sin romper clientes: guía práctica 2026

Cómo versionar una API sin romper las integraciones de vuestros clientes: estrategias comparadas, política de deprecación, tests de contrato y casos reales con ROI cuantificado en euros.

## El campo que costó 14.000 euros un martes por la mañana

En octubre de 2025, una distribuidora mayorista con plataforma a medida decidió "limpiar" su API de pedidos. El campo `price` pasó a llamarse `unit_price`, más claro y más consistente. Un cambio de cinco minutos.

El martes siguiente, **23 integraciones de clientes dejaron de procesar pedidos**. Sus ERPs seguían leyendo `price`, que ya no existía. En cinco días: 40 horas de soporte, dos despliegues de emergencia y una reunión incómoda con su cliente más grande, que mueve el 18 % del canal.

La factura total, entre soporte, hotfixes y el descuento comercial para retener al cliente grande: **cerca de 14.000 euros**. Por renombrar un campo.

La API no era mala. Faltaba una cosa: un sistema para cambiar sin romper. De eso va esta guía.

## El problema: tu API es un contrato, aunque no lo firmes

Cuando un cliente integra tu API, escribe código contra ella. Ese código asume nombres de campos, tipos, códigos de error y comportamientos. Cada cambio que rompe una de esas asunciones es un **breaking change**: el cliente se entera cuando algo falla en producción.

Los breaking changes típicos:

- **Renombrar o eliminar campos** en las respuestas.
- **Cambiar tipos**: un precio que era número pasa a ser texto con símbolo de moneda.
- **Modificar códigos de error** o lo que significan.
- **Cambiar la paginación** o los límites por defecto.
- **Alterar autenticación** o permisos sin periodo de transición.

El coste real no es solo técnico. Cada rotura implica:

- Horas de soporte del equipo que mantiene la integración.
- Hotfixes fuera de horario.
- Pérdida de confianza: el cliente que se quema una vez desconfía durante años.

La regla de oro: **un cambio incompatible nunca se despliega sobre la versión que los clientes ya usan**. Se publica como versión nueva y la antigua sigue viva hasta que nadie la necesite.

## La solución: versionar es gestionar expectativas

Versionar una API no es solo poner un `/v2` en la URL. Es un sistema de tres piezas: una estrategia de versionado, una política de deprecación y una forma de detectar roturas antes de que las detecte el cliente.

### Estrategias de versionado: la comparativa honesta

| Estrategia | Cómo se ve | Ventajas | Inconvenientes | Quién la usa |
|---|---|---|---|---|
| **URI path** | `/v1/pedidos`, `/v2/pedidos` | Obvia, fácil de cachear y de enrutar en el gateway | Duplica rutas entre versiones | La mayoría de APIs B2B, Twilio |
| **Header propio** | `X-API-Version: 2` | URLs limpias, versionado explícito | Invisible en los logs de URL; fácil de olvidar | GitHub |
| **Content negotiation** | `Accept: application/vnd.empresa.v2+json` | REST purista, sin duplicar rutas | Compleja de documentar y depurar | APIs muy formales |
| **Por fecha** | `API-Version: 2026-01-15` | Cada cliente se queda clavado en "su" fecha | Exige mantener lógica por fecha | Stripe |

Nuestra recomendación práctica para software a medida B2B: **URI path para el versionado mayor** (`/v1`, `/v2`) **y cabeceras de fecha para los cambios menores**, si el volumen lo justifica. Es lo más fácil de entender para el equipo cliente, que rara vez son especialistas en APIs.

### Qué es un cambio compatible y qué no

La mitad de los sustos se evitan sabiendo qué se puede tocar sin nueva versión:

**Cambios seguros (no necesitan versión nueva):**

- Añadir campos nuevos a las respuestas.
- Añadir endpoints nuevos.
- Añadir valores nuevos a un enum, si los clientes los tratan como texto.
- Endurecer validaciones de entrada que antes aceptaban basura.

**Cambios que rompen (siempre versión nueva):**

- Eliminar o renombrar campos, endpoints o valores de enum.
- Cambiar tipos, formatos o unidades.
- Cambiar códigos de error o sus significados.
- Hacer obligatorio un campo que era opcional.

Y la actitud general, la famosa **ley de Postel**: sed estrictos con lo que enviáis y tolerantes con lo que aceptáis. Los clientes enviarán campos de más; ignoradlos en silencio.

**¿No sabéis qué cambios de vuestro roadmap son incompatibles?** Revisamos vuestro backlog de cambios contra los contratos actuales de la API y os devolvemos la lista clasificada (seguro vs breaking) en una semana. [Pedid la revisión de cambios →](/contacto)

## La guía paso a paso

### 1. Clasificad cada cambio antes de tocar código (1 día de acuerdo)

Adoptad una regla tipo SemVer para la API: los cambios aditivos van a la versión actual; los incompatibles, a una nueva. Documentadlo en el README de la API para que cualquier desarrollador — interno o del cliente — sepa qué esperar.

### 2. Elegid la estrategia y ponedla en el gateway (2-3 días)

Decidid path o header, y aplicadlo en el gateway o reverse proxy. Desde ese momento, `/v1` queda congelada salvo cambios aditivos. Si aún no tenéis versión, empezad hoy a servir la actual como `/v1`: es gratis ahora y carísimo después.

### 3. Escribid la política de deprecación y publicadla

Una página pública que diga:

- Cada versión se soporta **un mínimo de 12 meses** desde que sale la siguiente (ajustad el plazo a vuestro sector).
- Los cambios incompatibles se anuncian con **al menos 90 días** de antelación, por email y changelog.
- Las respuestas de endpoints deprecados incluyen cabeceras `Deprecation` y `Sunset` con la fecha exacta de retirada.

Esa página vale más que cien disculpas: convierte la confianza en algo contractual.

### 4. Automatizad la detección de roturas (1-2 semanas)

- **OpenAPI como fuente de verdad**: el contrato vive en el repo y se valida en CI.
- **Tests de contrato** (Schemathesis, Pact): comparan la respuesta actual con el contrato de la versión anterior y fallan si algo desaparece o cambia de tipo.
- **Tests de humo contra la v anterior**: cada despliegue verifica que `/v1` sigue respondiendo como ayer.

Este paso es el que convierte "creemos que no rompemos nada" en "lo sabemos".

### 5. Comunicad como si fuera un producto

- Changelog público y por email, con ejemplos de antes/después.
- Guía de migración por cada versión nueva: qué cambia y cómo adaptarse en 30 minutos.
- Un canal directo (email o Slack) para dudas de integración.

### 6. Medid la adopción antes de apagar nada

Antes de dar de baja `/v1`, mirad los logs: qué clientes la llaman, cuántas veces al día, desde cuándo no migran. Contactad uno a uno a los rezagados. Apagar una versión con tráfico activo es romper clientes con fecha y hora.

## Casos reales con facturas

### Caso 1: la distribuidora del campo renombrado

La de la introducción. Tras el incidente, implantaron versionado por path, política de deprecación de 12 meses y tests de contrato en CI. Proyecto: **9.800 euros** en cuatro semanas.

Doce meses después:

- Incidentes por breaking changes: de 3-4 al año a **cero**.
- Horas de soporte de integraciones: **-70 %**, unas 380 horas/año recuperadas (~19.000 euros).
- Dos clientes nuevos firmaron citando la "documentación de versionado clara" como factor de confianza.

### Caso 2: la SaaS logística con 60 integraciones

Un operador logístico con API pública necesitaba migrar su modelo de tarifas sin tocar a 60 transportistas integrados. Con `/v2`, guía de migración y un dashboard de adopción por cliente:

- **92 % del tráfico migrado en 5 meses** sin una sola llamada de emergencia.
- Los 5 clientes rezagados se contactaron uno a uno con datos de su propio tráfico; migraron en 6 semanas.
- Ahorro estimado frente al big bang: **~26.000 euros** en soporte y churn evitado.

### Caso 3: la fintech que vivía en modo hotfix

Una fintech pequeña desplegaba cambios "compatibles" que no lo eran. Tres incidentes en un trimestre, **11.000 euros** en penalizaciones de SLA. Tras adoptar tests de contrato y la regla de cambios aditivos:

- Cero incidentes de API en los tres trimestres siguientes.
- El equipo recuperó **8 horas semanales** que dedicaba a apagar fuegos.

**¿Tenéis cambios pendientes en la API que os da miedo desplegar?** En Legasint hacemos auditorías de contratos de API: revisamos endpoints, detectamos breaking changes latentes y os entregamos un plan de versionado con política de deprecación incluida. [Pedid la auditoría de vuestra API →](/contacto)

## Preguntas frecuentes

### ¿Cuántas versiones debemos mantener vivas a la vez?

Dos como máximo en la práctica: la actual y la anterior en periodo de deprecación. Mantener tres o más multiplica el coste de soporte y confunde a los integradores. Si os encontráis con cuatro vivas, lo que falta es política de retirada, no más versiones.

### ¿El versionado por URL no es "poco REST"?

Los puristas lo discuten desde hace quince años. En la práctica, `/v2/pedidos` es lo que mejor entienden los equipos que integran, lo que mejor cachean los proxies y lo más fácil de depurar en logs. La elegancia no paga las facturas de soporte; la claridad sí.

### ¿Qué pasa con los cambios de base de datos que implica una v2?

La versión nueva puede usar un modelo distinto por dentro, pero ambas conviven sobre los mismos datos. Lo habitual es una capa de adaptación: la v1 traduce al modelo nuevo internamente. Duele un poco durante la convivencia y se borra entera cuando la v1 muere.

### ¿Cómo aviso a los clientes si no tengo sus emails?

Ahí está el verdadero problema, y se arregla antes de necesitarlo: registros de API key con email de contacto técnico obligatorio. Además, las cabeceras `Deprecation` y `Sunset` en las respuestas, que los clientes bien hechos registran automáticamente.

### ¿Merece la pena versionar una API de uso interno?

Si "interno" significa "otro equipo de vuestra empresa la consume", sí, con menos ceremonia: tests de contrato y changelog suelen bastar. Si solo la consumís desde el mismo repositorio, desplegar front y back a la vez es suficiente.

### ¿Cuánto cuesta implantar esto desde cero?

En nuestros proyectos, entre **8.000 y 15.000 euros** para una API B2B típica: estrategia, gateway, tests de contrato, política de deprecación y documentación. Frente a incidentes de 10.000-15.000 euros cada uno, el retorno suele llegar con el primer susto evitado.

## Conclusión

Romper una API nunca es una decisión: es la suma de cambios razonables tomados sin un sistema. La buena noticia es que el sistema es conocido, barato y aburrido: clasificar cambios, versionar lo incompatible, anunciar con fechas y medir antes de apagar.

Los números de arriba no son excepcionales: 380 horas de soporte recuperadas, el 92 % del tráfico migrado sin emergencias, tres trimestres sin un solo incidente. Son lo normal cuando hay método.

**¿Queréis saber si vuestra API está a un rename de distancia de un mal martes?** En una sesión de diagnóstico de 45 minutos revisamos vuestros contratos, localizamos los breaking changes latentes y os lleváis un plan de versionado con plazos y coste cerrado. [Reservad la sesión de diagnóstico →](/contacto)

Compartid este artículo con quien esté a punto de renombrar un campo "para dejarlo más claro".

---

*Publicado el 4 de diciembre de 2026. Las cifras de los casos proceden de proyectos reales anonimizados de Legasint; cada situación técnica es distinta y los resultados pueden variar.*
