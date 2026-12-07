# ConchoGo · Memoria del proyecto

**Capítulos 1.1 a 1.11 — borrador completo para revisión**

> Estado: las secciones 1.1 y 1.1.1 son transcripción literal del texto proporcionado.
> Las secciones 1.1.2, 1.2.1, 1.3, 1.4, 1.5 y 1.5.1–1.5.2 se completaron con el PDF adjunto
> `MotoUber_actualizado.pdf` (3 páginas), adaptando el nombre a ConchoGo.
> Las secciones 1.2 y 1.6 son **borradores propuestos** a partir del dossier; 1.10 integra las pantallas aportadas y una propuesta de reportes; 1.11 integra el cronograma proporcionado; 1.2.1 se amplió con el estudio de factibilidad del MVP proporcionado posteriormente.

---

**Ficha del proyecto.** Coordinadora: Ing. Dolores Odalis Cueto Santana. Directora: Lic. Miguelina Suriel del Rosario. Desarrolladores/participantes: Programador José Manuel Pacheco Reyes, Número: 9; Diseñador Rubén Lopéz Reyes, Número: 5; Analista Oscar Sevastián Ribera Mejia, Número: 10. Hato Mayor Del Rey, República Dominicana. Diciembre del año 2026.

## 1. Historia de la Empresa

ConchoGo: Tu transporte rápido, seguro y confiable.

En la provincia de Hato Mayor del Rey, muchas personas tenían dificultades para conseguir un motoconcho cuando necesitaban trasladarse rápidamente a sus trabajos, centros educativos, hospitales o diferentes lugares de la comunidad. En ocasiones, los pasajeros tenían que esperar mucho tiempo para encontrar un conductor disponible y tampoco conocían con anticipación el costo del viaje.

Ante esta situación, un grupo de estudiantes de informática decidió crear una solución tecnológica llamada ConchoGo, una aplicación móvil y web inspirada en el funcionamiento de Uber, pero enfocada en el servicio de motoconchos.

La idea de ConchoGo surgió con el propósito de conectar a los pasajeros con conductores de motoconchos mediante la tecnología. A través de la aplicación, los usuarios pueden registrarse, indicar su ubicación, seleccionar su destino y solicitar un motoconcho cercano.

Cuando un pasajero solicita un viaje, los conductores disponibles reciben la solicitud y uno de ellos puede aceptarla. El usuario puede visualizar los datos del conductor, conocer el precio estimado del recorrido y seguir el estado de su servicio hasta llegar a su destino.

Además, ConchoGo busca ofrecer mayor organización y confianza mediante perfiles de usuarios y conductores, calificaciones del servicio y un registro de los viajes realizados.

Con el paso del tiempo, el proyecto pretende expandirse a otras comunidades y provincias de la República Dominicana, facilitando el transporte y creando nuevas oportunidades para los motoconchistas.

En conclusión, ConchoGo es una propuesta innovadora que busca modernizar el transporte en motoconcho, aprovechando la tecnología para ofrecer un servicio más rápido, organizado, accesible y confiable para todos.

> **ConchoGo**
> «ConchoGo, tu ruta al instante, tu viaje confortable»

### 1.1.1. Misión, visión y valores

**Misión**

Ofrecer un servicio de transporte en motoconcho rápido, seguro y accesible mediante una aplicación tecnológica que conecte a pasajeros con conductores disponibles, facilitando la movilidad de las personas y mejorando la calidad del servicio.

**Visión**

Ser una de las aplicaciones de motoconcho más reconocidas de la República Dominicana, destacándonos por nuestra innovación, seguridad y confianza, expandiendo nuestros servicios a diferentes provincias y comunidades del país.

**Valores**

| Valor | Definición |
|---|---|
| Responsabilidad | Cumplir con los servicios solicitados de manera responsable. |
| Seguridad | Proteger la integridad de pasajeros y conductores. |
| Respeto | Tratar a todos los usuarios con educación y amabilidad. |
| Puntualidad | Ofrecer un servicio rápido y eficiente. |
| Honestidad | Mantener precios claros y transparentes. |
| Innovación | Utilizar la tecnología para mejorar el transporte. |
| Compromiso | Trabajar para satisfacer las necesidades de nuestros usuarios. |

### 1.1.2. Organigrama y descripción de puesto

