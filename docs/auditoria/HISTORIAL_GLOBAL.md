# Historial global de sesiones

Índice cronológico inverso: lo más reciente primero. Cada entrada apunta al informe detallado guardado en esta misma carpeta.

## 2026-12-07 · PC-JOSE1 (presentación uniforme del pseudocódigo de 1.7)

- **Resumen:** Se corrigió el aspecto del pseudocódigo de 1.7: cada algoritmo pasó a una tabla de una sola celda con borde fino y fondo claro uniformes, en lugar de bordes y sombreados por párrafo que se escalonaban con la sangría.
- **Avance:** Bloques de 10,5 pt con interlineado cómodo, cierres alineados con su apertura, filas que no se parten entre páginas y títulos nunca huérfanos. 1.7 vuelve a ocupar las páginas 19–21 del PDF (33 páginas, Carta). DOCX con 31 tablas (19 originales + 12 algoritmos) y 9 imágenes; fuera de 1.2.1 y 1.7, 0 diferencias. Verificación: 17 de 17 apartados, 12 procesos, 0 errores; 0 `US$`, 0 `[PENDIENTE]`, 0 desbordes. Revisión visual: profesional.
- **Pendiente:** Validar o rehacer los DFD de nivel 1 y 2A/2B/2C; confirmar ediciones, años y URLs de la bibliografía; decidir el framework (Vite recomendado).
- **Detalle:** [2026-12-07_1344_PC-JOSE1.md](./2026-12-07_1344_PC-JOSE1.md)

## 2026-12-07 · PC-JOSE1 (factibilidad en RD$ y 1.7 en pseudocódigo)

- **Resumen:** La tabla económica de 1.2.1 pasó a RD$ y las doce fichas de 1.7 se sustituyeron por algoritmos en pseudocódigo con `Inicio`, `Mientras`, `Entonces`, `Fin`, `Bucle` y `De lo contrario`.
- **Avance:** 1.2.1 estima frontend RD$350,00/mes, base de datos y autenticación RD$600,00/mes, mapas RD$450,00/mes, dominio RD$60,00/mes y correo RD$100,00/mes; total RD$1.560,00/mes y RD$18.720,00/año con dominio, o RD$1.500,00/mes y RD$18.000,00/año sin dominio. Se parcheó el DOCX manual por bloques y se conservaron 19 tablas y 9 imágenes; fuera de 1.2.1 y 1.7 no hubo diferencias. Se regeneraron web, Markdown, dossier y PDF con Word COM. Verificación: 17 de 17 apartados, 12 procesos, 0 errores; DOCX con 12 `Inicio` y 12 `Fin`; PDF de 32 páginas con 1.7 en las páginas 19–21, sin `US$` ni `[PENDIENTE]`.
- **Pendiente:** Validar o rehacer los DFD de nivel 1 y 2A/2B/2C; confirmar ediciones, años y URLs de la bibliografía; decidir el framework (Vite recomendado).
- **Detalle:** [2026-12-07_1321_PC-JOSE1.md](./2026-12-07_1321_PC-JOSE1.md)

## 2026-12-04 · PC-JOSE1 (costos del MVP y 1.7 con Begin/End y preguntas)

- **Resumen:** Se añadieron valores concretos al estudio de factibilidad económica (1.2.1) y las doce fichas de proceso (1.7) pasaron a combinar Begin / Input / Output / End con las cuatro preguntas solicitadas.
- **Avance:** 1.2.1 estima hosting, base de datos, mapas y correo en US$0,00, dominio opcional por US$12,00 al año, sin pasarela por el pago en efectivo, sin ingresos ni comisión, y un esfuerzo de 240 a 300 horas. Se parcheó el DOCX manual por bloques, se regeneraron web, Markdown y dossier desde el contenido compartido y se exportó el PDF con Word COM. Verificación: 17 de 17 apartados, 12 procesos, 0 errores; DOCX con 9 imágenes, 19 tablas y 12 fichas completas; PDF de 35 páginas sin `[PENDIENTE]`.
- **Pendiente:** Validar o rehacer los DFD de nivel 1 y 2A/2B/2C; confirmar ediciones, años y URLs de la bibliografía; decidir el framework (Vite recomendado).
- **Detalle:** [2026-12-04_0229_PC-JOSE1.md](./2026-12-04_0229_PC-JOSE1.md)

