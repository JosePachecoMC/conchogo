# CONTEXTO_GENERAL.md — ConchoGo

Documento maestro y estable del proyecto. Solo se actualiza cuando cambia la arquitectura, el alcance o las reglas globales. El detalle diario vive en `docs/auditoria/`.

## Visión y alcance

ConchoGo es una plataforma web que conecta pasajeros con motoconchistas en Hato Mayor del Rey, República Dominicana. Publica la oferta disponible, estima la tarifa y conserva el historial de viajes. El trabajo actual comprende la memoria académica (Carta, justificada), sus entregables y la preparación del entorno de desarrollo multi-PC.

## Sincronización entre PCs

- Servidor central: **repositorio Git** (GitHub / GitLab / Gitea). Sin servicios externos de sincronización.
- Cada PC tiene `.machine-id` local y no versionado; se crea antes de cualquier otra acción.
- Puntero rápido: `ESTADO_ULTIMO_CAMBIO.json` en la raíz.
- Bitácora: `docs/auditoria/HISTORIAL_GLOBAL.md` e informes `YYYY-MM-DD_HHMM_<PC-ID>.md`.
- Reglas operativas completas: `AGENTS.md`.

## Gestión de secretos compartidos

- Los secretos nunca se versionan en claro: `.env`, `.env.*`, `.secret-passphrase` y `.machine-id` están en `.gitignore`.
- Para compartirlos entre PCs se versiona únicamente `secrets/*.enc`, cifrado con `tools/secret-store.mjs` (AES-256-GCM + scrypt). Git sigue siendo el único servidor de archivos.
- La frase de descifrado se entrega por un canal seguro, fuera de GitHub, y se guarda en `.secret-passphrase` en cada PC.
- Procedimiento detallado y credenciales de Supabase: `C:\Users\Administrator\Desktop\ConchoGo_Guia_IA_y_Secretos.md` (archivo local, no versionado).

## Stack de la aplicación (distinto del mecanismo de sincronización)

- Frontend: React.
- Backend: API en Node.js / Express.
- Base de datos y autenticación: PostgreSQL mediante **Supabase**.
- Publicación del frontend: **Vercel**.
- Mapas: Leaflet + OpenStreetMap; distancia con Haversine × 1.3.
- Tiempo real: Supabase Realtime o Socket.io; para demo se admite consulta cada cinco segundos.
- Pago: efectivo. La aplicación solo registra monto y estado; no maneja dinero ni aplica comisión en la validación.

## Reglas de negocio

- Roles de acceso: Pasajero, Motoconchista, Administrador.
- El Patrocinador es un aliado externo: no tiene credenciales de acceso; se gestiona como entidad en P11.
- Procesos P01–P12 en infinitivo: Registrar cuentas, Iniciar sesión, Solicitar viaje, Buscar conductores, Asignar conductor, Cancelar solicitud, Gestionar viaje, Calcular precio, Registrar pagos, Calificar servicio, Gestionar patrocinio, Controlar perfiles.
- GPS: el navegador entrega ubicación solo con HTTPS y, en móvil, el seguimiento se corta si se cierra la pestaña; el MVP asume que el conductor mantiene la app abierta.
- Sin comisión ni ganancias durante la validación. Patrocinio como línea futura, no como ingreso confirmado.
- Cronograma: 12 semanas, enero de 2027 a inicios de abril de 2027.

## Convenciones de la memoria

- Papel Carta, Times New Roman 12 (títulos 14), texto justificado, margen izquierdo 3 cm y resto 2,5 cm.
- Apartados exactos 1 a 1.11 según la memoria académica.
- Los datos no verificables se marcan con `[PENDIENTE: ...]`.
- El nombre `MotoUber` solo se conserva en la cita de la fuente original; en el resto del proyecto se usa `ConchoGo`.
- El organigrama (`assets/img/organigrama-conchogo.png`) fue proporcionado por el equipo: conservar sin editar.
- Las fuentes editables de la memoria (`src/pages/` y `tools/build-memoria-doc.mjs`) están hoy en `C:\Users\Administrator\Documents\Default Project`; aquí solo se conservan los MD de contexto.

## Estado global

- Esta carpeta contiene **solo archivos de contexto** y queda limpia para iniciar la programación en enero de 2027. No incluye código, dependencias ni entregables.
- Los entregables (`ConchoGo-Memoria.pdf`, `ConchoGo-Memoria.docx`, web generada y `ConchoGo-completo.md`) y sus fuentes (`src/`, `tools/`, `assets/`) permanecen en `C:\Users\Administrator\Documents\Default Project` y se incorporarán a este repositorio cuando se decida.
- Pendientes vigentes de la memoria: rehacer modelo E-R, diagrama de contexto, DFD nivel 1 y DFD 2A/2B/2C; capturas o bocetos reales de pantallas; confirmar ediciones, años y URLs de la bibliografía.
- Nota: el DOCX de `Default Project` quedó abierto en Word y debe regenerarse con las últimas marcas cuando se cierre.
