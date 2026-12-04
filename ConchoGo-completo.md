# ConchoGo · Dossier técnico completo

> Exportación íntegra del dossier local: memoria del proyecto (historia, investigación,
> factibilidad, usuarios, procesos, diseño y cronograma), modelo entidad-relación en 3FN,
> diagrama de contexto, DFD de nivel 1 y tres descomposiciones de nivel 2,
> diccionarios de datos, inventario de procesos, almacenes y flujos,
> trazabilidad de los 21 acontecimientos y script SQL completo.
>
> Generado el 04/12/2026 desde `src/pages/`. Los diagramas se incluyen como SVG vectorial en cada figura.

## Contenido

  - [1. Dossier técnico](#parte-1)
  - [2. Memoria del proyecto (historia, investigación, diseño y cronograma)](#parte-2)
  - [3. Modelo Entidad-Relación y normalización 3FN](#parte-3)
  - [4. Diagrama de contexto e interfaces externas](#parte-4)
  - [5. Diagramas de flujo de datos](#parte-5)

### Índice de secciones

- [Modelo de datos y arquitectura funcional de ConchoGo](#p1-1-modelo-de-datos-y-arquitectura-funcional-de-conchogo)
  - [En este dossier](#p1-2-en-este-dossier)
  - [Mapa del dossier](#p1-3-mapa-del-dossier)
    - [Modelo Entidad-Relación](#p1-4-modelo-entidad-relacion)
    - [Diagrama de contexto](#p1-5-diagrama-de-contexto)
    - [Diagramas de flujo de datos](#p1-6-diagramas-de-flujo-de-datos)
  - [Resumen ejecutivo](#p1-7-resumen-ejecutivo)
    - [Qué resuelve el modelo](#p1-8-que-resuelve-el-modelo)
    - [Decisiones clave](#p1-9-decisiones-clave)
  - [Trazabilidad de los 21 acontecimientos](#p1-10-trazabilidad-de-los-21-acontecimientos)
  - [Cómo leer los diagramas](#p1-11-como-leer-los-diagramas)
    - [Modelo E-R](#p1-12-modelo-e-r)
    - [DFD](#p1-13-dfd)
    - [Normalización](#p1-14-normalizacion)
  - [Impresión, PDF y capturas](#p1-15-impresion-pdf-y-capturas)
    - [Para imprimir o guardar en PDF](#p1-16-para-imprimir-o-guardar-en-pdf)
    - [Para capturas de pantalla](#p1-17-para-capturas-de-pantalla)
  - [Alcance y supuestos](#p1-18-alcance-y-supuestos)
    - [Incluido en el modelo](#p1-19-incluido-en-el-modelo)
    - [Fuera del alcance inicial](#p1-20-fuera-del-alcance-inicial)
- [Historia, investigación y diseño de ConchoGo](#p2-1-historia-investigacion-y-diseno-de-conchogo)
  - [Historia e identidad](#p2-2-historia-e-identidad)
    - [1. Historia de la Empresa](#p2-3-1-historia-de-la-empresa)
    - [1.1.1. Misión, visión y valores](#p2-4-1-1-1-mision-vision-y-valores)
    - [1.1.2. Organigrama y descripción de puesto](#p2-5-1-1-2-organigrama-y-descripcion-de-puesto)
  - [Investigación preliminar y factibilidad](#p2-6-investigacion-preliminar-y-factibilidad)
    - [1.2. Investigación preliminar](#p2-7-1-2-investigacion-preliminar)
    - [1.2.1. Estudio de factibilidad técnica, operacional y económica](#p2-8-1-2-1-estudio-de-factibilidad-tecnica-operacional-y-economica)
  - [Usuarios y procesos](#p2-9-usuarios-y-procesos)
    - [1.3. Usuarios del sistema](#p2-10-1-3-usuarios-del-sistema)
    - [1.4. Procesos del sistema](#p2-11-1-4-procesos-del-sistema)
  - [Modelo ambiental y propósitos](#p2-12-modelo-ambiental-y-propositos)
    - [1.5. El modelo ambiental](#p2-13-1-5-el-modelo-ambiental)
    - [1.5.1. La declaración de propósitos](#p2-14-1-5-1-la-declaracion-de-propositos)
    - [1.5.2. Lista de acontecimientos](#p2-15-1-5-2-lista-de-acontecimientos)
    - [1.5.3. Diagrama de contexto](#p2-16-1-5-3-diagrama-de-contexto)
  - [DFD, datos y normalización](#p2-17-dfd-datos-y-normalizacion)
    - [1.6. DFD por niveles, DFD n1, n2, n3...](#p2-18-1-6-dfd-por-niveles-dfd-n1-n2-n3)
    - [1.7. Especificaciones de procesos](#p2-19-1-7-especificaciones-de-procesos)
      - [P01 · Registrar cuentas](#p2-20-p01-registrar-cuentas)
      - [P02 · Iniciar sesión](#p2-21-p02-iniciar-sesion)
      - [P03 · Solicitar viaje](#p2-22-p03-solicitar-viaje)
      - [P04 · Buscar conductores](#p2-23-p04-buscar-conductores)
      - [P05 · Asignar conductor](#p2-24-p05-asignar-conductor)
      - [P06 · Cancelar solicitud](#p2-25-p06-cancelar-solicitud)
      - [P07 · Gestionar viaje](#p2-26-p07-gestionar-viaje)
      - [P08 · Calcular precio](#p2-27-p08-calcular-precio)
      - [P09 · Registrar pagos](#p2-28-p09-registrar-pagos)
      - [P10 · Calificar servicio](#p2-29-p10-calificar-servicio)
      - [P11 · Gestionar patrocinio](#p2-30-p11-gestionar-patrocinio)
      - [P12 · Controlar perfiles](#p2-31-p12-controlar-perfiles)
    - [1.8. Diccionario de datos](#p2-32-1-8-diccionario-de-datos)
    - [1.9. Normalización de tablas](#p2-33-1-9-normalizacion-de-tablas)
  - [Diseño de pantallas, reportes y cronograma](#p2-34-diseno-de-pantallas-reportes-y-cronograma)
    - [1.10. Diseño de pantallas y reporte](#p2-35-1-10-diseno-de-pantallas-y-reporte)
    - [1.11. Cronograma de trabajo](#p2-36-1-11-cronograma-de-trabajo)
  - [Checklist de entrega](#p2-37-checklist-de-entrega)
- [Modelo Entidad-Relación y normalización 3FN](#p3-1-modelo-entidad-relacion-y-normalizacion-3fn)
  - [Diagrama entidad-relación](#p3-2-diagrama-entidad-relacion)
  - [Diccionario de datos](#p3-3-diccionario-de-datos)
  - [Relaciones y cardinalidades](#p3-4-relaciones-y-cardinalidades)
  - [Normalización en Tercera Forma Normal](#p3-5-normalizacion-en-tercera-forma-normal)
    - [1FN · Atomicidad](#p3-6-1fn-atomicidad)
    - [2FN · Dependencia total](#p3-7-2fn-dependencia-total)
    - [3FN · Sin transitivas](#p3-8-3fn-sin-transitivas)
      - [Relación universal](#p3-9-relacion-universal)
      - [Filas atómicas](#p3-10-filas-atomicas)
      - [Sin dependencias parciales](#p3-11-sin-dependencias-parciales)
      - [Sin dependencias transitivas](#p3-12-sin-dependencias-transitivas)
    - [Caso de estudio: de una tabla universal a nueve relaciones](#p3-13-caso-de-estudio-de-una-tabla-universal-a-nueve-relaciones)
    - [Cumplimiento por tabla](#p3-14-cumplimiento-por-tabla)
    - [Qué se evita con la 3FN](#p3-15-que-se-evita-con-la-3fn)
    - [Qué se conserva a propósito](#p3-16-que-se-conserva-a-proposito)
  - [Reglas de integridad y restricciones](#p3-17-reglas-de-integridad-y-restricciones)
    - [Máquina de estados](#p3-18-maquina-de-estados)
    - [Por qué la consistencia de rol no es un CHECK](#p3-19-por-que-la-consistencia-de-rol-no-es-un-check)
  - [Script SQL listo para ejecutar](#p3-20-script-sql-listo-para-ejecutar)
    - [Cómo ejecutarlo](#p3-21-como-ejecutarlo)
    - [Consultas de verificación](#p3-22-consultas-de-verificacion)
  - [Supuestos, decisiones y referencias](#p3-23-supuestos-decisiones-y-referencias)
    - [Supuestos del negocio](#p3-24-supuestos-del-negocio)
    - [Decisiones de diseño](#p3-25-decisiones-de-diseno)
    - [Referencias](#p3-26-referencias)
- [Diagrama de contexto e interfaces externas](#p4-1-diagrama-de-contexto-e-interfaces-externas)
  - [Diagrama de contexto](#p4-2-diagrama-de-contexto)
  - [Actores externos](#p4-3-actores-externos)
  - [Interfaces externas F1–F8](#p4-4-interfaces-externas-f1-f8)
  - [Frontera del sistema](#p4-5-frontera-del-sistema)
    - [Dentro de la frontera](#p4-6-dentro-de-la-frontera)
    - [Fuera de la frontera](#p4-7-fuera-de-la-frontera)
    - [Trazabilidad contexto → DFD](#p4-8-trazabilidad-contexto-dfd)
  - [Supuestos y verificación](#p4-9-supuestos-y-verificacion)
    - [Supuestos](#p4-10-supuestos)
    - [Checklist de verificación](#p4-11-checklist-de-verificacion)
- [Diagramas de flujo de datos](#p5-1-diagramas-de-flujo-de-datos)
  - [DFD nivel 1 · Vista por dominios](#p5-2-dfd-nivel-1-vista-por-dominios)
    - [1.0 Identidad](#p5-3-1-0-identidad)
    - [2.0 Viaje](#p5-4-2-0-viaje)
    - [3.0 Pagos](#p5-5-3-0-pagos)
    - [4.0 Servicio y gobierno](#p5-6-4-0-servicio-y-gobierno)
  - [Inventario de procesos P01–P12](#p5-7-inventario-de-procesos-p01-p12)
  - [DFD nivel 2A · Identidad y acceso](#p5-8-dfd-nivel-2a-identidad-y-acceso)
    - [Decisiones del proceso](#p5-9-decisiones-del-proceso)
    - [Qué no hace este DFD](#p5-10-que-no-hace-este-dfd)
  - [DFD nivel 2B · Ciclo del viaje](#p5-11-dfd-nivel-2b-ciclo-del-viaje)
    - [Flujo feliz](#p5-12-flujo-feliz)
    - [Excepciones](#p5-13-excepciones)
  - [DFD nivel 2C · Dinero, reputación y gobierno](#p5-14-dfd-nivel-2c-dinero-reputacion-y-gobierno)
    - [P09 · Registrar pagos](#p5-15-p09-registrar-pagos)
    - [P10 · Calificar servicio](#p5-16-p10-calificar-servicio)
    - [P11 · Gestionar patrocinio](#p5-17-p11-gestionar-patrocinio)
    - [P12 · Controlar perfiles](#p5-18-p12-controlar-perfiles)
  - [Diccionario de almacenes](#p5-19-diccionario-de-almacenes)
  - [Inventario de flujos](#p5-20-inventario-de-flujos)
    - [Nivel 1 · F1–F14](#p5-21-nivel-1-f1-f14)
    - [Nivel 2A · F1–F8](#p5-22-nivel-2a-f1-f8)
    - [Nivel 2B · F1–F17](#p5-23-nivel-2b-f1-f17)
    - [Nivel 2C · F1–F14](#p5-24-nivel-2c-f1-f14)
  - [Convenciones y verificación](#p5-25-convenciones-y-verificacion)
    - [Procesos](#p5-26-procesos)
    - [Almacenes](#p5-27-almacenes)
    - [Flujos](#p5-28-flujos)
    - [Qué muestra y qué no muestra un DFD](#p5-29-que-muestra-y-que-no-muestra-un-dfd)
    - [Checklist de consistencia](#p5-30-checklist-de-consistencia)

---

<a id="parte-1"></a>
## Parte 1 · Dossier técnico

**Archivo de origen:** `index.html`  
**Descripción:** Dossier técnico de ConchoGo: modelo entidad-relación en 3FN, diagrama de contexto y diagramas de flujo de datos.

**Proyecto ConchoGo · Documentación del sistema**

<a id="p1-1-modelo-de-datos-y-arquitectura-funcional-de-conchogo"></a>
## Modelo de datos y *arquitectura funcional* de ConchoGo

Dossier interactivo con el modelo entidad-relación normalizado en Tercera Forma Normal,
el diagrama de contexto y los diagramas de flujo de datos (DFD) que describen los
doce procesos y los veintiún acontecimientos del sistema.

[Explorar modelo E-R](#parte-3)

[Abrir diagrama de contexto](#parte-4)

**React**

**API REST**

**MySQL / PostgreSQL**

**3FN**

**DFD Yourdon–DeMarco**

<a id="p1-2-en-este-dossier"></a>
### En este dossier

1. [Memoria del proyecto: historia, investigación y cronograma](#parte-2)

1. [Modelo E-R, diccionario y normalización 3FN](#parte-3)

1. [Diagrama de contexto e interfaces externas](#parte-4)

1. [DFD nivel 1 y tres descomposiciones nivel 2](#parte-5)

1. [Trazabilidad de los 21 acontecimientos](#p1-10-trazabilidad-de-los-21-acontecimientos)

1. [Script SQL listo para ejecutar](#p3-20-script-sql-listo-para-ejecutar)

**9 tablas en 3FN**

**10 relaciones modeladas**

**12 procesos P01–P12**

**21 acontecimientos**

**01**

<a id="p1-3-mapa-del-dossier"></a>
### Mapa del dossier

Tres vistas complementarias: los datos, la frontera del sistema y la transformación de la información.

**DOCUMENTO 01**

**3FN**

<a id="p1-4-modelo-entidad-relacion"></a>
#### Modelo Entidad-Relación

Entidades, claves, cardinalidades, diccionario de datos, reglas de normalización y script SQL.

**Ver modelo E-R**

**DOCUMENTO 02**

**DFD 0**

<a id="p1-5-diagrama-de-contexto"></a>
#### Diagrama de contexto

Frontera del sistema, cuatro actores externos y las ocho interfaces de entrada y salida.

**Ver contexto**

**DOCUMENTO 03**

**P01–P12**

<a id="p1-6-diagramas-de-flujo-de-datos"></a>
#### Diagramas de flujo de datos

Vista por dominios, identidad, ciclo del viaje y el bloque financiero, de reputación y gobierno.

**Ver DFD**

**02**

<a id="p1-7-resumen-ejecutivo"></a>
### Resumen ejecutivo

Decisiones de modelado que sostienen la trazabilidad entre acontecimientos, procesos y datos.

<a id="p1-8-que-resuelve-el-modelo"></a>
#### Qué resuelve el modelo

ConchoGo conecta pasajeros con motoconchistas y necesita registrar cada viaje, su pago,
su calificación y los acuerdos comerciales con patrocinadores. El modelo parte de una
entidad base **Usuario** y tres especializaciones 1:1 para separar las
responsabilidades de cada rol sin duplicar credenciales.

El **Viaje** es el núcleo operativo: relaciona al pasajero y al conductor,
conserva origen, destino, distancia y tarifa, y actúa como eje del pago y de la
calificación. El patrocinio se modela aparte para no mezclar la operación del viaje con
los convenios comerciales.

**Usuario + 3 perfiles**

**Viaje como eje**

**Pago 1:1**

**Patrocinio independiente**

<a id="p1-9-decisiones-clave"></a>
#### Decisiones clave

- **3FN:** cada atributo depende de la clave, de toda la clave y de nada más que la clave.

- **Especialización 1:1:** `id_usuario` es FK y UNIQUE en Pasajero, Motoconchista y Administrador.

- **Pago y calificación 1:1:** un viaje genera como máximo un pago y una calificación, evitando duplicados.

- **Tarifa histórica:** se almacena el precio cobrado como instantánea; no se recalcula al consultar.

- **Contraseña segura:** la columna guarda un hash (bcrypt/Argon2), nunca texto plano.

- **Auditoría:** los cambios de estado del viaje y del pago quedan registrados para el administrador.

**03**

<a id="p1-10-trazabilidad-de-los-21-acontecimientos"></a>
### Trazabilidad de los 21 acontecimientos

Cada acontecimiento del negocio queda cubierto por un proceso y por una o más entidades del modelo.

| # | Acontecimiento | Actor | Proceso | Entidades / datos | Vista |
| --- | --- | --- | --- | --- | --- |
| 01 | El pasajero se registra | Pasajero | `P01` | Usuario, Pasajero | DFD 2A |
| 02 | El motoconchista se registra | Motoconchista | `P01` | Usuario, Motoconchista | DFD 2A |
| 03 | El usuario inicia sesión | Todos | `P02` | Usuario (rol) | DFD 2A |
| 04 | Solicita un viaje con origen y destino | Pasajero | `P03` | Viaje, Pasajero | DFD 2B |
| 05 | El sistema registra la solicitud | Sistema | `P03` | Viaje | DFD 2B |
| 06 | Busca motoconchistas cercanos | Sistema | `P04` | Motoconchista, Usuario | DFD 2B |
| 07 | El motoconchista recibe la solicitud | Motoconchista | `P05` | Viaje, Motoconchista | DFD 2B |
| 08 | Acepta o rechaza la solicitud | Motoconchista | `P05` | Viaje (estado) | DFD 2B |
| 09 | El sistema informa la respuesta | Sistema | `P05` | Viaje, Pasajero | DFD 2B |
| 10 | Pasajero o conductor cancela | Pasajero / conductor | `P06` | Viaje (estado) | DFD 2B |
| 11 | Consulta los datos del conductor | Pasajero | `P05 / P07` | Usuario, Motoconchista, Viaje | DFD 2B |
| 12 | El conductor llega al punto de recogida | Motoconchista | `P07` | Viaje (estado) | DFD 2B |
| 13 | Inicia el trayecto | Motoconchista | `P07` | Viaje (estado) | DFD 2B |
| 14 | Finaliza el viaje | Motoconchista | `P07` | Viaje (fecha_fin) | DFD 2B |
| 15 | El sistema calcula o confirma el precio | Sistema | `P08` | Viaje (tarifa) | DFD 2B |
| 16 | Pago en efectivo registrado | Pasajero | `P09` | Pago, Viaje | DFD 2C |
| 17 | El motoconchista confirma el cobro | Motoconchista | `P09` | Pago, Motoconchista | DFD 2C |
| 18 | Corrección o anulación del registro | Administrador | `P09` | Pago (estado), Administrador | DFD 2C |
| 19 | El pasajero califica el servicio | Pasajero | `P10` | Calificación, Viaje | DFD 2C |
| 20 | El patrocinador gestiona sus convenios | Patrocinador | `P11` | Patrocinador, Acuerdo | DFD 2C |
| 21 | El administrador gestiona usuarios y reportes | Administrador | `P12` | Usuario, Viaje, Pago, Calificación | DFD 2C |

**04**

<a id="p1-11-como-leer-los-diagramas"></a>
### Cómo leer los diagramas

Se usan notaciones estándar de ingeniería de software para que los diagramas sean verificables.

<a id="p1-12-modelo-e-r"></a>
#### Modelo E-R

Notación de pata de gallo. **PK** identifica la fila; **FK** conecta con otra tabla; **UQ** restringe la unicidad. La pata de gallo indica «muchos» y el círculo indica «opcional».

<a id="p1-13-dfd"></a>
#### DFD

Notación Yourdon–DeMarco: proceso, flujo de datos, almacén y entidad externa. El DFD no expresa decisiones ni secuencia temporal; para eso se usaría un diagrama de actividades.

<a id="p1-14-normalizacion"></a>
#### Normalización

**1FN** elimina grupos repetidos; **2FN** elimina dependencias parciales; **3FN** elimina dependencias transitivas. El objetivo es evitar redundancia y anomalías de actualización.

**05**

<a id="p1-15-impresion-pdf-y-capturas"></a>
### Impresión, PDF y capturas

El sitio funciona sin servidor y sin conexión: se abre directamente desde el explorador de archivos.

<a id="p1-16-para-imprimir-o-guardar-en-pdf"></a>
#### Para imprimir o guardar en PDF

1. Abre la página del diagrama y pulsa **Imprimir** (arriba a la derecha) o Ctrl + P.

1. Selecciona **Guardar como PDF**, tamaño **A4** y activa **Gráficos de fondo**.

1. Las páginas de diagramas usan **A4 horizontal**; el resto, vertical.

1. Verifica la vista previa y guarda. Cada figura incluye su número y su descripción.

> Si el navegador reduce demasiado el diagrama, desactiva *«Ajustar al ancho de página»* y elige escala 100 %.

<a id="p1-17-para-capturas-de-pantalla"></a>
#### Para capturas de pantalla

- Usa el botón de **pantalla completa** de cada figura para ocultar la navegación.

- El botón **SVG** descarga el diagrama vectorial, útil para pegar en Word, PowerPoint o Figma.

- Las capturas se ven nítidas porque todos los diagramas son SVG: no hay imágenes rasterizadas.

- En Windows, Win + Shift + S abre la herramienta de recorte.

> El sitio no carga fuentes, scripts ni imágenes externas. Abre `index.html` y todo funciona localmente.

**06**

<a id="p1-18-alcance-y-supuestos"></a>
### Alcance y supuestos

Límites explícitos para que el modelo no prometa más de lo que el sistema resuelve.

<a id="p1-19-incluido-en-el-modelo"></a>
#### Incluido en el modelo

- Registro e inicio de sesión con separación de roles.

- Solicitud, búsqueda, asignación, cancelación, ejecución y precio del viaje.

- Pago en efectivo entre pasajero y conductor; la app registra monto, estado y correcciones.

- Calificar servicio y consultar reputación.

- Patrocinadores, acuerdos comerciales y administración general.

<a id="p1-20-fuera-del-alcance-inicial"></a>
#### Fuera del alcance inicial

- Rastreo GPS en tiempo real y cálculo de rutas: se integra como servicio externo de mapas.

- Pasarela de pago real: no se usa en el MVP; el pago es en efectivo y la app solo lo registra.

- Chat, notificaciones push y seguro del viaje.

- Facturación fiscal y contabilidad formal.

Estas integraciones se representan como dependencias técnicas, no como actores del diagrama de contexto.

---

<a id="parte-2"></a>
## Parte 2 · Memoria del proyecto (historia, investigación, diseño y cronograma)

**Archivo de origen:** `memoria.html`  
**Descripción:** Memoria de ConchoGo: historia, misión y valores, organigrama, investigación, factibilidad, usuarios, procesos, modelo ambiental, DFD, pantallas, reportes y cronograma.

**Documento 00 · Memoria del proyecto**

<a id="p2-1-historia-investigacion-y-diseno-de-conchogo"></a>
## Historia, investigación y diseño de ConchoGo

Capítulos 1.1 a 1.11: origen de la aplicación, identidad, investigación preliminar,
usuarios y procesos, modelo ambiental, DFD, diseño de pantallas y cronograma.
Las partes marcadas como propuesta están listas para revisión.

**11 secciones**

**21 acontecimientos**

**P01–P12**

> **Ficha del proyecto.** Coordinadora: Ing. Dolores Odalis Cueto Santana. Directora: Lic. Miguelina Suriel del Rosario. Desarrolladores/participantes: Programador José Manuel Pacheco Reyes, Número: 9; Diseñador Rubén Lopéz Reyes, Número: 5; Analista Oscar Sevastián Ribera Mejia, Número: 10. Hato Mayor Del Rey, República Dominicana. Diciembre del año 2026.

**01**

<a id="p2-2-historia-e-identidad"></a>
### Historia e identidad

Origen del servicio en Hato Mayor del Rey, misión, visión, valores y estructura del equipo.

<a id="p2-3-1-historia-de-la-empresa"></a>
#### 1. Historia de la Empresa

ConchoGo: Tu transporte rápido, seguro y confiable.

En la provincia de Hato Mayor del Rey, muchas personas tenían dificultades para conseguir un motoconcho cuando necesitaban trasladarse rápidamente a sus trabajos, centros educativos, hospitales o diferentes lugares de la comunidad. En ocasiones, los pasajeros tenían que esperar mucho tiempo para encontrar un conductor disponible y tampoco conocían con anticipación el costo del viaje.

Ante esta situación, un grupo de estudiantes de informática decidió crear una solución tecnológica llamada ConchoGo, una aplicación móvil y web inspirada en el funcionamiento de Uber, pero enfocada en el servicio de motoconchos.

La idea de ConchoGo surgió con el propósito de conectar a los pasajeros con conductores de motoconchos mediante la tecnología. A través de la aplicación, los usuarios pueden registrarse, indicar su ubicación, seleccionar su destino y solicitar un motoconcho cercano.

Cuando un pasajero solicita un viaje, los conductores disponibles reciben la solicitud y uno de ellos puede aceptarla. El usuario puede visualizar los datos del conductor, conocer el precio estimado del recorrido y seguir el estado de su servicio hasta llegar a su destino.

Además, ConchoGo busca ofrecer mayor organización y confianza mediante perfiles de usuarios y conductores, calificaciones del servicio y un registro de los viajes realizados.

Con el paso del tiempo, el proyecto pretende expandirse a otras comunidades y provincias de la República Dominicana, facilitando el transporte y creando nuevas oportunidades para los motoconchistas.

En conclusión, ConchoGo es una propuesta innovadora que busca modernizar el transporte en motoconcho, aprovechando la tecnología para ofrecer un servicio más rápido, organizado, accesible y confiable para todos.

> **ConchoGo.** «ConchoGo, tu ruta al instante, tu viaje confortable»

<a id="p2-4-1-1-1-mision-vision-y-valores"></a>
#### 1.1.1. Misión, visión y valores

**Misión.** Ofrecer un servicio de transporte en motoconcho rápido, seguro y accesible mediante una aplicación tecnológica que conecte a pasajeros con conductores disponibles, facilitando la movilidad de las personas y mejorando la calidad del servicio.

**Visión.** Ser una de las aplicaciones de motoconcho más reconocidas de la República Dominicana, destacándonos por nuestra innovación, seguridad y confianza, expandiendo nuestros servicios a diferentes provincias y comunidades del país.

**Valores de ConchoGo**

| Valor | Definición |
| --- | --- |
| **Responsabilidad** | Cumplir con los servicios solicitados de manera responsable. |
| **Seguridad** | Proteger la integridad de pasajeros y conductores. |
| **Respeto** | Tratar a todos los usuarios con educación y amabilidad. |
| **Puntualidad** | Ofrecer un servicio rápido y eficiente. |
| **Honestidad** | Mantener precios claros y transparentes. |
| **Innovación** | Utilizar la tecnología para mejorar el transporte. |
| **Compromiso** | Trabajar para satisfacer las necesidades de nuestros usuarios. |

<a id="p2-5-1-1-2-organigrama-y-descripcion-de-puesto"></a>
#### 1.1.2. Organigrama y descripción de puesto

**Organigrama del proyecto.** Estructura recibida, reproducida sin modificaciones:

**Figura 1** · Organigrama del proyecto

![Organigrama de ConchoGo: Coordinación general del proyecto, Analista, Administrador, Programador, Pasajero, Motocochista y Patrocinador](assets/img/organigrama-conchogo.png)

**Figura.** FIG 1
Organigrama de ConchoGo según la estructura recibida.

**Descripción de puestos**

| Puesto | Función principal |
| --- | --- |
| **Analista** | Evalúa los requerimientos del sistema, optimiza los flujos de trabajo y asegura la coherencia lógica del software. |
| **Programador** | Diseña, codifica, mantiene y actualiza la estructura técnica y el código fuente de la aplicación en React. |
| **Administrador** | Gestiona usuarios, supervisa los viajes, registra y corrige el estado de los pagos en efectivo y controla reportes. |
| **Pasajero** | Solicita viajes, consulta los datos del conductor, realiza pagos y califica el servicio. |
| **Motoconchista** | Recibe solicitudes, acepta viajes, transporta al pasajero y gestiona su disponibilidad. |
| **Patrocinador** | Gestiona acuerdos comerciales y de publicidad dentro de la plataforma. |

> **Organigrama proporcionado.** Las funciones vienen de la «Lista de usuarios» del PDF. La jerarquía de la Figura 1 fue enviada por el equipo y se conserva sin modificaciones; los responsables con nombre figuran en la ficha del proyecto.

**02**

<a id="p2-6-investigacion-preliminar-y-factibilidad"></a>
### Investigación preliminar y factibilidad

Problema observado, metodología, competencia y estudio técnico, operacional y económico.

<a id="p2-7-1-2-investigacion-preliminar"></a>
#### 1.2. Investigación preliminar

**Problema observado.** En Hato Mayor del Rey, conseguir un motoconcho para trasladarse al trabajo, a centros educativos o a hospitales puede implicar esperas prolongadas. Tampoco existe una forma clara de conocer el precio del viaje antes de subir, ni un registro que respalde la calidad del servicio.

**Justificación.** Una plataforma que publique la oferta disponible, estime la tarifa y conserve el historial de viajes reduce la incertidumbre del pasajero y organiza el trabajo de los motoconchistas.

**Objetivo de la investigación.** Determinar si una aplicación web que conecte pasajeros y motoconchistas es viable técnica, operacional y económicamente en el contexto local.

**Metodología propuesta.** Observación directa del servicio informal en Hato Mayor del Rey.

**Competencia y alternativas.** El sustituto principal es el motoconcho informal solicitado en la calle; no se consideran otras aplicaciones en el análisis actual.

- La demanda existe y es recurrente: traslados a trabajo, escuela y hospital.

- El precio se conoce tarde y depende de la negociación directa.

- Hay conductores disponibles, pero sin un mecanismo coordinado para encontrarlos.

<a id="p2-8-1-2-1-estudio-de-factibilidad-tecnica-operacional-y-economica"></a>
#### 1.2.1. Estudio de factibilidad técnica, operacional y económica

**Técnica.** La pila propuesta —React en el frontend, API en Node.js/Express y base de datos relacional (PostgreSQL mediante Supabase)— puede montarse sin costo inicial. Supabase aporta autenticación resuelta, lo que evita programar el inicio de sesión desde cero. El frontend se publicará en Vercel y la base de datos y autenticación usarán Supabase.

Cuatro puntos deben resolverse antes de programar:

- **Geolocalización.** El navegador solo entrega el GPS en conexiones HTTPS y, en el celular, el seguimiento se corta si el conductor cierra la pestaña. Para el MVP se acepta como limitación que el motoconchista mantenga la aplicación abierta mientras esté disponible.

- **Tiempo real.** La búsqueda de conductores (P04) y la gestión del viaje (P07) requieren actualización automática. Sirven Supabase Realtime o Socket.io; para una demo también es válido consultar el servidor cada cinco segundos.

- **Mapas y distancia.** Google Maps cobra al superar el crédito mensual y pide tarjeta para activarse. Para el MVP se usa Leaflet con OpenStreetMap (gratis) y la fórmula de Haversine multiplicada por 1.3 para aproximar la distancia por calles. Es suficiente para estimar la tarifa.

- **Pagos.** Las pasarelas exigen empresa constituida y cobran comisión. En el MVP el pago es **en efectivo, directo al conductor**; la aplicación solo registra monto y estado, sin manejar dinero ni requerir cuenta bancaria. `metodo = efectivo`.

**Corrección de seguridad.** El formulario de registro no debe mostrar el campo `rol`: si el usuario puede elegirlo, cualquiera se registra como administrador. El rol lo asigna el servidor (por defecto `pasajero`) y el administrador da de alta a los motoconchistas después de verificar su licencia. Esta corrección se refleja en P01, P02 y en la pantalla de registro del apartado 1.10.

**Operacional.** El riesgo principal es el círculo demanda–oferta: sin conductores no hay viajes y sin viajes los conductores no usan la aplicación. Se realizó una observación parcial del servicio informal en Hato Mayor; todavía no se completó la medición de cuatro semanas. Como siguiente paso se propone trabajar con un sector y entre 10 y 15 motoconchistas para medir viajes solicitados, aceptados y tiempo de llegada.

Para los pasajeros sin celular con datos se prevé un número de WhatsApp donde una persona del equipo recibe la solicitud y la carga manualmente. Es más trabajo, pero permite probar la demanda sin esperar a que todos instalen la aplicación.

El equipo son estudiantes con exámenes: se propone una dedicación de 8 a 10 horas por persona y semana, sin asignación real por actividad todavía.

**Económica.** Con el enfoque anterior, la inversión inicial y el costo operativo estimado del MVP son:

**Costo estimado del MVP**

| Concepto | Costo estimado (US$) | Observación |
| --- | --- | --- |
| Hosting del frontend | `0,00/mes` | Vercel Hobby; 0,00 al año dentro del plan gratuito. |
| Base de datos y autenticación | `0,00/mes` | Supabase Free; 0,00 al año dentro de los límites del plan. |
| Mapas | `0,00/mes` | Leaflet con OpenStreetMap; sin clave ni tarjeta. |
| Dominio | `1,00/mes` | Unos 12,00 al año si se registra un dominio propio; es opcional. |
| Verificación por correo | `0,00/mes` | Correo transaccional en plan gratuito; el SMS se evita porque cuesta unos US$0,0079 por mensaje. |
| Pasarela de pago | `0,00` | No aplica: el pago es en efectivo y la plataforma no mueve dinero. |
| Total | `1,00/mes` | 12,00 al año con dominio propio; 0,00 al año sin dominio. |

Con estos valores, la inversión inicial es US$0,00 y el costo operativo anual es de US$0,00 a US$12,00 (US$0,00 a US$1,00 al mes), según se registre o no un dominio propio. No se proyectan ingresos en el MVP porque no se cobra comisión ni se busca ganancia; por eso no se calcula punto de equilibrio. El pago del viaje se acuerda y se entrega en efectivo entre pasajero y motoconchista.

El esfuerzo estimado del equipo es de 240 a 300 horas (3 integrantes × 8 a 10 horas semanales × 10 semanas). No se valoriza en dinero porque es un aporte académico y no representa un desembolso para el proyecto.

En la etapa de validación no hay comisión por viaje: cobrarla obligaría al conductor a transferir dinero después de cada viaje. El proyecto **no busca ganancias todavía**; los montos de patrocinio se acordarán más adelante.

> **Conclusión y cambios sugeridos.** El proyecto es técnicamente viable como MVP, con una inversión inicial de US$0,00 y un costo operativo anual de US$0,00 a US$12,00. Su viabilidad depende de tres cosas: que la demanda se compruebe en el terreno, que el pago en efectivo se acepte como modelo inicial y que se corrijan las dos contradicciones del documento: (1) con pago en efectivo la plataforma no paga a los motoconchistas, solo registra el estado del pago; (2) el `rol` no se elige en el registro, lo asigna el servidor. Ambas correcciones se aplican en esta versión de la memoria.

**03**

<a id="p2-9-usuarios-y-procesos"></a>
### Usuarios y procesos

Los seis usuarios del sistema y los doce procesos P01–P12 con descripción operativa.

<a id="p2-10-1-3-usuarios-del-sistema"></a>
#### 1.3. Usuarios del sistema

| Usuario | Función principal |
| --- | --- |
| **Pasajero** | Solicita viajes, consulta los datos del conductor, realiza pagos y califica el servicio. |
| **Motoconchista** | Recibe solicitudes, acepta viajes, transporta al pasajero y gestiona su disponibilidad. |
| **Administrador** | Gestiona usuarios, supervisa los viajes, registra y corrige el estado de los pagos en efectivo y controla reportes. |
| **Programador** | Diseña, codifica, mantiene y actualiza la estructura técnica y el código fuente de la aplicación en React. |
| **Analista** | Evalúa los requerimientos del sistema, optimiza los flujos de trabajo y asegura la coherencia lógica del software. |
| **Patrocinador** | Gestiona acuerdos comerciales y de publicidad dentro de la plataforma. |

> **Nota.** La «Lista de usuarios» del PDF no incluye al Patrocinador, pero el acontecimiento 20 y el dossier lo contemplan como actor externo; se conserva por coherencia con el diagrama de contexto. Programador y Analista son roles internos del equipo de desarrollo y no aparecen como actores del DFD nivel 0.

<a id="p2-11-1-4-procesos-del-sistema"></a>
#### 1.4. Procesos del sistema

| Código | Proceso | Descripción |
| --- | --- | --- |
| `P01` | **Registrar cuentas** | Guardar los datos de los nuevos usuarios; el servidor asigna el rol por defecto. |
| `P02` | **Iniciar sesión** | Verificar las credenciales y usar el rol asignado en la cuenta. |
| `P03` | **Solicitar viaje** | Registrar el origen, destino y parámetros iniciales del traslado. |
| `P04` | **Buscar conductores** | Identificar y filtrar conductores disponibles geográficamente cercanos. |
| `P05` | **Asignar conductor** | Relacionar formalmente al pasajero con el conductor aceptante. |
| `P06` | **Cancelar solicitud** | Gestionar la anulación de la solicitud por parte del pasajero o conductor. |
| `P07` | **Gestionar viaje** | Actualizar en tiempo real el estado del trayecto (en camino, iniciado, finalizado). |
| `P08` | **Calcular precio** | Determinar o confirmar el costo total del viaje basado en la distancia o tarifa. |
| `P09` | **Registrar pagos** | Registrar el pago en efectivo, su monto y estado, sin que la plataforma gestione el dinero. |
| `P10` | **Calificar servicio** | Registrar la puntuación y comentarios del pasajero hacia el conductor. |
| `P11` | **Gestionar patrocinio** | Administrar la información y participación de los patrocinadores en la plataforma. |
| `P12` | **Controlar perfiles** | Controlar perfiles de usuarios, supervisar operaciones y consultar reportes. |

**04**

<a id="p2-12-modelo-ambiental-y-propositos"></a>
### Modelo ambiental y propósitos

Entorno de operación, declaración de propósitos, acontecimientos y frontera del sistema.

<a id="p2-13-1-5-el-modelo-ambiental"></a>
#### 1.5. El modelo ambiental

ConchoGo opera como una aplicación web desarrollada con React, apoyada en una API y una base de datos relacional. Su entorno de aplicación es la provincia de Hato Mayor del Rey, donde conecta a pasajeros y motoconchistas para traslados urbanos en motocicleta, con intervención del administrador y de aliados comerciales (patrocinadores).

- **Vialidad y cobertura.** Rutas urbanas hacia el centro de Hato Mayor, hospitales y centros educativos.

- **Conectividad.** La solicitud y el seguimiento dependen de la señal móvil y del GPS de los dispositivos; para el MVP se asume la limitación descrita en 1.2.1 (GPS solo con HTTPS y aplicación abierta).

<a id="p2-14-1-5-1-la-declaracion-de-propositos"></a>
#### 1.5.1. La declaración de propósitos

**Propósito general.** Facilitar la movilidad urbana mediante una plataforma digital intuitiva y accesible que optimice la conexión entre conductores y pasajeros, garantizando transparencia en los precios, un registro claro de los pagos en efectivo y un control administrativo centralizado, apoyado además por aliados estratégicos (patrocinadores).

1. Automatizar la solicitud, búsqueda y asignación de viajes en tiempo real.

1. Proveer un sistema de autenticación diferenciado según el rol del usuario.

1. Gestionar de forma clara los procesos de pago, cancelaciones y calificaciones del servicio.

1. Integrar la figura del patrocinador para la gestión de publicidad y convenios dentro de la plataforma.

<a id="p2-15-1-5-2-lista-de-acontecimientos"></a>
#### 1.5.2. Lista de acontecimientos

1. El usuario pasajero se registra en ConchoGo.

1. El motoconchista se registra en la plataforma.

1. El usuario (cualquier rol) inicia sesión.

1. El pasajero solicita un viaje e indica el origen y el destino.

1. El sistema recibe y registra la solicitud.

1. El sistema busca motoconchistas disponibles cercanos.

1. El motoconchista recibe la solicitud de viaje.

1. El motoconchista acepta o rechaza la solicitud.

1. El sistema informa al pasajero sobre la respuesta del motoconchista.

1. El pasajero o el motoconchista cancela el viaje.

1. El pasajero consulta los datos del motoconchista asignado.

1. El motoconchista llega al punto de recogida.

1. El motoconchista inicia el trayecto del viaje.

1. El motoconchista finaliza el viaje.

1. El sistema calcula o confirma el precio del viaje.

1. El pasajero paga en efectivo al motoconchista y el sistema registra el monto y el estado.

1. El motoconchista confirma la recepción del pago en efectivo.

1. El administrador corrige o anula el registro del pago en caso de incidencia.

1. El pasajero califica el servicio recibido.

1. El patrocinador gestiona sus acuerdos comerciales o de publicidad en el sistema.

1. El administrador gestiona usuarios, supervisa los viajes y controla los reportes.

<a id="p2-16-1-5-3-diagrama-de-contexto"></a>
#### 1.5.3. Diagrama de contexto

DFD nivel 0 con cuatro actores externos, los flujos F1–F8 y la base de datos relacional como almacén separado del proceso, fuera de su frontera. Consultar el [diagrama de contexto y sus interfaces](#parte-4) y el dossier completo.

**05**

<a id="p2-17-dfd-datos-y-normalizacion"></a>
### DFD, datos y normalización

Niveles 1 y 2, especificaciones de procesos, diccionario de datos y 3FN.

<a id="p2-18-1-6-dfd-por-niveles-dfd-n1-n2-n3"></a>
#### 1.6. DFD por niveles, DFD n1, n2, n3...

El dossier incluye el [nivel 1 y tres descomposiciones de nivel 2](#parte-5): 2A identidad, 2B ciclo del viaje y 2C dinero, reputación y gobierno.

> **Decisión.** No se incluye un nivel 3: los doce procesos están especificados hasta su forma atómica y el encargo no solicita mayor descomposición. Si se requiriera, el candidato natural sería **P07 Gestionar viaje**, por su máquina de estados (solicitado → buscando → asignado → en_camino → en_curso → finalizado o cancelado).

> **Nota de MVP.** En las figuras de los DFD, «liquidación» y «reverso» se leen como confirmación y corrección del registro del pago en efectivo; ConchoGo no transfiere dinero.

<a id="p2-19-1-7-especificaciones-de-procesos"></a>
#### 1.7. Especificaciones de procesos

Cada proceso se especifica con la estructura Begin, Input, Output y End, y además responde cuatro preguntas: quién está dando la entrada, quién envía la entrada, dónde se está almacenando la información y a quién le están dando la información. Las respuestas se corresponden con los flujos del diagrama de contexto y con los almacenes D1–D6 del modelo de datos.

<a id="p2-20-p01-registrar-cuentas"></a>
##### P01 · Registrar cuentas

**Begin.** La persona interesada solicita registrarse como pasajero o motoconchista.

**Input.** Nombre, correo, teléfono, contraseña y datos del perfil; licencia de conducir si la cuenta es de motoconchista.

**Output.** Cuenta creada en usuario, perfil en pasajero o motoconchista, rol asignado por el servidor y confirmación de registro.

**End.** El proceso termina cuando la cuenta queda creada y, en el caso del motoconchista, el administrador valida la licencia.

**Quién está dando la entrada.** La persona que desea registrarse como pasajero o motoconchista.

**Quién envía la entrada.** El formulario de registro de la aplicación móvil o web.

**Dónde se está almacenando la información.** En las tablas usuario, pasajero y motoconchista, almacén D1.

**A quién le están dando la información.** Al usuario registrado, con la confirmación de su cuenta, y al administrador, que valida el perfil del motoconchista.

<a id="p2-21-p02-iniciar-sesion"></a>
##### P02 · Iniciar sesión

**Begin.** El usuario registrado inicia sesión en la aplicación o en el panel.

**Input.** Correo y contraseña.

**Output.** Sesión autenticada, rol y permisos cargados y acceso a la interfaz correspondiente.

**End.** El proceso termina cuando las credenciales son válidas y se abre la sesión; si no, se rechaza el acceso.

**Quién está dando la entrada.** El usuario registrado.

**Quién envía la entrada.** La pantalla de acceso de la aplicación o del panel.

**Dónde se está almacenando la información.** En la tabla usuario, almacén D1; la sesión se mantiene en el servidor.

**A quién le están dando la información.** Al usuario, con la interfaz correspondiente a su rol.

<a id="p2-22-p03-solicitar-viaje"></a>
##### P03 · Solicitar viaje

**Begin.** El pasajero solicita un viaje indicando origen y destino.

**Input.** Identificador del pasajero autenticado, origen, destino y fecha y hora de la solicitud.

**Output.** Viaje creado en estado solicitado, confirmación al pasajero y solicitud enviada a la búsqueda de conductores.

**End.** El proceso termina cuando el viaje queda registrado y pasa al proceso de búsqueda.

**Quién está dando la entrada.** El pasajero.

**Quién envía la entrada.** La aplicación móvil del pasajero.

**Dónde se está almacenando la información.** En la tabla viaje, almacén D2, con estado solicitado.

**A quién le están dando la información.** Al pasajero, con la confirmación y el número de solicitud; a los motoconchistas disponibles, con la notificación del viaje.

<a id="p2-23-p04-buscar-conductores"></a>
##### P04 · Buscar conductores

**Begin.** El sistema busca motoconchistas disponibles cerca del origen del viaje.

**Input.** Identificador del viaje, ubicación del origen y lista de motoconchistas con disponibilidad activa.

**Output.** Lista de candidatos compatibles, solicitud enviada a los conductores y viaje en estado buscando.

**End.** El proceso termina cuando la solicitud se envía a los candidatos o cuando no se encuentra ningún conductor disponible.

**Quién está dando la entrada.** El sistema, a partir de la solicitud registrada por el pasajero.

**Quién envía la entrada.** El servicio de búsqueda de la API.

**Dónde se está almacenando la información.** En las tablas viaje y motoconchista, almacenes D1 y D2, con ubicación y disponibilidad.

**A quién le están dando la información.** Al pasajero, con la lista de conductores cercanos; a los conductores, con la solicitud.

<a id="p2-24-p05-asignar-conductor"></a>
##### P05 · Asignar conductor

**Begin.** Un motoconchista acepta la solicitud y el sistema lo asigna al viaje.

**Input.** Identificador del viaje, identificador del motoconchista y respuesta de aceptación o rechazo.

**Output.** Viaje actualizado en estado asignado, datos del conductor visibles para el pasajero y notificaciones a ambas partes.

**End.** El proceso termina cuando el viaje queda asignado; si el conductor rechaza, el viaje vuelve a la búsqueda.

**Quién está dando la entrada.** El motoconchista que acepta la solicitud.

**Quién envía la entrada.** La aplicación móvil del motoconchista.

**Dónde se está almacenando la información.** En la tabla viaje, almacén D2, con el conductor asignado y el estado asignado.

**A quién le están dando la información.** Al pasajero, con los datos del conductor; al motoconchista, con los datos del pasajero y del recorrido.

<a id="p2-25-p06-cancelar-solicitud"></a>
##### P06 · Cancelar solicitud

**Begin.** El pasajero o el motoconchista cancela la solicitud o el viaje.

**Input.** Identificador del viaje, identificador del actor que cancela y motivo de la cancelación.

**Output.** Viaje en estado cancelado, disponibilidad del motoconchista restaurada y notificación a las partes.

**End.** El proceso termina cuando la cancelación queda registrada y las partes reciben la confirmación.

**Quién está dando la entrada.** El pasajero o el motoconchista.

**Quién envía la entrada.** La aplicación móvil del actor que cancela.

**Dónde se está almacenando la información.** En la tabla viaje, almacén D2, con estado cancelado, motivo y fecha.

**A quién le están dando la información.** A ambas partes, con la confirmación; al administrador, con el registro de la cancelación.

<a id="p2-26-p07-gestionar-viaje"></a>
##### P07 · Gestionar viaje

**Begin.** El motoconchista gestiona el estado del viaje durante el recorrido.

**Input.** Identificador del viaje, eventos en_camino, inicio y fin, y ubicación y hora de cada evento.

**Output.** Estados del viaje actualizados, información de seguimiento para el pasajero y viaje listo para el cálculo de la tarifa.

**End.** El proceso termina cuando el viaje queda finalizado o cancelado.

**Quién está dando la entrada.** El motoconchista.

**Quién envía la entrada.** La aplicación móvil del motoconchista, mediante los cambios de estado.

**Dónde se está almacenando la información.** En la tabla viaje, almacén D2, con los estados en_camino, en_curso y finalizado.

**A quién le están dando la información.** Al pasajero, con el seguimiento del trayecto; al administrador, con la supervisión del viaje.

<a id="p2-27-p08-calcular-precio"></a>
##### P08 · Calcular precio

**Begin.** El sistema calcula o confirma el precio del viaje.

**Input.** Identificador del viaje, distancia estimada o recorrida, tarifa base y reglas de precio, y confirmación del motoconchista al finalizar.

**Output.** Tarifa final registrada en el viaje, monto a pagar mostrado a las partes y estado de cobro pendiente.

**End.** El proceso termina cuando la tarifa queda registrada y el monto se muestra al pasajero y al motoconchista.

**Quién está dando la entrada.** El sistema, con la distancia y la tarifa de referencia, y el motoconchista, al finalizar el recorrido.

**Quién envía la entrada.** El servicio de cálculo de tarifa de la API.

**Dónde se está almacenando la información.** En la tabla viaje, almacén D2, con la tarifa confirmada.

**A quién le están dando la información.** Al pasajero y al motoconchista, con el importe a pagar.

<a id="p2-28-p09-registrar-pagos"></a>
##### P09 · Registrar pagos

**Begin.** El pasajero paga en efectivo al motoconchista y el sistema registra el pago.

**Input.** Identificador del viaje, monto entregado, confirmación de recepción del motoconchista y corrección del administrador si hay una incidencia.

**Output.** Registro en pago con método efectivo, estado del pago, fecha y confirmación visible para las partes.

**End.** El proceso termina cuando el pago queda registrado y confirmado, o corregido por el administrador.

**Quién está dando la entrada.** El pasajero, que entrega el efectivo, y el motoconchista, que confirma la recepción.

**Quién envía la entrada.** La aplicación móvil del motoconchista y el panel del administrador.

**Dónde se está almacenando la información.** En la tabla pago, almacén D3, con monto, método efectivo y estado.

**A quién le están dando la información.** Al pasajero, con el recibo; al motoconchista, con la confirmación; al administrador, con el reporte de pagos.

<a id="p2-29-p10-calificar-servicio"></a>
##### P10 · Calificar servicio

**Begin.** El pasajero califica el servicio recibido.

**Input.** Identificador del viaje finalizado, puntuación de 1 a 5 y comentario opcional.

**Output.** Registro en calificación, reputación del motoconchista actualizada y confirmación al pasajero.

**End.** El proceso termina cuando la calificación queda registrada.

**Quién está dando la entrada.** El pasajero.

**Quién envía la entrada.** La aplicación móvil del pasajero.

**Dónde se está almacenando la información.** En la tabla calificacion, almacén D4, con puntuación y comentario.

**A quién le están dando la información.** Al motoconchista, con su reputación; al administrador, con los reportes de calidad.

<a id="p2-30-p11-gestionar-patrocinio"></a>
##### P11 · Gestionar patrocinio

**Begin.** El patrocinador gestiona un acuerdo comercial o de publicidad.

**Input.** Datos del patrocinador, tipo de acuerdo, monto, fecha de inicio, fecha de fin y estado del acuerdo.

**Output.** Registro o actualización en patrocinador y acuerdo_patrocinio, estado del convenio y métricas disponibles para la administración.

**End.** El proceso termina cuando el acuerdo queda registrado o actualizado.

**Quién está dando la entrada.** El patrocinador.

**Quién envía la entrada.** El portal de aliados o el panel del administrador.

**Dónde se está almacenando la información.** En las tablas patrocinador y acuerdo_patrocinio, almacenes D5 y D6.

**A quién le están dando la información.** Al patrocinador, con el estado y las métricas del acuerdo; al administrador, con el control de los convenios.

<a id="p2-31-p12-controlar-perfiles"></a>
##### P12 · Controlar perfiles

**Begin.** El administrador controla perfiles, supervisa las operaciones y consulta reportes.

**Input.** Credenciales de administrador, filtros de consulta y acción administrativa de alta, edición, suspensión o corrección.

**Output.** Usuarios y perfiles actualizados, reportes operativos y de reputación, y alertas o correcciones registradas.

**End.** El proceso termina cuando la acción administrativa o la consulta queda registrada.

**Quién está dando la entrada.** El administrador.

**Quién envía la entrada.** El panel de administración.

**Dónde se está almacenando la información.** En las tablas usuario, viaje, pago y calificacion, almacenes D1–D4, según la gestión realizada.

**A quién le están dando la información.** Al administrador, con los reportes y la vista DR; a los usuarios afectados, con la notificación de los cambios.

<a id="p2-32-1-8-diccionario-de-datos"></a>
#### 1.8. Diccionario de datos

Nueve tablas con campos, tipos, claves y descripción. Consultar el [diccionario completo](#parte-3).

<a id="p2-33-1-9-normalizacion-de-tablas"></a>
#### 1.9. Normalización de tablas

Análisis de Primera, Segunda y Tercera Forma Normal, reglas de integridad y script SQL listo para ejecutar en la página de modelo E-R.

**06**

<a id="p2-34-diseno-de-pantallas-reportes-y-cronograma"></a>
### Diseño de pantallas, reportes y cronograma

Propuestas derivadas de los procesos y el diccionario de datos, además del plan de trabajo.

<a id="p2-35-1-10-diseno-de-pantallas-y-reporte"></a>
#### 1.10. Diseño de pantallas y reporte

Las pantallas se derivan de los procesos P01–P12 y de los campos definidos en el diccionario de datos. El diseño se organiza en dos vistas complementarias: la aplicación móvil del pasajero y el panel de administración web.

**Aplicación móvil del pasajero.** Recorre el registro y el acceso (P01, P02), la solicitud del viaje con origen, destino y precio estimado (P03, P08), la búsqueda y asignación del motoconchista (P04, P05), el seguimiento del trayecto (P07), el registro del pago (P09) y la calificación del servicio (P10). La figura 2 reúne las ocho pantallas del flujo.

**Figura 2** · Aplicación móvil del pasajero

![Ocho pantallas de la aplicación móvil de ConchoGo para el pasajero: bienvenida, inicio de sesión, registro, solicitud de viaje, detalle y pago, búsqueda de conductor, conductor en camino y viaje completado con calificación](assets/img/pantallas-app-pasajero.png)

**Figura.** FIG 2
Pantallas de la aplicación móvil del pasajero: acceso, registro, solicitud, pago, seguimiento y calificación.

**Panel de administración.** Concentra el control de perfiles (P12), la gestión del patrocinio (P11) y los reportes de viajes, pagos y reputación. Incluye el acceso restringido, el tablero de indicadores, las listas de usuarios y motoconchistas, el historial de viajes, el mapa, los reportes y la configuración de tarifas. La figura 3 muestra el conjunto.

**Figura 3** · Panel de administración web

![Panel de administración web de ConchoGo: inicio de sesión restringido, tablero de indicadores, usuarios, motoconchistas, viajes, reportes y configuración](assets/img/pantallas-panel-admin.png)

**Figura.** FIG 3
Panel de administración web: acceso, tablero, usuarios, motoconchistas, viajes, reportes y configuración.

**Alcance del prototipo.** Ambas figuras son propuestas visuales y no capturas de una versión en producción. En el MVP el pago se registra en efectivo y la plataforma no retiene comisión; por eso los métodos de transferencia y tarjeta, así como los indicadores de comisión que aparecen en el mockup, se conservan solo como referencia de una etapa posterior y quedan fuera del alcance validado.

**Reportes propuestos**

| Reporte | Filtros | Columnas principales |
| --- | --- | --- |
| **Viajes por período** | `fecha_solicitud`, `estado`, `id_pasajero` | `id_viaje`, `origen`, `destino`, `distancia_km`, `tarifa`, `estado`. |
| **Pagos registrados por viaje** | `estado` del pago, `fecha_pago`, `id_motoconchista` | `id_viaje`, `id_pago`, `monto`, `metodo = efectivo`, `estado`. |
| **Reputación de conductores** | `puntuacion`, `fecha` | `id_motoconchista`, promedio de `puntuacion`, comentarios. |
| **Patrocinios y convenios** | `estado` del acuerdo, `fecha_inicio`, `fecha_fin`, `tipo_acuerdo` | `id_acuerdo`, `nombre_empresa`, `monto`, vigencia. |

<a id="p2-36-1-11-cronograma-de-trabajo"></a>
#### 1.11. Cronograma de trabajo

El cronograma proporcionado organiza veinte actividades en diez semanas, de la semana 1 de octubre a la semana 2 de diciembre. Cada actividad se marca con una X en la semana en que se ejecuta; la figura 4 reproduce el cronograma original.

**Figura 4** · Cronograma de trabajo

![Cronograma de actividades de ConchoGo: veinte actividades distribuidas en diez semanas, desde octubre 1 hasta diciembre 2, con una X en cada semana de ejecución](assets/img/cronograma-conchogo.png)

**Figura.** FIG 4
Cronograma de actividades de ConchoGo: veinte actividades distribuidas entre la semana 1 de octubre y la semana 2 de diciembre.

**Lectura del cronograma.** La planificación, la historia de ConchoGo, la misión, la visión, los valores y el organigrama se concentran en octubre. La investigación preliminar, el estudio de factibilidad, los usuarios, los procesos y el modelo ambiental se extienden de la última semana de octubre a la primera de noviembre. El diseño del sistema —contexto, declaración de propósitos, lista de acontecimientos, DFD por niveles, especificaciones, normalización y diccionario de datos— se desarrolla principalmente en noviembre, y el diseño de pantallas y reportes cierra ese mes. El prototipo se elabora en la primera semana de diciembre; las pruebas y correcciones ocupan las dos últimas semanas, y la entrega y presentación del proyecto se reservan para la semana final.

**07**

<a id="p2-37-checklist-de-entrega"></a>
### Checklist de entrega

Estado de cada apartado del índice 1.1 a 1.11.

- 1. Historia de la Empresa — completa.

- 1.1.1 Misión, visión y valores — completa.

- 1.1.2 Organigrama y descripción de puesto — descripción completa; organigrama proporcionado.

- 1.2 Investigación preliminar — borrador; confirmar entrevistas, competidores y métricas del piloto.

- 1.2.1 Factibilidad — estudio incorporado con valores estimados; tecnología definida: Vercel y Supabase; piloto en observación parcial.

- 1.3 Usuarios del sistema — completa (6 usuarios).

- 1.4 Procesos del sistema — completa (P01–P12).

- 1.5 Modelo ambiental — borrador; cobertura según la limitación técnica descrita en 1.2.1.

- 1.5.1 Declaración de propósitos — completa.

- 1.5.2 Lista de acontecimientos — completa (21).

- 1.5.3 Diagrama de contexto — reutilizable del dossier.

- 1.6 DFD por niveles — nivel 1 y 2; decisión: sin nivel 3.

- 1.7 Especificaciones de procesos — reutilizable del dossier.

- 1.8 Diccionario de datos — reutilizable del dossier.

- 1.9 Normalización de tablas — reutilizable del dossier.

- 1.10 Diseño de pantallas y reporte — pantallas integradas (app del pasajero y panel de administración); reportes propuestos.

- 1.11 Cronograma de trabajo — cronograma proporcionado; 10 semanas, octubre a diciembre.

---

<a id="parte-3"></a>
## Parte 3 · Modelo Entidad-Relación y normalización 3FN

**Archivo de origen:** `modelo-er.html`  
**Descripción:** Modelo entidad-relación de ConchoGo con diccionario de datos, relaciones, normalización en Tercera Forma Normal y script SQL.

**Documento 01 · Datos**

<a id="p3-1-modelo-entidad-relacion-y-normalizacion-3fn"></a>
## Modelo Entidad-Relación y normalización 3FN

Nueve tablas, diez relaciones y un diccionario completo. El modelo separa la identidad
del usuario de sus perfiles de rol, coloca al viaje como eje de la operación y aísla
pagos, calificaciones y patrocinios para eliminar redundancias.

**3FN verificada**

**9 tablas**

**SQL incluido**

**01**

<a id="p3-2-diagrama-entidad-relacion"></a>
### Diagrama entidad-relación

Vista lógica completa. La línea punteada representa la clave foránea opcional con la que el administrador corrige o anula el registro del pago en efectivo.

<details>
<summary>Figura vectorial: <strong>modelo-entidad-relacion</strong> (SVG)</summary>

<svg viewBox="40 150 1240 750" width="1520" height="1180" role="img" aria-label="Diagrama entidad-relación de ConchoGo con nueve entidades y diez relaciones, sin campos" xmlns="http://www.w3.org/2000/svg">
    <rect x="40" y="150" width="1240" height="750" fill="#ffffff"></rect>
    <defs>
    <marker id="md-3-modelo-entidad-relacion-er-ar-ink" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#0f172a"></path>
    </marker>
    <marker id="md-3-modelo-entidad-relacion-er-ar-ink-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#0f172a"></path>
    </marker><marker id="md-3-modelo-entidad-relacion-er-ar-indigo" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#4338ca"></path>
    </marker>
    <marker id="md-3-modelo-entidad-relacion-er-ar-indigo-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#4338ca"></path>
    </marker><marker id="md-3-modelo-entidad-relacion-er-ar-teal" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#0f766e"></path>
    </marker>
    <marker id="md-3-modelo-entidad-relacion-er-ar-teal-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#0f766e"></path>
    </marker><marker id="md-3-modelo-entidad-relacion-er-ar-amber" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#b45309"></path>
    </marker>
    <marker id="md-3-modelo-entidad-relacion-er-ar-amber-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#b45309"></path>
    </marker><marker id="md-3-modelo-entidad-relacion-er-ar-rose" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#be123c"></path>
    </marker>
    <marker id="md-3-modelo-entidad-relacion-er-ar-rose-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#be123c"></path>
    </marker><marker id="md-3-modelo-entidad-relacion-er-ar-slate" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569"></path>
    </marker>
    <marker id="md-3-modelo-entidad-relacion-er-ar-slate-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#475569"></path>
    </marker><marker id="md-3-modelo-entidad-relacion-er-ar-blue" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#1d4ed8"></path>
    </marker>
    <marker id="md-3-modelo-entidad-relacion-er-ar-blue-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#1d4ed8"></path>
    </marker><marker id="md-3-modelo-entidad-relacion-er-ar-green" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#15803d"></path>
    </marker>
    <marker id="md-3-modelo-entidad-relacion-er-ar-green-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#15803d"></path>
    </marker><marker id="md-3-modelo-entidad-relacion-er-ar-violet" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#6d28d9"></path>
    </marker>
    <marker id="md-3-modelo-entidad-relacion-er-ar-violet-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#6d28d9"></path>
    </marker><marker id="md-3-modelo-entidad-relacion-er-ar-white" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#ffffff"></path>
    </marker>
    <marker id="md-3-modelo-entidad-relacion-er-ar-white-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#ffffff"></path>
    </marker>
    <filter id="md-3-modelo-entidad-relacion-er-soft" x="-20%" y="-20%" width="140%" height="150%">
      <feDropShadow dx="0" dy="2" stdDeviation="2.6" flood-color="#0f172a" flood-opacity=".10"></feDropShadow>
    </filter>
    <filter id="md-3-modelo-entidad-relacion-er-soft-lg" x="-20%" y="-20%" width="140%" height="160%">
      <feDropShadow dx="0" dy="6" stdDeviation="9" flood-color="#0f172a" flood-opacity=".16"></feDropShadow>
    </filter>
    <style>
      text{font-family:'Segoe UI',Inter,-apple-system,'Helvetica Neue',Arial,sans-serif;}
      .mono{font-family:'Cascadia Mono',Consolas,'Courier New',monospace;}
      .halo{paint-order:stroke;stroke-linejoin:round;}
    </style>
  </defs>
    
    <g filter="url(#md-3-modelo-entidad-relacion-er-soft)">
      <rect x="80" y="170" width="250" height="55" rx="11" fill="#ffffff" stroke="#4338ca" stroke-width="1.4"></rect>
      <path d="M 80 181 Q 80 170 91 170 L 319 170 Q 330 170 330 181 L 330 216 L 80 216 Z" fill="#4338ca"></path>
      <text x="93" y="190" style="font-size:20.3px;font-weight:750;fill:#ffffff;letter-spacing:0.2">USUARIO</text>
      <text x="93" y="209" style="font-size:12.47px;font-weight:600;fill:#ffffff;letter-spacing:0.9;opacity:0.74">IDENTIDAD</text>
      
      
    </g>
    <g filter="url(#md-3-modelo-entidad-relacion-er-soft)">
      <rect x="60" y="340" width="250" height="55" rx="11" fill="#ffffff" stroke="#4338ca" stroke-width="1.4"></rect>
      <path d="M 60 351 Q 60 340 71 340 L 299 340 Q 310 340 310 351 L 310 386 L 60 386 Z" fill="#4338ca"></path>
      <text x="73" y="360" style="font-size:20.3px;font-weight:750;fill:#ffffff;letter-spacing:0.2">PASAJERO</text>
      <text x="73" y="379" style="font-size:12.47px;font-weight:600;fill:#ffffff;letter-spacing:0.9;opacity:0.74">ESPECIALIZACIÓN 1:1</text>
      
      
    </g>
    <g filter="url(#md-3-modelo-entidad-relacion-er-soft)">
      <rect x="355" y="340" width="250" height="55" rx="11" fill="#ffffff" stroke="#4338ca" stroke-width="1.4"></rect>
      <path d="M 355 351 Q 355 340 366 340 L 594 340 Q 605 340 605 351 L 605 386 L 355 386 Z" fill="#4338ca"></path>
      <text x="368" y="360" style="font-size:20.3px;font-weight:750;fill:#ffffff;letter-spacing:0.2">MOTOCONCHISTA</text>
      <text x="368" y="379" style="font-size:12.47px;font-weight:600;fill:#ffffff;letter-spacing:0.9;opacity:0.74">ESPECIALIZACIÓN 1:1</text>
      
      
    </g>
    <g filter="url(#md-3-modelo-entidad-relacion-er-soft)">
      <rect x="650" y="340" width="250" height="55" rx="11" fill="#ffffff" stroke="#4338ca" stroke-width="1.4"></rect>
      <path d="M 650 351 Q 650 340 661 340 L 889 340 Q 900 340 900 351 L 900 386 L 650 386 Z" fill="#4338ca"></path>
      <text x="663" y="360" style="font-size:20.3px;font-weight:750;fill:#ffffff;letter-spacing:0.2">ADMINISTRADOR</text>
      <text x="663" y="379" style="font-size:12.47px;font-weight:600;fill:#ffffff;letter-spacing:0.9;opacity:0.74">ESPECIALIZACIÓN 1:1</text>
      
      
    </g>
    <g filter="url(#md-3-modelo-entidad-relacion-er-soft)">
      <rect x="430" y="600" width="300" height="55" rx="11" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"></rect>
      <path d="M 430 611 Q 430 600 441 600 L 719 600 Q 730 600 730 611 L 730 646 L 430 646 Z" fill="#0f766e"></path>
      <text x="443" y="620" style="font-size:20.3px;font-weight:750;fill:#ffffff;letter-spacing:0.2">VIAJE</text>
      <text x="443" y="639" style="font-size:12.47px;font-weight:600;fill:#ffffff;letter-spacing:0.9;opacity:0.74">NÚCLEO OPERATIVO</text>
      <g><rect x="638.65" y="613" width="72.5" height="27.55" rx="5" fill="#ffffff" fill-opacity=".16" stroke="#ffffff" stroke-opacity=".28"></rect>
        <text x="674.9" y="638.42" style="font-size:11.89px;font-weight:700;fill:#ffffff;text-anchor:middle;letter-spacing:0.7">P03–P08</text></g>
      
    </g>
    <g filter="url(#md-3-modelo-entidad-relacion-er-soft)">
      <rect x="980" y="500" width="260" height="55" rx="11" fill="#ffffff" stroke="#b45309" stroke-width="1.4"></rect>
      <path d="M 980 511 Q 980 500 991 500 L 1229 500 Q 1240 500 1240 511 L 1240 546 L 980 546 Z" fill="#b45309"></path>
      <text x="993" y="520" style="font-size:20.3px;font-weight:750;fill:#ffffff;letter-spacing:0.2">PAGO</text>
      <text x="993" y="539" style="font-size:12.47px;font-weight:600;fill:#ffffff;letter-spacing:0.9;opacity:0.74">TRANSACCIÓN 1:1</text>
      <g><rect x="1148.65" y="513" width="72.5" height="27.55" rx="5" fill="#ffffff" fill-opacity=".16" stroke="#ffffff" stroke-opacity=".28"></rect>
        <text x="1184.9" y="538.42" style="font-size:11.89px;font-weight:700;fill:#ffffff;text-anchor:middle;letter-spacing:0.7">P09</text></g>
      
    </g>
    <g filter="url(#md-3-modelo-entidad-relacion-er-soft)">
      <rect x="980" y="720" width="260" height="55" rx="11" fill="#ffffff" stroke="#1d4ed8" stroke-width="1.4"></rect>
      <path d="M 980 731 Q 980 720 991 720 L 1229 720 Q 1240 720 1240 731 L 1240 766 L 980 766 Z" fill="#1d4ed8"></path>
      <text x="993" y="740" style="font-size:20.3px;font-weight:750;fill:#ffffff;letter-spacing:0.2">CALIFICACION</text>
      <text x="993" y="759" style="font-size:12.47px;font-weight:600;fill:#ffffff;letter-spacing:0.9;opacity:0.74">REPUTACIÓN</text>
      <g><rect x="1148.65" y="733" width="72.5" height="27.55" rx="5" fill="#ffffff" fill-opacity=".16" stroke="#ffffff" stroke-opacity=".28"></rect>
        <text x="1184.9" y="758.42" style="font-size:11.89px;font-weight:700;fill:#ffffff;text-anchor:middle;letter-spacing:0.7">P10</text></g>
      
    </g>
    <g filter="url(#md-3-modelo-entidad-relacion-er-soft)">
      <rect x="60" y="820" width="260" height="55" rx="11" fill="#ffffff" stroke="#be123c" stroke-width="1.4"></rect>
      <path d="M 60 831 Q 60 820 71 820 L 309 820 Q 320 820 320 831 L 320 866 L 60 866 Z" fill="#be123c"></path>
      <text x="73" y="840" style="font-size:20.3px;font-weight:750;fill:#ffffff;letter-spacing:0.2">PATROCINADOR</text>
      <text x="73" y="859" style="font-size:12.47px;font-weight:600;fill:#ffffff;letter-spacing:0.9;opacity:0.74">ALIADO COMERCIAL</text>
      
      
    </g>
    <g filter="url(#md-3-modelo-entidad-relacion-er-soft)">
      <rect x="400" y="820" width="320" height="55" rx="11" fill="#ffffff" stroke="#be123c" stroke-width="1.4"></rect>
      <path d="M 400 831 Q 400 820 411 820 L 709 820 Q 720 820 720 831 L 720 866 L 400 866 Z" fill="#be123c"></path>
      <text x="413" y="840" style="font-size:20.3px;font-weight:750;fill:#ffffff;letter-spacing:0.2">ACUERDO_PATROCINIO</text>
      <text x="413" y="859" style="font-size:12.47px;font-weight:600;fill:#ffffff;letter-spacing:0.9;opacity:0.74">CONVENIO</text>
      
      
    </g>
    <g>
    <path d="M 205 225 L 205 275 Q 205 285 195 285 L 195 285 Q 185 285 185 295 L 185 340" fill="none" stroke="#4338ca" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"></path>
    <g class="crowfoot" transform="translate(205 225) rotate(-90)" stroke="#4338ca" stroke-width="1.5" fill="none" stroke-linecap="round"><line x1="-13" y1="-5.5" x2="-13" y2="5.5"></line></g>
    <g class="crowfoot" transform="translate(185 340) rotate(90)" stroke="#4338ca" stroke-width="1.5" fill="none" stroke-linecap="round"><line x1="-13" y1="-5.5" x2="-13" y2="5.5"></line><circle cx="-21" cy="0" r="4.3" fill="#ffffff"></circle></g>
    
  </g><g>
    <path d="M 280 225 L 280 273 Q 280 285 292 285 L 468 285 Q 480 285 480 297 L 480 340" fill="none" stroke="#4338ca" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"></path>
    <g class="crowfoot" transform="translate(280 225) rotate(-90)" stroke="#4338ca" stroke-width="1.5" fill="none" stroke-linecap="round"><line x1="-13" y1="-5.5" x2="-13" y2="5.5"></line></g>
    <g class="crowfoot" transform="translate(480 340) rotate(90)" stroke="#4338ca" stroke-width="1.5" fill="none" stroke-linecap="round"><line x1="-13" y1="-5.5" x2="-13" y2="5.5"></line><circle cx="-21" cy="0" r="4.3" fill="#ffffff"></circle></g>
    
  </g><g>
    <path d="M 300 225 L 300 300 Q 300 312 312 312 L 763 312 Q 775 312 775 324 L 775 340" fill="none" stroke="#4338ca" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"></path>
    <g class="crowfoot" transform="translate(300 225) rotate(-90)" stroke="#4338ca" stroke-width="1.5" fill="none" stroke-linecap="round"><line x1="-13" y1="-5.5" x2="-13" y2="5.5"></line></g>
    <g class="crowfoot" transform="translate(775 340) rotate(90)" stroke="#4338ca" stroke-width="1.5" fill="none" stroke-linecap="round"><line x1="-13" y1="-5.5" x2="-13" y2="5.5"></line><circle cx="-21" cy="0" r="4.3" fill="#ffffff"></circle></g>
    
  </g><g>
    <path d="M 185 395 L 185 613 Q 185 625 197 625 L 430 625" fill="none" stroke="#0f766e" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"></path>
    <g class="crowfoot" transform="translate(185 395) rotate(-90)" stroke="#0f766e" stroke-width="1.5" fill="none" stroke-linecap="round"><line x1="-13" y1="-5.5" x2="-13" y2="5.5"></line></g>
    <g class="crowfoot" transform="translate(430 625) rotate(0)" stroke="#0f766e" stroke-width="1.5" fill="none" stroke-linecap="round"><path d="M 0 -7 L -14 0 M 0 0 L -14 0 M 0 7 L -14 0"></path></g>
    <text x="300" y="600" style="font-size:13.63px;font-weight:650;fill:#0f766e" class="halo" stroke="#ffffff" stroke-width="6.53">solicita</text>
  </g><g>
    <path d="M 480 395 L 480 458 Q 480 470 492 470 L 568 470 Q 580 470 580 482 L 580 600" fill="none" stroke="#0f766e" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"></path>
    <g class="crowfoot" transform="translate(480 395) rotate(-90)" stroke="#0f766e" stroke-width="1.5" fill="none" stroke-linecap="round"><line x1="-13" y1="-5.5" x2="-13" y2="5.5"></line></g>
    <g class="crowfoot" transform="translate(580 600) rotate(90)" stroke="#0f766e" stroke-width="1.5" fill="none" stroke-linecap="round"><path d="M 0 -7 L -14 0 M 0 0 L -14 0 M 0 7 L -14 0"></path></g>
    <text x="590" y="455" style="font-size:13.63px;font-weight:650;fill:#0f766e" class="halo" stroke="#ffffff" stroke-width="6.53">atiende</text>
  </g><g>
    <path d="M 730 620 L 838 620 Q 850 620 850 608 L 850 539 Q 850 527 862 527 L 980 527" fill="none" stroke="#b45309" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"></path>
    <g class="crowfoot" transform="translate(730 620) rotate(180)" stroke="#b45309" stroke-width="1.5" fill="none" stroke-linecap="round"><line x1="-13" y1="-5.5" x2="-13" y2="5.5"></line></g>
    <g class="crowfoot" transform="translate(980 527) rotate(0)" stroke="#b45309" stroke-width="1.5" fill="none" stroke-linecap="round"><line x1="-13" y1="-5.5" x2="-13" y2="5.5"></line><circle cx="-21" cy="0" r="4.3" fill="#ffffff"></circle></g>
    <text x="880" y="570" style="font-size:13.63px;font-weight:650;fill:#b45309" class="halo" stroke="#ffffff" stroke-width="6.53">genera</text>
  </g><g>
    <path d="M 730 650 L 868 650 Q 880 650 880 662 L 880 735 Q 880 747 892 747 L 980 747" fill="none" stroke="#1d4ed8" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"></path>
    <g class="crowfoot" transform="translate(730 650) rotate(180)" stroke="#1d4ed8" stroke-width="1.5" fill="none" stroke-linecap="round"><line x1="-13" y1="-5.5" x2="-13" y2="5.5"></line></g>
    <g class="crowfoot" transform="translate(980 747) rotate(0)" stroke="#1d4ed8" stroke-width="1.5" fill="none" stroke-linecap="round"><line x1="-13" y1="-5.5" x2="-13" y2="5.5"></line><circle cx="-21" cy="0" r="4.3" fill="#ffffff"></circle></g>
    <text x="895" y="700" style="font-size:13.63px;font-weight:650;fill:#1d4ed8" class="halo" stroke="#ffffff" stroke-width="6.53">recibe</text>
  </g><g>
    <path d="M 320 847 L 400 847" fill="none" stroke="#be123c" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"></path>
    <g class="crowfoot" transform="translate(320 847) rotate(180)" stroke="#be123c" stroke-width="1.5" fill="none" stroke-linecap="round"><line x1="-13" y1="-5.5" x2="-13" y2="5.5"></line></g>
    <g class="crowfoot" transform="translate(400 847) rotate(0)" stroke="#be123c" stroke-width="1.5" fill="none" stroke-linecap="round"><path d="M 0 -7 L -14 0 M 0 0 L -14 0 M 0 7 L -14 0"></path></g>
    <text x="360" y="830" style="font-size:13.63px;font-weight:650;fill:#be123c;text-anchor:middle" class="halo" stroke="#ffffff" stroke-width="6.53">firma</text>
  </g><g>
    <path d="M 775 395 L 775 748 Q 775 760 763 760 L 572 760 Q 560 760 560 772 L 560 820" fill="none" stroke="#be123c" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"></path>
    <g class="crowfoot" transform="translate(775 395) rotate(-90)" stroke="#be123c" stroke-width="1.5" fill="none" stroke-linecap="round"><line x1="-13" y1="-5.5" x2="-13" y2="5.5"></line></g>
    <g class="crowfoot" transform="translate(560 820) rotate(90)" stroke="#be123c" stroke-width="1.5" fill="none" stroke-linecap="round"><path d="M 0 -7 L -14 0 M 0 0 L -14 0 M 0 7 L -14 0"></path></g>
    <text x="570" y="745" style="font-size:13.63px;font-weight:650;fill:#be123c" class="halo" stroke="#ffffff" stroke-width="6.53">gestiona</text>
  </g><g>
    <path d="M 900 370 L 928 370 Q 940 370 940 382 L 940 468 Q 940 480 952 480 L 1100 480 Q 1110 480 1110 490 L 1110 500" fill="none" stroke="#475569" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="5 4"></path>
    <g class="crowfoot" transform="translate(900 370) rotate(180)" stroke="#475569" stroke-width="1.5" fill="none" stroke-linecap="round"><line x1="-13" y1="-5.5" x2="-13" y2="5.5"></line></g>
    <g class="crowfoot" transform="translate(1110 500) rotate(90)" stroke="#475569" stroke-width="1.5" fill="none" stroke-linecap="round"><line x1="-13" y1="-5.5" x2="-13" y2="5.5"></line><circle cx="-21" cy="0" r="4.3" fill="#ffffff"></circle></g>
    <text x="1000" y="468" style="font-size:13.63px;font-weight:650;fill:#475569" class="halo" stroke="#ffffff" stroke-width="6.53">autoriza liquidación</text>
  </g>
  
  </svg>

</details>

**Figura 1** · Modelo E-R lógico

**Figura.** FIG. 1
**Modelo E-R de ConchoGo.** Usuario es la entidad base; Pasajero, Motoconchista y Administrador son especializaciones 1:1. Viaje relaciona ambos extremos del servicio y concentra pago y calificación. Patrocinador y Acuerdo_Patrocinio quedan fuera del ciclo operativo.

> **Lectura de la pata de gallo:** la barra perpendicular significa «uno»; el círculo, «opcional»; las tres líneas abiertas, «muchos». Así, `USUARIO 1 ── 0..1 PASAJERO` se lee: un usuario puede tener cero o un perfil de pasajero, y cada pasajero pertenece a exactamente un usuario.

**02**

<a id="p3-3-diccionario-de-datos"></a>
### Diccionario de datos

Tipos, claves, nulabilidad y reglas de cada tabla. Los tipos son compatibles con MySQL 8.0 y PostgreSQL con cambios menores.

### Tabla `usuario` · 3FN — Entidad base · credenciales y rol

| Campo | Tipo | Clave | Nulo | Descripción / restricción |
| --- | --- | --- | --- | --- |
| id_usuario | INT UNSIGNED | `PK` | No | Identificador único autoincremental. |
| nombre | VARCHAR(120) | — | No | Nombre completo o razón social de la persona. |
| correo | VARCHAR(160) | `UQ` | No | Credencial de acceso; restricción `UNIQUE` y validación de formato. |
| telefono | VARCHAR(20) | — | No | Contacto; se normaliza a formato internacional. |
| contrasena | VARCHAR(255) | — | No | Hash bcrypt o Argon2. Prohibido almacenar texto plano. |
| rol | ENUM | — | No | `pasajero`, `motoconchista` o `administrador`. Discriminador del perfil. |

### Tabla `pasajero` · 3FN — Especialización 1:1 · datos propios del pasajero

| Campo | Tipo | Clave | Nulo | Descripción / restricción |
| --- | --- | --- | --- | --- |
| id_pasajero | INT UNSIGNED | `PK` | No | Identificador del perfil de pasajero. |
| id_usuario | INT UNSIGNED | `FK` `UQ` | No | Referencia a `usuario.id_usuario`. `UNIQUE` garantiza la relación 1:1. |
| metodo_pago_preferido | VARCHAR(40) | — | Sí | Solo `efectivo` en el MVP; otros medios quedan para una fase futura. |

### Tabla `motoconchista` · 3FN — Especialización 1:1 · datos operativos y bancarios

| Campo | Tipo | Clave | Nulo | Descripción / restricción |
| --- | --- | --- | --- | --- |
| id_motoconchista | INT UNSIGNED | `PK` | No | Identificador del perfil de conductor. |
| id_usuario | INT UNSIGNED | `FK` `UQ` | No | Referencia a `usuario.id_usuario`; `UNIQUE` para la relación 1:1. |
| licencia | VARCHAR(40) | `UQ` | No | Número de licencia de conducir; `UNIQUE` para evitar duplicados. |
| disponibilidad | BOOLEAN | — | No | Estado persistido para recibir solicitudes; por defecto `TRUE`. |
| datos_bancarios | VARCHAR(255) | — | Sí | Reservado para una fase futura; no se usa en el MVP con pago en efectivo. No se expone en la API pública. |

### Tabla `administrador` · 3FN — Especialización 1:1 · permisos administrativos

| Campo | Tipo | Clave | Nulo | Descripción / restricción |
| --- | --- | --- | --- | --- |
| id_administrador | INT UNSIGNED | `PK` | No | Identificador del perfil administrativo. |
| id_usuario | INT UNSIGNED | `FK` `UQ` | No | Referencia a `usuario.id_usuario`; `UNIQUE` para la relación 1:1. |
| nivel_permiso | ENUM | — | No | `basico`, `supervisor` o `total`. Controla operaciones sensibles. |

### Tabla `patrocinador` · 3FN — Aliado comercial · no es un rol de acceso

| Campo | Tipo | Clave | Nulo | Descripción / restricción |
| --- | --- | --- | --- | --- |
| id_patrocinador | INT UNSIGNED | `PK` | No | Identificador de la empresa patrocinadora. |
| nombre_empresa | VARCHAR(140) | — | No | Nombre comercial del aliado. |
| contacto | VARCHAR(140) | — | No | Persona, correo o teléfono de contacto. |
| tipo_acuerdo | VARCHAR(60) | — | No | Tipo de alianza preferente: `publicidad`, `descuento`, `patrocinio` u otro. |
| estado | VARCHAR(20) | — | No | `activo`, `inactivo` o `suspendido`. |

### Tabla `viaje` · 3FN — Núcleo operativo · P03–P08

| Campo | Tipo | Clave | Nulo | Descripción / restricción |
| --- | --- | --- | --- | --- |
| id_viaje | INT UNSIGNED | `PK` | No | Identificador del servicio solicitado. |
| id_pasajero | INT UNSIGNED | `FK` | No | Pasajero que solicita el viaje. |
| id_motoconchista | INT UNSIGNED | `FK` | Sí | Nulo mientras el viaje está en búsqueda; se completa al asignar. |
| origen | VARCHAR(200) | — | No | Dirección o punto de recogida. |
| destino | VARCHAR(200) | — | No | Dirección o punto de entrega. |
| distancia_km | DECIMAL(6,2) | — | Sí | Distancia estimada o confirmada; se completa al calcular la tarifa. |
| tarifa | DECIMAL(10,2) | — | Sí | Precio final en la moneda del sistema. Instantánea histórica, no calculada al leer. |
| estado | VARCHAR(20) | — | No | `solicitado`, `buscando`, `asignado`, `en_camino`, `en_curso`, `finalizado` o `cancelado`. |
| fecha_solicitud | DATETIME | — | No | Marca temporal de creación de la solicitud. |
| fecha_fin | DATETIME | — | Sí | Marca temporal de finalización o cancelación. |

### Tabla `pago` · 3FN — Transacción 1:1 con viaje · P09

| Campo | Tipo | Clave | Nulo | Descripción / restricción |
| --- | --- | --- | --- | --- |
| id_pago | INT UNSIGNED | `PK` | No | Identificador de la transacción. |
| id_viaje | INT UNSIGNED | `FK` `UQ` | No | `UNIQUE`: un viaje genera como máximo un registro de pago. |
| id_administrador | INT UNSIGNED | `FK` | Sí | Administrador que corrige o anula el registro por incidencia. |
| monto | DECIMAL(10,2) | — | No | Importe entregado en efectivo; restricción `monto >= 0`. |
| metodo | VARCHAR(30) | — | No | `efectivo` en el MVP. |
| estado | VARCHAR(20) | — | No | `pendiente`, `pagado`, `revertido` o `cancelado`. |
| referencia | VARCHAR(60) | `UQ` | Sí | Comprobante interno opcional; `UNIQUE` cuando existe para evitar duplicar el registro. |
| fecha_pago | DATETIME | — | Sí | Fecha en que se registró el pago en efectivo. |

### Tabla `calificacion` · 3FN — Reputación 1:1 con viaje · P10

| Campo | Tipo | Clave | Nulo | Descripción / restricción |
| --- | --- | --- | --- | --- |
| id_calificacion | INT UNSIGNED | `PK` | No | Identificador de la calificación. |
| id_viaje | INT UNSIGNED | `FK` `UQ` | No | `UNIQUE`: una sola calificación por viaje. |
| puntuacion | TINYINT | — | No | Entero entre 1 y 5; restricción `CHECK`. |
| comentario | VARCHAR(500) | — | Sí | Texto libre moderado por el administrador. |
| fecha | DATETIME | — | No | Fecha de registro de la calificación. |

### Tabla `acuerdo_patrocinio` · 3FN — Convenio comercial · P11

| Campo | Tipo | Clave | Nulo | Descripción / restricción |
| --- | --- | --- | --- | --- |
| id_acuerdo | INT UNSIGNED | `PK` | No | Identificador del convenio. |
| id_patrocinador | INT UNSIGNED | `FK` | No | Empresa que firma el acuerdo. |
| id_administrador | INT UNSIGNED | `FK` | No | Administrador responsable de la gestión. |
| monto | DECIMAL(10,2) | — | No | Valor económico del convenio; `monto >= 0`. |
| fecha_inicio | DATE | — | No | Inicio de vigencia. |
| fecha_fin | DATE | — | No | Fin de vigencia; debe ser posterior a `fecha_inicio`. |
| estado | VARCHAR(20) | — | No | `borrador`, `activo`, `vencido` o `suspendido`. |

**03**

<a id="p3-4-relaciones-y-cardinalidades"></a>
### Relaciones y cardinalidades

La implementación física de cada relación se resuelve con claves foráneas; no hay relaciones muchos-a-muchos sin tabla intermedia.

| Relación | Entidades | Cardinalidad | Implementación | Regla de integridad |
| --- | --- | --- | --- | --- |
| Es un | Usuario → Pasajero | 1 : 0..1 | `pasajero.id_usuario` FK UNIQUE | `ON DELETE CASCADE`: al borrar el usuario se elimina su perfil. |
| Es un | Usuario → Motoconchista | 1 : 0..1 | `motoconchista.id_usuario` FK UNIQUE | `ON DELETE CASCADE`. |
| Es un | Usuario → Administrador | 1 : 0..1 | `administrador.id_usuario` FK UNIQUE | `ON DELETE CASCADE`. |
| Solicita | Pasajero → Viaje | 1 : N | `viaje.id_pasajero` FK | `ON DELETE RESTRICT`: no se borra un pasajero con viajes. |
| Atiende | Motoconchista → Viaje | 1 : N (opcional) | `viaje.id_motoconchista` FK NULL | `ON DELETE SET NULL`: el viaje conserva su historial si se elimina el conductor. |
| Genera | Viaje → Pago | 1 : 0..1 | `pago.id_viaje` FK UNIQUE | `ON DELETE RESTRICT`: un pago no se borra en cascada. |
| Recibe | Viaje → Calificación | 1 : 0..1 | `calificacion.id_viaje` FK UNIQUE | `ON DELETE CASCADE`: la calificación no existe sin el viaje. |
| Autoriza | Administrador → Pago | 1 : N (opcional) | `pago.id_administrador` FK NULL | `ON DELETE SET NULL`: se conserva el pago y se pierde el responsable. |
| Firma | Patrocinador → Acuerdo | 1 : N | `acuerdo.id_patrocinador` FK | `ON DELETE RESTRICT`: no se borra un patrocinador con convenios. |
| Gestiona | Administrador → Acuerdo | 1 : N | `acuerdo.id_administrador` FK | `ON DELETE RESTRICT`: el convenio conserva un responsable. |

> **Decisión deliberada:** el administrador no se conecta con `viaje` mediante una FK. Su supervisión es una capacidad de rol (consulta y auditoría), no una relación de datos. Si en el futuro se requiere un responsable por viaje, se añadiría `id_administrador_supervisor` con su propia regla.

**04**

<a id="p3-5-normalizacion-en-tercera-forma-normal"></a>
### Normalización en Tercera Forma Normal

El objetivo no es «quitar tablas», sino asegurar que cada hecho del negocio se almacene una sola vez y que una actualización no pueda contradecir otra fila.

<a id="p3-6-1fn-atomicidad"></a>
#### 1FN · Atomicidad

Cada celda contiene un valor indivisible, no listas ni grupos repetidos. Cada fila se identifica por una clave primaria.

<a id="p3-7-2fn-dependencia-total"></a>
#### 2FN · Dependencia total

Ningún atributo no clave depende solo de una parte de una clave compuesta. Si la clave es simple, la condición se cumple por construcción.

<a id="p3-8-3fn-sin-transitivas"></a>
#### 3FN · Sin transitivas

Ningún atributo no clave determina a otro atributo no clave. Los datos de otra entidad se alcanzan por clave foránea, no por copia.

**UNF**

<a id="p3-9-relacion-universal"></a>
##### Relación universal

Un solo registro de viaje con columnas repetidas para pagos, calificaciones y patrocinadores.

- Grupos repetidos

- Datos del pasajero y del conductor duplicados

- Datos del patrocinador mezclados con el viaje

**1FN**

<a id="p3-10-filas-atomicas"></a>
##### Filas atómicas

Se separan los grupos repetidos en relaciones independientes y se asigna una clave a cada fila.

- `viaje_pago`

- `viaje_calificacion`

- `viaje_patrocinio`

**2FN**

<a id="p3-11-sin-dependencias-parciales"></a>
##### Sin dependencias parciales

Con claves compuestas, los datos del pasajero dependen solo de `id_pasajero`, no de la clave del pago.

- Se separa `pasajero`

- Se separa `motoconchista`

- El viaje conserva solo sus propios hechos

**3FN**

<a id="p3-12-sin-dependencias-transitivas"></a>
##### Sin dependencias transitivas

El banco del conductor depende del conductor, no del viaje; el nombre del patrocinador depende del patrocinador, no del acuerdo.

- Se separa `pago`

- Se separa `calificacion`

- Se separan `patrocinador` y `acuerdo_patrocinio`

<a id="p3-13-caso-de-estudio-de-una-tabla-universal-a-nueve-relaciones"></a>
#### Caso de estudio: de una tabla universal a nueve relaciones

| Etapa | Situación de partida | Acción aplicada | Resultado |
| --- | --- | --- | --- |
| `UNF` | `registro_viaje` con `pago_1_monto`, `pago_2_monto`, `calificacion_1`, `patrocinador_1`, además de nombre y correo del pasajero y nombre y licencia del conductor en cada fila. | Identificar grupos repetidos y atributos multivaluados. | Se reconoce que un viaje puede tener pagos, calificaciones y convenios asociados; no son columnas del viaje. |
| `1FN` | Columnas repetidas y listas dentro de una celda. | Separar cada grupo en una relación con su propia clave; una fila por pago, calificación o convenio. | `viaje_pago`, `viaje_calificacion` y `viaje_patrocinio` con valores atómicos. |
| `2FN` | Claves compuestas como `(id_viaje, id_pago)`; el nombre y el correo del pasajero dependen solo de `id_pasajero`. | Separar los datos que dependen de una sola parte de la clave: pasajero, conductor y viaje. | `pasajero`, `motoconchista` y `viaje` con claves simples y dependencias completas. |
| `3FN` | El banco del conductor viaja con el viaje; el nombre del patrocinador viaja con el acuerdo; el estado del pago viaja con el viaje. | Separar los hechos que dependen de otra entidad y dejar solo la clave foránea. | `pago`, `calificacion`, `patrocinador` y `acuerdo_patrocinio`; el viaje conserva solo sus atributos propios. |

> **Antes y después:** `viaje(id_viaje, pasajero_nombre, pasajero_correo, conductor_nombre, conductor_licencia, pago_monto, …)` se convierte en `viaje(id_viaje, id_pasajero, id_motoconchista, …)` más `pasajero`, `motoconchista` y `pago`. El nombre del pasajero se escribe una vez y se lee por `JOIN`.

<a id="p3-14-cumplimiento-por-tabla"></a>
#### Cumplimiento por tabla

Notación: `{X} → {Y}` significa que `X` determina funcionalmente a `Y`. Las claves candidatas se indican entre paréntesis.

| Tabla | Clave primaria | Dependencias funcionales | 1FN | 2FN | 3FN | Justificación |
| --- | --- | --- | --- | --- | --- | --- |
| usuario | id_usuario | `{id_usuario} → {nombre, correo, telefono, contrasena, rol}`<br>`{correo} → {id_usuario}` (clave candidata) | `Sí` | `Sí` | `Sí` | Todos los atributos describen al usuario. El correo es una clave alterna, no un dato derivado. |
| pasajero | id_pasajero | `{id_pasajero} → {id_usuario, metodo_pago_preferido}`<br>`{id_usuario} → {id_pasajero}` (1:1) | `Sí` | `Sí` | `Sí` | El perfil no repite nombre ni correo: los hereda por la FK a `usuario`. |
| motoconchista | id_motoconchista | `{id_motoconchista} → {id_usuario, licencia, disponibilidad, datos_bancarios}`<br>`{id_usuario} → {id_motoconchista}`<br>`{licencia} → {id_motoconchista}` | `Sí` | `Sí` | `Sí` | La licencia es clave candidata. Los datos bancarios dependen del conductor, no del viaje. |
| administrador | id_administrador | `{id_administrador} → {id_usuario, nivel_permiso}`<br>`{id_usuario} → {id_administrador}` | `Sí` | `Sí` | `Sí` | El nivel de permiso pertenece al administrador; no se duplica en `usuario`. |
| patrocinador | id_patrocinador | `{id_patrocinador} → {nombre_empresa, contacto, tipo_acuerdo, estado}` | `Sí` | `Sí` | `Sí` | El tipo de alianza describe al patrocinador y no se repite en cada acuerdo. |
| viaje | id_viaje | `{id_viaje} → {id_pasajero, id_motoconchista, origen, destino, distancia_km, tarifa, estado, fecha_solicitud, fecha_fin}` | `Sí` | `Sí` | `Sí` | La tarifa es una instantánea del precio cobrado; no se recalcula desde la distancia al leer. |
| pago | id_pago | `{id_pago} → {id_viaje, id_administrador, monto, metodo, estado, referencia, fecha_pago}`<br>`{id_viaje} → {id_pago}` (1:1) | `Sí` | `Sí` | `Sí` | Monto y estado pertenecen al acto de pago. La corrección del administrador es un hecho del registro. |
| calificacion | id_calificacion | `{id_calificacion} → {id_viaje, puntuacion, comentario, fecha}`<br>`{id_viaje} → {id_calificacion}` (1:1) | `Sí` | `Sí` | `Sí` | La puntuación depende de la calificación; el viaje solo la identifica y la hace única. |
| acuerdo_patrocinio | id_acuerdo | `{id_acuerdo} → {id_patrocinador, id_administrador, monto, fecha_inicio, fecha_fin, estado}` | `Sí` | `Sí` | `Sí` | Monto y vigencia son del convenio. El tipo de alianza queda en el patrocinador para no duplicarlo. |

<a id="p3-15-que-se-evita-con-la-3fn"></a>
#### Qué se evita con la 3FN

- **Duplicar el nombre del pasajero** en cada viaje: se cambia en un solo lugar.

- **Duplicar la licencia del conductor** en el historial de viajes.

- **Repetir el estado del pago** dentro de `viaje`: el pago tiene su propio ciclo.

- **Guardar el nombre del patrocinador** en cada acuerdo: se obtiene por `JOIN`.

- **Anomalías de borrado:** al eliminar un acuerdo no se pierde el patrocinador ni su historial.

<a id="p3-16-que-se-conserva-a-proposito"></a>
#### Qué se conserva a propósito

- **`viaje.tarifa` y `pago.monto`:** no son el mismo hecho. La tarifa es el precio acordado; el monto es lo entregado en efectivo y registrado, corregido o anulado después.

- **`viaje.distancia_km`:** es una medición del trayecto, no un atributo derivado de la tarifa.

- **`pago.id_administrador`:** registra quién corrigió o anuló el registro; no es una relación administrativa con el viaje.

- **`patrocinador.tipo_acuerdo`:** describe la alianza preferente. Si el negocio exige un tipo por convenio, se mueve a `acuerdo_patrocinio`; nunca se duplica.

> **Verificación 3FN:** en las nueve tablas, la clave primaria es simple y todas las dependencias funcionales parten de ella o de una clave candidata declarada. No hay atributos no clave que determinen a otros atributos no clave.

**05**

<a id="p3-17-reglas-de-integridad-y-restricciones"></a>
### Reglas de integridad y restricciones

Las reglas se implementan en la base de datos cuando son declarativas y en la capa de servicio cuando requieren contexto de negocio.

| ID | Regla | Implementación | Efecto esperado |
| --- | --- | --- | --- |
| RI-01 | Identidad única de cada fila. | `PRIMARY KEY` autoincremental en las nueve tablas. | No hay filas duplicadas ni identificadores reutilizados. |
| RI-02 | Integridad referencial. | `FOREIGN KEY` con las acciones `CASCADE`, `SET NULL` o `RESTRICT` indicadas en cada relación. | No existen referencias huérfanas. |
| RI-03 | Un correo, una cuenta. | `UNIQUE (correo)` en `usuario`. | El registro rechaza correos repetidos. |
| RI-04 | Una licencia, un conductor. | `UNIQUE (licencia)` en `motoconchista`. | No se duplica el perfil de un conductor. |
| RI-05 | Un usuario, un perfil de rol. | `UNIQUE (id_usuario)` en las tres especializaciones. | La relación 1:1 queda garantizada por el motor. |
| RI-06 | Un viaje, un pago. | `UNIQUE (id_viaje)` en `pago`. | No se cobra dos veces el mismo viaje. |
| RI-07 | Un viaje, una calificación. | `UNIQUE (id_viaje)` en `calificacion`. | No se duplica la reputación de un servicio. |
| RI-08 | Estados válidos. | `CHECK` con la lista de estados de viaje, pago, patrocinador y acuerdo. | El motor rechaza estados fuera del catálogo. |
| RI-09 | Puntuación entre 1 y 5. | `CHECK (puntuacion BETWEEN 1 AND 5)`. | No hay calificaciones fuera de escala. |
| RI-10 | Montos y distancias no negativos. | `CHECK (>= 0)` en `monto`, `tarifa` y `distancia_km`. | Se evitan importes y distancias imposibles. |
| RI-11 | Fechas coherentes. | `CHECK (fecha_fin >= fecha_inicio)` y `CHECK (fecha_fin >= fecha_solicitud)`. | Un convenio o viaje no termina antes de empezar. |
| RI-12 | El rol de `usuario` coincide con el perfil creado. | Transacción de registro en P01 + vista de verificación `v_usuario_rol`. | No hay usuarios con rol «pasajero» y perfil de conductor, ni perfiles sin usuario. |
| RI-13 | Transiciones de estado permitidas. | Máquina de estados en P05–P09; el API rechaza transiciones inválidas. | Un viaje cancelado no se marca como finalizado; un pago revertido no vuelve a «pendiente». |
| RI-14 | Contraseña siempre como hash. | `VARCHAR(255)` + `CHECK (CHAR_LENGTH(contrasena) >= 60)` + bcrypt/Argon2 en la capa de servicio. | Se almacena un hash; nunca texto plano. |
| RI-15 | La corrección del registro de pago es opcional y auditable. | `pago.id_administrador` nullable con `ON DELETE SET NULL`. | El pago conserva su historial aunque se elimine el administrador. |

<a id="p3-18-maquina-de-estados"></a>
#### Máquina de estados

| Entidad | Desde | Evento | Hacia | Proceso |
| --- | --- | --- | --- | --- |
| viaje | `solicitado` | registrar y buscar | `buscando` | P03–P04 |
| viaje | `buscando` | asignar conductor | `asignado` | P05 |
| viaje | `asignado` | conductor en camino | `en_camino` | P07 |
| viaje | `en_camino` | iniciar trayecto | `en_curso` | P07 |
| viaje | `en_curso` | finalizar | `finalizado` | P07–P08 |
| viaje | `solicitado` … `en_camino` | cancelar | `cancelado` | P06 |
| pago | `pendiente` | confirmar pago en efectivo | `pagado` | P09 |
| pago | `pendiente` / `pagado` | anular registro | `cancelado` | P09 |
| pago | `pagado` | corregir por incidencia | `revertido` | P09 |

<a id="p3-19-por-que-la-consistencia-de-rol-no-es-un-check"></a>
#### Por qué la consistencia de rol no es un `CHECK`

Un `CHECK` de MySQL solo puede evaluar columnas de la misma fila. La correspondencia entre `usuario.rol` y la existencia de la fila en `pasajero`, `motoconchista` o `administrador` cruza tres tablas.

Por eso P01 crea el usuario y su perfil en una sola transacción. La vista `v_usuario_rol` permite auditar desviaciones sin bloquear la operación:

```sql
SELECT id_usuario, correo, rol
FROM v_usuario_rol
WHERE (rol = 'pasajero' AND NOT es_pasajero)
   OR (rol = 'motoconchista' AND NOT es_motoconchista)
   OR (rol = 'administrador' AND NOT es_administrador);
```

Si la consulta devuelve filas, hay una inconsistencia que debe corregirse antes de continuar.

**06**

<a id="p3-20-script-sql-listo-para-ejecutar"></a>
### Script SQL listo para ejecutar

DDL para MySQL 8.0.16 o superior. Incluye tablas, claves, restricciones `CHECK`, índices de consulta y dos vistas de verificación.

> **Antes de ejecutar:** el script elimina las tablas de `conchogo` en orden inverso. No lo ejecutes sobre una base con datos reales sin una copia de seguridad. En MariaDB, verifica la versión y la sintaxis de `CHECK`.

**conchogo.sql · MySQL 8.0+**

```sql
-- =====================================================================
-- ConchoGo · Esquema relacional 3FN
-- Motor: MySQL 8.0.16+ (CHECK constraints)
-- Codificación: utf8mb4 / InnoDB
-- =====================================================================

CREATE DATABASE IF NOT EXISTS conchogo
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_0900_ai_ci;

USE conchogo;

-- Orden inverso de dependencias
DROP TABLE IF EXISTS acuerdo_patrocinio;
DROP TABLE IF EXISTS calificacion;
DROP TABLE IF EXISTS pago;
DROP TABLE IF EXISTS viaje;
DROP TABLE IF EXISTS patrocinador;
DROP TABLE IF EXISTS administrador;
DROP TABLE IF EXISTS motoconchista;
DROP TABLE IF EXISTS pasajero;
DROP TABLE IF EXISTS usuario;

-- ---------------------------------------------------------------------
-- 1. USUARIO · identidad base y credenciales
-- ---------------------------------------------------------------------
CREATE TABLE usuario (
  id_usuario   INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre       VARCHAR(120) NOT NULL,
  correo       VARCHAR(160) NOT NULL,
  telefono     VARCHAR(20)  NOT NULL,
  contrasena   VARCHAR(255) NOT NULL,
  rol          ENUM('pasajero','motoconchista','administrador') NOT NULL,
  PRIMARY KEY (id_usuario),
  UNIQUE KEY uq_usuario_correo (correo),
  CONSTRAINT chk_usuario_correo CHECK (correo LIKE '%_@_%._%'),
  CONSTRAINT chk_usuario_hash CHECK (CHAR_LENGTH(contrasena) >= 60)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ---------------------------------------------------------------------
-- 2. PASAJERO · especialización 1:1
-- ---------------------------------------------------------------------
CREATE TABLE pasajero (
  id_pasajero            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  id_usuario             INT UNSIGNED NOT NULL,
  metodo_pago_preferido  VARCHAR(40) NULL,
  PRIMARY KEY (id_pasajero),
  UNIQUE KEY uq_pasajero_usuario (id_usuario),
  CONSTRAINT fk_pasajero_usuario FOREIGN KEY (id_usuario)
    REFERENCES usuario (id_usuario)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ---------------------------------------------------------------------
-- 3. MOTOCONCHISTA · especialización 1:1
-- ---------------------------------------------------------------------
CREATE TABLE motoconchista (
  id_motoconchista  INT UNSIGNED NOT NULL AUTO_INCREMENT,
  id_usuario        INT UNSIGNED NOT NULL,
  licencia          VARCHAR(40) NOT NULL,
  disponibilidad    BOOLEAN NOT NULL DEFAULT TRUE,
  datos_bancarios   VARCHAR(255) NULL,
  PRIMARY KEY (id_motoconchista),
  UNIQUE KEY uq_motoconchista_usuario (id_usuario),
  UNIQUE KEY uq_motoconchista_licencia (licencia),
  CONSTRAINT fk_motoconchista_usuario FOREIGN KEY (id_usuario)
    REFERENCES usuario (id_usuario)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ---------------------------------------------------------------------
-- 4. ADMINISTRADOR · especialización 1:1
-- ---------------------------------------------------------------------
CREATE TABLE administrador (
  id_administrador  INT UNSIGNED NOT NULL AUTO_INCREMENT,
  id_usuario        INT UNSIGNED NOT NULL,
  nivel_permiso     ENUM('basico','supervisor','total') NOT NULL DEFAULT 'basico',
  PRIMARY KEY (id_administrador),
  UNIQUE KEY uq_administrador_usuario (id_usuario),
  CONSTRAINT fk_administrador_usuario FOREIGN KEY (id_usuario)
    REFERENCES usuario (id_usuario)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ---------------------------------------------------------------------
-- 5. PATROCINADOR · aliado comercial
-- ---------------------------------------------------------------------
CREATE TABLE patrocinador (
  id_patrocinador  INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre_empresa   VARCHAR(140) NOT NULL,
  contacto         VARCHAR(140) NOT NULL,
  tipo_acuerdo     VARCHAR(60)  NOT NULL,
  estado           VARCHAR(20)  NOT NULL DEFAULT 'activo',
  PRIMARY KEY (id_patrocinador),
  CONSTRAINT chk_patrocinador_estado
    CHECK (estado IN ('activo','inactivo','suspendido'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ---------------------------------------------------------------------
-- 6. VIAJE · núcleo operativo
-- ---------------------------------------------------------------------
CREATE TABLE viaje (
  id_viaje          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  id_pasajero       INT UNSIGNED NOT NULL,
  id_motoconchista  INT UNSIGNED NULL,
  origen            VARCHAR(200) NOT NULL,
  destino           VARCHAR(200) NOT NULL,
  distancia_km      DECIMAL(6,2)  NULL,
  tarifa            DECIMAL(10,2) NULL,
  estado            VARCHAR(20)  NOT NULL DEFAULT 'solicitado',
  fecha_solicitud   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  fecha_fin         DATETIME NULL,
  PRIMARY KEY (id_viaje),
  KEY idx_viaje_estado (estado, fecha_solicitud),
  CONSTRAINT fk_viaje_pasajero FOREIGN KEY (id_pasajero)
    REFERENCES pasajero (id_pasajero)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT fk_viaje_motoconchista FOREIGN KEY (id_motoconchista)
    REFERENCES motoconchista (id_motoconchista)
    ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT chk_viaje_estado CHECK (estado IN
    ('solicitado','buscando','asignado','en_camino','en_curso','finalizado','cancelado')),
  CONSTRAINT chk_viaje_distancia CHECK (distancia_km IS NULL OR distancia_km >= 0),
  CONSTRAINT chk_viaje_tarifa CHECK (tarifa IS NULL OR tarifa >= 0),
  CONSTRAINT chk_viaje_fechas CHECK (fecha_fin IS NULL OR fecha_fin >= fecha_solicitud)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ---------------------------------------------------------------------
-- 7. PAGO · transacción 1:1 con viaje
-- ---------------------------------------------------------------------
CREATE TABLE pago (
  id_pago           INT UNSIGNED NOT NULL AUTO_INCREMENT,
  id_viaje          INT UNSIGNED NOT NULL,
  id_administrador  INT UNSIGNED NULL,
  monto             DECIMAL(10,2) NOT NULL,
  metodo            VARCHAR(30) NOT NULL,
  estado            VARCHAR(20) NOT NULL DEFAULT 'pendiente',
  referencia        VARCHAR(60) NULL,
  fecha_pago        DATETIME NULL,
  PRIMARY KEY (id_pago),
  UNIQUE KEY uq_pago_viaje (id_viaje),
  UNIQUE KEY uq_pago_referencia (referencia),
  KEY idx_pago_estado (estado),
  CONSTRAINT fk_pago_viaje FOREIGN KEY (id_viaje)
    REFERENCES viaje (id_viaje)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT fk_pago_administrador FOREIGN KEY (id_administrador)
    REFERENCES administrador (id_administrador)
    ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT chk_pago_monto CHECK (monto >= 0),
  CONSTRAINT chk_pago_estado CHECK (estado IN
    ('pendiente','pagado','revertido','cancelado'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ---------------------------------------------------------------------
-- 8. CALIFICACION · reputación 1:1 con viaje
-- ---------------------------------------------------------------------
CREATE TABLE calificacion (
  id_calificacion  INT UNSIGNED NOT NULL AUTO_INCREMENT,
  id_viaje         INT UNSIGNED NOT NULL,
  puntuacion       TINYINT UNSIGNED NOT NULL,
  comentario       VARCHAR(500) NULL,
  fecha            DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id_calificacion),
  UNIQUE KEY uq_calificacion_viaje (id_viaje),
  CONSTRAINT fk_calificacion_viaje FOREIGN KEY (id_viaje)
    REFERENCES viaje (id_viaje)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT chk_calificacion_puntuacion
    CHECK (puntuacion BETWEEN 1 AND 5)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ---------------------------------------------------------------------
-- 9. ACUERDO_PATROCINIO · convenio comercial
-- ---------------------------------------------------------------------
CREATE TABLE acuerdo_patrocinio (
  id_acuerdo        INT UNSIGNED NOT NULL AUTO_INCREMENT,
  id_patrocinador   INT UNSIGNED NOT NULL,
  id_administrador  INT UNSIGNED NOT NULL,
  monto             DECIMAL(10,2) NOT NULL,
  fecha_inicio      DATE NOT NULL,
  fecha_fin         DATE NOT NULL,
  estado            VARCHAR(20) NOT NULL DEFAULT 'borrador',
  PRIMARY KEY (id_acuerdo),
  KEY idx_acuerdo_vigencia (fecha_inicio, fecha_fin),
  CONSTRAINT fk_acuerdo_patrocinador FOREIGN KEY (id_patrocinador)
    REFERENCES patrocinador (id_patrocinador)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT fk_acuerdo_administrador FOREIGN KEY (id_administrador)
    REFERENCES administrador (id_administrador)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT chk_acuerdo_monto CHECK (monto >= 0),
  CONSTRAINT chk_acuerdo_fechas CHECK (fecha_fin >= fecha_inicio),
  CONSTRAINT chk_acuerdo_estado CHECK (estado IN
    ('borrador','activo','vencido','suspendido'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ---------------------------------------------------------------------
-- Vistas de verificación y reporte
-- ---------------------------------------------------------------------
CREATE OR REPLACE VIEW v_usuario_rol AS
SELECT
  u.id_usuario,
  u.correo,
  u.rol,
  (p.id_pasajero IS NOT NULL)       AS es_pasajero,
  (m.id_motoconchista IS NOT NULL)  AS es_motoconchista,
  (a.id_administrador IS NOT NULL)  AS es_administrador
FROM usuario u
LEFT JOIN pasajero p       ON p.id_usuario = u.id_usuario
LEFT JOIN motoconchista m  ON m.id_usuario = u.id_usuario
LEFT JOIN administrador a  ON a.id_usuario = u.id_usuario;

CREATE OR REPLACE VIEW v_acuerdo_vigente AS
SELECT
  ac.id_acuerdo,
  pa.nombre_empresa,
  ac.monto,
  ac.fecha_inicio,
  ac.fecha_fin,
  CASE
    WHEN CURDATE() BETWEEN ac.fecha_inicio AND ac.fecha_fin THEN 'vigente'
    ELSE 'fuera_de_vigencia'
  END AS vigencia
FROM acuerdo_patrocinio ac
JOIN patrocinador pa ON pa.id_patrocinador = ac.id_patrocinador
WHERE ac.estado = 'activo';
```

<a id="p3-21-como-ejecutarlo"></a>
#### Cómo ejecutarlo

1. Abre MySQL Workbench o la consola `mysql`.

1. Conéctate con un usuario que pueda crear bases y tablas.

1. Pega el script completo y ejecútalo de una vez.

1. Verifica con `SHOW TABLES;` que aparezcan las nueve tablas y las dos vistas.

<a id="p3-22-consultas-de-verificacion"></a>
#### Consultas de verificación

```sql
-- Usuarios con rol y perfil inconsistentes
SELECT * FROM v_usuario_rol
WHERE (rol = 'pasajero' AND NOT es_pasajero)
   OR (rol = 'motoconchista' AND NOT es_motoconchista)
   OR (rol = 'administrador' AND NOT es_administrador);
-- Viajes finalizados sin pago
SELECT v.id_viaje FROM viaje v
LEFT JOIN pago p ON p.id_viaje = v.id_viaje
WHERE v.estado = 'finalizado' AND p.id_pago IS NULL;
```

**07**

<a id="p3-23-supuestos-decisiones-y-referencias"></a>
### Supuestos, decisiones y referencias

Límites explícitos del modelo y criterios que permiten verificarlo sin depender de una implementación concreta.

<a id="p3-24-supuestos-del-negocio"></a>
#### Supuestos del negocio

- Un viaje genera como máximo un pago y una calificación; si el negocio necesita pagos parciales, se cambia la cardinalidad y se añade una tabla de cuotas.

- El patrocinador no inicia sesión: es un aliado comercial, no un rol de acceso.

- La supervisión del administrador es una capacidad de rol; no se asigna un administrador obligatorio a cada viaje.

- La moneda es única y parametrizable; los importes se guardan con dos decimales.

- La distancia se expresa en kilómetros y la tarifa es el precio final cobrado, no una fórmula recalculada al leer.

- Las fechas se almacenan en UTC y se presentan en la zona horaria del usuario.

<a id="p3-25-decisiones-de-diseno"></a>
#### Decisiones de diseño

- **Superusuario + subtipos 1:1:** evita duplicar credenciales y permite permisos por rol.

- **Claves sustitutas:** cada tabla usa `INT UNSIGNED AUTO_INCREMENT`; las claves naturales se protegen con `UNIQUE`.

- **Pago y calificación separados:** tienen ciclos de vida y responsables distintos.

- **Patrocinio independiente:** no contamina el ciclo operativo del viaje.

- **Sin borrado lógico:** las FK `RESTRICT` protegen el historial; si se requiere baja lógica, se añade `activo` o `deleted_at` con una migración.

> **Checklist de verificación:** nueve tablas, diez relaciones, una PK por tabla, una FK por relación, `UNIQUE` en las relaciones 1:1 y en las claves naturales, `CHECK` en estados, fechas, montos y puntuación, y acciones `ON DELETE` coherentes con la historia del negocio.

<a id="p3-26-referencias"></a>
#### Referencias

- Chen, P. P. (1976). *The Entity-Relationship Model: Toward a Unified View of Data*. ACM Transactions on Database Systems.

- Codd, E. F. (1970, 1971, 1972). Artículos fundacionales sobre el modelo relacional y las formas normales.

- Elmasri, R. y Navathe, S. B. *Fundamentals of Database Systems*. Capítulos de modelo relacional, normalización y diseño lógico.

- Date, C. J. *An Introduction to Database Systems*. Dependencias funcionales y descomposición sin pérdida.

- Oracle. *MySQL 8.0 Reference Manual*: [CHECK constraints](https://dev.mysql.com/doc/refman/8.0/en/create-table-check-constraints.html) y [claves foráneas InnoDB](https://dev.mysql.com/doc/refman/8.0/en/innodb-foreign-key-constraints.html).

- OWASP. *Password Storage Cheat Sheet*: [bcrypt, Argon2 y buenas prácticas](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html).

- W3C. *Scalable Vector Graphics (SVG) 2*: [especificación](https://www.w3.org/TR/SVG2/).

- Yourdon, E. y DeMarco, T. *Structured Analysis and System Specification*. Notación de flujos de datos utilizada en el dossier.

---

<a id="parte-4"></a>
## Parte 4 · Diagrama de contexto e interfaces externas

**Archivo de origen:** `contexto.html`  
**Descripción:** Diagrama de contexto de ConchoGo: frontera del sistema, cuatro actores externos y las ocho interfaces F1–F8 con sus datos, disparadores y respuestas.

**Documento 02 · Frontera**

<a id="p4-1-diagrama-de-contexto-e-interfaces-externas"></a>
## Diagrama de contexto e interfaces externas

El sistema se representa como un único proceso y cuatro actores externos. La frontera
separa lo que ConchoGo controla de lo que solo puede solicitar, recibir o autorizar.
Las ocho interfaces F1–F8 resumen todos los intercambios del negocio.

**DFD nivel 0**

**4 actores**

**8 interfaces**

**01**

<a id="p4-2-diagrama-de-contexto"></a>
### Diagrama de contexto

Vista de nivel 0: no muestra almacenes ni procesos internos. Su única responsabilidad es delimitar el sistema y nombrar los flujos que cruzan la frontera.

<details>
<summary>Figura vectorial: <strong>diagrama-contexto</strong> (SVG)</summary>

<svg viewBox="50 55 1400 810" width="1500" height="900" role="img" aria-label="Diagrama de contexto de ConchoGo con los actores Pasajero, Motoconchista, Administrador y Patrocinador, y la base de datos relacional como almacén separado del proceso" xmlns="http://www.w3.org/2000/svg">
    <rect x="50" y="55" width="1400" height="810" fill="#ffffff"></rect>
    <defs>
    <marker id="md-4-diagrama-contexto-contexto-ar-ink" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#0f172a"></path>
    </marker>
    <marker id="md-4-diagrama-contexto-contexto-ar-ink-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#0f172a"></path>
    </marker><marker id="md-4-diagrama-contexto-contexto-ar-indigo" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#4338ca"></path>
    </marker>
    <marker id="md-4-diagrama-contexto-contexto-ar-indigo-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#4338ca"></path>
    </marker><marker id="md-4-diagrama-contexto-contexto-ar-teal" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#0f766e"></path>
    </marker>
    <marker id="md-4-diagrama-contexto-contexto-ar-teal-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#0f766e"></path>
    </marker><marker id="md-4-diagrama-contexto-contexto-ar-amber" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#b45309"></path>
    </marker>
    <marker id="md-4-diagrama-contexto-contexto-ar-amber-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#b45309"></path>
    </marker><marker id="md-4-diagrama-contexto-contexto-ar-rose" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#be123c"></path>
    </marker>
    <marker id="md-4-diagrama-contexto-contexto-ar-rose-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#be123c"></path>
    </marker><marker id="md-4-diagrama-contexto-contexto-ar-slate" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569"></path>
    </marker>
    <marker id="md-4-diagrama-contexto-contexto-ar-slate-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#475569"></path>
    </marker><marker id="md-4-diagrama-contexto-contexto-ar-blue" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#1d4ed8"></path>
    </marker>
    <marker id="md-4-diagrama-contexto-contexto-ar-blue-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#1d4ed8"></path>
    </marker><marker id="md-4-diagrama-contexto-contexto-ar-green" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#15803d"></path>
    </marker>
    <marker id="md-4-diagrama-contexto-contexto-ar-green-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#15803d"></path>
    </marker><marker id="md-4-diagrama-contexto-contexto-ar-violet" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#6d28d9"></path>
    </marker>
    <marker id="md-4-diagrama-contexto-contexto-ar-violet-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#6d28d9"></path>
    </marker><marker id="md-4-diagrama-contexto-contexto-ar-white" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#ffffff"></path>
    </marker>
    <marker id="md-4-diagrama-contexto-contexto-ar-white-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#ffffff"></path>
    </marker>
    <filter id="md-4-diagrama-contexto-contexto-soft" x="-20%" y="-20%" width="140%" height="150%">
      <feDropShadow dx="0" dy="2" stdDeviation="2.6" flood-color="#0f172a" flood-opacity=".10"></feDropShadow>
    </filter>
    <filter id="md-4-diagrama-contexto-contexto-soft-lg" x="-20%" y="-20%" width="140%" height="160%">
      <feDropShadow dx="0" dy="6" stdDeviation="9" flood-color="#0f172a" flood-opacity=".16"></feDropShadow>
    </filter>
    <style>
      text{font-family:'Segoe UI',Inter,-apple-system,'Helvetica Neue',Arial,sans-serif;}
      .mono{font-family:'Cascadia Mono',Consolas,'Courier New',monospace;}
      .halo{paint-order:stroke;stroke-linejoin:round;}
    </style>
  </defs>
    
    
    <defs>
      <linearGradient id="md-4-diagrama-contexto-contexto-sysGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#1e1b4b"></stop>
        <stop offset="55%" stop-color="#3730a3"></stop>
        <stop offset="100%" stop-color="#0f766e"></stop>
      </linearGradient>
      <radialGradient id="md-4-diagrama-contexto-contexto-sysGlow" cx="50%" cy="0%" r="85%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity=".20"></stop>
        <stop offset="70%" stop-color="#ffffff" stop-opacity="0"></stop>
      </radialGradient>
    </defs>

    <!-- Frontera del sistema -->
    <g filter="url(#md-4-diagrama-contexto-contexto-soft-lg)">
      <rect x="560" y="330" width="380" height="230" rx="20" fill="url(#md-4-diagrama-contexto-contexto-sysGrad)" stroke="#312e81" stroke-width="1.2"></rect>
      <rect x="560" y="330" width="380" height="200" rx="20" fill="url(#md-4-diagrama-contexto-contexto-sysGlow)"></rect>
      <circle cx="750" cy="371" r="24" fill="#ffffff" fill-opacity=".14" stroke="#ffffff" stroke-opacity=".3"></circle>
      <g transform="translate(738 359) scale(1)" fill="none" stroke="#ffffff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="15" rx="2.2"></rect><path d="M7.5 9h9M7.5 12.5h6.5M7.5 16h4"></path></g>
      <text x="750" y="410" style="font-size:43.2px;font-weight:750;fill:#ffffff;text-anchor:middle;letter-spacing:-0.4">ConchoGo</text>
      <text x="750" y="448" style="font-size:13.76px;font-weight:700;fill:#c7d2fe;text-anchor:middle;letter-spacing:1.7">SISTEMA DE MOVILIDAD URBANA</text>
      <line x1="612" y1="461" x2="888" y2="461" stroke="#ffffff" stroke-opacity=".2"></line>
      <text x="750" y="482" style="font-size:15.04px;font-weight:750;fill:#a5b4fc;text-anchor:middle;letter-spacing:1.3">PROCESO 0 · PLATAFORMA WEB</text>
      <text x="750" y="506" style="font-size:16.32px;font-weight:500;fill:#e0e7ff;text-anchor:middle">React · API REST</text>
      <text x="750" y="530" style="font-size:15.36px;font-weight:500;fill:#c7d2fe;text-anchor:middle">Autenticación · Viajes · Pagos · Reputación · Patrocinios</text>
      <text x="750" y="552" style="font-size:13.12px;font-weight:650;fill:#99f6e4;text-anchor:middle;letter-spacing:0.8">Frontera del sistema</text>
    </g>

    <!-- Base de datos: almacén separado del proceso y fuera de la frontera -->
    <path d="M 900 560 L 900 638 Q 900 650 912 650 L 990 650" fill="none" stroke="#0f766e" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-start="url(#md-4-diagrama-contexto-contexto-ar-teal-start)" marker-end="url(#md-4-diagrama-contexto-contexto-ar-teal)" opacity="1"></path>
    <text x="945" y="638" style="font-size:14.72px;font-weight:650;fill:#0f766e;text-anchor:middle">persistencia</text>
    <g filter="url(#md-4-diagrama-contexto-contexto-soft-lg)">
      <path d="M990 610 v72 c0 12 53.7 22 120 22 s120-10 120-22 v-72" fill="#ffffff" stroke="#0f766e" stroke-width="1.4"></path>
      <ellipse cx="1110" cy="610" rx="120" ry="22" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.4"></ellipse>
      <path d="M990 646 c0 12 53.7 22 120 22 s120-10 120-22" fill="none" stroke="#0f766e" stroke-opacity=".28"></path>
      <path d="M990 670 c0 12 53.7 22 120 22 s120-10 120-22" fill="none" stroke="#0f766e" stroke-opacity=".28"></path>
      <text x="1110" y="640" style="font-size:16px;font-weight:800;fill:#0f766e;text-anchor:middle;letter-spacing:0.5">BASE DE DATOS RELACIONAL</text>
      <text x="1110" y="662" style="font-size:14.4px;font-weight:550;fill:#64748b;text-anchor:middle">PostgreSQL · 9 tablas · D1–D6</text>
    </g>

    <!-- Actores -->
    <g filter="url(#md-4-diagrama-contexto-contexto-soft)">
    <rect x="70" y="255" width="270" height="140" rx="11" fill="#ffffff" stroke="#4338ca" stroke-width="1.25"></rect>
    <circle cx="100" cy="325" r="19" fill="#eef2ff"></circle>
    <g transform="translate(88 313) scale(1)" fill="none" stroke="#4338ca" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7.6" r="3.3"></circle><path d="M5.4 20c.8-4.1 3.1-6.1 6.6-6.1s5.8 2 6.6 6.1"></path></g>
    <text x="128" y="318.6" style="font-size:20.8px;font-weight:750;fill:#0f172a">Pasajero</text>
    <text x="128" y="347.4" style="font-size:13.12px;font-weight:700;fill:#4338ca;letter-spacing:0.8">ACTOR EXTERNO · DEMANDA</text>
    <text x="128" y="373" style="font-size:13.12px;font-weight:500;fill:#64748b">Solicita, paga y califica</text>
    
  </g>
    <g filter="url(#md-4-diagrama-contexto-contexto-soft)">
    <rect x="590" y="70" width="320" height="140" rx="11" fill="#ffffff" stroke="#0f766e" stroke-width="1.25"></rect>
    <circle cx="620" cy="140" r="19" fill="#ecfdf5"></circle>
    <g transform="translate(608 128) scale(1)" fill="none" stroke="#0f766e" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="5.4" cy="17" r="2.7"></circle><circle cx="18.6" cy="17" r="2.7"></circle><path d="M8.1 17h4.7l2.4-5.2h3.4M11 17l-1.4-4.2H6.9m7.2 0-2-3.2H9.5"></path></g>
    <text x="648" y="133.6" style="font-size:20.8px;font-weight:750;fill:#0f172a">Motoconchista</text>
    <text x="648" y="162.4" style="font-size:13.12px;font-weight:700;fill:#0f766e;letter-spacing:0.8">ACTOR EXTERNO · OFERTA</text>
    <text x="648" y="188" style="font-size:13.12px;font-weight:500;fill:#64748b">Recibe, acepta y ejecuta</text>
    
  </g>
    <g filter="url(#md-4-diagrama-contexto-contexto-soft)">
    <rect x="1160" y="255" width="270" height="140" rx="11" fill="#ffffff" stroke="#b45309" stroke-width="1.25"></rect>
    <circle cx="1190" cy="325" r="19" fill="#fffbeb"></circle>
    <g transform="translate(1178 313) scale(1)" fill="none" stroke="#b45309" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.4 19 6v5.3c0 4.2-2.9 7.5-7 9.2-4.1-1.7-7-5-7-9.2V6z"></path><path d="m9 12 2.1 2.1L15.2 10"></path></g>
    <text x="1218" y="318.6" style="font-size:20.8px;font-weight:750;fill:#0f172a">Administrador</text>
    <text x="1218" y="347.4" style="font-size:13.12px;font-weight:700;fill:#b45309;letter-spacing:0.8">ACTOR EXTERNO · CONTROL</text>
    <text x="1218" y="373" style="font-size:13.12px;font-weight:500;fill:#64748b">Supervisa, autoriza y reporta</text>
    
  </g>
    <g filter="url(#md-4-diagrama-contexto-contexto-soft)">
    <rect x="590" y="710" width="320" height="140" rx="11" fill="#ffffff" stroke="#be123c" stroke-width="1.25"></rect>
    <circle cx="620" cy="780" r="19" fill="#fff1f2"></circle>
    <g transform="translate(608 768) scale(1)" fill="none" stroke="#be123c" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V6.2h8.6V20M12.6 10H20v10M3 20h18M7 9.3h2.6M7 13h2.6M7 16.6h2.6M16 13h1.2M16 16.6h1.2"></path></g>
    <text x="648" y="773.6" style="font-size:20.8px;font-weight:750;fill:#0f172a">Patrocinador</text>
    <text x="648" y="802.4" style="font-size:13.12px;font-weight:700;fill:#be123c;letter-spacing:0.8">ACTOR EXTERNO · ALIADO</text>
    <text x="648" y="828" style="font-size:13.12px;font-weight:500;fill:#64748b">Gestiona convenios y publicidad</text>
    
  </g>

    <!-- Flujos Pasajero -->
    <path d="M 340 355 L 560 355" fill="none" stroke="#4338ca" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#md-4-diagrama-contexto-contexto-ar-indigo)" opacity="1"></path>
    <g>
    <circle cx="450" cy="355" r="16" fill="#4338ca"></circle>
    <text x="450" y="360.76" class="mono" style="font-size:15.04px;font-weight:750;fill:#ffffff;text-anchor:middle">F1</text>
  </g>
    <text x="424" y="300" style="font-size:14.88px;font-weight:600;fill:#4338ca;text-anchor:middle" class="halo" stroke="#ffffff" stroke-width="7.2">registro, solicitud, cancelación,</text><text x="424" y="321.6" style="font-size:14.88px;font-weight:600;fill:#4338ca;text-anchor:middle" class="halo" stroke="#ffffff" stroke-width="7.2">pago y calificación</text>

    <path d="M 560 375 L 340 375" fill="none" stroke="#4338ca" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#md-4-diagrama-contexto-contexto-ar-indigo)" opacity="1"></path>
    <g>
    <circle cx="492" cy="375" r="16" fill="#4338ca"></circle>
    <text x="492" y="380.76" class="mono" style="font-size:15.04px;font-weight:750;fill:#ffffff;text-anchor:middle">F2</text>
  </g>
    <text x="425" y="410" style="font-size:14.24px;font-weight:600;fill:#4338ca;text-anchor:middle" class="halo" stroke="#ffffff" stroke-width="7.2">confirmación, datos del conductor,</text><text x="425" y="431.6" style="font-size:14.24px;font-weight:600;fill:#4338ca;text-anchor:middle" class="halo" stroke="#ffffff" stroke-width="7.2">tarifa y recibo</text>

    <!-- Flujos Motoconchista -->
    <path d="M 660 330 L 660 210" fill="none" stroke="#0f766e" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#md-4-diagrama-contexto-contexto-ar-teal)" opacity="1"></path>
    <g>
    <circle cx="660" cy="310" r="16" fill="#0f766e"></circle>
    <text x="660" y="315.76" class="mono" style="font-size:15.04px;font-weight:750;fill:#ffffff;text-anchor:middle">F3</text>
  </g>
    <text x="646" y="244" style="font-size:14.56px;font-weight:600;fill:#0f766e;text-anchor:end" class="halo" stroke="#ffffff" stroke-width="7.2">registro / solicitudes,</text><text x="646" y="265.6" style="font-size:14.56px;font-weight:600;fill:#0f766e;text-anchor:end" class="halo" stroke="#ffffff" stroke-width="7.2">asignación y liquidación</text>
    <path d="M 820 210 L 820 330" fill="none" stroke="#0f766e" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#md-4-diagrama-contexto-contexto-ar-teal)" opacity="1"></path>
    <g>
    <circle cx="820" cy="310" r="16" fill="#0f766e"></circle>
    <text x="820" y="315.76" class="mono" style="font-size:15.04px;font-weight:750;fill:#ffffff;text-anchor:middle">F4</text>
  </g>
    <text x="834" y="244" style="font-size:14.56px;font-weight:600;fill:#0f766e" class="halo" stroke="#ffffff" stroke-width="7.2">sesión, disponibilidad,</text><text x="834" y="265.6" style="font-size:14.56px;font-weight:600;fill:#0f766e" class="halo" stroke="#ffffff" stroke-width="7.2">aceptación y estado</text>

    <!-- Flujos Administrador -->
    <path d="M 1160 355 L 940 355" fill="none" stroke="#b45309" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#md-4-diagrama-contexto-contexto-ar-amber)" opacity="1"></path>
    <g>
    <circle cx="1050" cy="355" r="16" fill="#b45309"></circle>
    <text x="1050" y="360.76" class="mono" style="font-size:15.04px;font-weight:750;fill:#ffffff;text-anchor:middle">F5</text>
  </g>
    <text x="1058" y="300" style="font-size:14.88px;font-weight:600;fill:#b45309;text-anchor:middle" class="halo" stroke="#ffffff" stroke-width="7.2">sesión, gestión,</text><text x="1058" y="321.6" style="font-size:14.88px;font-weight:600;fill:#b45309;text-anchor:middle" class="halo" stroke="#ffffff" stroke-width="7.2">supervisión y autorización</text>
    <path d="M 940 375 L 1160 375" fill="none" stroke="#b45309" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#md-4-diagrama-contexto-contexto-ar-amber)" opacity="1"></path>
    <g>
    <circle cx="1008" cy="375" r="16" fill="#b45309"></circle>
    <text x="1008" y="380.76" class="mono" style="font-size:15.04px;font-weight:750;fill:#ffffff;text-anchor:middle">F6</text>
  </g>
    <text x="1055" y="410" style="font-size:14.88px;font-weight:600;fill:#b45309;text-anchor:middle" class="halo" stroke="#ffffff" stroke-width="7.2">reportes, transacciones</text><text x="1055" y="431.6" style="font-size:14.88px;font-weight:600;fill:#b45309;text-anchor:middle" class="halo" stroke="#ffffff" stroke-width="7.2">y alertas</text>

    <!-- Flujos Patrocinador -->
    <path d="M 700 710 L 700 560" fill="none" stroke="#be123c" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#md-4-diagrama-contexto-contexto-ar-rose)" opacity="1"></path>
    <g>
    <circle cx="700" cy="670" r="16" fill="#be123c"></circle>
    <text x="700" y="675.76" class="mono" style="font-size:15.04px;font-weight:750;fill:#ffffff;text-anchor:middle">F7</text>
  </g>
    <text x="686" y="626" style="font-size:14.56px;font-weight:600;fill:#be123c;text-anchor:end" class="halo" stroke="#ffffff" stroke-width="7.2">convenios,</text><text x="686" y="647.6" style="font-size:14.56px;font-weight:600;fill:#be123c;text-anchor:end" class="halo" stroke="#ffffff" stroke-width="7.2">publicidad y pagos</text>
    <path d="M 820 560 L 820 710" fill="none" stroke="#be123c" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#md-4-diagrama-contexto-contexto-ar-rose)" opacity="1"></path>
    <g>
    <circle cx="820" cy="670" r="16" fill="#be123c"></circle>
    <text x="820" y="675.76" class="mono" style="font-size:15.04px;font-weight:750;fill:#ffffff;text-anchor:middle">F8</text>
  </g>
    <text x="834" y="626" style="font-size:14.56px;font-weight:600;fill:#be123c" class="halo" stroke="#ffffff" stroke-width="7.2">estado del acuerdo</text><text x="834" y="647.6" style="font-size:14.56px;font-weight:600;fill:#be123c" class="halo" stroke="#ffffff" stroke-width="7.2">y métricas</text>
  
  </svg>

</details>

**Figura 1** · Contexto del sistema

**Figura.** FIG. 1
**Contexto de ConchoGo.** El pasajero demanda, el motoconchista ejecuta, el administrador gobierna y el patrocinador aporta. La base de datos relacional se muestra como un almacén separado del proceso y fuera de su frontera, con las nueve tablas y los almacenes D1–D6. Los flujos F1–F8 son lógicos: agrupan solicitudes, respuestas y estados, no llamadas HTTP individuales.

> **Cómo leerlo:** el rectángulo central es la frontera del sistema; las cajas exteriores son actores; las flechas son flujos de datos. Una flecha que entra al sistema es una entrada; una que sale es una salida. La etiqueta describe el contenido, no el protocolo.

**02**

<a id="p4-3-actores-externos"></a>
### Actores externos

Cuatro actores con intereses distintos. Ninguno pertenece a la implementación interna: todos interactúan a través de una interfaz.

| Actor | Rol en el ecosistema | Objetivo | Envía al sistema | Recibe del sistema |
| --- | --- | --- | --- | --- |
| **Pasajero**<br>`Persona que demanda el servicio` | `Demanda` | Solicitar un viaje, seguirlo, pagarlo y calificarlo. | Registro, solicitud, cancelación, pago y calificación. | Confirmación, datos del conductor, tarifa, recibo y estado del servicio. |
| **Motoconchista**<br>`Persona que presta el servicio` | `Oferta` | Recibir solicitudes, aceptar viajes, ejecutarlos y confirmar el pago en efectivo. | Registro, disponibilidad, aceptación o rechazo, y cambios de estado del viaje. | Solicitudes, asignación, datos del pasajero y confirmación del pago. |
| **Administrador**<br>`Responsable de la operación` | `Gobierno` | Supervisar la operación, gestionar usuarios, corregir el registro de pagos y producir reportes. | Gestión de usuarios, supervisión y corrección o anulación de registros de pago. | Reportes, transacciones, alertas e indicadores de la operación. |
| **Patrocinador**<br>`Aliado comercial` | `Aliado` | Gestionar convenios, publicidad y pagos de patrocinio. | Convenios, piezas publicitarias y pagos acordados. | Estado del acuerdo, vigencia y métricas de exposición. |

> **El patrocinador no es un rol de acceso.** En el modelo E-R es una entidad independiente; no comparte credenciales con `usuario` ni inicia sesión como pasajero o conductor. Su interfaz es un portal de aliados.

**03**

<a id="p4-4-interfaces-externas-f1-f8"></a>
### Interfaces externas F1–F8

Cada flujo del contexto se especifica con su origen, destino, contenido, disparador y respuesta esperada.

| ID | Dirección | Datos | Disparador | Respuesta esperada | Canal típico |
| --- | --- | --- | --- | --- | --- |
| `F1` | **Pasajero → ConchoGo**<br>`Entrada` | Registro e inicio de sesión, solicitud de viaje, cancelación, pago y calificación. | Acción del pasajero en la app o la web. | Validación, cambio de estado o comprobante. | App/Web · HTTPS |
| `F2` | **ConchoGo → Pasajero**<br>`Salida` | Confirmación, datos del conductor, tarifa y recibo. | Asignación, cierre o consulta del viaje. | Lectura o acuse en la interfaz. | App/Web + notificación |
| `F3` | **ConchoGo → Motoconchista**<br>`Salida` | Confirmación de registro y sesión, solicitudes, asignación y confirmación del pago en efectivo. | Viaje pendiente, asignado o finalizado con pago registrado. | Aceptación, rechazo o confirmación de cobro. | App/Web · HTTPS |
| `F4` | **Motoconchista → ConchoGo**<br>`Entrada` | Registro, inicio de sesión, disponibilidad, aceptación y estado del viaje. | Acción del conductor. | Actualización del estado y notificación al pasajero. | App/Web · HTTPS |
| `F5` | **Administrador → ConchoGo**<br>`Entrada` | Iniciar sesión administrativo, gestionar usuarios, supervisar y corregir registros de pago. | Acción administrativa o incidencia. | Validación, auditoría y confirmación. | Panel administrativo |
| `F6` | **ConchoGo → Administrador**<br>`Salida` | Reportes, transacciones y alertas. | Cierre de viaje, cambio de pago o consulta. | Tablero, exportación o acuse. | Panel administrativo |
| `F7` | **Patrocinador → ConchoGo**<br>`Entrada` | Convenios, publicidad y pagos del patrocinio. | Gestión comercial del aliado. | Validación y registro del acuerdo. | Portal de aliados |
| `F8` | **ConchoGo → Patrocinador**<br>`Salida` | Estado del acuerdo, vigencia y métricas. | Cambio de estado o consulta del aliado. | Reporte de exposición o acuse. | Portal de aliados |

> **Flujos lógicos, no endpoints:** F1 agrupa varias acciones del pasajero para mantener legible el nivel 0. La descomposición en procesos, validaciones y llamadas concretas aparece en el DFD nivel 1 y en los DFD nivel 2.

**04**

<a id="p4-5-frontera-del-sistema"></a>
### Frontera del sistema

Lo que está dentro se implementa; lo que está fuera se integra o se consume. La distinción evita confundir servicios técnicos con actores del negocio.

<a id="p4-6-dentro-de-la-frontera"></a>
#### Dentro de la frontera

- **Dominio de identidad:** registro, inicio de sesión, roles y perfiles.

- **Dominio del viaje:** solicitud, búsqueda, asignación, cancelación, ejecución y precio.

- **Dominio financiero:** pago en efectivo, registro del monto y estado, y corrección administrativa por incidencia.

- **Dominio de reputación y gobierno:** calificaciones, patrocinios, reportes y supervisión.

- **Datos:** las nueve tablas en 3FN y las vistas de verificación.

- **Aplicación:** front-end React, API REST y base de datos relacional.

<a id="p4-7-fuera-de-la-frontera"></a>
#### Fuera de la frontera

- Los cuatro actores externos: pasajero, motoconchista, administrador y patrocinador.

- Servicio de mapas y geolocalización: calcula rutas y distancias; ConchoGo consume el resultado.

- Pago en efectivo: ocurre fuera de la aplicación; ConchoGo solo registra monto y estado.

- Notificaciones push, correo y SMS: entregan mensajes; no son actores del negocio.

- Almacenamiento de imágenes o documentos: guarda comprobantes y piezas publicitarias.

Estos servicios se representan como integraciones técnicas detrás de la API, no como cajas del diagrama de contexto.

<a id="p4-8-trazabilidad-contexto-dfd"></a>
#### Trazabilidad contexto → DFD

| Interfase | Proceso agregado (nivel 1) | DFD nivel 2 | Datos principales |
| --- | --- | --- | --- |
| `F1` / `F2` | 1.0 Identidad y acceso · 2.0 Operación del viaje · 3.0 Pagos y finanzas · 4.0 Servicio y gobierno | 2A · 2B · 2C | Usuario, viaje, pago, calificación. |
| `F3` / `F4` | 1.0 Identidad y acceso · 2.0 Operación del viaje · 3.0 Pagos y finanzas | 2A · 2B · 2C | Usuario, motoconchista, viaje, pago en efectivo registrado. |
| `F5` / `F6` | 1.0 Identidad y acceso · 3.0 Pagos y finanzas · 4.0 Servicio y gobierno | 2A · 2C | Usuario administrador, pago, reportes. |
| `F7` / `F8` | 4.0 Servicio y gobierno | 2C | Patrocinador, acuerdo, métricas. |

**05**

<a id="p4-9-supuestos-y-verificacion"></a>
### Supuestos y verificación

Criterios para que el contexto sea interpretable y para que la frontera no se diluya en la implementación.

<a id="p4-10-supuestos"></a>
#### Supuestos

- Cada actor es una persona u organización, no un dispositivo ni un servicio.

- El diagrama de contexto agrega los veintiún acontecimientos; no muestra secuencia temporal.

- Las flechas representan flujos de datos, no llamadas de red ni dependencias de despliegue.

- La autenticación y la autorización ocurren dentro de la frontera; los actores solo aportan credenciales o tokens.

- El administrador es un rol de `usuario`; el patrocinador es una entidad independiente.

- Los servicios externos son integraciones técnicas y no se dibujan como actores para no confundir el negocio con la infraestructura.

<a id="p4-11-checklist-de-verificacion"></a>
#### Checklist de verificación

- Cuatro actores externos identificados y ninguno duplicado.

- Ocho interfaces F1–F8 con origen, destino, datos y respuesta.

- Todos los flujos cruzan la frontera en una sola dirección lógica; los pares solicitud/respuesta se separan en dos flujos.

- Cada interfase se traza a un proceso de nivel 1 y a un DFD de nivel 2.

- Los servicios técnicos quedan fuera de las cajas de actor.

- El diagrama no incluye almacenes: eso pertenece al nivel 1.

> **Límite deliberado:** el contexto no modela el chat, el rastreo GPS en tiempo real ni la facturación fiscal. Si se incorporan, deben aparecer como nuevos flujos o como servicios externos, no como procesos internos ocultos.

---

<a id="parte-5"></a>
## Parte 5 · Diagramas de flujo de datos

**Archivo de origen:** `dfd.html`  
**Descripción:** DFD de ConchoGo: nivel 1 por dominios y descomposiciones nivel 2 para identidad, ciclo del viaje, pagos, reputación y gobierno, con inventario de procesos, almacenes y flujos.

**Documento 03 · Transformación**

<a id="p5-1-diagramas-de-flujo-de-datos"></a>
## Diagramas de flujo de datos

Una vista por dominios y tres descomposiciones de nivel 2. Los doce procesos P01–P12
transforman entradas en salidas concretas y leen o escriben en almacenes identificables.
El recorrido cubre identidad, ciclo del viaje, pagos, reputación y gobierno.

**Nivel 1 + 3 × nivel 2**

**P01–P12**

**D1–D6 + DR**

**01**

<a id="p5-2-dfd-nivel-1-vista-por-dominios"></a>
### DFD nivel 1 · Vista por dominios

Cuatro procesos agregados, almacenes D1–D6 y los flujos que conectan actores, procesos y datos. En este nivel, D5 y D6 se muestran juntos como D5–D6. Es la primera descomposición del contexto.

<details>
<summary>Figura vectorial: <strong>dfd-nivel-1</strong> (SVG)</summary>

<svg viewBox="60 70 1630 700" width="1700" height="835" role="img" aria-label="DFD nivel 1 de ConchoGo con cuatro dominios, actores y almacenes de datos" xmlns="http://www.w3.org/2000/svg">
    <rect x="60" y="70" width="1630" height="700" fill="#ffffff"></rect>
    <defs>
    <marker id="md-5-dfd-nivel-1-dfd1-ar-ink" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#0f172a"></path>
    </marker>
    <marker id="md-5-dfd-nivel-1-dfd1-ar-ink-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#0f172a"></path>
    </marker><marker id="md-5-dfd-nivel-1-dfd1-ar-indigo" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#4338ca"></path>
    </marker>
    <marker id="md-5-dfd-nivel-1-dfd1-ar-indigo-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#4338ca"></path>
    </marker><marker id="md-5-dfd-nivel-1-dfd1-ar-teal" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#0f766e"></path>
    </marker>
    <marker id="md-5-dfd-nivel-1-dfd1-ar-teal-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#0f766e"></path>
    </marker><marker id="md-5-dfd-nivel-1-dfd1-ar-amber" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#b45309"></path>
    </marker>
    <marker id="md-5-dfd-nivel-1-dfd1-ar-amber-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#b45309"></path>
    </marker><marker id="md-5-dfd-nivel-1-dfd1-ar-rose" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#be123c"></path>
    </marker>
    <marker id="md-5-dfd-nivel-1-dfd1-ar-rose-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#be123c"></path>
    </marker><marker id="md-5-dfd-nivel-1-dfd1-ar-slate" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569"></path>
    </marker>
    <marker id="md-5-dfd-nivel-1-dfd1-ar-slate-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#475569"></path>
    </marker><marker id="md-5-dfd-nivel-1-dfd1-ar-blue" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#1d4ed8"></path>
    </marker>
    <marker id="md-5-dfd-nivel-1-dfd1-ar-blue-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#1d4ed8"></path>
    </marker><marker id="md-5-dfd-nivel-1-dfd1-ar-green" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#15803d"></path>
    </marker>
    <marker id="md-5-dfd-nivel-1-dfd1-ar-green-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#15803d"></path>
    </marker><marker id="md-5-dfd-nivel-1-dfd1-ar-violet" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#6d28d9"></path>
    </marker>
    <marker id="md-5-dfd-nivel-1-dfd1-ar-violet-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#6d28d9"></path>
    </marker><marker id="md-5-dfd-nivel-1-dfd1-ar-white" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#ffffff"></path>
    </marker>
    <marker id="md-5-dfd-nivel-1-dfd1-ar-white-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#ffffff"></path>
    </marker>
    <filter id="md-5-dfd-nivel-1-dfd1-soft" x="-20%" y="-20%" width="140%" height="150%">
      <feDropShadow dx="0" dy="2" stdDeviation="2.6" flood-color="#0f172a" flood-opacity=".10"></feDropShadow>
    </filter>
    <filter id="md-5-dfd-nivel-1-dfd1-soft-lg" x="-20%" y="-20%" width="140%" height="160%">
      <feDropShadow dx="0" dy="6" stdDeviation="9" flood-color="#0f172a" flood-opacity=".16"></feDropShadow>
    </filter>
    <style>
      text{font-family:'Segoe UI',Inter,-apple-system,'Helvetica Neue',Arial,sans-serif;}
      .mono{font-family:'Cascadia Mono',Consolas,'Courier New',monospace;}
      .halo{paint-order:stroke;stroke-linejoin:round;}
    </style>
  </defs>
    
    <!-- Actores -->
    <g filter="url(#md-5-dfd-nivel-1-dfd1-soft)">
    <rect x="250" y="100" width="200" height="90" rx="11" fill="#ffffff" stroke="#4338ca" stroke-width="1.25"></rect>
    <circle cx="280" cy="145" r="19" fill="#eef2ff"></circle>
    <g transform="translate(268 133) scale(1)" fill="none" stroke="#4338ca" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7.6" r="3.3"></circle><path d="M5.4 20c.8-4.1 3.1-6.1 6.6-6.1s5.8 2 6.6 6.1"></path></g>
    <text x="308" y="137.4" style="font-size:24.7px;font-weight:750;fill:#0f172a">Pasajero</text>
    <text x="308" y="175.6" style="font-size:15.58px;font-weight:700;fill:#4338ca;letter-spacing:0.8">DEMANDA</text>
    
    
  </g>
    <g filter="url(#md-5-dfd-nivel-1-dfd1-soft)">
    <rect x="700" y="100" width="200" height="90" rx="11" fill="#ffffff" stroke="#0f766e" stroke-width="1.25"></rect>
    <circle cx="730" cy="145" r="19" fill="#ecfdf5"></circle>
    <g transform="translate(718 133) scale(1)" fill="none" stroke="#0f766e" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="5.4" cy="17" r="2.7"></circle><circle cx="18.6" cy="17" r="2.7"></circle><path d="M8.1 17h4.7l2.4-5.2h3.4M11 17l-1.4-4.2H6.9m7.2 0-2-3.2H9.5"></path></g>
    <text x="758" y="137.4" style="font-size:24.7px;font-weight:750;fill:#0f172a">Motoconchista</text>
    <text x="758" y="175.6" style="font-size:15.58px;font-weight:700;fill:#0f766e;letter-spacing:0.8">OFERTA</text>
    
    
  </g>
    <g filter="url(#md-5-dfd-nivel-1-dfd1-soft)">
    <rect x="1030" y="100" width="200" height="90" rx="11" fill="#ffffff" stroke="#b45309" stroke-width="1.25"></rect>
    <circle cx="1060" cy="145" r="19" fill="#fffbeb"></circle>
    <g transform="translate(1048 133) scale(1)" fill="none" stroke="#b45309" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.4 19 6v5.3c0 4.2-2.9 7.5-7 9.2-4.1-1.7-7-5-7-9.2V6z"></path><path d="m9 12 2.1 2.1L15.2 10"></path></g>
    <text x="1088" y="137.4" style="font-size:24.7px;font-weight:750;fill:#0f172a">Administrador</text>
    <text x="1088" y="175.6" style="font-size:15.58px;font-weight:700;fill:#b45309;letter-spacing:0.8">CONTROL</text>
    
    
  </g>
    <g filter="url(#md-5-dfd-nivel-1-dfd1-soft)">
    <rect x="1380" y="100" width="200" height="90" rx="11" fill="#ffffff" stroke="#be123c" stroke-width="1.25"></rect>
    <circle cx="1410" cy="145" r="19" fill="#fff1f2"></circle>
    <g transform="translate(1398 133) scale(1)" fill="none" stroke="#be123c" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V6.2h8.6V20M12.6 10H20v10M3 20h18M7 9.3h2.6M7 13h2.6M7 16.6h2.6M16 13h1.2M16 16.6h1.2"></path></g>
    <text x="1438" y="137.4" style="font-size:24.7px;font-weight:750;fill:#0f172a">Patrocinador</text>
    <text x="1438" y="175.6" style="font-size:15.58px;font-weight:700;fill:#be123c;letter-spacing:0.8">ALIADO</text>
    
    
  </g>

    <!-- Procesos agregados -->
    <g filter="url(#md-5-dfd-nivel-1-dfd1-soft)">
    <rect x="80" y="330" width="300" height="110" rx="10" fill="#ffffff" stroke="#4338ca" stroke-width="1.45"></rect>
    <path d="M 80 340 Q 80 330 90 330 L 370 330 Q 380 330 380 340 L 380 356 L 80 356 Z" fill="#eef2ff"></path>
    <line x1="80" y1="356" x2="380" y2="356" stroke="#4338ca" stroke-opacity=".28" stroke-width="1"></line>
    <text x="93" y="350" class="mono" style="font-size:15.77px;font-weight:750;fill:#4338ca;letter-spacing:0.9">1.0  ·  PROCESO</text>
    <text x="93" y="382" style="font-size:25.84px;font-weight:750;fill:#0f172a;letter-spacing:-0.1">Identidad y acceso</text>
    <text x="93" y="410" style="font-size:17.86px;font-weight:500;fill:#64748b">P01 registro · P02 sesión</text>
  </g>
    <g filter="url(#md-5-dfd-nivel-1-dfd1-soft)">
    <rect x="480" y="330" width="300" height="110" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.45"></rect>
    <path d="M 480 340 Q 480 330 490 330 L 770 330 Q 780 330 780 340 L 780 356 L 480 356 Z" fill="#ecfdf5"></path>
    <line x1="480" y1="356" x2="780" y2="356" stroke="#0f766e" stroke-opacity=".28" stroke-width="1"></line>
    <text x="493" y="350" class="mono" style="font-size:15.77px;font-weight:750;fill:#0f766e;letter-spacing:0.9">2.0  ·  PROCESO</text>
    <text x="493" y="382" style="font-size:25.84px;font-weight:750;fill:#0f172a;letter-spacing:-0.1">Operación del viaje</text>
    <text x="493" y="410" style="font-size:17.86px;font-weight:500;fill:#64748b">P03–P08 solicitud → ejecución</text>
  </g>
    <g filter="url(#md-5-dfd-nivel-1-dfd1-soft)">
    <rect x="880" y="330" width="300" height="110" rx="10" fill="#ffffff" stroke="#b45309" stroke-width="1.45"></rect>
    <path d="M 880 340 Q 880 330 890 330 L 1170 330 Q 1180 330 1180 340 L 1180 356 L 880 356 Z" fill="#fffbeb"></path>
    <line x1="880" y1="356" x2="1180" y2="356" stroke="#b45309" stroke-opacity=".28" stroke-width="1"></line>
    <text x="893" y="350" class="mono" style="font-size:15.77px;font-weight:750;fill:#b45309;letter-spacing:0.9">3.0  ·  PROCESO</text>
    <text x="893" y="382" style="font-size:25.84px;font-weight:750;fill:#0f172a;letter-spacing:-0.1">Pagos y finanzas</text>
    <text x="893" y="410" style="font-size:17.86px;font-weight:500;fill:#64748b">P09 registrar pagos</text>
  </g>
    <g filter="url(#md-5-dfd-nivel-1-dfd1-soft)">
    <rect x="1280" y="330" width="300" height="110" rx="10" fill="#ffffff" stroke="#be123c" stroke-width="1.45"></rect>
    <path d="M 1280 340 Q 1280 330 1290 330 L 1570 330 Q 1580 330 1580 340 L 1580 356 L 1280 356 Z" fill="#fff1f2"></path>
    <line x1="1280" y1="356" x2="1580" y2="356" stroke="#be123c" stroke-opacity=".28" stroke-width="1"></line>
    <text x="1293" y="350" class="mono" style="font-size:15.77px;font-weight:750;fill:#be123c;letter-spacing:0.9">4.0  ·  PROCESO</text>
    <text x="1293" y="382" style="font-size:25.84px;font-weight:750;fill:#0f172a;letter-spacing:-0.1">Servicio y gobierno</text>
    <text x="1293" y="410" style="font-size:17.86px;font-weight:500;fill:#64748b">P10–P12 calificar · controlar</text>
  </g>

    <!-- Flujos Pasajero -->
    <path d="M 300 190 L 300 213 Q 300 225 288 225 L 282 225 Q 270 225 270 237 L 270 330" fill="none" stroke="#4338ca" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-start="url(#md-5-dfd-nivel-1-dfd1-ar-indigo-start)" marker-end="url(#md-5-dfd-nivel-1-dfd1-ar-indigo)" opacity="1"></path>
    <g>
    <circle cx="270" cy="305" r="19" fill="#4338ca"></circle>
    <text x="270" y="311.84" class="mono" style="font-size:17.86px;font-weight:750;fill:#ffffff;text-anchor:middle">F1</text>
  </g>
    <text x="282" y="250" style="font-size:15.96px;font-weight:650;fill:#4338ca" class="halo" stroke="#ffffff" stroke-width="8.55">registro /</text><text x="282" y="275.65" style="font-size:15.96px;font-weight:650;fill:#4338ca" class="halo" stroke="#ffffff" stroke-width="8.55">sesión</text>

    <path d="M 350 190 L 350 243 Q 350 255 362 255 L 538 255 Q 550 255 550 267 L 550 330" fill="none" stroke="#4338ca" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-start="url(#md-5-dfd-nivel-1-dfd1-ar-indigo-start)" marker-end="url(#md-5-dfd-nivel-1-dfd1-ar-indigo)" opacity="1"></path>
    <g>
    <circle cx="550" cy="292" r="19" fill="#4338ca"></circle>
    <text x="550" y="298.84" class="mono" style="font-size:17.86px;font-weight:750;fill:#ffffff;text-anchor:middle">F2</text>
  </g>
    <text x="540" y="216" style="font-size:17.48px;font-weight:650;fill:#4338ca;text-anchor:end">solicitud</text>

    <path d="M 350 100 L 350 95 Q 350 90 355 90 L 928 90 Q 940 90 940 102 L 940 330" fill="none" stroke="#4338ca" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-start="url(#md-5-dfd-nivel-1-dfd1-ar-indigo-start)" marker-end="url(#md-5-dfd-nivel-1-dfd1-ar-indigo)" opacity="1"></path>
    <g>
    <circle cx="940" cy="312" r="19" fill="#4338ca"></circle>
    <text x="940" y="318.84" class="mono" style="font-size:17.86px;font-weight:750;fill:#ffffff;text-anchor:middle">F3</text>
  </g>
    <text x="900" y="290" style="font-size:17.48px;font-weight:650;fill:#4338ca">pago / comprobante</text>

    <!-- Flujos Motoconchista -->
    <path d="M 740 190 L 740 203 Q 740 215 728 215 L 352 215 Q 340 215 340 227 L 340 330" fill="none" stroke="#0f766e" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-start="url(#md-5-dfd-nivel-1-dfd1-ar-teal-start)" marker-end="url(#md-5-dfd-nivel-1-dfd1-ar-teal)" opacity="1"></path>
    <g>
    <circle cx="340" cy="275" r="19" fill="#0f766e"></circle>
    <text x="340" y="281.84" class="mono" style="font-size:17.86px;font-weight:750;fill:#ffffff;text-anchor:middle">F4</text>
  </g>
    <text x="590" y="208" style="font-size:17.48px;font-weight:650;fill:#0f766e">registro / sesión</text>

    <path d="M 820 190 L 820 238 Q 820 250 808 250 L 772 250 Q 760 250 760 262 L 760 330" fill="none" stroke="#0f766e" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-start="url(#md-5-dfd-nivel-1-dfd1-ar-teal-start)" marker-end="url(#md-5-dfd-nivel-1-dfd1-ar-teal)" opacity="1"></path>
    <g>
    <circle cx="760" cy="305" r="19" fill="#0f766e"></circle>
    <text x="760" y="311.84" class="mono" style="font-size:17.86px;font-weight:750;fill:#ffffff;text-anchor:middle">F5</text>
  </g>
    <text x="830" y="243" style="font-size:17.48px;font-weight:650;fill:#0f766e;text-anchor:end">oferta / estado</text>

    <path d="M 880 360 L 870 360 Q 860 360 860 350 L 860 190" fill="none" stroke="#0f766e" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#md-5-dfd-nivel-1-dfd1-ar-teal)" opacity="1"></path>
    <g>
    <circle cx="860" cy="280" r="19" fill="#0f766e"></circle>
    <text x="860" y="286.84" class="mono" style="font-size:17.86px;font-weight:750;fill:#ffffff;text-anchor:middle">F6</text>
  </g>
    <text x="800" y="280" style="font-size:17.48px;font-weight:650;fill:#0f766e;text-anchor:end">liquidación</text>

    <!-- Flujos Administrador -->
    <path d="M 1130 190 L 1130 330" fill="none" stroke="#b45309" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-start="url(#md-5-dfd-nivel-1-dfd1-ar-amber-start)" marker-end="url(#md-5-dfd-nivel-1-dfd1-ar-amber)" opacity="1"></path>
    <g>
    <circle cx="1130" cy="285" r="19" fill="#b45309"></circle>
    <text x="1130" y="291.84" class="mono" style="font-size:17.86px;font-weight:750;fill:#ffffff;text-anchor:middle">F7</text>
  </g>
    <text x="1118" y="250" style="font-size:17.48px;font-weight:650;fill:#b45309;text-anchor:end">autorización / reporte</text>

    <path d="M 1130 190 L 1130 243 Q 1130 255 1142 255 L 1338 255 Q 1350 255 1350 267 L 1350 330" fill="none" stroke="#b45309" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-start="url(#md-5-dfd-nivel-1-dfd1-ar-amber-start)" marker-end="url(#md-5-dfd-nivel-1-dfd1-ar-amber)" opacity="1"></path>
    <g>
    <circle cx="1350" cy="292" r="19" fill="#b45309"></circle>
    <text x="1350" y="298.84" class="mono" style="font-size:17.86px;font-weight:750;fill:#ffffff;text-anchor:middle">F8</text>
  </g>
    <text x="1140" y="220" style="font-size:17.48px;font-weight:650;fill:#b45309;text-anchor:end">gestión / reportes</text>

    <!-- Flujo Patrocinador -->
    <path d="M 1480 190 L 1480 330" fill="none" stroke="#be123c" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-start="url(#md-5-dfd-nivel-1-dfd1-ar-rose-start)" marker-end="url(#md-5-dfd-nivel-1-dfd1-ar-rose)" opacity="1"></path>
    <g>
    <circle cx="1480" cy="300" r="19" fill="#be123c"></circle>
    <text x="1480" y="306.84" class="mono" style="font-size:17.86px;font-weight:750;fill:#ffffff;text-anchor:middle">F9</text>
  </g>
    <text x="1492" y="250" style="font-size:17.48px;font-weight:650;fill:#be123c">convenios / métricas</text>

    <!-- Flujos entre procesos -->
    <path d="M 380 390 L 480 390" fill="none" stroke="#475569" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" marker-start="url(#md-5-dfd-nivel-1-dfd1-ar-slate-start)" marker-end="url(#md-5-dfd-nivel-1-dfd1-ar-slate)" opacity="1"></path>
    <g>
    <circle cx="430" cy="406" r="19" fill="#475569"></circle>
    <text x="430" y="412.84" class="mono" style="font-size:17.86px;font-weight:750;fill:#ffffff;text-anchor:middle">F10</text>
  </g>
    <text x="430" y="382" style="font-size:16.72px;font-weight:650;fill:#475569;text-anchor:middle">identidad y rol</text>

    <path d="M 780 390 L 880 390" fill="none" stroke="#475569" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" marker-start="url(#md-5-dfd-nivel-1-dfd1-ar-slate-start)" marker-end="url(#md-5-dfd-nivel-1-dfd1-ar-slate)" opacity="1"></path>
    <g>
    <circle cx="830" cy="406" r="19" fill="#475569"></circle>
    <text x="830" y="412.84" class="mono" style="font-size:17.86px;font-weight:750;fill:#ffffff;text-anchor:middle">F11</text>
  </g>
    <text x="830" y="382" style="font-size:16.72px;font-weight:650;fill:#475569;text-anchor:middle">viaje + tarifa</text>

    <path d="M 1180 390 L 1280 390" fill="none" stroke="#475569" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" marker-start="url(#md-5-dfd-nivel-1-dfd1-ar-slate-start)" marker-end="url(#md-5-dfd-nivel-1-dfd1-ar-slate)" opacity="1"></path>
    <g>
    <circle cx="1200" cy="406" r="19" fill="#475569"></circle>
    <text x="1200" y="412.84" class="mono" style="font-size:17.86px;font-weight:750;fill:#ffffff;text-anchor:middle">F12</text>
  </g>
    <text x="1150" y="322" style="font-size:16.72px;font-weight:650;fill:#475569;text-anchor:middle">transacciones</text>

    <path d="M 630 440 L 630 548 Q 630 560 642 560 L 1418 560 Q 1430 560 1430 548 L 1430 440" fill="none" stroke="#be123c" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#md-5-dfd-nivel-1-dfd1-ar-rose)" opacity="1"></path>
    <g>
    <circle cx="1030" cy="605" r="19" fill="#be123c"></circle>
    <text x="1030" y="611.84" class="mono" style="font-size:17.86px;font-weight:750;fill:#ffffff;text-anchor:middle">F13</text>
  </g>
    <text x="1055" y="545" style="font-size:16.72px;font-weight:650;fill:#be123c">viaje finalizado para calificar</text>

    <path d="M 1130 100 L 1130 90 Q 1130 80 1120 80 L 222 80 Q 210 80 210 92 L 210 330" fill="none" stroke="#b45309" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-start="url(#md-5-dfd-nivel-1-dfd1-ar-amber-start)" marker-end="url(#md-5-dfd-nivel-1-dfd1-ar-amber)" opacity="1"></path>
    <g>
    <circle cx="210" cy="245" r="19" fill="#b45309"></circle>
    <text x="210" y="251.84" class="mono" style="font-size:17.86px;font-weight:750;fill:#ffffff;text-anchor:middle">F14</text>
  </g>
    <text x="178" y="240" style="font-size:17.48px;font-weight:650;fill:#b45309;text-anchor:end">sesión / rol</text>

    <!-- Almacenes -->
    <g filter="url(#md-5-dfd-nivel-1-dfd1-soft)">
    <rect x="80" y="680" width="300" height="68" rx="7" fill="#ffffff" stroke="#4338ca" stroke-width="1.3"></rect>
    <path d="M 80 687 Q 80 680 87 680 L 126 680 L 126 748 L 87 748 Q 80 748 80 741 Z" fill="#eef2ff"></path>
    <line x1="126" y1="680" x2="126" y2="748" stroke="#4338ca" stroke-opacity=".3"></line>
    <text x="103" y="714" class="mono" style="font-size:20.9px;font-weight:750;fill:#4338ca;text-anchor:middle">D1</text>
    <text x="138" y="712" style="font-size:22.04px;font-weight:750;fill:#0f172a">USUARIO</text>
    <text x="138" y="738" style="font-size:16.72px;font-weight:500;fill:#64748b">credenciales y rol</text>
  </g>
    <g filter="url(#md-5-dfd-nivel-1-dfd1-soft)">
    <rect x="480" y="680" width="300" height="68" rx="7" fill="#ffffff" stroke="#0f766e" stroke-width="1.3"></rect>
    <path d="M 480 687 Q 480 680 487 680 L 526 680 L 526 748 L 487 748 Q 480 748 480 741 Z" fill="#ecfdf5"></path>
    <line x1="526" y1="680" x2="526" y2="748" stroke="#0f766e" stroke-opacity=".3"></line>
    <text x="503" y="714" class="mono" style="font-size:20.9px;font-weight:750;fill:#0f766e;text-anchor:middle">D2</text>
    <text x="538" y="712" style="font-size:22.04px;font-weight:750;fill:#0f172a">VIAJE</text>
    <text x="538" y="738" style="font-size:16.72px;font-weight:500;fill:#64748b">solicitudes y estado</text>
  </g>
    <g filter="url(#md-5-dfd-nivel-1-dfd1-soft)">
    <rect x="880" y="680" width="300" height="68" rx="7" fill="#ffffff" stroke="#b45309" stroke-width="1.3"></rect>
    <path d="M 880 687 Q 880 680 887 680 L 926 680 L 926 748 L 887 748 Q 880 748 880 741 Z" fill="#fffbeb"></path>
    <line x1="926" y1="680" x2="926" y2="748" stroke="#b45309" stroke-opacity=".3"></line>
    <text x="903" y="714" class="mono" style="font-size:20.9px;font-weight:750;fill:#b45309;text-anchor:middle">D3</text>
    <text x="938" y="712" style="font-size:22.04px;font-weight:750;fill:#0f172a">PAGO</text>
    <text x="938" y="738" style="font-size:16.72px;font-weight:500;fill:#64748b">cobros y reversos</text>
  </g>
    <g filter="url(#md-5-dfd-nivel-1-dfd1-soft)">
    <rect x="1240" y="680" width="220" height="68" rx="7" fill="#ffffff" stroke="#1d4ed8" stroke-width="1.3"></rect>
    <path d="M 1240 687 Q 1240 680 1247 680 L 1286 680 L 1286 748 L 1247 748 Q 1240 748 1240 741 Z" fill="#eff6ff"></path>
    <line x1="1286" y1="680" x2="1286" y2="748" stroke="#1d4ed8" stroke-opacity=".3"></line>
    <text x="1263" y="714" class="mono" style="font-size:20.9px;font-weight:750;fill:#1d4ed8;text-anchor:middle">D4</text>
    <text x="1298" y="712" style="font-size:22.04px;font-weight:750;fill:#0f172a">CALIFICACION</text>
    <text x="1298" y="738" style="font-size:16.72px;font-weight:500;fill:#64748b">reputación</text>
  </g>
    <g filter="url(#md-5-dfd-nivel-1-dfd1-soft)">
    <rect x="1480" y="680" width="190" height="68" rx="7" fill="#ffffff" stroke="#be123c" stroke-width="1.3"></rect>
    <path d="M 1480 687 Q 1480 680 1487 680 L 1526 680 L 1526 748 L 1487 748 Q 1480 748 1480 741 Z" fill="#fff1f2"></path>
    <line x1="1526" y1="680" x2="1526" y2="748" stroke="#be123c" stroke-opacity=".3"></line>
    <text x="1503" y="714" class="mono" style="font-size:20.9px;font-weight:750;fill:#be123c;text-anchor:middle">D5–D6</text>
    <text x="1538" y="712" style="font-size:22.04px;font-weight:750;fill:#0f172a">PATROCINIO</text>
    <text x="1538" y="738" style="font-size:16.72px;font-weight:500;fill:#64748b">acuerdos</text>
  </g>

    <!-- Accesos a almacenes -->
    <path d="M 230 440 L 230 680" fill="none" stroke="#4338ca" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" marker-start="url(#md-5-dfd-nivel-1-dfd1-ar-indigo-start)" marker-end="url(#md-5-dfd-nivel-1-dfd1-ar-indigo)" opacity="1"></path>
    <text x="240" y="570" style="font-size:16.72px;font-weight:650;fill:#4338ca">usuarios</text>

    <path d="M 630 440 L 630 680" fill="none" stroke="#0f766e" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" marker-start="url(#md-5-dfd-nivel-1-dfd1-ar-teal-start)" marker-end="url(#md-5-dfd-nivel-1-dfd1-ar-teal)" opacity="1"></path>
    <text x="640" y="570" style="font-size:16.72px;font-weight:650;fill:#0f766e">viajes</text>

    <path d="M 1030 440 L 1030 680" fill="none" stroke="#b45309" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" marker-start="url(#md-5-dfd-nivel-1-dfd1-ar-amber-start)" marker-end="url(#md-5-dfd-nivel-1-dfd1-ar-amber)" opacity="1"></path>
    <text x="1040" y="570" style="font-size:16.72px;font-weight:650;fill:#b45309">pagos</text>

    <path d="M 1380 440 L 1380 680" fill="none" stroke="#1d4ed8" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" marker-start="url(#md-5-dfd-nivel-1-dfd1-ar-blue-start)" marker-end="url(#md-5-dfd-nivel-1-dfd1-ar-blue)" opacity="1"></path>
    <text x="1390" y="570" style="font-size:16.72px;font-weight:650;fill:#1d4ed8">calificaciones</text>

    <path d="M 1450 440 L 1450 598 Q 1450 610 1462 610 L 1558 610 Q 1570 610 1570 622 L 1570 680" fill="none" stroke="#be123c" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" marker-start="url(#md-5-dfd-nivel-1-dfd1-ar-rose-start)" marker-end="url(#md-5-dfd-nivel-1-dfd1-ar-rose)" opacity="1"></path>
    <text x="1575" y="652" style="font-size:16.72px;font-weight:650;fill:#be123c">patrocinios</text>
  
  </svg>

</details>

**Figura 1** · DFD nivel 1

**Figura.** FIG. 1
**Nivel 1.** 1.0 Identidad, 2.0 Operación del viaje, 3.0 Pagos y finanzas, 4.0 Servicio y gobierno. Los flujos externos se derivan de las interfaces del contexto; los internos se numeran F10–F13 y el acceso administrativo se identifica como F14.

<a id="p5-3-1-0-identidad"></a>
#### 1.0 Identidad

Registro, inicio de sesión, roles y perfiles. Alimenta de identidad al resto de dominios.

<a id="p5-4-2-0-viaje"></a>
#### 2.0 Viaje

Solicitud, búsqueda, asignación, cancelación, ejecución y precio. Es el eje operativo.

<a id="p5-5-3-0-pagos"></a>
#### 3.0 Pagos

Pago en efectivo, registro del monto y estado, y corrección por incidencia.

<a id="p5-6-4-0-servicio-y-gobierno"></a>
#### 4.0 Servicio y gobierno

Calificación, patrocinio, administración y reportes. Cierra el ciclo y audita.

> **Los flujos internos no son decorativos:** F10 transporta la identidad y el rol; F11 lleva el viaje y su tarifa hacia pagos; F12 entrega las transacciones a gobierno; F13 habilita la calificación cuando el viaje termina.

**02**

<a id="p5-7-inventario-de-procesos-p01-p12"></a>
### Inventario de procesos P01–P12

Cada proceso tiene entradas, salidas, almacén y acontecimientos asociados. La numeración coincide con la trazabilidad del dossier.

| ID | Proceso | Dominio | Entradas | Salidas | Almacén | Acontecimientos |
| --- | --- | --- | --- | --- | --- | --- |
| `P01` | **Registrar cuentas** | Identidad | Datos personales, credenciales y rol elegido. | Usuario y perfil de rol creados. | D1 | 01–02 |
| `P02` | **Iniciar sesión** | Identidad | Correo y contraseña. | Sesión autenticada con rol y permisos. | D1 | 03 |
| `P03` | **Solicitar viaje** | Viaje | Origen, destino y pasajero autenticado. | Viaje en estado `solicitado` y paso a `buscando`. | D2 | 04–05 |
| `P04` | **Buscar conductores** | Viaje | Viaje pendiente y disponibilidad de conductores. | Lista de candidatos compatibles. | D1, D2 | 06 |
| `P05` | **Asignar conductor** | Viaje | Candidatos y respuesta del conductor. | Viaje asignado, ETA y notificación al pasajero. | D1, D2 | 07–09, 11 |
| `P06` | **Cancelar solicitud** | Viaje | Solicitud de cancelación del pasajero o del conductor. | Viaje en `cancelado` y liberación del conductor. | D2 | 10 |
| `P07` | **Gestionar viaje** | Viaje | Eventos del conductor: en camino, inicio y fin. | Estado actualizado y datos para el pasajero. | D2 | 11–14 |
| `P08` | **Calcular precio** | Viaje | Distancia, tiempo y tarifa base. | Tarifa final y recibo del servicio. | D2 | 15 |
| `P09` | **Registrar pagos** | Pagos | Pago en efectivo, confirmación del conductor o incidencia. | Pago registrado, corregido o anulado. | D3 | 16–18 |
| `P10` | **Calificar servicio** | Gobierno | Puntuación, comentario y viaje finalizado. | Calificación registrada y reputación actualizada. | D2, D4 | 19 |
| `P11` | **Gestionar patrocinio** | Gobierno | Convenio, publicidad y pago del aliado. | Acuerdo registrado, estado y métricas. | D5, D6 | 20 |
| `P12` | **Controlar perfiles** | Gobierno | Gestión de usuarios, consultas y solicitudes de reporte. | Usuarios actualizados, reportes y alertas. | D1–D6, DR | 21 |

**03**

<a id="p5-8-dfd-nivel-2a-identidad-y-acceso"></a>
### DFD nivel 2A · Identidad y acceso

Descomposición de P01 y P02. El almacén D1 concentra credenciales, rol y perfiles; la sesión resultante habilita el resto de procesos.

<details>
<summary>Figura vectorial: <strong>dfd-nivel-2a</strong> (SVG)</summary>

<svg viewBox="40 85 1060 390" width="1200" height="545" role="img" aria-label="DFD nivel 2A de ConchoGo: registrar cuentas e iniciar sesión" xmlns="http://www.w3.org/2000/svg">
    <rect x="40" y="85" width="1060" height="390" fill="#ffffff"></rect>
    <defs>
    <marker id="md-5-dfd-nivel-2a-dfd2a-ar-ink" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#0f172a"></path>
    </marker>
    <marker id="md-5-dfd-nivel-2a-dfd2a-ar-ink-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#0f172a"></path>
    </marker><marker id="md-5-dfd-nivel-2a-dfd2a-ar-indigo" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#4338ca"></path>
    </marker>
    <marker id="md-5-dfd-nivel-2a-dfd2a-ar-indigo-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#4338ca"></path>
    </marker><marker id="md-5-dfd-nivel-2a-dfd2a-ar-teal" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#0f766e"></path>
    </marker>
    <marker id="md-5-dfd-nivel-2a-dfd2a-ar-teal-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#0f766e"></path>
    </marker><marker id="md-5-dfd-nivel-2a-dfd2a-ar-amber" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#b45309"></path>
    </marker>
    <marker id="md-5-dfd-nivel-2a-dfd2a-ar-amber-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#b45309"></path>
    </marker><marker id="md-5-dfd-nivel-2a-dfd2a-ar-rose" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#be123c"></path>
    </marker>
    <marker id="md-5-dfd-nivel-2a-dfd2a-ar-rose-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#be123c"></path>
    </marker><marker id="md-5-dfd-nivel-2a-dfd2a-ar-slate" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569"></path>
    </marker>
    <marker id="md-5-dfd-nivel-2a-dfd2a-ar-slate-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#475569"></path>
    </marker><marker id="md-5-dfd-nivel-2a-dfd2a-ar-blue" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#1d4ed8"></path>
    </marker>
    <marker id="md-5-dfd-nivel-2a-dfd2a-ar-blue-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#1d4ed8"></path>
    </marker><marker id="md-5-dfd-nivel-2a-dfd2a-ar-green" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#15803d"></path>
    </marker>
    <marker id="md-5-dfd-nivel-2a-dfd2a-ar-green-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#15803d"></path>
    </marker><marker id="md-5-dfd-nivel-2a-dfd2a-ar-violet" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#6d28d9"></path>
    </marker>
    <marker id="md-5-dfd-nivel-2a-dfd2a-ar-violet-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#6d28d9"></path>
    </marker><marker id="md-5-dfd-nivel-2a-dfd2a-ar-white" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#ffffff"></path>
    </marker>
    <marker id="md-5-dfd-nivel-2a-dfd2a-ar-white-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#ffffff"></path>
    </marker>
    <filter id="md-5-dfd-nivel-2a-dfd2a-soft" x="-20%" y="-20%" width="140%" height="150%">
      <feDropShadow dx="0" dy="2" stdDeviation="2.6" flood-color="#0f172a" flood-opacity=".10"></feDropShadow>
    </filter>
    <filter id="md-5-dfd-nivel-2a-dfd2a-soft-lg" x="-20%" y="-20%" width="140%" height="160%">
      <feDropShadow dx="0" dy="6" stdDeviation="9" flood-color="#0f172a" flood-opacity=".16"></feDropShadow>
    </filter>
    <style>
      text{font-family:'Segoe UI',Inter,-apple-system,'Helvetica Neue',Arial,sans-serif;}
      .mono{font-family:'Cascadia Mono',Consolas,'Courier New',monospace;}
      .halo{paint-order:stroke;stroke-linejoin:round;}
    </style>
  </defs>
    
    <g filter="url(#md-5-dfd-nivel-2a-dfd2a-soft)">
    <rect x="60" y="100" width="190" height="85" rx="11" fill="#ffffff" stroke="#4338ca" stroke-width="1.25"></rect>
    <circle cx="90" cy="142.5" r="19" fill="#eef2ff"></circle>
    <g transform="translate(78 130.5) scale(1)" fill="none" stroke="#4338ca" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7.6" r="3.3"></circle><path d="M5.4 20c.8-4.1 3.1-6.1 6.6-6.1s5.8 2 6.6 6.1"></path></g>
    <text x="118" y="137.5" style="font-size:16.25px;font-weight:750;fill:#0f172a">Pasajero</text>
    <text x="118" y="166.25" style="font-size:10.25px;font-weight:700;fill:#4338ca;letter-spacing:0.8">ROL · PASAJERO</text>
    
    
  </g>
    <g filter="url(#md-5-dfd-nivel-2a-dfd2a-soft)">
    <rect x="60" y="235" width="190" height="85" rx="11" fill="#ffffff" stroke="#0f766e" stroke-width="1.25"></rect>
    <circle cx="90" cy="277.5" r="19" fill="#ecfdf5"></circle>
    <g transform="translate(78 265.5) scale(1)" fill="none" stroke="#0f766e" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="5.4" cy="17" r="2.7"></circle><circle cx="18.6" cy="17" r="2.7"></circle><path d="M8.1 17h4.7l2.4-5.2h3.4M11 17l-1.4-4.2H6.9m7.2 0-2-3.2H9.5"></path></g>
    <text x="118" y="272.5" style="font-size:16.25px;font-weight:750;fill:#0f172a">Motoconchista</text>
    <text x="118" y="301.25" style="font-size:10.25px;font-weight:700;fill:#0f766e;letter-spacing:0.8">ROL · CONDUCTOR</text>
    
    
  </g>
    <g filter="url(#md-5-dfd-nivel-2a-dfd2a-soft)">
    <rect x="60" y="370" width="190" height="85" rx="11" fill="#ffffff" stroke="#b45309" stroke-width="1.25"></rect>
    <circle cx="90" cy="412.5" r="19" fill="#fffbeb"></circle>
    <g transform="translate(78 400.5) scale(1)" fill="none" stroke="#b45309" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.4 19 6v5.3c0 4.2-2.9 7.5-7 9.2-4.1-1.7-7-5-7-9.2V6z"></path><path d="m9 12 2.1 2.1L15.2 10"></path></g>
    <text x="118" y="407.5" style="font-size:16.25px;font-weight:750;fill:#0f172a">Administrador</text>
    <text x="118" y="436.25" style="font-size:10.25px;font-weight:700;fill:#b45309;letter-spacing:0.8">ROL · ADMIN</text>
    
    
  </g>

    <g filter="url(#md-5-dfd-nivel-2a-dfd2a-soft)">
    <rect x="360" y="100" width="260" height="100" rx="10" fill="#ffffff" stroke="#4338ca" stroke-width="1.45"></rect>
    <path d="M 360 110 Q 360 100 370 100 L 610 100 Q 620 100 620 110 L 620 126 L 360 126 Z" fill="#eef2ff"></path>
    <line x1="360" y1="126" x2="620" y2="126" stroke="#4338ca" stroke-opacity=".28" stroke-width="1"></line>
    <text x="373" y="120" class="mono" style="font-size:10.38px;font-weight:750;fill:#4338ca;letter-spacing:0.9">P01  ·  PROCESO</text>
    <text x="373" y="152" style="font-size:17px;font-weight:750;fill:#0f172a;letter-spacing:-0.1">Registrar cuentas</text>
    <text x="373" y="180" style="font-size:11.75px;font-weight:500;fill:#64748b">crea el perfil con su rol</text>
  </g>
    <g filter="url(#md-5-dfd-nivel-2a-dfd2a-soft)">
    <rect x="360" y="330" width="260" height="100" rx="10" fill="#ffffff" stroke="#4338ca" stroke-width="1.45"></rect>
    <path d="M 360 340 Q 360 330 370 330 L 610 330 Q 620 330 620 340 L 620 356 L 360 356 Z" fill="#eef2ff"></path>
    <line x1="360" y1="356" x2="620" y2="356" stroke="#4338ca" stroke-opacity=".28" stroke-width="1"></line>
    <text x="373" y="350" class="mono" style="font-size:10.38px;font-weight:750;fill:#4338ca;letter-spacing:0.9">P02  ·  PROCESO</text>
    <text x="373" y="382" style="font-size:17px;font-weight:750;fill:#0f172a;letter-spacing:-0.1">Iniciar sesión</text>
    <text x="373" y="410" style="font-size:11.75px;font-weight:500;fill:#64748b">emite sesión con el rol</text>
  </g>

    <g filter="url(#md-5-dfd-nivel-2a-dfd2a-soft)">
    <rect x="820" y="215" width="260" height="90" rx="7" fill="#ffffff" stroke="#0f766e" stroke-width="1.3"></rect>
    <path d="M 820 222 Q 820 215 827 215 L 866 215 L 866 305 L 827 305 Q 820 305 820 298 Z" fill="#ecfdf5"></path>
    <line x1="866" y1="215" x2="866" y2="305" stroke="#0f766e" stroke-opacity=".3"></line>
    <text x="843" y="249" class="mono" style="font-size:13.75px;font-weight:750;fill:#0f766e;text-anchor:middle">D1</text>
    <text x="878" y="247" style="font-size:14.5px;font-weight:750;fill:#0f172a">USUARIO</text>
    <text x="878" y="273" style="font-size:11px;font-weight:500;fill:#64748b">credenciales, rol y estado</text>
  </g>

    <!-- P01 -->
    <path d="M 250 142 L 360 142" fill="none" stroke="#4338ca" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" marker-start="url(#md-5-dfd-nivel-2a-dfd2a-ar-indigo-start)" marker-end="url(#md-5-dfd-nivel-2a-dfd2a-ar-indigo)" opacity="1"></path>
    <g>
    <circle cx="305" cy="142" r="12.5" fill="#4338ca"></circle>
    <text x="305" y="146.5" class="mono" style="font-size:11.75px;font-weight:750;fill:#ffffff;text-anchor:middle">F1</text>
  </g>
    <text x="305" y="128" style="font-size:10.75px;font-weight:650;fill:#4338ca;text-anchor:middle">datos de registro</text>

    <path d="M 250 277 L 298 277 Q 310 277 310 265 L 310 187 Q 310 175 322 175 L 360 175" fill="none" stroke="#0f766e" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" marker-start="url(#md-5-dfd-nivel-2a-dfd2a-ar-teal-start)" marker-end="url(#md-5-dfd-nivel-2a-dfd2a-ar-teal)" opacity="1"></path>
    <g>
    <circle cx="310" cy="242" r="12.5" fill="#0f766e"></circle>
    <text x="310" y="246.5" class="mono" style="font-size:11.75px;font-weight:750;fill:#ffffff;text-anchor:middle">F2</text>
  </g>
    <text x="298" y="235" style="font-size:10.75px;font-weight:650;fill:#0f766e;text-anchor:end">datos de registro</text>

    <path d="M 490 200 L 490 330" fill="none" stroke="#4338ca" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#md-5-dfd-nivel-2a-dfd2a-ar-indigo)" opacity="1"></path>
    <g>
    <circle cx="490" cy="270" r="12.5" fill="#4338ca"></circle>
    <text x="490" y="274.5" class="mono" style="font-size:11.75px;font-weight:750;fill:#ffffff;text-anchor:middle">F3</text>
  </g>
    <text x="505" y="270" style="font-size:10.75px;font-weight:650;fill:#4338ca">usuario creado</text>

    <path d="M 620 150 L 718 150 Q 730 150 730 162 L 730 228 Q 730 240 742 240 L 820 240" fill="none" stroke="#0f766e" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#md-5-dfd-nivel-2a-dfd2a-ar-teal)" opacity="1"></path>
    <g>
    <circle cx="730" cy="215" r="12.5" fill="#0f766e"></circle>
    <text x="730" y="219.5" class="mono" style="font-size:11.75px;font-weight:750;fill:#ffffff;text-anchor:middle">F4</text>
  </g>
    <text x="760" y="194" style="font-size:10.75px;font-weight:650;fill:#0f766e">nuevo usuario + rol</text>

    <!-- P02 -->
    <path d="M 250 160 L 328 160 Q 340 160 340 172 L 340 350 Q 340 360 350 360 L 360 360" fill="none" stroke="#4338ca" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" marker-start="url(#md-5-dfd-nivel-2a-dfd2a-ar-indigo-start)" marker-end="url(#md-5-dfd-nivel-2a-dfd2a-ar-indigo)" opacity="1"></path>
    <g>
    <circle cx="340" cy="220" r="12.5" fill="#4338ca"></circle>
    <text x="340" y="224.5" class="mono" style="font-size:11.75px;font-weight:750;fill:#ffffff;text-anchor:middle">F5</text>
  </g>
    <text x="295" y="172" style="font-size:10.75px;font-weight:650;fill:#4338ca;text-anchor:middle">credenciales</text>

    <path d="M 250 290 L 318 290 Q 330 290 330 302 L 330 373 Q 330 385 342 385 L 360 385" fill="none" stroke="#0f766e" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" marker-start="url(#md-5-dfd-nivel-2a-dfd2a-ar-teal-start)" marker-end="url(#md-5-dfd-nivel-2a-dfd2a-ar-teal)" opacity="1"></path>
    <g>
    <circle cx="330" cy="338" r="12.5" fill="#0f766e"></circle>
    <text x="330" y="342.5" class="mono" style="font-size:11.75px;font-weight:750;fill:#ffffff;text-anchor:middle">F6</text>
  </g>
    <text x="320" y="376" style="font-size:10.75px;font-weight:650;fill:#0f766e;text-anchor:end">credenciales</text>

    <path d="M 250 412 L 360 412" fill="none" stroke="#b45309" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" marker-start="url(#md-5-dfd-nivel-2a-dfd2a-ar-amber-start)" marker-end="url(#md-5-dfd-nivel-2a-dfd2a-ar-amber)" opacity="1"></path>
    <g>
    <circle cx="305" cy="412" r="12.5" fill="#b45309"></circle>
    <text x="305" y="416.5" class="mono" style="font-size:11.75px;font-weight:750;fill:#ffffff;text-anchor:middle">F7</text>
  </g>
    <text x="305" y="400" style="font-size:10.75px;font-weight:650;fill:#b45309;text-anchor:middle">credenciales</text>

    <path d="M 620 380 L 748 380 Q 760 380 760 368 L 760 302 Q 760 290 772 290 L 820 290" fill="none" stroke="#0f766e" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#md-5-dfd-nivel-2a-dfd2a-ar-teal)" opacity="1"></path>
    <g>
    <circle cx="760" cy="335" r="12.5" fill="#0f766e"></circle>
    <text x="760" y="339.5" class="mono" style="font-size:11.75px;font-weight:750;fill:#ffffff;text-anchor:middle">F8</text>
  </g>
    <text x="772" y="352" style="font-size:10.75px;font-weight:650;fill:#0f766e">verifica / actualiza</text>
  
  </svg>

</details>

**Figura 2** · DFD nivel 2A

**Figura.** FIG. 2
**Identidad y acceso.** P01 crea la cuenta y su perfil; P02 valida credenciales y emite una sesión con el rol. F3 y F4 son internos de creación y persistencia; F8 verifica la sesión.

<a id="p5-9-decisiones-del-proceso"></a>
#### Decisiones del proceso

- **Un correo, una cuenta:** la unicidad se valida antes de insertar y se refuerza con `UNIQUE`.

- **Un rol, un perfil:** P01 crea el usuario y su especialización en una sola transacción.

- **Contraseña como hash:** la capa de servicio aplica bcrypt o Argon2; la base solo guarda el hash.

- **Sesión con rol:** el token o la cookie de sesión incluye el rol para habilitar rutas y permisos.

<a id="p5-10-que-no-hace-este-dfd"></a>
#### Qué no hace este DFD

- No muestra la pantalla de registro ni el diseño de la interfaz.

- No describe el algoritmo de hash ni la política de bloqueo por intentos.

- No modela recuperación de contraseña: sería un proceso adicional P01.1 o P02.1.

- No incluye autenticación social ni segundo factor; son extensiones del mismo dominio.

**04**

<a id="p5-11-dfd-nivel-2b-ciclo-del-viaje"></a>
### DFD nivel 2B · Ciclo del viaje

Descomposición de P03–P08. El viaje atraviesa solicitud, búsqueda, asignación, cancelación, ejecución y precio; cada transición actualiza D2.

<details>
<summary>Figura vectorial: <strong>dfd-nivel-2b</strong> (SVG)</summary>

<svg viewBox="40 50 1560 750" width="1600" height="900" role="img" aria-label="DFD nivel 2B de ConchoGo: ciclo completo del viaje, desde la solicitud hasta el cálculo del precio" xmlns="http://www.w3.org/2000/svg">
    <rect x="40" y="50" width="1560" height="750" fill="#ffffff"></rect>
    <defs>
    <marker id="md-5-dfd-nivel-2b-dfd2b-ar-ink" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#0f172a"></path>
    </marker>
    <marker id="md-5-dfd-nivel-2b-dfd2b-ar-ink-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#0f172a"></path>
    </marker><marker id="md-5-dfd-nivel-2b-dfd2b-ar-indigo" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#4338ca"></path>
    </marker>
    <marker id="md-5-dfd-nivel-2b-dfd2b-ar-indigo-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#4338ca"></path>
    </marker><marker id="md-5-dfd-nivel-2b-dfd2b-ar-teal" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#0f766e"></path>
    </marker>
    <marker id="md-5-dfd-nivel-2b-dfd2b-ar-teal-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#0f766e"></path>
    </marker><marker id="md-5-dfd-nivel-2b-dfd2b-ar-amber" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#b45309"></path>
    </marker>
    <marker id="md-5-dfd-nivel-2b-dfd2b-ar-amber-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#b45309"></path>
    </marker><marker id="md-5-dfd-nivel-2b-dfd2b-ar-rose" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#be123c"></path>
    </marker>
    <marker id="md-5-dfd-nivel-2b-dfd2b-ar-rose-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#be123c"></path>
    </marker><marker id="md-5-dfd-nivel-2b-dfd2b-ar-slate" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569"></path>
    </marker>
    <marker id="md-5-dfd-nivel-2b-dfd2b-ar-slate-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#475569"></path>
    </marker><marker id="md-5-dfd-nivel-2b-dfd2b-ar-blue" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#1d4ed8"></path>
    </marker>
    <marker id="md-5-dfd-nivel-2b-dfd2b-ar-blue-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#1d4ed8"></path>
    </marker><marker id="md-5-dfd-nivel-2b-dfd2b-ar-green" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#15803d"></path>
    </marker>
    <marker id="md-5-dfd-nivel-2b-dfd2b-ar-green-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#15803d"></path>
    </marker><marker id="md-5-dfd-nivel-2b-dfd2b-ar-violet" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#6d28d9"></path>
    </marker>
    <marker id="md-5-dfd-nivel-2b-dfd2b-ar-violet-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#6d28d9"></path>
    </marker><marker id="md-5-dfd-nivel-2b-dfd2b-ar-white" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#ffffff"></path>
    </marker>
    <marker id="md-5-dfd-nivel-2b-dfd2b-ar-white-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#ffffff"></path>
    </marker>
    <filter id="md-5-dfd-nivel-2b-dfd2b-soft" x="-20%" y="-20%" width="140%" height="150%">
      <feDropShadow dx="0" dy="2" stdDeviation="2.6" flood-color="#0f172a" flood-opacity=".10"></feDropShadow>
    </filter>
    <filter id="md-5-dfd-nivel-2b-dfd2b-soft-lg" x="-20%" y="-20%" width="140%" height="160%">
      <feDropShadow dx="0" dy="6" stdDeviation="9" flood-color="#0f172a" flood-opacity=".16"></feDropShadow>
    </filter>
    <style>
      text{font-family:'Segoe UI',Inter,-apple-system,'Helvetica Neue',Arial,sans-serif;}
      .mono{font-family:'Cascadia Mono',Consolas,'Courier New',monospace;}
      .halo{paint-order:stroke;stroke-linejoin:round;}
    </style>
  </defs>
    
    <g filter="url(#md-5-dfd-nivel-2b-dfd2b-soft)">
    <rect x="50" y="280" width="190" height="120" rx="11" fill="#ffffff" stroke="#4338ca" stroke-width="1.25"></rect>
    <circle cx="80" cy="340" r="19" fill="#eef2ff"></circle>
    <g transform="translate(68 328) scale(1)" fill="none" stroke="#4338ca" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7.6" r="3.3"></circle><path d="M5.4 20c.8-4.1 3.1-6.1 6.6-6.1s5.8 2 6.6 6.1"></path></g>
    <text x="108" y="332.8" style="font-size:23.4px;font-weight:750;fill:#0f172a">Pasajero</text>
    <text x="108" y="374.2" style="font-size:14.76px;font-weight:700;fill:#4338ca;letter-spacing:0.8">DEMANDA</text>
    
    
  </g>
    <g filter="url(#md-5-dfd-nivel-2b-dfd2b-soft)">
    <rect x="1360" y="260" width="190" height="120" rx="11" fill="#ffffff" stroke="#0f766e" stroke-width="1.25"></rect>
    <circle cx="1390" cy="320" r="19" fill="#ecfdf5"></circle>
    <g transform="translate(1378 308) scale(1)" fill="none" stroke="#0f766e" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="5.4" cy="17" r="2.7"></circle><circle cx="18.6" cy="17" r="2.7"></circle><path d="M8.1 17h4.7l2.4-5.2h3.4M11 17l-1.4-4.2H6.9m7.2 0-2-3.2H9.5"></path></g>
    <text x="1418" y="312.8" style="font-size:23.4px;font-weight:750;fill:#0f172a">Motoconchista</text>
    <text x="1418" y="354.2" style="font-size:14.76px;font-weight:700;fill:#0f766e;letter-spacing:0.8">OFERTA</text>
    
    
  </g>

    <g filter="url(#md-5-dfd-nivel-2b-dfd2b-soft)">
    <rect x="320" y="90" width="240" height="96" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.45"></rect>
    <path d="M 320 100 Q 320 90 330 90 L 550 90 Q 560 90 560 100 L 560 116 L 320 116 Z" fill="#ecfdf5"></path>
    <line x1="320" y1="116" x2="560" y2="116" stroke="#0f766e" stroke-opacity=".28" stroke-width="1"></line>
    <text x="333" y="110" class="mono" style="font-size:14.94px;font-weight:750;fill:#0f766e;letter-spacing:0.9">P03  ·  PROCESO</text>
    <text x="333" y="142" style="font-size:24.48px;font-weight:750;fill:#0f172a;letter-spacing:-0.1">Solicitar viaje</text>
    <text x="333" y="170" style="font-size:16.92px;font-weight:500;fill:#64748b">origen · destino · tarifa</text>
  </g>
    <g filter="url(#md-5-dfd-nivel-2b-dfd2b-soft)">
    <rect x="660" y="90" width="240" height="96" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.45"></rect>
    <path d="M 660 100 Q 660 90 670 90 L 890 90 Q 900 90 900 100 L 900 116 L 660 116 Z" fill="#ecfdf5"></path>
    <line x1="660" y1="116" x2="900" y2="116" stroke="#0f766e" stroke-opacity=".28" stroke-width="1"></line>
    <text x="673" y="110" class="mono" style="font-size:14.94px;font-weight:750;fill:#0f766e;letter-spacing:0.9">P04  ·  PROCESO</text>
    <text x="673" y="142" style="font-size:24.48px;font-weight:750;fill:#0f172a;letter-spacing:-0.1">Buscar conductores</text>
    <text x="673" y="170" style="font-size:16.92px;font-weight:500;fill:#64748b">conductores disponibles</text>
  </g>
    <g filter="url(#md-5-dfd-nivel-2b-dfd2b-soft)">
    <rect x="1000" y="90" width="240" height="96" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.45"></rect>
    <path d="M 1000 100 Q 1000 90 1010 90 L 1230 90 Q 1240 90 1240 100 L 1240 116 L 1000 116 Z" fill="#ecfdf5"></path>
    <line x1="1000" y1="116" x2="1240" y2="116" stroke="#0f766e" stroke-opacity=".28" stroke-width="1"></line>
    <text x="1013" y="110" class="mono" style="font-size:14.94px;font-weight:750;fill:#0f766e;letter-spacing:0.9">P05  ·  PROCESO</text>
    <text x="1013" y="142" style="font-size:24.48px;font-weight:750;fill:#0f172a;letter-spacing:-0.1">Asignar conductor</text>
    <text x="1013" y="170" style="font-size:16.92px;font-weight:500;fill:#64748b">acepta y vincula el viaje</text>
  </g>
    <g filter="url(#md-5-dfd-nivel-2b-dfd2b-soft)">
    <rect x="320" y="380" width="240" height="96" rx="10" fill="#ffffff" stroke="#b45309" stroke-width="1.45"></rect>
    <path d="M 320 390 Q 320 380 330 380 L 550 380 Q 560 380 560 390 L 560 406 L 320 406 Z" fill="#fffbeb"></path>
    <line x1="320" y1="406" x2="560" y2="406" stroke="#b45309" stroke-opacity=".28" stroke-width="1"></line>
    <text x="333" y="400" class="mono" style="font-size:14.94px;font-weight:750;fill:#b45309;letter-spacing:0.9">P06  ·  PROCESO</text>
    <text x="333" y="432" style="font-size:24.48px;font-weight:750;fill:#0f172a;letter-spacing:-0.1">Cancelar solicitud</text>
    <text x="333" y="460" style="font-size:16.92px;font-weight:500;fill:#64748b">por pasajero o conductor</text>
  </g>
    <g filter="url(#md-5-dfd-nivel-2b-dfd2b-soft)">
    <rect x="720" y="380" width="240" height="96" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="1.45"></rect>
    <path d="M 720 390 Q 720 380 730 380 L 950 380 Q 960 380 960 390 L 960 406 L 720 406 Z" fill="#ecfdf5"></path>
    <line x1="720" y1="406" x2="960" y2="406" stroke="#0f766e" stroke-opacity=".28" stroke-width="1"></line>
    <text x="733" y="400" class="mono" style="font-size:14.94px;font-weight:750;fill:#0f766e;letter-spacing:0.9">P07  ·  PROCESO</text>
    <text x="733" y="432" style="font-size:24.48px;font-weight:750;fill:#0f172a;letter-spacing:-0.1">Gestionar viaje</text>
    <text x="733" y="460" style="font-size:16.92px;font-weight:500;fill:#64748b">en camino · inicio · fin</text>
  </g>
    <g filter="url(#md-5-dfd-nivel-2b-dfd2b-soft)">
    <rect x="1040" y="620" width="240" height="96" rx="10" fill="#ffffff" stroke="#b45309" stroke-width="1.45"></rect>
    <path d="M 1040 630 Q 1040 620 1050 620 L 1270 620 Q 1280 620 1280 630 L 1280 646 L 1040 646 Z" fill="#fffbeb"></path>
    <line x1="1040" y1="646" x2="1280" y2="646" stroke="#b45309" stroke-opacity=".28" stroke-width="1"></line>
    <text x="1053" y="640" class="mono" style="font-size:14.94px;font-weight:750;fill:#b45309;letter-spacing:0.9">P08  ·  PROCESO</text>
    <text x="1053" y="672" style="font-size:24.48px;font-weight:750;fill:#0f172a;letter-spacing:-0.1">Calcular precio</text>
    <text x="1053" y="700" style="font-size:16.92px;font-weight:500;fill:#64748b">distancia · tarifa final</text>
  </g>

    <g filter="url(#md-5-dfd-nivel-2b-dfd2b-soft)">
    <rect x="620" y="250" width="240" height="80" rx="7" fill="#ffffff" stroke="#0f766e" stroke-width="1.3"></rect>
    <path d="M 620 257 Q 620 250 627 250 L 666 250 L 666 330 L 627 330 Q 620 330 620 323 Z" fill="#ecfdf5"></path>
    <line x1="666" y1="250" x2="666" y2="330" stroke="#0f766e" stroke-opacity=".3"></line>
    <text x="643" y="284" class="mono" style="font-size:19.8px;font-weight:750;fill:#0f766e;text-anchor:middle">D2</text>
    <text x="678" y="282" style="font-size:20.88px;font-weight:750;fill:#0f172a">VIAJE</text>
    <text x="678" y="308" style="font-size:15.84px;font-weight:500;fill:#64748b">estado y tarifa</text>
  </g>
    <g filter="url(#md-5-dfd-nivel-2b-dfd2b-soft)">
    <rect x="1080" y="250" width="240" height="80" rx="7" fill="#ffffff" stroke="#4338ca" stroke-width="1.3"></rect>
    <path d="M 1080 257 Q 1080 250 1087 250 L 1126 250 L 1126 330 L 1087 330 Q 1080 330 1080 323 Z" fill="#eef2ff"></path>
    <line x1="1126" y1="250" x2="1126" y2="330" stroke="#4338ca" stroke-opacity=".3"></line>
    <text x="1103" y="284" class="mono" style="font-size:19.8px;font-weight:750;fill:#4338ca;text-anchor:middle">D1</text>
    <text x="1138" y="282" style="font-size:20.88px;font-weight:750;fill:#0f172a">USUARIO</text>
    <text x="1138" y="308" style="font-size:15.84px;font-weight:500;fill:#64748b">conductores activos</text>
  </g>

    <!-- Solicitud -->
    <path d="M 240 300 L 278 300 Q 290 300 290 288 L 290 152 Q 290 140 302 140 L 320 140" fill="none" stroke="#4338ca" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" marker-start="url(#md-5-dfd-nivel-2b-dfd2b-ar-indigo-start)" marker-end="url(#md-5-dfd-nivel-2b-dfd2b-ar-indigo)" opacity="1"></path>
    <g>
    <circle cx="290" cy="220" r="18" fill="#4338ca"></circle>
    <text x="290" y="226.48" class="mono" style="font-size:16.92px;font-weight:750;fill:#ffffff;text-anchor:middle">F1</text>
  </g>
    <text x="300" y="208" style="font-size:15.66px;font-weight:650;fill:#4338ca">origen / destino</text>

    <path d="M 560 140 L 628 140 Q 640 140 640 152 L 640 250" fill="none" stroke="#0f766e" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#md-5-dfd-nivel-2b-dfd2b-ar-teal)" opacity="1"></path>
    <g>
    <circle cx="590" cy="140" r="18" fill="#0f766e"></circle>
    <text x="590" y="146.48" class="mono" style="font-size:16.92px;font-weight:750;fill:#ffffff;text-anchor:middle">F2</text>
  </g>
    <text x="570" y="210" style="font-size:15.66px;font-weight:650;fill:#0f766e;text-anchor:middle">nueva solicitud</text>

    <path d="M 720 250 L 720 186" fill="none" stroke="#0f766e" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#md-5-dfd-nivel-2b-dfd2b-ar-teal)" opacity="1"></path>
    <g>
    <circle cx="720" cy="218" r="18" fill="#0f766e"></circle>
    <text x="720" y="224.48" class="mono" style="font-size:16.92px;font-weight:750;fill:#ffffff;text-anchor:middle">F3</text>
  </g>
    <text x="730" y="232" style="font-size:15.3px;font-weight:650;fill:#0f766e">pendientes</text>

    <!-- Buscar y asignar -->
    <path d="M 1080 290 L 992 290 Q 980 290 980 278 L 980 142 Q 980 130 968 130 L 900 130" fill="none" stroke="#0f766e" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#md-5-dfd-nivel-2b-dfd2b-ar-teal)" opacity="1"></path>
    <g>
    <circle cx="980" cy="210" r="18" fill="#0f766e"></circle>
    <text x="980" y="216.48" class="mono" style="font-size:16.92px;font-weight:750;fill:#ffffff;text-anchor:middle">F4</text>
  </g>
    <text x="1040" y="216" style="font-size:15.48px;font-weight:650;fill:#0f766e">disponibilidad</text>

    <path d="M 900 160 L 1000 160" fill="none" stroke="#475569" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#md-5-dfd-nivel-2b-dfd2b-ar-slate)" opacity="1"></path>
    <g>
    <circle cx="950" cy="160" r="18" fill="#475569"></circle>
    <text x="950" y="166.48" class="mono" style="font-size:16.92px;font-weight:750;fill:#ffffff;text-anchor:middle">F5</text>
  </g>
    <text x="960" y="195" style="font-size:15.48px;font-weight:650;fill:#475569;text-anchor:middle">candidatos</text>

    <path d="M 1240 160 L 1318 160 Q 1330 160 1330 172 L 1330 288 Q 1330 300 1342 300 L 1360 300" fill="none" stroke="#0f766e" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" marker-start="url(#md-5-dfd-nivel-2b-dfd2b-ar-teal-start)" marker-end="url(#md-5-dfd-nivel-2b-dfd2b-ar-teal)" opacity="1"></path>
    <g>
    <circle cx="1330" cy="235" r="18" fill="#0f766e"></circle>
    <text x="1330" y="241.48" class="mono" style="font-size:16.92px;font-weight:750;fill:#ffffff;text-anchor:middle">F6</text>
  </g>
    <text x="1318" y="228" style="font-size:15.48px;font-weight:650;fill:#0f766e;text-anchor:end">solicitud / respuesta</text>

    <path d="M 1030 186 L 1030 218 Q 1030 230 1018 230 L 810 230 Q 800 230 800 240 L 800 250" fill="none" stroke="#0f766e" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#md-5-dfd-nivel-2b-dfd2b-ar-teal)" opacity="1"></path>
    <g>
    <circle cx="900" cy="230" r="18" fill="#0f766e"></circle>
    <text x="900" y="236.48" class="mono" style="font-size:16.92px;font-weight:750;fill:#ffffff;text-anchor:middle">F7</text>
  </g>
    <text x="880" y="210" style="font-size:15.48px;font-weight:650;fill:#0f766e;text-anchor:middle">asignación</text>

    <path d="M 1120 90 L 1120 87 Q 1120 84 1117 84 L 162 84 Q 150 84 150 96 L 150 280" fill="none" stroke="#4338ca" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#md-5-dfd-nivel-2b-dfd2b-ar-indigo)" opacity="1"></path>
    <g>
    <circle cx="150" cy="150" r="18" fill="#4338ca"></circle>
    <text x="150" y="156.48" class="mono" style="font-size:16.92px;font-weight:750;fill:#ffffff;text-anchor:middle">F8</text>
  </g>
    <text x="610" y="76" style="font-size:15.66px;font-weight:650;fill:#4338ca">conductor asignado y ETA</text>

    <!-- Viaje activo -->
    <path d="M 1240 130 L 1338 130 Q 1350 130 1350 142 L 1350 428 Q 1350 440 1338 440 L 960 440" fill="none" stroke="#0f766e" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#md-5-dfd-nivel-2b-dfd2b-ar-teal)" opacity="1"></path>
    <g>
    <circle cx="1350" cy="200" r="18" fill="#0f766e"></circle>
    <text x="1350" y="206.48" class="mono" style="font-size:16.92px;font-weight:750;fill:#ffffff;text-anchor:middle">F9</text>
  </g>
    <text x="1362" y="240" style="font-size:15.48px;font-weight:650;fill:#0f766e">viaje activo</text>

    <!-- Cancelar solicitud -->
    <path d="M 240 340 L 268 340 Q 280 340 280 352 L 280 388 Q 280 400 292 400 L 320 400" fill="none" stroke="#b45309" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" marker-start="url(#md-5-dfd-nivel-2b-dfd2b-ar-amber-start)" marker-end="url(#md-5-dfd-nivel-2b-dfd2b-ar-amber)" opacity="1"></path>
    <g>
    <circle cx="280" cy="370" r="18" fill="#b45309"></circle>
    <text x="280" y="376.48" class="mono" style="font-size:16.92px;font-weight:750;fill:#ffffff;text-anchor:middle">F10</text>
  </g>
    <text x="312" y="362" style="font-size:15.48px;font-weight:650;fill:#b45309">cancelación</text>

    <path d="M 440 380 L 440 352 Q 440 340 452 340 L 655 340 Q 660 340 660 335 L 660 330" fill="none" stroke="#b45309" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#md-5-dfd-nivel-2b-dfd2b-ar-amber)" opacity="1"></path>
    <g>
    <circle cx="520" cy="340" r="18" fill="#b45309"></circle>
    <text x="520" y="346.48" class="mono" style="font-size:16.92px;font-weight:750;fill:#ffffff;text-anchor:middle">F11</text>
  </g>
    <text x="548" y="360" style="font-size:15.48px;font-weight:650;fill:#b45309">estado cancelado</text>

    <path d="M 560 430 L 588 430 Q 600 430 600 442 L 600 588 Q 600 600 612 600 L 1388 600 Q 1400 600 1400 588 L 1400 380" fill="none" stroke="#b45309" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" marker-start="url(#md-5-dfd-nivel-2b-dfd2b-ar-amber-start)" marker-end="url(#md-5-dfd-nivel-2b-dfd2b-ar-amber)" opacity="1"></path>
    <g>
    <circle cx="760" cy="600" r="18" fill="#b45309"></circle>
    <text x="760" y="606.48" class="mono" style="font-size:16.92px;font-weight:750;fill:#ffffff;text-anchor:middle">F12</text>
  </g>
    <text x="870" y="592" style="font-size:15.66px;font-weight:650;fill:#b45309">cancelación del conductor</text>

    <!-- Gestión -->
    <path d="M 960 420 L 1288 420 Q 1300 420 1300 408 L 1300 352 Q 1300 340 1312 340 L 1360 340" fill="none" stroke="#0f766e" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" marker-start="url(#md-5-dfd-nivel-2b-dfd2b-ar-teal-start)" marker-end="url(#md-5-dfd-nivel-2b-dfd2b-ar-teal)" opacity="1"></path>
    <g>
    <circle cx="1120" cy="420" r="18" fill="#0f766e"></circle>
    <text x="1120" y="426.48" class="mono" style="font-size:16.92px;font-weight:750;fill:#ffffff;text-anchor:middle">F13</text>
  </g>
    <text x="1180" y="410" style="font-size:15.66px;font-weight:650;fill:#0f766e">en camino / inicio / fin</text>

    <path d="M 800 476 L 800 548 Q 800 560 812 560 L 1088 560 Q 1100 560 1100 572 L 1100 620" fill="none" stroke="#0f766e" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#md-5-dfd-nivel-2b-dfd2b-ar-teal)" opacity="1"></path>
    <g>
    <circle cx="900" cy="560" r="18" fill="#0f766e"></circle>
    <text x="900" y="566.48" class="mono" style="font-size:16.92px;font-weight:750;fill:#ffffff;text-anchor:middle">F14</text>
  </g>
    <text x="930" y="550" style="font-size:15.48px;font-weight:650;fill:#0f766e">viaje finalizado</text>

    <!-- Precio -->
    <path d="M 1040 660 L 712 660 Q 700 660 700 648 L 700 330" fill="none" stroke="#0f766e" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" marker-start="url(#md-5-dfd-nivel-2b-dfd2b-ar-teal-start)" marker-end="url(#md-5-dfd-nivel-2b-dfd2b-ar-teal)" opacity="1"></path>
    <g>
    <circle cx="700" cy="440" r="18" fill="#0f766e"></circle>
    <text x="700" y="446.48" class="mono" style="font-size:16.92px;font-weight:750;fill:#ffffff;text-anchor:middle">F15</text>
  </g>
    <text x="698" y="490" style="font-size:15.48px;font-weight:650;fill:#0f766e;text-anchor:end">distancia / tarifa</text>

    <path d="M 1040 690 L 960 690" fill="none" stroke="#b45309" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#md-5-dfd-nivel-2b-dfd2b-ar-amber)" opacity="1"></path>
    <g>
    <circle cx="1000" cy="690" r="18" fill="#b45309"></circle>
    <text x="1000" y="696.48" class="mono" style="font-size:16.92px;font-weight:750;fill:#ffffff;text-anchor:middle">F16</text>
  </g>
    <text x="980" y="720" style="font-size:15.48px;font-weight:650;fill:#b45309;text-anchor:end">monto a cobrar → P09</text>

    <path d="M 1040 700 L 1012 700 Q 1000 700 1000 712 L 1000 768 Q 1000 780 988 780 L 152 780 Q 140 780 140 768 L 140 400" fill="none" stroke="#4338ca" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#md-5-dfd-nivel-2b-dfd2b-ar-indigo)" opacity="1"></path>
    <g>
    <circle cx="620" cy="780" r="18" fill="#4338ca"></circle>
    <text x="620" y="786.48" class="mono" style="font-size:16.92px;font-weight:750;fill:#ffffff;text-anchor:middle">F17</text>
  </g>
    <text x="655" y="770" style="font-size:15.66px;font-weight:650;fill:#4338ca">tarifa confirmada / recibo</text>
  
  </svg>

</details>

**Figura 3** · DFD nivel 2B

**Figura.** FIG. 3
**Ciclo del viaje.** P03 solicita, P04 busca, P05 asigna, P06 cancela, P07 ejecuta y P08 calcula. F17 entrega la tarifa confirmada y el recibo al pasajero.

> **Regla de estado:** cancelar no elimina el viaje. Se actualiza `estado = 'cancelado'`, se registra `fecha_fin` y se libera al conductor. La trazabilidad se conserva para auditoría y para el cálculo de reputación.

<a id="p5-12-flujo-feliz"></a>
#### Flujo feliz

1. P03 registra origen y destino; el viaje queda en `buscando`.

1. P04 consulta disponibilidad en D1 y obtiene candidatos.

1. P05 notifica, recibe la aceptación y asigna; el viaje pasa a `asignado`.

1. P07 recibe «en camino», «inicio» y «fin»; el viaje llega a `finalizado`.

1. P08 confirma distancia y tarifa; el viaje queda listo para P09.

<a id="p5-13-excepciones"></a>
#### Excepciones

- **Sin candidatos:** P04 devuelve lista vacía; el viaje permanece en `buscando` o se cancela.

- **Rechazo:** P05 libera al conductor y vuelve a buscar.

- **Cancelar solicitud:** P06 actualiza el estado y libera al conductor.

- **Incidencia en el trayecto:** P07 registra el estado y deriva a P09 para corregir o anular el registro del pago si corresponde.

**05**

<a id="p5-14-dfd-nivel-2c-dinero-reputacion-y-gobierno"></a>
### DFD nivel 2C · Dinero, reputación y gobierno

Descomposición de P09–P12. Pagos, calificación, patrocinio y administración comparten el cierre del viaje y la producción de reportes.

<details>
<summary>Figura vectorial: <strong>dfd-nivel-2c</strong> (SVG)</summary>

<svg viewBox="20 65 1540 780" width="1700" height="900" role="img" aria-label="DFD nivel 2C de ConchoGo: pagos, calificación, patrocinio y administración" xmlns="http://www.w3.org/2000/svg">
    <rect x="20" y="65" width="1540" height="780" fill="#ffffff"></rect>
    <defs>
    <marker id="md-5-dfd-nivel-2c-dfd2c-ar-ink" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#0f172a"></path>
    </marker>
    <marker id="md-5-dfd-nivel-2c-dfd2c-ar-ink-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#0f172a"></path>
    </marker><marker id="md-5-dfd-nivel-2c-dfd2c-ar-indigo" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#4338ca"></path>
    </marker>
    <marker id="md-5-dfd-nivel-2c-dfd2c-ar-indigo-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#4338ca"></path>
    </marker><marker id="md-5-dfd-nivel-2c-dfd2c-ar-teal" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#0f766e"></path>
    </marker>
    <marker id="md-5-dfd-nivel-2c-dfd2c-ar-teal-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#0f766e"></path>
    </marker><marker id="md-5-dfd-nivel-2c-dfd2c-ar-amber" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#b45309"></path>
    </marker>
    <marker id="md-5-dfd-nivel-2c-dfd2c-ar-amber-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#b45309"></path>
    </marker><marker id="md-5-dfd-nivel-2c-dfd2c-ar-rose" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#be123c"></path>
    </marker>
    <marker id="md-5-dfd-nivel-2c-dfd2c-ar-rose-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#be123c"></path>
    </marker><marker id="md-5-dfd-nivel-2c-dfd2c-ar-slate" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569"></path>
    </marker>
    <marker id="md-5-dfd-nivel-2c-dfd2c-ar-slate-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#475569"></path>
    </marker><marker id="md-5-dfd-nivel-2c-dfd2c-ar-blue" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#1d4ed8"></path>
    </marker>
    <marker id="md-5-dfd-nivel-2c-dfd2c-ar-blue-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#1d4ed8"></path>
    </marker><marker id="md-5-dfd-nivel-2c-dfd2c-ar-green" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#15803d"></path>
    </marker>
    <marker id="md-5-dfd-nivel-2c-dfd2c-ar-green-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#15803d"></path>
    </marker><marker id="md-5-dfd-nivel-2c-dfd2c-ar-violet" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#6d28d9"></path>
    </marker>
    <marker id="md-5-dfd-nivel-2c-dfd2c-ar-violet-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#6d28d9"></path>
    </marker><marker id="md-5-dfd-nivel-2c-dfd2c-ar-white" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#ffffff"></path>
    </marker>
    <marker id="md-5-dfd-nivel-2c-dfd2c-ar-white-start" viewBox="0 0 10 10" refX="0.8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 10 0 L 0 5 L 10 10 z" fill="#ffffff"></path>
    </marker>
    <filter id="md-5-dfd-nivel-2c-dfd2c-soft" x="-20%" y="-20%" width="140%" height="150%">
      <feDropShadow dx="0" dy="2" stdDeviation="2.6" flood-color="#0f172a" flood-opacity=".10"></feDropShadow>
    </filter>
    <filter id="md-5-dfd-nivel-2c-dfd2c-soft-lg" x="-20%" y="-20%" width="140%" height="160%">
      <feDropShadow dx="0" dy="6" stdDeviation="9" flood-color="#0f172a" flood-opacity=".16"></feDropShadow>
    </filter>
    <style>
      text{font-family:'Segoe UI',Inter,-apple-system,'Helvetica Neue',Arial,sans-serif;}
      .mono{font-family:'Cascadia Mono',Consolas,'Courier New',monospace;}
      .halo{paint-order:stroke;stroke-linejoin:round;}
    </style>
  </defs>
    
    <!-- Actores: el círculo con flecha indica el mismo actor en otra función -->
    <g filter="url(#md-5-dfd-nivel-2c-dfd2c-soft)">
    <rect x="100" y="80" width="220" height="80" rx="11" fill="#ffffff" stroke="#4338ca" stroke-width="1.25"></rect>
    <circle cx="130" cy="120" r="19" fill="#eef2ff"></circle>
    <g transform="translate(118 108) scale(1)" fill="none" stroke="#4338ca" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7.6" r="3.3"></circle><path d="M5.4 20c.8-4.1 3.1-6.1 6.6-6.1s5.8 2 6.6 6.1"></path></g>
    <text x="158" y="112.88" style="font-size:23.14px;font-weight:750;fill:#0f172a">Pasajero</text>
    <text x="158" y="147.2" style="font-size:14.6px;font-weight:700;fill:#4338ca;letter-spacing:0.8">PAGA EL SERVICIO</text>
    
    
  </g>
    <g filter="url(#md-5-dfd-nivel-2c-dfd2c-soft)">
    <rect x="490" y="80" width="220" height="80" rx="11" fill="#ffffff" stroke="#4338ca" stroke-width="1.25"></rect>
    <circle cx="520" cy="120" r="19" fill="#eef2ff"></circle>
    <g transform="translate(508 108) scale(1)" fill="none" stroke="#4338ca" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7.6" r="3.3"></circle><path d="M5.4 20c.8-4.1 3.1-6.1 6.6-6.1s5.8 2 6.6 6.1"></path></g>
    <text x="548" y="112.88" style="font-size:23.14px;font-weight:750;fill:#0f172a">Pasajero</text>
    <text x="548" y="147.2" style="font-size:14.6px;font-weight:700;fill:#4338ca;letter-spacing:0.8">CALIFICA EL SERVICIO</text>
    
    <g><circle cx="702" cy="92" r="14.24" fill="#eef2ff" stroke="#4338ca" stroke-width="1"></circle>
        <path d="M 693.74 97.98 A 8.26 8.26 0 1 1 710.26 86.02" fill="none" stroke="#4338ca" stroke-width="1.35" stroke-linecap="round"></path>
        <path d="M 708.26 82.02 L 714.26 86.02 L 709.26 91.02 Z" fill="#4338ca"></path></g>
  </g>
    <g filter="url(#md-5-dfd-nivel-2c-dfd2c-soft)">
    <rect x="880" y="80" width="240" height="80" rx="11" fill="#ffffff" stroke="#4338ca" stroke-width="1.25"></rect>
    <circle cx="910" cy="120" r="19" fill="#eef2ff"></circle>
    <g transform="translate(898 108) scale(1)" fill="none" stroke="#4338ca" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V6.2h8.6V20M12.6 10H20v10M3 20h18M7 9.3h2.6M7 13h2.6M7 16.6h2.6M16 13h1.2M16 16.6h1.2"></path></g>
    <text x="938" y="112.88" style="font-size:23.14px;font-weight:750;fill:#0f172a">Patrocinador</text>
    <text x="938" y="147.2" style="font-size:14.6px;font-weight:700;fill:#4338ca;letter-spacing:0.8">ALIADO COMERCIAL</text>
    
    
  </g>
    <g filter="url(#md-5-dfd-nivel-2c-dfd2c-soft)">
    <rect x="1270" y="80" width="240" height="80" rx="11" fill="#ffffff" stroke="#4338ca" stroke-width="1.25"></rect>
    <circle cx="1300" cy="120" r="19" fill="#eef2ff"></circle>
    <g transform="translate(1288 108) scale(1)" fill="none" stroke="#4338ca" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.4 19 6v5.3c0 4.2-2.9 7.5-7 9.2-4.1-1.7-7-5-7-9.2V6z"></path><path d="m9 12 2.1 2.1L15.2 10"></path></g>
    <text x="1328" y="112.88" style="font-size:23.14px;font-weight:750;fill:#0f172a">Administrador</text>
    <text x="1328" y="147.2" style="font-size:14.6px;font-weight:700;fill:#4338ca;letter-spacing:0.8">CONTROL</text>
    
    
  </g>

    <g filter="url(#md-5-dfd-nivel-2c-dfd2c-soft)">
    <rect x="40" y="475" width="240" height="70" rx="11" fill="#ffffff" stroke="#4338ca" stroke-width="1.25"></rect>
    <circle cx="70" cy="510" r="19" fill="#eef2ff"></circle>
    <g transform="translate(58 498) scale(1)" fill="none" stroke="#4338ca" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="5.4" cy="17" r="2.7"></circle><circle cx="18.6" cy="17" r="2.7"></circle><path d="M8.1 17h4.7l2.4-5.2h3.4M11 17l-1.4-4.2H6.9m7.2 0-2-3.2H9.5"></path></g>
    <text x="98" y="502.88" style="font-size:23.14px;font-weight:750;fill:#0f172a">Motoconchista</text>
    <text x="98" y="533.8" style="font-size:14.6px;font-weight:700;fill:#4338ca;letter-spacing:0.8">COBRA</text>
    
    
  </g>
    <g filter="url(#md-5-dfd-nivel-2c-dfd2c-soft)">
    <rect x="300" y="475" width="260" height="70" rx="11" fill="#ffffff" stroke="#4338ca" stroke-width="1.25"></rect>
    <circle cx="330" cy="510" r="19" fill="#eef2ff"></circle>
    <g transform="translate(318 498) scale(1)" fill="none" stroke="#4338ca" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.4 19 6v5.3c0 4.2-2.9 7.5-7 9.2-4.1-1.7-7-5-7-9.2V6z"></path><path d="m9 12 2.1 2.1L15.2 10"></path></g>
    <text x="358" y="502.88" style="font-size:23.14px;font-weight:750;fill:#0f172a">Administrador</text>
    <text x="358" y="533.8" style="font-size:14.6px;font-weight:700;fill:#4338ca;letter-spacing:0.8">AUTORIZA</text>
    
    <g><circle cx="552" cy="487" r="14.24" fill="#eef2ff" stroke="#4338ca" stroke-width="1"></circle>
        <path d="M 543.74 492.98 A 8.26 8.26 0 1 1 560.26 481.02" fill="none" stroke="#4338ca" stroke-width="1.35" stroke-linecap="round"></path>
        <path d="M 558.26 477.02 L 564.26 481.02 L 559.26 486.02 Z" fill="#4338ca"></path></g>
  </g>

    <!-- Procesos -->
    <g filter="url(#md-5-dfd-nivel-2c-dfd2c-soft)">
    <rect x="70" y="300" width="300" height="100" rx="10" fill="#ffffff" stroke="#b45309" stroke-width="1.45"></rect>
    <path d="M 70 310 Q 70 300 80 300 L 360 300 Q 370 300 370 310 L 370 326 L 70 326 Z" fill="#fffbeb"></path>
    <line x1="70" y1="326" x2="370" y2="326" stroke="#b45309" stroke-opacity=".28" stroke-width="1"></line>
    <text x="83" y="320" class="mono" style="font-size:14.77px;font-weight:750;fill:#b45309;letter-spacing:0.9">P09  ·  PROCESO</text>
    <text x="83" y="352" style="font-size:24.21px;font-weight:750;fill:#0f172a;letter-spacing:-0.1">Registrar pagos</text>
    <text x="83" y="380" style="font-size:16.73px;font-weight:500;fill:#64748b">cobro y liquidación</text>
  </g>
    <g filter="url(#md-5-dfd-nivel-2c-dfd2c-soft)">
    <rect x="460" y="300" width="300" height="100" rx="10" fill="#ffffff" stroke="#b45309" stroke-width="1.45"></rect>
    <path d="M 460 310 Q 460 300 470 300 L 750 300 Q 760 300 760 310 L 760 326 L 460 326 Z" fill="#fffbeb"></path>
    <line x1="460" y1="326" x2="760" y2="326" stroke="#b45309" stroke-opacity=".28" stroke-width="1"></line>
    <text x="473" y="320" class="mono" style="font-size:14.77px;font-weight:750;fill:#b45309;letter-spacing:0.9">P10  ·  PROCESO</text>
    <text x="473" y="352" style="font-size:24.21px;font-weight:750;fill:#0f172a;letter-spacing:-0.1">Calificar servicio</text>
    <text x="473" y="380" style="font-size:16.73px;font-weight:500;fill:#64748b">puntuación y comentario</text>
  </g>
    <g filter="url(#md-5-dfd-nivel-2c-dfd2c-soft)">
    <rect x="850" y="300" width="300" height="100" rx="10" fill="#ffffff" stroke="#b45309" stroke-width="1.45"></rect>
    <path d="M 850 310 Q 850 300 860 300 L 1140 300 Q 1150 300 1150 310 L 1150 326 L 850 326 Z" fill="#fffbeb"></path>
    <line x1="850" y1="326" x2="1150" y2="326" stroke="#b45309" stroke-opacity=".28" stroke-width="1"></line>
    <text x="863" y="320" class="mono" style="font-size:14.77px;font-weight:750;fill:#b45309;letter-spacing:0.9">P11  ·  PROCESO</text>
    <text x="863" y="352" style="font-size:24.21px;font-weight:750;fill:#0f172a;letter-spacing:-0.1">Gestionar patrocinio</text>
    <text x="863" y="380" style="font-size:16.73px;font-weight:500;fill:#64748b">convenios y publicidad</text>
  </g>
    <g filter="url(#md-5-dfd-nivel-2c-dfd2c-soft)">
    <rect x="1240" y="300" width="300" height="100" rx="10" fill="#ffffff" stroke="#b45309" stroke-width="1.45"></rect>
    <path d="M 1240 310 Q 1240 300 1250 300 L 1530 300 Q 1540 300 1540 310 L 1540 326 L 1240 326 Z" fill="#fffbeb"></path>
    <line x1="1240" y1="326" x2="1540" y2="326" stroke="#b45309" stroke-opacity=".28" stroke-width="1"></line>
    <text x="1253" y="320" class="mono" style="font-size:14.77px;font-weight:750;fill:#b45309;letter-spacing:0.9">P12  ·  PROCESO</text>
    <text x="1253" y="352" style="font-size:24.21px;font-weight:750;fill:#0f172a;letter-spacing:-0.1">Controlar perfiles</text>
    <text x="1253" y="380" style="font-size:16.73px;font-weight:500;fill:#64748b">supervisión y reportes</text>
  </g>

    <!-- Almacenes -->
    <g filter="url(#md-5-dfd-nivel-2c-dfd2c-soft)">
    <rect x="70" y="650" width="300" height="80" rx="7" fill="#ffffff" stroke="#be123c" stroke-width="1.3"></rect>
    <path d="M 70 657 Q 70 650 77 650 L 116 650 L 116 730 L 77 730 Q 70 730 70 723 Z" fill="#fff1f2"></path>
    <line x1="116" y1="650" x2="116" y2="730" stroke="#be123c" stroke-opacity=".3"></line>
    <text x="93" y="684" class="mono" style="font-size:19.58px;font-weight:750;fill:#be123c;text-anchor:middle">D3</text>
    <text x="128" y="682" style="font-size:20.65px;font-weight:750;fill:#0f172a">PAGO</text>
    <text x="128" y="708" style="font-size:15.66px;font-weight:500;fill:#64748b">cobros y estados</text>
  </g>
    <g filter="url(#md-5-dfd-nivel-2c-dfd2c-soft)">
    <rect x="460" y="650" width="300" height="80" rx="7" fill="#ffffff" stroke="#be123c" stroke-width="1.3"></rect>
    <path d="M 460 657 Q 460 650 467 650 L 506 650 L 506 730 L 467 730 Q 460 730 460 723 Z" fill="#fff1f2"></path>
    <line x1="506" y1="650" x2="506" y2="730" stroke="#be123c" stroke-opacity=".3"></line>
    <text x="483" y="684" class="mono" style="font-size:19.58px;font-weight:750;fill:#be123c;text-anchor:middle">D4</text>
    <text x="518" y="682" style="font-size:20.65px;font-weight:750;fill:#0f172a">CALIFICACION</text>
    <text x="518" y="708" style="font-size:15.66px;font-weight:500;fill:#64748b">comentarios</text>
  </g>
    <g filter="url(#md-5-dfd-nivel-2c-dfd2c-soft)">
    <rect x="460" y="760" width="300" height="70" rx="7" fill="#ffffff" stroke="#be123c" stroke-width="1.3"></rect>
    <path d="M 460 767 Q 460 760 467 760 L 506 760 L 506 830 L 467 830 Q 460 830 460 823 Z" fill="#fff1f2"></path>
    <line x1="506" y1="760" x2="506" y2="830" stroke="#be123c" stroke-opacity=".3"></line>
    <text x="483" y="794" class="mono" style="font-size:19.58px;font-weight:750;fill:#be123c;text-anchor:middle">D2</text>
    <text x="518" y="792" style="font-size:20.65px;font-weight:750;fill:#0f172a">VIAJE</text>
    <text x="518" y="818" style="font-size:15.66px;font-weight:500;fill:#64748b">viaje calificado</text>
  </g>
    <g filter="url(#md-5-dfd-nivel-2c-dfd2c-soft)">
    <rect x="850" y="650" width="300" height="80" rx="7" fill="#ffffff" stroke="#be123c" stroke-width="1.3"></rect>
    <path d="M 850 657 Q 850 650 857 650 L 896 650 L 896 730 L 857 730 Q 850 730 850 723 Z" fill="#fff1f2"></path>
    <line x1="896" y1="650" x2="896" y2="730" stroke="#be123c" stroke-opacity=".3"></line>
    <text x="873" y="684" class="mono" style="font-size:19.58px;font-weight:750;fill:#be123c;text-anchor:middle">D5</text>
    <text x="908" y="682" style="font-size:20.65px;font-weight:750;fill:#0f172a">PATROCINADOR</text>
    <text x="908" y="708" style="font-size:15.66px;font-weight:500;fill:#64748b">contacto y estado</text>
  </g>
    <g filter="url(#md-5-dfd-nivel-2c-dfd2c-soft)">
    <rect x="850" y="760" width="300" height="70" rx="7" fill="#ffffff" stroke="#be123c" stroke-width="1.3"></rect>
    <path d="M 850 767 Q 850 760 857 760 L 896 760 L 896 830 L 857 830 Q 850 830 850 823 Z" fill="#fff1f2"></path>
    <line x1="896" y1="760" x2="896" y2="830" stroke="#be123c" stroke-opacity=".3"></line>
    <text x="873" y="794" class="mono" style="font-size:19.58px;font-weight:750;fill:#be123c;text-anchor:middle">D6</text>
    <text x="908" y="792" style="font-size:20.65px;font-weight:750;fill:#0f172a">ACUERDO_PATROCINIO</text>
    <text x="908" y="818" style="font-size:15.66px;font-weight:500;fill:#64748b">monto y vigencia</text>
  </g>
    <g filter="url(#md-5-dfd-nivel-2c-dfd2c-soft)">
    <rect x="1240" y="650" width="300" height="110" rx="7" fill="#ffffff" stroke="#475569" stroke-width="1.3"></rect>
    <path d="M 1240 657 Q 1240 650 1247 650 L 1286 650 L 1286 760 L 1247 760 Q 1240 760 1240 753 Z" fill="#f1f5f9"></path>
    <line x1="1286" y1="650" x2="1286" y2="760" stroke="#475569" stroke-opacity=".3"></line>
    <text x="1263" y="684" class="mono" style="font-size:19.58px;font-weight:750;fill:#475569;text-anchor:middle">DR</text>
    <text x="1298" y="682" style="font-size:20.65px;font-weight:750;fill:#0f172a">REPORTES · VISTA</text>
    <text x="1298" y="708" style="font-size:15.66px;font-weight:500;fill:#64748b">solo lectura D1–D6</text>
  </g>

    <!-- P09 -->
    <path d="M 210 160 L 210 300" fill="none" stroke="#475569" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#md-5-dfd-nivel-2c-dfd2c-ar-slate)" opacity="1"></path>
    <g>
    <circle cx="210" cy="265" r="17.8" fill="#475569"></circle>
    <text x="210" y="271.41" class="mono" style="font-size:16.73px;font-weight:750;fill:#ffffff;text-anchor:middle">F1</text>
  </g>
    <text x="220" y="238" style="font-size:15.13px;font-weight:650;fill:#475569">pago + comprobante</text>

    <path d="M 120 400 L 120 475" fill="none" stroke="#475569" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#md-5-dfd-nivel-2c-dfd2c-ar-slate)" opacity="1"></path>
    <g>
    <circle cx="120" cy="438" r="17.8" fill="#475569"></circle>
    <text x="120" y="444.41" class="mono" style="font-size:16.73px;font-weight:750;fill:#ffffff;text-anchor:middle">F2</text>
  </g>
    <text x="132" y="452" style="font-size:15.13px;font-weight:650;fill:#475569">liquidación</text>

    <path d="M 330 475 L 330 400" fill="none" stroke="#475569" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#md-5-dfd-nivel-2c-dfd2c-ar-slate)" opacity="1"></path>
    <g>
    <circle cx="330" cy="442" r="17.8" fill="#475569"></circle>
    <text x="330" y="448.41" class="mono" style="font-size:16.73px;font-weight:750;fill:#ffffff;text-anchor:middle">F3</text>
  </g>
    <text x="342" y="410" style="font-size:15.13px;font-weight:650;fill:#475569">autoriza / reversa</text>

    <path d="M 90 400 L 90 443 Q 90 455 78 455 L 42 455 Q 30 455 30 467 L 30 588 Q 30 600 42 600 L 108 600 Q 120 600 120 612 L 120 650" fill="none" stroke="#475569" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" marker-start="url(#md-5-dfd-nivel-2c-dfd2c-ar-slate-start)" marker-end="url(#md-5-dfd-nivel-2c-dfd2c-ar-slate)" opacity="1"></path>
    <g>
    <circle cx="85" cy="600" r="17.8" fill="#475569"></circle>
    <text x="85" y="606.41" class="mono" style="font-size:16.73px;font-weight:750;fill:#ffffff;text-anchor:middle">F4</text>
  </g>
    <text x="100" y="590" style="font-size:15.13px;font-weight:650;fill:#475569">pagos y estados</text>

    <path d="M 370 350 L 460 350" fill="none" stroke="#475569" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#md-5-dfd-nivel-2c-dfd2c-ar-slate)" opacity="1"></path>
    <g>
    <circle cx="415" cy="350" r="17.8" fill="#475569"></circle>
    <text x="415" y="356.41" class="mono" style="font-size:16.73px;font-weight:750;fill:#ffffff;text-anchor:middle">F5</text>
  </g>
    <text x="415" y="268" style="font-size:15.13px;font-weight:650;fill:#475569;text-anchor:middle">pago confirmado</text>

    <!-- P10 -->
    <path d="M 600 160 L 600 300" fill="none" stroke="#475569" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#md-5-dfd-nivel-2c-dfd2c-ar-slate)" opacity="1"></path>
    <g>
    <circle cx="600" cy="260" r="17.8" fill="#475569"></circle>
    <text x="600" y="266.41" class="mono" style="font-size:16.73px;font-weight:750;fill:#ffffff;text-anchor:middle">F6</text>
  </g>
    <text x="610" y="236" style="font-size:15.13px;font-weight:650;fill:#475569">puntuación + comentario</text>

    <path d="M 610 400 L 610 650" fill="none" stroke="#475569" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" marker-start="url(#md-5-dfd-nivel-2c-dfd2c-ar-slate-start)" marker-end="url(#md-5-dfd-nivel-2c-dfd2c-ar-slate)" opacity="1"></path>
    <g>
    <circle cx="610" cy="520" r="17.8" fill="#475569"></circle>
    <text x="610" y="526.41" class="mono" style="font-size:16.73px;font-weight:750;fill:#ffffff;text-anchor:middle">F7</text>
  </g>
    <text x="622" y="514" style="font-size:15.13px;font-weight:650;fill:#475569">calificaciones</text>

    <path d="M 460 380 L 442 380 Q 430 380 430 392 L 430 783 Q 430 795 442 795 L 460 795" fill="none" stroke="#475569" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" marker-start="url(#md-5-dfd-nivel-2c-dfd2c-ar-slate-start)" marker-end="url(#md-5-dfd-nivel-2c-dfd2c-ar-slate)" opacity="1"></path>
    <g>
    <circle cx="430" cy="690" r="17.8" fill="#475569"></circle>
    <text x="430" y="696.41" class="mono" style="font-size:16.73px;font-weight:750;fill:#ffffff;text-anchor:middle">F8</text>
  </g>
    <text x="420" y="620" style="font-size:15.13px;font-weight:650;fill:#475569;text-anchor:end">valida viaje</text>

    <!-- P11 -->
    <path d="M 1000 160 L 1000 300" fill="none" stroke="#475569" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#md-5-dfd-nivel-2c-dfd2c-ar-slate)" opacity="1"></path>
    <g>
    <circle cx="1000" cy="260" r="17.8" fill="#475569"></circle>
    <text x="1000" y="266.41" class="mono" style="font-size:16.73px;font-weight:750;fill:#ffffff;text-anchor:middle">F9</text>
  </g>
    <text x="1010" y="232" style="font-size:15.13px;font-weight:650;fill:#475569">convenio / publicidad</text>

    <path d="M 1000 400 L 1000 650" fill="none" stroke="#475569" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" marker-start="url(#md-5-dfd-nivel-2c-dfd2c-ar-slate-start)" marker-end="url(#md-5-dfd-nivel-2c-dfd2c-ar-slate)" opacity="1"></path>
    <g>
    <circle cx="1000" cy="520" r="17.8" fill="#475569"></circle>
    <text x="1000" y="526.41" class="mono" style="font-size:16.73px;font-weight:750;fill:#ffffff;text-anchor:middle">F10</text>
  </g>
    <text x="1040" y="514" style="font-size:15.13px;font-weight:650;fill:#475569">patrocinadores</text>

    <path d="M 1150 380 L 1178 380 Q 1190 380 1190 392 L 1190 783 Q 1190 795 1178 795 L 1150 795" fill="none" stroke="#475569" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" marker-start="url(#md-5-dfd-nivel-2c-dfd2c-ar-slate-start)" marker-end="url(#md-5-dfd-nivel-2c-dfd2c-ar-slate)" opacity="1"></path>
    <g>
    <circle cx="1190" cy="620" r="17.8" fill="#475569"></circle>
    <text x="1190" y="626.41" class="mono" style="font-size:16.73px;font-weight:750;fill:#ffffff;text-anchor:middle">F11</text>
  </g>
    <text x="1210" y="612" style="font-size:15.13px;font-weight:650;fill:#475569">acuerdos</text>

    <path d="M 1150 350 L 1240 350" fill="none" stroke="#475569" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#md-5-dfd-nivel-2c-dfd2c-ar-slate)" opacity="1"></path>
    <g>
    <circle cx="1195" cy="350" r="17.8" fill="#475569"></circle>
    <text x="1195" y="356.41" class="mono" style="font-size:16.73px;font-weight:750;fill:#ffffff;text-anchor:middle">F12</text>
  </g>
    <text x="1195" y="325" style="font-size:15.13px;font-weight:650;fill:#475569;text-anchor:middle">acuerdo activo</text>

    <!-- P12 -->
    <path d="M 1390 160 L 1390 300" fill="none" stroke="#475569" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" marker-start="url(#md-5-dfd-nivel-2c-dfd2c-ar-slate-start)" marker-end="url(#md-5-dfd-nivel-2c-dfd2c-ar-slate)" opacity="1"></path>
    <g>
    <circle cx="1390" cy="260" r="17.8" fill="#475569"></circle>
    <text x="1390" y="266.41" class="mono" style="font-size:16.73px;font-weight:750;fill:#ffffff;text-anchor:middle">F13</text>
  </g>
    <text x="1400" y="232" style="font-size:15.13px;font-weight:650;fill:#475569">gestión / reportes</text>

    <path d="M 1390 400 L 1390 650" fill="none" stroke="#475569" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="6 4" marker-end="url(#md-5-dfd-nivel-2c-dfd2c-ar-slate)" opacity="1"></path>
    <g>
    <circle cx="1390" cy="520" r="17.8" fill="#475569"></circle>
    <text x="1390" y="526.41" class="mono" style="font-size:16.73px;font-weight:750;fill:#ffffff;text-anchor:middle">F14</text>
  </g>
    <text x="1430" y="514" style="font-size:15.13px;font-weight:650;fill:#475569">consulta D1–D6</text>
  
  </svg>

</details>

**Figura 4** · DFD nivel 2C

**Figura.** FIG. 4
**Dinero, reputación y gobierno.** P09 registra el pago en efectivo y sus correcciones, P10 califica, P11 gestiona patrocinios y P12 administra. DR es una vista de lectura para reportes, no una tabla normalizada. El color identifica el tipo de elemento y el círculo con flecha marca al mismo actor en otra función.

<a id="p5-15-p09-registrar-pagos"></a>
#### P09 · Registrar pagos

Recibe la confirmación del pago en efectivo, la corrección del administrador y las incidencias. Actualiza D3 con el monto, el estado y una referencia de registro; la plataforma no mueve dinero. La corrección o anulación son transiciones del mismo registro, no viajes nuevos.

<a id="p5-16-p10-calificar-servicio"></a>
#### P10 · Calificar servicio

Valida que el viaje esté finalizado y que no exista otra calificación. Guarda puntuación y comentario en D4. La reputación del conductor se calcula como promedio, no se almacena duplicada en `usuario`.

<a id="p5-17-p11-gestionar-patrocinio"></a>
#### P11 · Gestionar patrocinio

Gestiona patrocinadores y acuerdos en D5 y D6. Un acuerdo tiene vigencia y monto propios; el tipo de alianza preferente vive en el patrocinador. El estado del acuerdo dispara F12 hacia P12.

<a id="p5-18-p12-controlar-perfiles"></a>
#### P12 · Controlar perfiles

Consulta D1–D6 y produce reportes desde DR. No modifica D3 directamente: cualquier ajuste del registro de pago pasa por P09 para conservar la auditoría.

> **DR no es una tabla:** representa el conjunto de vistas y consultas agregadas que alimentan los reportes. No tiene clave primaria ni se normaliza porque no almacena hechos nuevos; solo lee D1–D6.

> **Nota de MVP:** en las figuras, «liquidación» y «reverso» se leen como confirmación y corrección del registro del pago en efectivo; ConchoGo no transfiere dinero.

**06**

<a id="p5-19-diccionario-de-almacenes"></a>
### Diccionario de almacenes

Seis almacenes lógicos y un almacén de reportes. Cada uno se corresponde con una o más tablas del modelo E-R.

| ID | Almacén | Contenido | Clave | Procesos | Acceso |
| --- | --- | --- | --- | --- | --- |
| `D1` | **USUARIO** | `usuario`, `pasajero`, `motoconchista`, `administrador`. | id_usuario | P01, P02, P04, P05, P12 | Lectura / escritura |
| `D2` | **VIAJE** | `viaje`: origen, destino, estado, distancia, tarifa y fechas. | id_viaje | P03–P08, P10, P12 | Lectura / escritura |
| `D3` | **PAGO** | `pago`: monto, método = efectivo, estado y referencia opcional. | id_pago | P09, P12 | Lectura / escritura |
| `D4` | **CALIFICACION** | `calificacion`: puntuación, comentario y fecha. | id_calificacion | P10, P12 | Lectura / escritura |
| `D5` | **PATROCINADOR** | `patrocinador`: empresa, contacto, tipo de alianza y estado. | id_patrocinador | P11, P12 | Lectura / escritura |
| `D6` | **ACUERDO_PATROCINIO** | `acuerdo_patrocinio`: monto, vigencia, estado y responsables. | id_acuerdo | P11, P12 | Lectura / escritura |
| `DR` | **REPORTES · VISTA** | Vistas `v_usuario_rol` y `v_acuerdo_vigente` más agregados de D1–D6. | — (vista) | P12 | Solo lectura |

> **D5 y D6 están separados por diseño:** un patrocinador puede existir sin acuerdo y un acuerdo no se entiende sin patrocinador. Sus ciclos de vida y reglas de borrado son distintos, por eso el DFD los trata como almacenes diferentes.

**07**

<a id="p5-20-inventario-de-flujos"></a>
### Inventario de flujos

Numeración por diagrama. En los flujos bidireccionales, la etiqueta describe el par solicitud/respuesta; el detalle de cada dirección está en la tabla de interfaces del contexto.

<a id="p5-21-nivel-1-f1-f14"></a>
#### Nivel 1 · F1–F14

| ID | Origen → destino | Datos | Tipo |
| --- | --- | --- | --- |
| `F1` | Pasajero ↔ 1.0 Identidad | Registro y sesión. | Bidireccional |
| `F2` | Pasajero ↔ 2.0 Viaje | Solicitud y confirmación. | Bidireccional |
| `F3` | Pasajero ↔ 3.0 Pagos | Pago del viaje y comprobante. | Bidireccional |
| `F4` | Motoconchista ↔ 1.0 Identidad | Registro y sesión. | Bidireccional |
| `F5` | Motoconchista ↔ 2.0 Viaje | Oferta y estado del viaje. | Bidireccional |
| `F6` | 3.0 Pagos → Motoconchista | Liquidación. | Salida |
| `F7` | Administrador ↔ 3.0 Pagos | Autorización y reporte. | Bidireccional |
| `F8` | Administrador ↔ 4.0 Servicio y gobierno | Gestión y reportes. | Bidireccional |
| `F9` | Patrocinador ↔ 4.0 Servicio y gobierno | Convenios y métricas. | Bidireccional |
| `F10` | 1.0 Identidad → 2.0 Viaje | Identidad y rol. | Interno |
| `F11` | 2.0 Viaje → 3.0 Pagos | Viaje y tarifa. | Interno |
| `F12` | 3.0 Pagos → 4.0 Servicio y gobierno | Transacciones. | Interno |
| `F13` | 2.0 Viaje → 4.0 Servicio y gobierno | Viaje finalizado para calificar. | Interno |
| `F14` | Administrador → 1.0 Identidad | Sesión y rol administrativo. | Entrada |

<a id="p5-22-nivel-2a-f1-f8"></a>
#### Nivel 2A · F1–F8

| ID | Origen → destino | Datos | Tipo |
| --- | --- | --- | --- |
| `F1` | Pasajero ↔ P01 | Datos de registro. | Bidireccional |
| `F2` | Motoconchista ↔ P01 | Datos de registro. | Bidireccional |
| `F3` | P01 → P02 | Usuario creado. | Interno |
| `F4` | P01 → D1 | Nuevo usuario y rol. | Escritura |
| `F5` | Pasajero ↔ P02 | Credenciales y sesión. | Bidireccional |
| `F6` | Motoconchista ↔ P02 | Credenciales y sesión. | Bidireccional |
| `F7` | Administrador ↔ P02 | Credenciales y sesión. | Bidireccional |
| `F8` | P02 ↔ D1 | Verificación y actualización de sesión. | Lectura / escritura |

<a id="p5-23-nivel-2b-f1-f17"></a>
#### Nivel 2B · F1–F17

| ID | Origen → destino | Datos | Tipo |
| --- | --- | --- | --- |
| `F1` | Pasajero ↔ P03 | Origen y destino. | Bidireccional |
| `F2` | P03 → D2 | Nueva solicitud. | Escritura |
| `F3` | D2 → P04 | Viajes pendientes. | Lectura |
| `F4` | D1 → P04 | Disponibilidad de conductores. | Lectura |
| `F5` | P04 → P05 | Candidatos. | Interno |
| `F6` | P05 ↔ Motoconchista | Solicitud y respuesta. | Bidireccional |
| `F7` | P05 → D2 | Asignación. | Escritura |
| `F8` | P05 → Pasajero | Conductor asignado y ETA. | Salida |
| `F9` | P05 → P07 | Viaje activo. | Interno |
| `F10` | Pasajero ↔ P06 | Cancelación. | Bidireccional |
| `F11` | P06 → D2 | Estado cancelado. | Escritura |
| `F12` | P06 ↔ Motoconchista | Cancelación del conductor. | Bidireccional |
| `F13` | P07 ↔ Motoconchista | En camino, inicio y fin. | Bidireccional |
| `F14` | P07 → P08 | Viaje finalizado. | Interno |
| `F15` | P08 ↔ D2 | Distancia y tarifa. | Lectura / escritura |
| `F16` | P08 → P09 | Monto a cobrar. | Interno |
| `F17` | P08 → Pasajero | Tarifa confirmada y recibo. | Salida |

<a id="p5-24-nivel-2c-f1-f14"></a>
#### Nivel 2C · F1–F14

| ID | Origen → destino | Datos | Tipo |
| --- | --- | --- | --- |
| `F1` | Pasajero → P09 | Confirmación del pago en efectivo. | Entrada |
| `F2` | P09 → Motoconchista | Confirmación del registro del pago. | Salida |
| `F3` | Administrador → P09 | Corrección o anulación del registro. | Entrada |
| `F4` | P09 ↔ D3 | Pagos y estados. | Lectura / escritura |
| `F5` | P09 → P10 | Pago confirmado. | Interno |
| `F6` | Pasajero → P10 | Puntuación y comentario. | Entrada |
| `F7` | P10 ↔ D4 | Calificaciones. | Lectura / escritura |
| `F8` | P10 ↔ D2 | Validación del viaje. | Lectura |
| `F9` | Patrocinador → P11 | Convenio y publicidad. | Entrada |
| `F10` | P11 ↔ D5 | Patrocinadores. | Lectura / escritura |
| `F11` | P11 ↔ D6 | Acuerdos. | Lectura / escritura |
| `F12` | P11 → P12 | Acuerdo activo. | Interno |
| `F13` | Administrador ↔ P12 | Gestión y reportes. | Bidireccional |
| `F14` | P12 ↔ DR | Consulta de D1–D6. | Solo lectura |

**08**

<a id="p5-25-convenciones-y-verificacion"></a>
### Convenciones y verificación

Cómo se numeran los elementos y qué garantiza que los cuatro diagramas sean consistentes entre sí.

<a id="p5-26-procesos"></a>
#### Procesos

Los agregados usan `1.0`–`4.0`; los procesos detallados usan `P01`–`P12`. Cada P pertenece a un solo dominio y a un solo DFD de nivel 2.

<a id="p5-27-almacenes"></a>
#### Almacenes

`D1`–`D6` son almacenes lógicos; `DR` es un almacén de reportes de solo lectura. En el nivel 1, D5 y D6 aparecen agregados como D5–D6; el nivel 2 los desdobla. Cada D se traza a una tabla del modelo E-R.

<a id="p5-28-flujos"></a>
#### Flujos

La numeración es local a cada diagrama. Los flujos externos conservan el sentido del contexto; los internos se marcan como *interno*, *lectura* o *escritura*.

<a id="p5-29-que-muestra-y-que-no-muestra-un-dfd"></a>
#### Qué muestra y qué no muestra un DFD

- **Muestra:** procesos, flujos, almacenes y actores; entradas y salidas de cada transformación.

- **No muestra:** secuencia temporal, decisiones, condiciones, protocolos ni diseño de interfaz.

- **Tampoco muestra:** el modelo físico de índices, triggers o transacciones; eso pertenece al DDL y a la arquitectura.

- **Los cruces de líneas** no implican conexión: solo los extremos con flecha indican un flujo.

<a id="p5-30-checklist-de-consistencia"></a>
#### Checklist de consistencia

- Todo P01–P12 aparece en un DFD de nivel 2 y en el inventario.

- Todo almacén D1–D6 tiene tabla y clave en el modelo E-R; DR es una vista.

- Todo flujo tiene origen, destino y datos; los bidireccionales se leen como par solicitud/respuesta.

- Los actores del nivel 1 son los mismos cuatro del contexto.

- Las interfaces F1–F8 del contexto se trazan a los procesos y flujos internos.

- Las reglas de estado de P05–P09 coinciden con los `CHECK` y la máquina de estados del modelo E-R.

> **Verificación global:** los cuatro diagramas cubren los veintiún acontecimientos, los doce procesos, los seis almacenes lógicos y las ocho interfaces externas. Ningún proceso lee o escribe un almacén que no exista en el modelo E-R.

---

## Archivos relacionados

- `Diagramas-ConchoGo-carta.pdf` — edición de impresión en papel carta (6 páginas, un nivel por hoja).
- `diagramas-print.html` — fuente HTML de la edición de impresión.
- `index.html`, `memoria.html`, `modelo-er.html`, `contexto.html`, `dfd.html` — dossier web original.
- `ConchoGo-memoria.md` — memoria del proyecto como archivo independiente.

Para regenerar este archivo: `node tools/export-md.mjs`.