## 2026-12-03 · PC-JOSE1 (base de datos en el contexto y 1.7 por preguntas)

- **Resumen:** Se incorporó la base de datos relacional al diagrama de contexto, separada del proceso y fuera de su frontera, y se sustituyeron las especificaciones Begin – Input – Output – End de 1.7 por las cuatro preguntas solicitadas.
- **Avance:** Se parcheó directamente el DOCX editado a mano (sin reconstruirlo) para conservar sus correcciones, se reemplazó la imagen del contexto por la que incluye PostgreSQL, nueve tablas y los almacenes D1–D6 fuera de la frontera, y se regeneró el PDF con Word COM. Verificación: 17 de 17 apartados, 12 procesos, 0 errores; DOCX con 9 imágenes, 19 tablas y 0 Begin; PDF de 32 páginas.
- **Pendiente:** Validar o rehacer los DFD de nivel 1 y 2A/2B/2C; confirmar ediciones, años y URLs de la bibliografía; decidir el framework (Vite recomendado).
- **Detalle:** [2026-12-03_0306_PC-JOSE1.md](./2026-12-03_0306_PC-JOSE1.md)

## 2026-12-01 · PC-JOSE1 (entregables incorporados al repositorio)

- **Resumen:** Se subieron al repositorio las copias regeneradas de `ConchoGo-Memoria.docx` y `ConchoGo-Memoria.pdf`.
- **Avance:** Verificadas por SHA-256 contra `Default Project` (idénticas) y pusheadas en `1df1fc5`; se actualizó `CONTEXTO_GENERAL.md` para reflejar que los entregables ya viven también aquí.
- **Pendiente:** Los mismos de la sesión 0035: diagramas, bibliografía, framework y programación.
- **Detalle:** [2026-12-01_0035_PC-JOSE1.md](./2026-12-01_0035_PC-JOSE1.md)

## 2026-12-01 · PC-JOSE1 (cronograma real en la memoria)

- **Resumen:** Se integró el cronograma aportado en 1.11, con 20 actividades distribuidas en 10 semanas de octubre a diciembre, en lugar de la tabla propuesta de enero–abril de 2027.
- **Avance:** Se añadió `cronograma-conchogo.png` como figura 4 en web/MD y figura 9 en DOCX/PDF, con un análisis por fases. Se ajustó el generador para mostrar la imagen al 75 % del ancho útil y se actualizó el verificador. Se hicieron `pull --rebase` previo por los cambios de PC-JOSE2 y regeneración de los cuatro entregables. Verificación: 0 errores, PDF de 29 páginas, DOCX con 9 imágenes y 19 tablas.
- **Pendiente:** Rehacer diagramas, confirmar bibliografía y el año del cronograma si el centro lo pide, y decidir el framework (Vite recomendado).
- **Detalle:** [2026-12-01_0035_PC-JOSE1.md](./2026-12-01_0035_PC-JOSE1.md)

## 2026-11-30 · PC-JOSE2 (clon del repositorio y alta de la PC)

- **Resumen:** Esta laptop se conectó al servidor Git, descargó todos los archivos versionados y registró su sección de auditoría como PC-JOSE2.
- **Avance:** Se creó `.machine-id` local con el nombre confirmado por el usuario, se clonó `conchogo` en `main` con `HEAD = origin/main = 0cbf4a2` sin divergencia, se descifró el blob de Supabase en un `.env` ignorado por Git y se corrigió el puntero `ESTADO_ULTIMO_CAMBIO.json`, que estaba rezagado en `abd8470`. Se inició sesión en GitHub con Git Credential Manager (cuenta `JosePachecoMC`) y se pusheó el commit de cierre `2d6fed6`.
- **Pendiente:** Confirmar `[PENDIENTE: framework]` (Vite recomendado); diagramas E-R/contexto/DFD y bibliografía; rotar secretos si se expusieron; programación en enero de 2027.
- **Detalle:** [2026-11-30_2328_PC-JOSE2.md](./2026-11-30_2328_PC-JOSE2.md)

## 2026-11-30 · PC-JOSE1 (cierre de la memoria y pantallas)