**Organigrama del proyecto.** Estructura recibida, reproducida sin modificaciones:

![Organigrama de ConchoGo: Coordinación general del proyecto, Analista, Administrador, Programador, Pasajero, Motocochista y Patrocinador](assets/img/organigrama-conchogo.png)

**Figura 1.** Organigrama de ConchoGo según la estructura recibida.

**Descripción de puestos**

| Puesto | Función principal |
|---|---|
| Analista | Evalúa los requerimientos del sistema, optimiza los flujos de trabajo y asegura la coherencia lógica del software. |
| Programador | Diseña, codifica, mantiene y actualiza la estructura técnica y el código fuente de la aplicación en React. |
| Administrador | Gestiona usuarios, supervisa los viajes, registra y corrige el estado de los pagos en efectivo y controla reportes. |
| Pasajero | Solicita viajes, consulta los datos del conductor, realiza pagos y califica el servicio. |
| Motoconchista | Recibe solicitudes, acepta viajes, transporta al pasajero y gestiona su disponibilidad. |
| Patrocinador | Gestiona acuerdos comerciales y de publicidad dentro de la plataforma. |

> **Nota.** Las funciones están tomadas de la «Lista de usuarios» del PDF. El organigrama de la Figura 1 fue proporcionado por el equipo y se conserva sin modificaciones; los responsables con nombre figuran en la ficha del proyecto.

### 1.2. Investigación preliminar

**Problema observado.** En Hato Mayor del Rey, conseguir un motoconcho para trasladarse al trabajo, a centros educativos o a hospitales puede implicar esperas prolongadas. Tampoco existe una forma clara de conocer el precio del viaje antes de subir, ni un registro que respalde la calidad del servicio.

**Justificación.** Una plataforma que publique la oferta disponible, estime la tarifa y conserve el historial de viajes reduce la incertidumbre del pasajero y organiza el trabajo de los motoconchistas.

**Objetivo de la investigación.** Determinar si una aplicación web que conecte pasajeros y motoconchistas es viable técnica, operacional y económicamente en el contexto local.

**Metodología propuesta.** Observación directa del servicio informal en Hato Mayor del Rey.

**Competencia y alternativas.** El sustituto principal es el motoconcho informal solicitado en la calle; no se consideran otras aplicaciones en el análisis actual.

**Hallazgos derivados del problema.**

1. La demanda existe y es recurrente: traslados a trabajo, escuela y hospital.
2. El precio se conoce tarde y depende de la negociación directa.
3. Hay conductores disponibles, pero sin un mecanismo coordinado para encontrarlos.

### 1.2.1. Estudio de factibilidad técnica, operacional y económica

**Técnica.** La pila propuesta —React en el frontend, API en Node.js/Express y base de datos relacional (PostgreSQL mediante Supabase)— puede montarse sin costo inicial. Supabase aporta autenticación resuelta, lo que evita programar el inicio de sesión desde cero. El frontend se publicará en Vercel y la base de datos y autenticación usarán Supabase.

Cuatro puntos deben resolverse antes de programar:

1. **Geolocalización.** El navegador solo entrega el GPS en conexiones HTTPS y, en el celular, el seguimiento se corta si el conductor cierra la pestaña. Para el MVP se acepta como limitación que el motoconchista mantenga la aplicación abierta mientras esté disponible.
2. **Tiempo real.** La búsqueda de conductores (P04) y la gestión del viaje (P07) requieren actualización automática. Sirven Supabase Realtime o Socket.io; para una demo también es válido consultar el servidor cada cinco segundos.
3. **Mapas y distancia.** Google Maps cobra al superar el crédito mensual y pide tarjeta para activarse. Para el MVP se usa Leaflet con OpenStreetMap (gratis) y la fórmula de Haversine multiplicada por 1.3 para aproximar la distancia por calles. Es suficiente para estimar la tarifa.
4. **Pagos.** Las pasarelas exigen empresa constituida y cobran comisión. En el MVP el pago es **en efectivo, directo al conductor**; la aplicación solo registra monto y estado, sin manejar dinero ni requerir cuenta bancaria. `metodo = efectivo`.

