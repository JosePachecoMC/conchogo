# AGENTS.md — Protocolo de trabajo ConchoGo (multi-PC con Git)

Instrucciones permanentes para OpenCode. Se aplican en **toda** sesión y en **cualquier** PC que clone este repositorio.

El servidor central de archivos es **únicamente Git** (GitHub, GitLab, Gitea o un servidor Git propio). No se usan servicios externos de sincronización. Vercel y Supabase pertenecen al stack de la aplicación, no al mecanismo de sincronización.

---

## 0. Identidad local (ANTES de leer o editar cualquier archivo)

1. Lee `.machine-id` en la raíz del proyecto. Debe contener un solo identificador, por ejemplo `PC-JOSE1`.
2. Si **no existe**, DETENTE: pregunta al usuario qué nombre se asignará a esta PC, crea `.machine-id` con ese valor exacto y solo entonces continúa.
3. `.machine-id` está en `.gitignore`: **nunca** se sube a Git. Cada PC tiene el suyo.

## 1. Protocolo de arranque (ANTES de editar código)

Ejecuta este flujo en orden:

- **Paso A — Identidad.** Verifica `.machine-id` según la sección 0.
- **Paso B — Servidor.** Ejecuta `git fetch origin`. Si no hay remoto (`git remote get-url origin` falla), informa que el repositorio está en modo local y continúa sin `pull`/`push`.
- **Paso C — Último cambio.** Determina la rama con `git branch --show-current` y lee el puntero del servidor con `git show origin/<rama>:ESTADO_ULTIMO_CAMBIO.json`. Compara `ultima_pc` contra `.machine-id`, y compara `git rev-parse HEAD` contra `git rev-parse @{u}`.
- **Paso D — Decisión.**

  **Caso 1 — Otra PC hizo el último cambio o el remoto va adelante.**
  1. Muestra un reporte: qué PC cambió, cuándo, qué avanzó y qué dejó pendiente, según `ESTADO_ULTIMO_CAMBIO.json` y el último `.md` de `docs/auditoria/`.
  2. Revisa `git status --porcelain`.
  3. Si el directorio está limpio: `git pull --rebase origin <rama>`.
  4. Si hay cambios locales: **no los sobrescribas**. Resguarda con `git stash push -m "auto-resguardo-antes-de-sync"`, ejecuta `git pull --rebase` y avisa al usuario del resguardo para revisarlo junto.

  **Caso 2 — Esta misma PC hizo el último cambio y remoto = local.**
  Confirma que el entorno está al día y muestra brevemente qué quedó pendiente de la sesión anterior.

  **Caso 3 — Divergencia (local sin subir + remoto nuevo de otra PC).**
  Detén cualquier edición. Explica qué archivos chocan y ayuda a fusionar o resolver sin perder trabajo de ninguna PC. **Nunca** forces un push ni descartes cambios sin confirmación.

## 2. Reglas durante el trabajo

- No edites archivos mientras haya una divergencia sin resolver.
- Respeta los `[PENDIENTE: ...]`: son datos que solo el usuario puede confirmar.
- Para regenerar entregables usa las fuentes en `src/`, `tools/` y `assets/`; no edites solo el HTML raíz.
- No subas `.machine-id`, `.env`, `node_modules/` ni temporales.

## 3. Protocolo de cierre / auditoría

Cuando termines un bloque de trabajo o el usuario diga «guarda», «audita» o «sincroniza»:

1. Crea o actualiza `docs/auditoria/YYYY-MM-DD_HHMM_<PC-ID>.md` usando `docs/auditoria/PLANTILLA_SESION.md`. Incluye PC responsable, fecha/hora, objetivo, archivos creados/modificados/eliminados, decisiones, problemas resueltos y tareas pendientes exactas.
2. Agrega una entrada nueva **arriba** en `docs/auditoria/HISTORIAL_GLOBAL.md`.
3. Actualiza `ESTADO_ULTIMO_CAMBIO.json` con esta PC, la fecha ISO en UTC, el SHA corto del commit, la ruta del informe, un resumen de una línea y el siguiente pendiente.
4. Si hubo cambios de arquitectura o alcance global, actualiza `CONTEXTO_GENERAL.md`. No lo llenes con logs diarios.
5. Ejecuta `git add .`, crea un commit descriptivo con prefijo `[<PC-ID>]` (ejemplo: `[PC-JOSE1] feat: implementa módulo de autenticación`) y `git push origin <rama>`.
6. Confirma al usuario que el servidor quedó actualizado. Si no hay remoto, deja el commit local y avisa que falta configurar `origin`.