- **Resumen:** La memoria quedó cerrada: se retiraron los avisos explicativos de `[PENDIENTE]` y la tabla de pantallas de 1.10 se sustituyó por las dos capturas aportadas (app del pasajero y panel de administración).
- **Avance:** Se convirtieron las capturas a PNG, se integraron en web, Markdown, DOCX y PDF con pies de figura y una nota de alcance (pago en efectivo, sin comisión). Se actualizaron el verificador y el Anexo A con los nombres P01–P12 en infinitivo. Verificación: 0 errores, PDF de 28 páginas y DOCX de 8 imágenes y 20 tablas; quedan 6 `[PENDIENTE]` (cinco diagramas y bibliografía). Se sincronizaron las copias de contexto `ConchoGo-memoria.md` y `ConchoGo-completo.md`.
- **Pendiente:** Rehacer el modelo E-R, el contexto y los DFD; confirmar la bibliografía; validar las capturas con el docente.
- **Detalle:** [2026-11-30_1524_PC-JOSE1.md](./2026-11-30_1524_PC-JOSE1.md)

## 2026-11-30 · PC-JOSE1 (secreto de Supabase y guía de sincronización)

- **Resumen:** Token `sbp_` de Supabase guardado en claro solo en `.env` y cifrado en `secrets/supabase.env.enc` para distribuirlo por Git sin publicarlo.
- **Avance:** Se creó `tools/secret-store.mjs` (AES-256-GCM + scrypt), se generó una frase local ignorada por Git, se verificó cifrado/descifrado y se documentó el protocolo completo en un MD del Escritorio. Se actualizó `CONTEXTO_GENERAL.md`. Se añadió `.env.vercel` como plantilla de importación para Vercel, sin credenciales reales. Git se usó con ruta absoluta (2.56.1, no en PATH): commit `069963d` pusheado, `HEAD = origin/main`, sin divergencia.
- **Pendiente:** El usuario entregó URL, publishable key, secret key y JWKS URL; ya están en `.env`, en el blob cifrado y (solo lo público) en `.env.vercel`. Sigue abierto `[PENDIENTE: framework]`; compartir la frase por canal seguro; añadir `C:\Program Files\Git\cmd` al PATH. No se hizo ninguna edición en la base de datos.
- **Detalle:** [2026-11-30_0142_PC-JOSE1.md](./2026-11-30_0142_PC-JOSE1.md)

## 2026-11-30 · PC-JOSE1 (sincronización con GitHub)

- **Resumen:** Repositorio de contexto publicado en GitHub; `main` reemplazado con autorización del usuario.
- **Avance:** Se configuró `origin`, se hizo `push --force-with-lease` y se verificó que local y remoto coinciden en `4e71422`. Se retiró del remoto el contenido anterior sin base común.
- **Pendiente:** Comenzar la programación en enero de 2027.
- **Detalle:** [2026-11-30_0125_PC-JOSE1.md](./2026-11-30_0125_PC-JOSE1.md)

## 2026-11-30 · PC-JOSE1 (corrección)

- **Resumen:** La carpeta quedó solo con archivos de contexto, limpia para la programación de enero de 2027.
- **Avance:** Se retiraron los HTML, el PDF, el DOCX, `package*.json` y las carpetas `src/`, `tools/`, `assets/`. Se reinició el historial Git local porque nada se había pusheado. Se actualizaron `CONTEXTO_GENERAL.md` y `ESTADO_ULTIMO_CAMBIO.json`.
- **Detalle:** [2026-11-30_0121_PC-JOSE1.md](./2026-11-30_0121_PC-JOSE1.md)

## 2026-11-30 · PC-JOSE1 (sesión inicial, corregida)

- **Resumen:** Preparación inicial del repositorio; la copia de entregables fue retirada en la sesión 0121.
- **Avance:** Se crearon `AGENTS.md`, `CONTEXTO_GENERAL.md`, `ESTADO_ULTIMO_CAMBIO.json`, `.gitignore`, `.machine-id` y la bitácora.
- **Detalle:** [2026-11-30_0119_PC-JOSE1.md](./2026-11-30_0119_PC-JOSE1.md)

---

Plantilla para nuevas sesiones: [PLANTILLA_SESION.md](./PLANTILLA_SESION.md)