**Corrección de seguridad.** El formulario de registro no debe mostrar el campo `rol`: si el usuario puede elegirlo, cualquiera se registra como administrador. El rol lo asigna el servidor (por defecto `pasajero`) y el administrador da de alta a los motoconchistas después de verificar su licencia. Esta corrección se refleja en P01, P02 y en la pantalla de registro del apartado 1.10.

**Operacional.** El riesgo principal es el círculo demanda–oferta: sin conductores no hay viajes y sin viajes los conductores no usan la aplicación. Se realizó una observación parcial del servicio informal en Hato Mayor; todavía no se completó la medición de cuatro semanas. Como siguiente paso se propone trabajar con un sector y entre 10 y 15 motoconchistas para medir viajes solicitados, aceptados y tiempo de llegada.

Para los pasajeros sin celular con datos se prevé un número de WhatsApp donde una persona del equipo recibe la solicitud y la carga manualmente. Es más trabajo, pero permite probar la demanda sin esperar a que todos instalen la aplicación.

El equipo son estudiantes con exámenes: se propone una dedicación de 8 a 10 horas por persona y semana, sin asignación real por actividad todavía.

**Económica.** Con el enfoque anterior, la inversión inicial es RD$0,00 y el costo operativo estimado del MVP es:

| Concepto | Costo estimado (RD$) | Observación |
|---|---|---|
| Alojamiento del frontend | RD$350,00 / mes | RD$4.200,00 al año (estimación de plan básico de alojamiento web). |
| Base de datos y autenticación | RD$600,00 / mes | RD$7.200,00 al año (estimación de servicio de base de datos y acceso en la nube). |
| Mapas | RD$450,00 / mes | RD$5.400,00 al año (estimación referencial de servicio de mapas y cálculo de ruta). |
| Dominio | RD$60,00 / mes | RD$720,00 al año por un dominio propio (opcional). |
| Verificación por correo | RD$100,00 / mes | RD$1.200,00 al año (estimación de envío de notificaciones/correos; se evita SMS). |
| Pasarela de pago | RD$0,00 | No aplica en el MVP: cobro en efectivo directo al conductor. |
| Total | RD$1.560,00 / mes | RD$18.720,00 al año con dominio; RD$18.000,00 al año (RD$1.500,00 / mes) sin dominio. |

El costo operativo es de RD$1.560,00 al mes (RD$18.720,00 al año) con dominio propio, o de RD$1.500,00 al mes (RD$18.000,00 al año) si se usa el subdominio gratuito del alojamiento. No se proyectan ingresos porque el MVP no cobra comisión ni busca ganancias; por eso no se calcula punto de equilibrio. El pago del viaje se acuerda y se entrega en efectivo entre pasajero y motoconchista.

El esfuerzo estimado del equipo es de 240 a 300 horas (3 integrantes × 8 a 10 horas semanales × 10 semanas). No se valoriza en dinero porque es un aporte académico y no representa un desembolso para el proyecto.

En la etapa de validación no hay comisión por viaje: cobrarla obligaría al conductor a transferir dinero después de cada viaje. El proyecto **no busca ganancias todavía**; los montos de patrocinio se acordarán más adelante.

**Conclusión y cambios sugeridos.** El proyecto es técnicamente viable como MVP, con una inversión inicial de RD$0,00 y un costo operativo anual de RD$18.720,00 con dominio propio (RD$18.000,00 sin dominio). Su viabilidad depende de tres cosas: que la demanda se compruebe en el terreno, que el pago en efectivo se acepte como modelo inicial y que se corrijan las dos contradicciones del documento: (1) con pago en efectivo la plataforma no paga a los motoconchistas, solo registra el estado del pago; (2) el `rol` no se elige en el registro, lo asigna el servidor. Ambas correcciones se aplican en esta versión de la memoria.

### 1.3. Usuarios del sistema

| Usuario | Función principal |
|---|---|
| Pasajero | Solicita viajes, consulta los datos del conductor, realiza pagos y califica el servicio. |
| Motoconchista | Recibe solicitudes, acepta viajes, transporta al pasajero y gestiona su disponibilidad. |
| Administrador | Gestiona usuarios, supervisa los viajes, registra y corrige el estado de los pagos en efectivo y controla reportes. |
| Programador | Diseña, codifica, mantiene y actualiza la estructura técnica y el código fuente de la aplicación en React. |
| Analista | Evalúa los requerimientos del sistema, optimiza los flujos de trabajo y asegura la coherencia lógica del software. |
| Patrocinador | Gestiona acuerdos comerciales y de publicidad dentro de la plataforma. |

