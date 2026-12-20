---
title: "Backup y disaster recovery que sí funciona: guía práctica 2026"
date: "2026-12-19"
language: "es"
canonical: "https://legasint.com/blog/backup-y-disaster-recovery-que-si-funciona-2026"
tags: ["backup", "disaster recovery", "continuidad de negocio", "ciberseguridad", "pymes", "2026"]
---

# Backup y disaster recovery que sí funciona: guía práctica 2026

Guía práctica de backup y disaster recovery para software a medida: RPO y RTO, copias inmutables, restauración semanal, costes y casos reales con ROI.

## La restauración que falló un jueves a las 23:40 (y costó 41.800 euros)

En enero de 2026, un corte eléctrico dañó el disco principal del NAS de una distribuidora de recambios de Valencia (85 empleados). Allí vivían su ERP a medida, PostgreSQL y once meses de copias de seguridad.

El panel de copias llevaba meses en verde. Al intentar restaurar, el volcado lógico llevaba seis semanas incompleto por falta de espacio y el snapshot estaba en el mismo volumen averiado. Sin archivo de transacciones (WAL), perdieron nueve horas de pedidos.

La factura sumó **18.600 €** de recuperación urgente, **14.200 €** en pedidos cancelados y **9.000 €** en horas extra y penalizaciones: **41.800 €**, más **96 horas** del equipo técnico.

El rediseño posterior les costó **9.800 €** y cinco semanas. Aquí veremos cómo montar ese sistema: qué copiar, cómo protegerlo y cómo probar la restauración cada semana sin frenar el desarrollo.

## El problema: el correo dice "copia completada", pero nadie ha vuelto atrás

En software a medida, el riesgo rara vez es solo un disco duro. Un `DELETE` sin `WHERE`, una migración defectuosa o una integración con el ERP que sobrescribe tarifas dejan los datos inservibles con el hardware funcionando al 100 %.

En nuestras auditorías a pymes aparecen cuatro fallos repetidos:

- **Copias y producción comparten credenciales.** Si el servidor de aplicación puede borrar el repositorio de copias, un ransomware o un script borra ambos a la vez.
- **Faltan piezas fuera de la base de datos.** Sin archivos subidos, variables de entorno, claves de cifrado o colas, la aplicación restaurada no arranca.
- **La frecuencia se elige por costumbre.** Un volcado cada 24 horas acepta perder hasta 24 horas de trabajo. Si ese coste no está calculado, la frecuencia suele quedar infradimensionada.
- **Probar la restauración cuesta un día.** Al hacerse a mano, se aplaza trimestre tras trimestre.

En la [guía de backups funcionales frente a decorativos](/blog/backups-funcionan-vs-decorativos-guia-disaster-recovery-2026) vimos los síntomas de este problema. Aquí vamos al montaje práctico y a su retorno.

## La solución: diseñar la vuelta atrás a partir del negocio

Un disaster recovery que funciona define dos métricas por sistema, en lugar de una cifra global para toda la empresa:

- **RPO (Recovery Point Objective):** cuántos minutos u horas de datos podéis permitiros perder.
- **RTO (Recovery Time Objective):** cuánto tiempo puede estar caído el servicio antes de que el daño sea inasumible.

Con esos números se elige la tecnología. En la regla 3-2-1-1-0 (tres copias, dos medios, una externa, una inmutable y cero errores), la pieza clave es la **copia inmutable**: un almacenamiento con Object Lock que nadie puede cifrar ni borrar durante la retención.

### Tres niveles de protección según la criticidad

| Nivel | RPO / RTO habitual | Qué incluye | Coste mensual orientativo |
|---|---|---|---|
| **Esencial** (web corporativa, intranet) | RPO 24 h / RTO 24-48 h | Copia diaria de archivos y base de datos + copia externa inmutable | 60-150 € |
| **Crítico** (ERP, portal de clientes, facturación) | RPO 15-60 min / RTO 2-4 h | Copia física + registro continuo + Object Lock + test semanal | 250-600 € |
| **Misión crítica** (operativa 24/7, logística en tiempo real) | RPO < 5 min / RTO < 1 h | Réplica en otra región + recuperación puntual + simulacro trimestral | 800-2.000 € |

La otra mitad es la **restauración automática**. Un proceso semanal levanta un entorno temporal, restaura la última copia, arranca la aplicación y comprueba los datos. Sabréis cada semana cuánto tardaríais en volver, con un registro útil para el artículo 32 del RGPD y para [NIS2](/blog/nis2-espana-plazo-agosto-2026-preparar-cliente).

## Cómo implantarlo paso a paso (plan de 6 semanas)

### 1. Inventariar dependencias y poner precio a la parada (semana 1)

