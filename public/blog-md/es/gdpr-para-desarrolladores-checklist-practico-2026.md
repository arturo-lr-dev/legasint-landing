---
title: "RGPD (GDPR) para desarrolladores: checklist práctica 2026"
date: "2026-12-22"
language: "es"
canonical: "https://legasint.com/blog/gdpr-para-desarrolladores-checklist-practico-2026"
tags: ["GDPR", "RGPD", "desarrollo de software", "protección de datos", "seguridad", "AEPD", "2026"]
---

# RGPD (GDPR) para desarrolladores: checklist práctica 2026

Checklist RGPD (GDPR) para desarrolladores en 2026: controles en código, brechas en 72 h, supresión y multas reales de la AEPD. Lleva la norma a tests en CI.

## Un justificante ajeno que terminó en 5.000.000 €

El 1 de febrero de 2021, un cliente de CaixaBank actualizó sus datos de contacto y no pudo descargar el justificante de la operación. Tras reclamar, vio en su área el comprobante de una transferencia de otro cliente.

Ese documento mostraba nombre y NIF del ordenante y del beneficiario, domicilio, IBAN de origen y destino, importe y concepto.

La multa de la AEPD ascendió a **5.000.000 €**: 2.000.000 € por seguridad (art. 5.1.f), 1.500.000 € por diseño (art. 25) y 1.500.000 € por medidas técnicas (art. 32).