> **Nota.** La «Lista de usuarios» del PDF no incluye al Patrocinador, pero el acontecimiento 20 y el dossier lo contemplan como actor externo; se conserva por coherencia con el diagrama de contexto. Programador y Analista son roles internos del equipo de desarrollo y no aparecen como actores del DFD nivel 0.

### 1.4. Procesos del sistema

| Código | Proceso | Descripción |
|---|---|---|
| P01 | Registrar cuentas | Guardar los datos de los nuevos usuarios; el servidor asigna el rol por defecto. |
| P02 | Iniciar sesión | Verificar las credenciales y usar el rol asignado en la cuenta. |
| P03 | Solicitar viaje | Registrar el origen, destino y parámetros iniciales del traslado. |
| P04 | Buscar conductores | Identificar y filtrar conductores disponibles geográficamente cercanos. |
| P05 | Asignar conductor | Relacionar formalmente al pasajero con el conductor aceptante. |
| P06 | Cancelar solicitud | Gestionar la anulación de la solicitud por parte del pasajero o conductor. |
| P07 | Gestionar viaje | Actualizar en tiempo real el estado del trayecto (en camino, iniciado, finalizado). |
| P08 | Calcular precio | Determinar o confirmar el costo total del viaje basado en la distancia o tarifa. |
| P09 | Registrar pagos | Registrar el pago en efectivo, su monto y estado, sin que la plataforma gestione el dinero. |
| P10 | Calificar servicio | Registrar la puntuación y comentarios del pasajero hacia el conductor. |
| P11 | Gestionar patrocinio | Administrar la información y participación de los patrocinadores en la plataforma. |
| P12 | Controlar perfiles | Controlar perfiles de usuarios, supervisar operaciones y consultar reportes. |

### 1.5. El modelo ambiental

ConchoGo opera como una aplicación web desarrollada con React, apoyada en una API y una base de datos relacional. Su entorno de aplicación es la provincia de Hato Mayor del Rey, donde conecta a pasajeros y motoconchistas para traslados urbanos en motocicleta, con intervención del administrador y de aliados comerciales (patrocinadores).

- **Vialidad y cobertura.** El servicio se presta en rutas urbanas hacia el centro de Hato Mayor, hospitales y centros educativos.
- **Conectividad.** La solicitud y el seguimiento dependen de la señal móvil y del GPS disponible en los dispositivos de pasajeros y conductores; para el MVP se asume la limitación descrita en 1.2.1 (GPS solo con HTTPS y aplicación abierta).

### 1.5.1. La declaración de propósitos

**Propósito general.** Facilitar la movilidad urbana mediante una plataforma digital intuitiva y accesible que optimice la conexión entre conductores y pasajeros, garantizando transparencia en los precios, un registro claro de los pagos en efectivo y un control administrativo centralizado, apoyado además por aliados estratégicos (patrocinadores).

**Propósitos específicos.**

1. Automatizar la solicitud, búsqueda y asignación de viajes en tiempo real.
2. Proveer un sistema de autenticación diferenciado según el rol del usuario.
3. Gestionar de forma clara los procesos de pago, cancelaciones y calificaciones del servicio.
4. Integrar la figura del patrocinador para la gestión de publicidad y convenios dentro de la plataforma.

### 1.5.2. Lista de acontecimientos

1. El usuario pasajero se registra en ConchoGo.
2. El motoconchista se registra en la plataforma.
3. El usuario (cualquier rol) inicia sesión.
4. El pasajero solicita un viaje e indica el origen y el destino.
5. El sistema recibe y registra la solicitud.
6. El sistema busca motoconchistas disponibles cercanos.
7. El motoconchista recibe la solicitud de viaje.
8. El motoconchista acepta o rechaza la solicitud.
9. El sistema informa al pasajero sobre la respuesta del motoconchista.
10. El pasajero o el motoconchista cancela el viaje.
11. El pasajero consulta los datos del motoconchista asignado.
12. El motoconchista llega al punto de recogida.
13. El motoconchista inicia el trayecto del viaje.
14. El motoconchista finaliza el viaje.
15. El sistema calcula o confirma el precio del viaje.
16. El pasajero paga en efectivo al motoconchista y el sistema registra el monto y el estado.
17. El motoconchista confirma la recepción del pago en efectivo.
18. El administrador corrige o anula el registro del pago en caso de incidencia.
19. El pasajero califica el servicio recibido.
20. El patrocinador gestiona sus acuerdos comerciales o de publicidad en el sistema.
21. El administrador gestiona usuarios, supervisa los viajes y controla los reportes.