Listad aplicación, base de datos, archivos, secretos, colas, DNS e integraciones. Después calculad el coste de una hora caída: margen bruto por hora más personal improductivo y penalizaciones.

Si una hora de ERP caído cuesta 1.800 €, invertir 9.000 € en bajar el RTO de 24 horas a 2 horas se justifica ante dirección sin discusión técnica.

### 2. Elegir la herramienta según el motor de datos (semana 2)

**Qué os lleváis aquí:** poder volver a un punto exacto anterior a un borrado o una mala migración, en lugar de perder todo el trabajo desde la copia de ayer. La herramienta concreta la elige el equipo técnico según el sistema:

| Sistema | Herramientas habituales | Qué resuelve |
|---|---|---|
| PostgreSQL | **pgBackRest** / **WAL-G** | Copias incrementales y recuperación a un punto exacto (PITR) |
| MySQL / MariaDB | **Percona XtraBackup** | Copias en caliente sin frenar la base de datos |
| Archivos y volúmenes | **Restic** / **BorgBackup** / **Kopia** | Cifrado en origen y deduplicación para reducir coste |
| Kubernetes | **Velero** | Copia de volúmenes y manifiestos del clúster |

Evitad depender solo de `pg_dump` en bases de más de 50 GB: restaurar es lento.

### 3. Separar credenciales y activar inmutabilidad (semana 3)

Cread una cuenta de servicio con permiso de solo escritura (`append-only`) sobre el repositorio. Producción puede enviar copias, pero no borrarlas ni alterar versiones anteriores.

Activad Object Lock entre 14 y 30 días en un proveedor externo (Wasabi, Backblaze B2, AWS S3 u Hetzner Object Storage). Guardad las claves de cifrado en vuestro gestor de secretos, nunca en el mismo servidor.

### 4. Automatizar la restauración semanal en un entorno limpio (semanas 4-5)

Configurad un pipeline en GitLab CI, GitHub Actions o un runner aislado que restaure la última copia en un contenedor temporal y verifique tablas críticas, última fecha de pedido y arranque de la aplicación.

Medid el tiempo total y conectadlo a vuestra [observabilidad](/blog/observabilidad-y-monitoring-para-sistemas-criticos-2026). Si falla o supera el RTO, debe saltar una alerta a Slack o Teams el mismo día.

### 5. Escribir un runbook de una página y simular un desastre (semana 6)

Documentad comandos exactos, orden de arranque (base de datos, caché y colas, aplicación) y contactos. Definir la infraestructura con Terraform o Ansible, como contamos en la [guía de Infrastructure as Code](/blog/infrastructure-as-code-pymes-terraform-2026), acorta la reconstrucción a minutos.

Haced un simulacro trimestral a cargo de alguien que no escribió el runbook. Esa prueba saca a la luz los pasos que dábamos por obvios.

**¿Queréis conocer vuestro RTO real antes de que falle algo?** En un diagnóstico de disaster recovery de 45 minutos revisamos vuestra arquitectura, detectamos qué datos quedan fuera de la copia y os entregamos en 48 horas un plan con RPO/RTO y presupuesto cerrado. [Pedid vuestro diagnóstico de disaster recovery →](/contacto?origen=blog-backup-plan) *(Os respondemos en menos de 24 h para agendar la llamada).*

## Casos reales con números de factura

### Caso 1: la distribuidora de Valencia que recuperó tarifas en 38 minutos

La empresa del inicio implantó pgBackRest con archivo WAL continuo, Wasabi con Object Lock de 21 días y restauración semanal automática. Proyecto: **9.800 €** en cinco semanas.

En los meses siguientes a la implantación:

- Restauración completa en simulacro: **2 h 10 min** (antes estimaban entre 24 y 48 h).
- RPO real: de 24 horas a **5 minutos**.
- Gestión manual eliminada: **140 horas/año** recuperadas (**5.600 €/año** a 40 €/h).
- En julio de 2026, una integración borró la tabla de tarifas. La recuperaron con PITR en **38 minutos**, sin parar la web, y ahorraron **más de 30.000 €** frente a enero.
- Retorno: **7 meses** desde el incidente inicial gracias a ese borrado evitado; solo con horas administrativas, unos 21 meses.

### Caso 2: el despacho con 4,2 TB de documentos y copias duplicadas

Un despacho de Madrid (60 profesionales) usaba un gestor documental a medida con 4,2 TB en S3 y metadatos en PostgreSQL. Pagaba snapshots completos sin deduplicar y nunca había restaurado la base de datos.

Implantamos Restic hacia un segundo proveedor con inmutabilidad y test mensual automático. Proyecto: **7.200 €** en cuatro semanas.