La [encuesta de DLA Piper de 2026](https://www.dlapiper.com/en/news/2026/02/personal-data-breaches-in-europe-reach-443-per-day-in-dramatic-22-jump-dla-piper-analysis-reveals) cifra en **1.200 M€** las multas europeas del último periodo y sitúa las brechas notificadas en **443 al día** (+22 %).

Para un equipo técnico, estos expedientes tienen un patrón común: permisos mal cerrados, valores por defecto inseguros y registros sin control. Esta checklist convierte el RGPD (GDPR) en pruebas automáticas que fallan antes de que llegue la sanción.

## El problema: privacidad en PDF y datos viajando por código

La política de privacidad está redactada, pero el esquema acumula migraciones sin revisar qué campos personales salen por cada endpoint o webhook.

- El mapa incluye `users` y olvida Elasticsearch, Redis, tickets y el almacén del BI.
- `deleted_at` oculta al usuario en pantalla y conserva su email en PDF, colas, logs y copias.
- Moodle o un CRM dejan perfiles visibles según valores por defecto que nadie revisó.
- Al saltar una alerta, el equipo busca qué tablas guardan datos mientras el reloj corre.

El DPO valida la base jurídica, la conservación y el riesgo; el equipo de desarrollo lo convierte en restricciones de datos, permisos y automatismos.

## La solución: cada artículo convertido en un control testeable

La privacidad por diseño (artículo 25) funciona cuando cada obligación tiene un punto en la arquitectura y un test automático que falla si alguien la rompe.

| Obligación (RGPD) | Gestión manual habitual | Control en código o infraestructura | Evidencia que queda |
|---|---|---|---|
| Minimización (5.1.c) | Exportar la tabla completa | DTOs de salida y selección de columnas | Tests de esquema de API |
| Privacidad por defecto (25) | Pedir al usuario que ajuste su perfil | Visibilidad privada al crear y opt-in | Tests de valores iniciales |
| Seguridad (32) | Revisar roles una vez al año | RBAC o ABAC en servidor y consultas por tenant | Resultados de tests en CI |
| Derechos (12 y 17) | Borrar a mano tabla por tabla | Orquestador de exportación y supresión | Métricas de plazo por solicitud |
| Brechas (33) | Buscar correos y reconstruir horas | Alerta de incidente con cronología y triaje | Registro del artículo 33.5 |
| Encargados (28) | Cláusulas genéricas en el contrato | Anexos por servicio y revisión de subencargados | Anexo técnico y auditorías |

Incluid este test de aislamiento documental en cada despliegue:

```typescript
describe('documentos por titular', () => {
  it('bloquea la descarga del justificante ajeno', async () => {
    const sessionB = await api.loginAs(userB.email);
    const res = await sessionB.get('/api/documentos/' + docDeA.id);
    expect(res.status).toBe(404);
    expect(res.body).not.toHaveProperty('ibanOrdenante');
  });
});
```

## Pasos: checklist práctica de RGPD para desarrolladores

La secuencia cubre unas tres semanas para una aplicación con API propia, PostgreSQL y varios SaaS.

### 1. Mapear datos y plazos (días 1 a 3)

- Listad tablas, colas y buckets con finalidad, base jurídica y plazo de borrado validados por el DPO.
- Anotad destinatarios externos (Stripe, CRM, IA) como encargados o responsables.
- Marcad datos del artículo 9 y posibles EIPD antes de desplegar.

### 2. Cerrar accesos y valores iniciales (días 4 a 7)

- Filtrad por `tenant_id` o titular en repositorio o Row Level Security, dentro de una [arquitectura Zero Trust para pymes](/blog/zero-trust-architecture-para-pymes-2026).
- Probad lectura, exportación y descarga con credenciales de otro cliente en tests automáticos.
- Haced privados perfiles y documentos al crearse, y registrad impersonaciones con caducidad.

### 3. Limpiar logs, entornos de prueba e IA (días 8 a 11)

- Configurad `redact` en el logger para contraseñas, `authorization`, cookies y formularios.
- Usad datos sintéticos en CI y muestras minimizadas con caducidad para depuraciones puntuales.
- Antes de llamar a una API de IA, verificad encargo, región, retención y opción de no entrenamiento.

### 4. Automatizar derechos y borrado (días 12 a 16)

El plazo general es de **un mes** (artículo 12.3), ampliable dos más avisando al interesado.

- Cread un orquestador de exportación y borrado en tablas, buscadores, cachés y SaaS.
- Bloquead registros exigidos por ley, como facturas, solo para esa finalidad.
- Reaplicad `erasure_tombstones` (HMAC del ID) al [restaurar copias](/blog/backup-y-disaster-recovery-que-si-funciona-2026) y purgad caducados con TTL.

### 5. Preparar el reloj de 72 horas (días 17 a 19)

Brechas que entrañan riesgo: aviso a la autoridad, de ser posible, en **72 horas** desde la constancia (art. 33.1).

- Como encargados, avisad al responsable sin dilación indebida (artículo 33.2).
- Preparad la plantilla del 33.3: categorías, afectados, contacto del DPO, efectos y medidas.
- Anotad también las brechas no notificadas (33.5) y haced simulacros cronometrados.

### 6. Integrarlo en CI y contratos (continuo)

- Bloquead secretos con `gitleaks` y exigid retención documentada en columnas personales nuevas, siguiendo una [seguridad mínima para aplicaciones empresariales](/blog/seguridad-aplicaciones-empresariales-minimo-2026).
- Redactad anexos del artículo 28 con medidas concretas por servicio y subencargados.
- Añadid revisión de EIPD (artículo 35) a épicas que crucen datos o perfilen usuarios.

**¿Queréis revisar dos flujos sensibles antes del próximo despliegue?**

En Legasint un arquitecto revisa con vosotros dos flujos durante 45 minutos y os entrega en cinco días laborables el mapa de endpoints con datos personales y un backlog priorizado. [Pedid la revisión técnica de dos flujos →](/contacto?origen=blog-gdpr-dev-intermedio) *(Os respondemos en menos de 24 h para agendar la llamada).*

## Casos reales con números de facturas

Expedientes, multas y pagos son oficiales. Estimamos aparte solo la factura de corrección técnica en una plataforma mediana a **65 €/h**.

### Caso 1: CaixaBank, el circuito de reclamaciones (PS/00020/2023)

La [resolución PS/00020/2023](https://www.aepd.es/documento/ps-00020-2023.pdf) ordenó además acreditar medidas correctoras en **nueve meses**. La AEPD encontró que el departamento de reclamaciones reutilizaba un procedimiento financiero general, sin pautas de RGPD ni personal formado.

Para un equipo de software, la lección son dos piezas: permisos por documento en adjuntos de soporte y un circuito propio de privacidad con revisión técnica.

Factura estimada: permisos por documento (80 h, 5.200 €), tests de descarga (48 h, 3.120 €) y protocolo con simulacro (40 h, 2.600 €). Total: **10.920 € (168 h)**.

### Caso 2: INCIBE y Moodle, valores por defecto públicos (PS/00410/2024)

Un curso con unos **9.000 inscritos** mantuvo los perfiles visibles por defecto para los demás alumnos. De ellos, **318 alumnos** accedieron al menos una vez a un perfil ajeno, y la brecha afectó a **399 usuarios únicos** cuyos datos fueron visualizados ([resolución](https://www.aepd.es/documento/ps-00410-2024.pdf)).

En la matrícula se recababan campos como DNI o teléfono, pero nombre, apellidos, email, ciudad y país quedaron visibles por defecto en el perfil. Los perfiles se abrían desde los foros.

Multa: **2.000 €** por el artículo 25, confirmada en [reposición](https://www.aepd.es/documento/reposicion-ps-00410-2024.pdf) (2026). Externalizar en SaaS no trasladó la obligación del artículo 25 al proveedor.

La resolución cita la STJUE C-655/23: perder el control de los datos puede causar daño inmaterial sin uso indebido posterior.

Factura estimada: revisión de permisos (20 h, 1.300 €), cambio de valores por defecto (32 h, 2.080 €) y tests E2E (36 h, 2.340 €). Total: **5.720 € (88 h)**.

### Caso 3: SAREB, ransomware en el encargado (PS/00313/2025)

Un ransomware de agosto de 2023 en Stratesys afectó a datos de SAREB, incluidos exempleados de SAREB que prestaron servicio **entre noviembre de 2013 y febrero de 2017**.

El contrato recogía objetivos como "garantizar la confidencialidad" sin medidas concretas, instrucciones ni auditorías al proveedor (artículo 28).

Se propusieron 300.000 € (250.000 € por seguridad y 50.000 € por tratamiento por encargo, art. 28). SAREB pagó **180.000 €** el 30 de julio de 2025 con dos reducciones del 20 %, y se impusieron medidas correctoras ([resolución](https://www.aepd.es/documento/ps-00313-2025.pdf)).

Factura estimada: purga y retención (40 h, 2.600 €), anexos por servicio (48 h, 3.120 €) y borrado verificable (44 h, 2.860 €). Total: **8.580 € (132 h)**.

En CaixaBank, la multa de 5.000.000 € fue unas 458 veces la corrección estimada (10.920 €); en SAREB, el pago de 180.000 € fue unas 21 veces la suya (8.580 €). En INCIBE la proporción se invirtió: la multa de 2.000 € quedó por debajo de la corrección estimada (5.720 €), una señal de que configurar bien los valores por defecto cuesta poco frente al coste de tramitar un expediente sancionador.

## Cuánto ahorra al equipo: horas, euros y ROI

Supongamos una pyme B2B con 60 solicitudes de derechos al año, cuatro cuestionarios de clientes y cuatro revisiones de auditoría, valorando la hora interna cargada en **45 €/h**.

| Tarea anual | Manual (h/año) | Automatizada (h/año) | Horas ahorradas | Ahorro a 45 €/h |
|---|---|---|---|---|
| Derechos: 60 casos (5 h frente a 0,75 h) | 300 h | 45 h | 255 h | 11.475 € |
| Cuestionarios: 4 (45 h frente a 12 h) | 180 h | 48 h | 132 h | 5.940 € |
| Evidencias: 4 revisiones (25 h frente a 8 h) | 100 h | 32 h | 68 h | 3.060 € |
| **Total anual** | **580 h** | **125 h** | **455 h** | **20.475 €** |

La implantación estimada es de **350 horas (22.750 € a 65 €/h)** y el mantenimiento externo anual, 60 horas (**3.900 €**).

Descontando el mantenimiento quedan **16.575 € netos anuales**: la inversión se recupera en **16,5 meses** y el ROI acumulado a tres años es del **118,6 %**.

Contestar un cuestionario enterprise en dos días en lugar de diez también acorta los ciclos de venta; ese efecto comercial no entra en la cuenta.

## Preguntas frecuentes

### ¿Ya puedo notificar brechas en 96 horas por el Digital Ómnibus?

Todavía no. La propuesta [COM(2025) 837](https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:52025PC0837) plantea 96 horas y alto riesgo, pero no es ley aplicable.

El [Consejo fijó mandato el 21 de octubre de 2026](https://www.consilium.europa.eu/en/press/press-releases/2026/10/21/digital-rulebook-council-agrees-position-to-simplify-data-protection-privacy-and-cyber-reporting-rules/) y el [Parlamento Europeo](https://www.europarl.europa.eu/legislative-train/theme-a-new-plan-for-europe-s-sustainable-prosperity-and-competitiveness/file-digital-package) mantiene el expediente en comisión. Sigue vigente el plazo de **72 horas**.

### ¿Notificar una brecha implica multa automática?

El [RGPD](https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32016R0679) no equipara avisar con sancionar: el artículo 83.2 valora gravedad, intención, mitigación y cooperación. Sin riesgo para las personas no se notifica, pero se documenta (33.5).

La negligencia y la cooperación pesan en la sanción: conservad marcas de tiempo, análisis de riesgo y comunicaciones del incidente.

### ¿Puedo usar datos de producción en desarrollo o tests?

Por defecto, usad datos sintéticos con formatos y relaciones realistas, porque CI y los portátiles tienen más lectores que producción.

Si hace falta una muestra real, acordad base jurídica con el DPO, minimizad campos y fijad un borrado a los pocos días.

### ¿El borrado lógico cumple el derecho de supresión?

`deleted_at` oculta el registro y conserva el dato. El artículo 17 exige eliminar o anonimizar también buscadores, cachés y encargados cuando proceda.

Lo retenido por obligaciones fiscales o mercantiles queda bloqueado para esa finalidad; el DPO define campos y años.

### ¿Un DPA basta para usar cloud o IA fuera de la UE?

El DPA cubre el artículo 28; enviar datos o dar acceso desde fuera del EEE exige además el capítulo V del RGPD.

Con EE. UU., verificad la certificación activa en la [lista oficial del DPF](https://www.dataprivacyframework.gov/), vigente tras T-553/23 con recurso pendiente ante el [TJUE](https://curia.europa.eu/juris/liste.jsf?num=C-703/25). Si el proveedor no está certificado en el DPF, hacen falta cláusulas contractuales tipo del artículo 46.

### ¿Cuándo hace falta una EIPD?

Antes de tratamientos que puedan entrañar alto riesgo (artículo 35): salud o biometría a gran escala, monitorización sistemática, cruce de datos o decisiones automatizadas del artículo 22.

La aprueba el responsable con asesoramiento del DPO; desarrollo aporta flujos, destinatarios, retención y medidas técnicas.

## Conclusión

En el código diario, el RGPD se traduce en campos privados al crearse, consultas filtradas por titular, logs sin datos personales y borrados que llegan al último proveedor.

Automatizarlos recupera unas **455 horas al año** en este escenario y deja evidencias listas para clientes y para la autoridad de control.

**¿Queréis dejar montado un flujo crítico en tres semanas?**

El despliegue completo de las 350 horas no tiene por qué hacerse de golpe. En Legasint empezamos con un sprint sobre un flujo crítico —tests de autorización, borrado documentado y runbook de 72 h probado— con precio cerrado tras una llamada técnica. [Reservad el sprint RGPD de tres semanas →](/contacto?origen=blog-gdpr-dev-final) *(Os respondemos en menos de 24 h para agendar la llamada).*

Si os ha resultado útil, compartid esta guía con quien mantenga permisos, logs o copias de datos personales en vuestro equipo.

---

*Fuentes: resoluciones de la AEPD enlazadas; DLA Piper 2026; Consejo de la UE y Parlamento Europeo; EUR-Lex.*

*Nota de método: multas y pagos son cifras oficiales. Facturas de corrección, horas e inversión son estimaciones calculadas, no facturas emitidas a los sancionados. Consultad bases jurídicas y plazos con vuestro DPO.*