### 1.5.3. Diagrama de contexto

Disponible en `ConchoGo-completo.md` y en `contexto.html`: DFD nivel 0 con cuatro actores externos, los flujos F1–F8 y la base de datos relacional como almacén separado del proceso, fuera de su frontera.

### 1.6. DFD por niveles, DFD n1, n2, n3...

Disponible en `ConchoGo-completo.md` y en `dfd.html`: nivel 1 y tres descomposiciones de nivel 2 (2A identidad, 2B ciclo del viaje, 2C dinero, reputación y gobierno).

**Decisión.** No se incluye un nivel 3: los doce procesos están especificados hasta su forma atómica y el encargo no solicita mayor descomposición. Si se requiriera, el candidato natural sería **P07 Gestionar viaje**, por su máquina de estados (solicitado → buscando → asignado → en_camino → en_curso → finalizado / cancelado).

**Nota de MVP.** En las figuras de los DFD, «liquidación» y «reverso» se leen como confirmación y corrección del registro del pago en efectivo; ConchoGo no transfiere dinero.

### 1.7. Especificaciones de procesos

Cada proceso se especifica con un algoritmo en pseudocódigo. `Inicio` y `Fin` delimitan el proceso; `Mientras` y `Fin Mientras` marcan los ciclos con condición inicial; `Bucle` y `Fin Bucle` marcan los ciclos que se repiten al menos una vez; `Si`, `Entonces`, `De lo contrario` y `Fin Si` forman las decisiones. La línea de trazabilidad indica quién entrega y quién recibe la información y el almacén donde se persiste.

Los doce algoritmos se vinculan con los acontecimientos de 1.5.2, los flujos F1–F8 del diagrama de contexto y los almacenes D1–D6. La versión completa, proceso por proceso, está en `ConchoGo-completo.md` y en la memoria DOCX/PDF.

### 1.8. Diccionario de datos

Disponible en `ConchoGo-completo.md`: 9 tablas con campos, tipos, claves y descripción.

### 1.9. Normalización de tablas

Disponible en `ConchoGo-completo.md`: análisis 1FN, 2FN y 3FN, más script SQL.

### 1.10. Diseño de pantallas y reporte

Las pantallas se derivan de los procesos P01–P12 y de los campos definidos en el diccionario de datos. El diseño se organiza en dos vistas complementarias: la aplicación móvil del pasajero y el panel de administración web.

**Aplicación móvil del pasajero.** Recorre el registro y el acceso (P01, P02), la solicitud del viaje con origen, destino y precio estimado (P03, P08), la búsqueda y asignación del motoconchista (P04, P05), el seguimiento del trayecto (P07), el registro del pago (P09) y la calificación del servicio (P10). La figura 2 reúne las ocho pantallas del flujo.

![Ocho pantallas de la aplicación móvil de ConchoGo para el pasajero: bienvenida, inicio de sesión, registro, solicitud de viaje, detalle y pago, búsqueda de conductor, conductor en camino y viaje completado con calificación](assets/img/pantallas-app-pasajero.png)

*Figura 2. Pantallas de la aplicación móvil del pasajero: acceso, registro, solicitud, pago, seguimiento y calificación.*

**Panel de administración.** Concentra el control de perfiles (P12), la gestión del patrocinio (P11) y los reportes de viajes, pagos y reputación. Incluye el acceso restringido, el tablero de indicadores, las listas de usuarios y motoconchistas, el historial de viajes, el mapa, los reportes y la configuración de tarifas. La figura 3 muestra el conjunto.

![Panel de administración web de ConchoGo: inicio de sesión restringido, tablero de indicadores, usuarios, motoconchistas, viajes, reportes y configuración](assets/img/pantallas-panel-admin.png)

*Figura 3. Panel de administración web: acceso, tablero, usuarios, motoconchistas, viajes, reportes y configuración.*

