#!/usr/bin/env node
/**
 * secret-store.mjs — almacén cifrado de secretos compartidos a través de Git.
 *
 * Problema que resuelve:
 *   AGENTS.md exige que Git sea el ÚNICO servidor de archivos y prohíbe subir
 *   secretos en claro (.env, tokens, claves). Pero las demás PCs necesitan
 *   acceder a esos valores. La solución es versionar solo un blob cifrado y
 *   compartir la frase de descifrado por un canal seguro, fuera de GitHub.
 *
 * Cómo se usa (siempre desde la raíz del repositorio):
 *   node tools/secret-store.mjs encrypt .env secrets/supabase.env.enc
 *   node tools/secret-store.mjs decrypt secrets/supabase.env.enc .env
 *
 * La frase se lee, en este orden:
 *   1) variable de entorno CONCHOGO_SECRET_PASSPHRASE
 *   2) archivo local .secret-passphrase (ignorado por Git)
 *
 * Detalles técnicos:
 *   - AES-256-GCM (cifrado autenticado: detecta cualquier manipulación).
 *   - La clave se deriva con scrypt a partir de la frase + una salt aleatoria.
 *   - Cada ejecución de encrypt genera salt e IV nuevos, aunque el texto cambie poco.
 *   - El archivo .enc es texto JSON en Base64; es seguro subirlo a GitHub.
 *
 * Nunca imprime el secreto en claro salvo que se pida decrypt sin archivo de salida.
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import {
  randomBytes,
  scryptSync,
  createCipheriv,
  createDecipheriv,
} from 'node:crypto';

const FORMATO = 'conchogo-secret-v1';
const ALGORITMO = 'aes-256-gcm';
const LONGITUD_SALT = 16;
const LONGITUD_IV = 12;
const LONGITUD_CLAVE = 32; // AES-256

/** Obtiene la frase de descifrado desde el entorno o desde el archivo local. */
function leerFrase() {
  if (process.env.CONCHOGO_SECRET_PASSPHRASE) {
    return process.env.CONCHOGO_SECRET_PASSPHRASE;
  }

  const rutaFrase = resolve(process.cwd(), '.secret-passphrase');
  if (existsSync(rutaFrase)) {
    const frase = readFileSync(rutaFrase, 'utf8').trim();
    if (frase) return frase;
  }

  throw new Error(
    'Falta la frase secreta. Crea .secret-passphrase en la raíz o exporta CONCHOGO_SECRET_PASSPHRASE.',
  );
}

/** Deriva una clave de 32 bytes a partir de la frase y la salt indicadas. */
function derivarClave(frase, salt) {
  return scryptSync(frase, salt, LONGITUD_CLAVE);
}

/** Asegura que el directorio padre exista antes de escribir un archivo. */
function asegurarDirectorio(ruta) {
  const carpeta = dirname(ruta);
  if (carpeta && !existsSync(carpeta)) {
    mkdirSync(carpeta, { recursive: true });
  }
}

/** Cifra un archivo en claro y escribe un JSON cifrado. */
function cifrar(rutaEntrada, rutaSalida, frase) {
  const contenido = readFileSync(resolve(rutaEntrada));
  const salt = randomBytes(LONGITUD_SALT);
  const iv = randomBytes(LONGITUD_IV);
  const clave = derivarClave(frase, salt);

  const cifrador = createCipheriv(ALGORITMO, clave, iv);
  const datos = Buffer.concat([cifrador.update(contenido), cifrador.final()]);
  const etiqueta = cifrador.getAuthTag();

  const sobre = {
    formato: FORMATO,
    cifrado: ALGORITMO,
    derivacion: 'scrypt',
    creado_utc: new Date().toISOString(),
    salt: salt.toString('base64'),
    iv: iv.toString('base64'),
    etiqueta: etiqueta.toString('base64'),
    datos: datos.toString('base64'),
  };

  const destino = resolve(rutaSalida);
  asegurarDirectorio(destino);
  writeFileSync(destino, `${JSON.stringify(sobre, null, 2)}\n`, 'utf8');
  console.log(`Cifrado correcto: ${rutaEntrada} -> ${rutaSalida}`);
}

/** Descifra un JSON cifrado y escribe el archivo en claro. */
function descifrar(rutaEntrada, rutaSalida, frase) {
  const sobre = JSON.parse(readFileSync(resolve(rutaEntrada), 'utf8'));
  if (sobre.formato !== FORMATO) {
    throw new Error(`Formato desconocido: ${sobre.formato}. Se esperaba ${FORMATO}.`);
  }

  const salt = Buffer.from(sobre.salt, 'base64');
  const iv = Buffer.from(sobre.iv, 'base64');
  const etiqueta = Buffer.from(sobre.etiqueta, 'base64');
  const datos = Buffer.from(sobre.datos, 'base64');
  const clave = derivarClave(frase, salt);

  const descifrador = createDecipheriv(ALGORITMO, clave, iv);
  descifrador.setAuthTag(etiqueta);
  // Si la frase es incorrecta o el archivo fue modificado, esta llamada lanza.
  const claro = Buffer.concat([descifrador.update(datos), descifrador.final()]);

  if (!rutaSalida) {
    process.stdout.write(claro);
    return;
  }

  const destino = resolve(rutaSalida);
  if (existsSync(destino) && !process.argv.includes('--force')) {
    throw new Error(
      `El destino ya existe: ${rutaSalida}. Usa --force para sobrescribirlo.`,
    );
  }
  asegurarDirectorio(destino);
  writeFileSync(destino, claro);
  console.log(`Descifrado correcto: ${rutaEntrada} -> ${rutaSalida}`);
}

const [comando, entrada, salida] = process.argv.slice(2);

try {
  if (comando === 'encrypt') {
    if (!entrada || !salida) {
      throw new Error('Uso: encrypt <archivo-claro> <archivo-cifrado>');
    }
    cifrar(entrada, salida, leerFrase());
  } else if (comando === 'decrypt') {
    if (!entrada) {
      throw new Error('Uso: decrypt <archivo-cifrado> [archivo-claro] [--force]');
    }
    descifrar(entrada, salida, leerFrase());
  } else {
    throw new Error(
      'Comando desconocido. Usa: encrypt <claro> <cifrado> | decrypt <cifrado> [claro]',
    );
  }
} catch (error) {
  console.error(`ERROR: ${error.message}`);
  process.exitCode = 1;
}