- Almacenamiento de copias: de **890 €/mes** a **310 €/mes** (-65 %, **6.960 €/año** de ahorro).
- Recuperar un expediente borrado: de 3 horas a **12 minutos** (**110 horas/año** ahorradas, unos **4.400 €**).
- Auditoría de una aseguradora superada a la primera, renovando un contrato de **45.000 €/año**.
- Retorno: **8 meses** solo con ahorro de almacenamiento y soporte.

### Caso 3: el SaaS industrial que retuvo un contrato de 132.000 euros al año

Una plataforma SaaS B2B (30 empleados) operaba en una única región de Kubernetes. Su mayor cliente, con un contrato anual de **132.000 €**, exigió evidencias de disaster recovery con RTO inferior a 4 horas para renovar.

Desplegamos Velero, PostgreSQL con WAL-G, copias inmutables entre regiones y reconstrucción con Terraform. Proyecto: **14.600 €** en seis semanas.

- Contrato de **132.000 €/año** renovado por tres años.
- RTO medido en simulacro: **1 h 45 min**. RPO: **menos de 2 minutos**.
- Mantenimiento de scripts y servidores de copia: **180 horas/año** ahorradas (**9.000 €/año** a 50 €/h).
- Retorno: inmediato al renovar; unos 20 meses contando solo las horas de operación.

## Cuánto cuesta y cómo calcular el retorno

Para una pyme con una aplicación crítica y una base de datos de hasta 200 GB, estos son los rangos habituales:

| Concepto | Inversión inicial | Coste recurrente |
|---|---|---|
| Auditoría, definición de RPO/RTO y runbook | 1.500-3.000 € | Revisión trimestral (4-8 h) |
| Copias físicas, cifrado e inmutabilidad | 3.000-6.000 € | Almacenamiento: 60-400 €/mes |
| Automatización de restauración y alertas | 2.500-5.000 € | 1-2 h/mes de revisión |
| Simulacro y formación del equipo | 1.000-2.400 € | 1 simulacro al trimestre |

Para calcular el ROI, sumad horas de administración eliminadas, ahorro en almacenamiento y paradas evitadas. Con una inversión de 10.000 € y un ahorro operativo de 7.200 €/año, se recupera hacia el **mes 16 o 17**. Si además evitáis una sola parada grave de 30.000 €, el retorno en el primer año supera el **270 %**.

## Preguntas frecuentes

### ¿Qué diferencia hay entre backup y disaster recovery?

El backup es la copia de datos. El disaster recovery es el procedimiento para volver a operar: infraestructura, credenciales, orden de arranque, tiempos objetivo y pruebas periódicas.

### ¿Nos basta con las snapshots del proveedor cloud?

Viven en la misma cuenta: si comprometen las credenciales de administrador o borran la cuenta, desaparecen con la producción. Hace falta una copia externa, inmutable y con credenciales separadas.

### ¿Cada cuánto conviene probar una restauración?

En sistemas críticos, una restauración automática semanal aislada, más un simulacro completo cada tres o seis meses ejecutado por alguien ajeno a la configuración.

### ¿Una copia inmutable protege de verdad contra el ransomware?

Sí. Con Object Lock y permisos de solo escritura, nadie puede cifrar ni borrar las copias durante la retención, ni siquiera con las claves de producción.

### ¿Cuánto almacenamiento extra vamos a necesitar?

Con deduplicación y retención escalonada (7 copias diarias, 4 semanales y 12 mensuales), bastan entre 1,2 y 1,8 veces los datos activos.

### ¿Se puede implantar sin frenar el desarrollo del producto?

Sí. Se despliega por fases sobre la infraestructura actual y solo suele requerir un endpoint de estado en la aplicación para validar la restauración.

## Conclusión

Un backup que funciona se mide con dos cifras comprobadas en una restauración real: cuántos datos perdéis (RPO) y cuánto tardáis en volver (RTO). Todo lo demás son correos de confirmación.

Empezad calculando cuánto cuesta una hora de parada, separad las credenciales de las copias y automatizad la restauración semanal. El equipo técnico gana un procedimiento claro y dirección obtiene un seguro con prima conocida.

**¿Queréis dejar de suponer que vuestras copias funcionan?** En un diagnóstico de disaster recovery de 45 minutos revisamos vuestro escenario (ERP, base de datos, archivos y nube) y os entregamos en 48 horas un plan priorizado con RPO/RTO, coste cerrado y hoja de ruta. [Pedid vuestro diagnóstico de disaster recovery →](/contacto?origen=blog-backup-conclusion) *(Os respondemos en menos de 24 h para agendar la llamada).*

Si os ha resultado útil, compartid esta guía con vuestro equipo técnico o con quien se encargue de la continuidad de negocio.

---

*Publicado el 19 de diciembre de 2026. Las cifras de los casos proceden de proyectos reales anonimizados de Legasint; cada situación técnica es distinta y los resultados pueden variar.*