**Alcance del prototipo.** Ambas figuras son propuestas visuales y no capturas de una versión en producción. En el MVP el pago se registra en efectivo y la plataforma no retiene comisión; por eso los métodos de transferencia y tarjeta, así como los indicadores de comisión que aparecen en el mockup, se conservan solo como referencia de una etapa posterior y quedan fuera del alcance validado.

**Reportes**

| Reporte | Filtros | Columnas principales |
|---|---|---|
| Viajes por período | `fecha_solicitud`, `estado`, `id_pasajero` | `id_viaje`, `origen`, `destino`, `distancia_km`, `tarifa`, `estado`. |
| Pagos registrados por viaje | `estado` del pago, `fecha_pago`, `id_motoconchista` | `id_viaje`, `id_pago`, `monto`, `metodo = efectivo`, `estado`. |
| Reputación de conductores | `puntuacion`, `fecha` | `id_motoconchista`, promedio de `puntuacion`, comentarios. |
| Patrocinios y convenios | `estado` del acuerdo, `fecha_inicio`, `fecha_fin`, `tipo_acuerdo` | `id_acuerdo`, `nombre_empresa`, `monto`, vigencia. |

### 1.11. Cronograma de trabajo

El cronograma proporcionado organiza veinte actividades en diez semanas, de la semana 1 de octubre a la semana 2 de diciembre. Cada actividad se marca con una X en la semana en que se ejecuta; la figura 4 reproduce el cronograma original.

![Cronograma de actividades de ConchoGo: veinte actividades distribuidas en diez semanas, desde octubre 1 hasta diciembre 2, con una X en cada semana de ejecución](assets/img/cronograma-conchogo.png)

*Figura 4. Cronograma de actividades de ConchoGo: veinte actividades distribuidas entre la semana 1 de octubre y la semana 2 de diciembre.*

**Lectura del cronograma.** La planificación, la historia de ConchoGo, la misión, la visión, los valores y el organigrama se concentran en octubre. La investigación preliminar, el estudio de factibilidad, los usuarios, los procesos y el modelo ambiental se extienden de la última semana de octubre a la primera de noviembre. El diseño del sistema —contexto, declaración de propósitos, lista de acontecimientos, DFD por niveles, especificaciones, normalización y diccionario de datos— se desarrolla principalmente en noviembre, y el diseño de pantallas y reportes cierra ese mes. El prototipo se elabora en la primera semana de diciembre; las pruebas y correcciones ocupan las dos últimas semanas, y la entrega y presentación del proyecto se reservan para la semana final.

---

## Checklist de entrega

| Sección | Estado |
|---|---|
| 1. Historia de la Empresa | ✅ Completa |
| 1.1.1. Misión, visión y valores | ✅ Completa |
| 1.1.2. Organigrama y descripción de puesto | ✅ Descripción completa · organigrama proporcionado |
| 1.2. Investigación preliminar | ◑ Borrador · confirmar entrevistas, competidores y métricas del piloto |
| 1.2.1. Factibilidad técnica, operacional y económica | ✅ Estudio incorporado con valores estimados · tecnología definida: Vercel y Supabase · piloto en observación parcial |
| 1.3. Usuarios del sistema | ✅ Completa (6 usuarios) |
| 1.4. Procesos del sistema | ✅ Completa (P01–P12) |
| 1.5. El modelo ambiental | ◑ Borrador · cobertura según la limitación técnica de 1.2.1 |
| 1.5.1. Declaración de propósitos | ✅ Completa |
| 1.5.2. Lista de acontecimientos | ✅ Completa (21) |
| 1.5.3. Diagrama de contexto | ◑ Pendiente de rehacer |
| 1.6. DFD por niveles | ◑ Pendiente de rehacer (nivel 1 y 2A/2B/2C) · decisión: sin nivel 3 |
| 1.7. Especificaciones de procesos | ✅ Reutilizable del dossier |
| 1.8. Diccionario de datos | ✅ Reutilizable del dossier |
| 1.9. Normalización de tablas | ◑ Modelo E-R pendiente de rehacer |
| 1.10. Diseño de pantallas y reporte | ✅ Pantallas integradas (app del pasajero y panel de administración) · reportes propuestos |
| 1.11. Cronograma de trabajo | ✅ Cronograma proporcionado · 10 semanas · octubre a diciembre |
