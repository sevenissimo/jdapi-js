import { MYJDDecodeException } from './exception.js';

/**
 * @constant
 * @type {TextEncoder}
 * @description Global TextEncoder instance for string-to-bytes conversion.
 */
export const ENC = new TextEncoder();
/**
 * @constant
 * @type {TextDecoder}
 * @description Global TextDecoder instance for bytes-to-string conversion.
 */
export const DEC = new TextDecoder();

/**
 * Converts an ArrayBuffer to its hexadecimal string representation.
 * @param {ArrayBuffer} buffer - The buffer to convert.
 * @returns {string} The hexadecimal string.
 */
export function bufferToHex(buffer) {
    return [...new Uint8Array(buffer)].map(x => x.toString(16).padStart(2, '0')).join('');
}

/**
 * Converts a hexadecimal string to an ArrayBuffer.
 * @param {string} hex - The hexadecimal string.
 * @returns {ArrayBuffer} The resulting buffer.
 */
export function hexToBuffer(hex) {
    if (typeof hex !== 'string' || !/^(?:[0-9a-fA-F]{2})*$/.test(hex)) {
        throw new MYJDDecodeException('Invalid hexadecimal string');
    }
    const bytes = new Uint8Array(hex.length / 2);
    for (let i = 0; i < bytes.length; i++) {
        bytes[i] = parseInt(hex.substr(i * 2, 2), 16);
    }
    return bytes.buffer;
}

/**
 * Converts a Base64 string to an ArrayBuffer.
 * @param {string} base64 - The Base64 string.
 * @returns {ArrayBuffer} The resulting buffer.
 */
export function base64ToBuffer(base64) {
    const binString = atob(base64);
    const bytes = new Uint8Array(binString.length);
    for (let i = 0; i < binString.length; i++) {
        bytes[i] = binString.charCodeAt(i);
    }
    return bytes.buffer;
}

/**
 * Converts an ArrayBuffer to a Base64 string.
 * @param {ArrayBuffer} buffer - The buffer to convert.
 * @returns {string} The Base64 string.
 */
export function bufferToBase64(buffer) {
    let binary = '';
    const bytes = new Uint8Array(buffer);
    const chunkSize = 0x8000;
    for (let i = 0; i < bytes.byteLength; i += chunkSize) {
        binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
    }
    return btoa(binary);
}

/**
 * Concatenates multiple ArrayBuffers or Uint8Arrays into a single Uint8Array.
 * @param {...(ArrayBuffer|Uint8Array)} buffers - Buffers to concatenate.
 * @returns {Uint8Array} The concatenated buffer.
 */
export function concatBuffers(...buffers) {
    const totalLen = buffers.reduce((acc, b) => acc + (b.byteLength || b.length), 0);
    const tmp = new Uint8Array(totalLen);
    let offset = 0;
    for (const b of buffers) {
        const u8 = b instanceof Uint8Array ? b : new Uint8Array(b);
        tmp.set(u8, offset);
        offset += u8.length;
    }
    return tmp;
}

/**
 * Splits a 32-byte token into IV (first half) and key (second half).
 * @param {ArrayBuffer} secretTokenBuffer - The 32-byte token.
 * @returns {{initVector: Uint8Array, keyRaw: Uint8Array}} Token halves.
 */
export function splitToken(secretTokenBuffer) {
    const secretToken = new Uint8Array(secretTokenBuffer);
    const half = Math.floor(secretToken.length / 2);
    return { initVector: secretToken.slice(0, half), keyRaw: secretToken.slice(half) };
}

/**
 * SHA-256 digest of the given bytes.
 * @param {BufferSource} data - Bytes to hash.
 * @param {Crypto} cryptoImpl - WebCrypto implementation.
 * @returns {Promise<ArrayBuffer>} Digest.
 */
export function sha256Digest(data, cryptoImpl) {
    return cryptoImpl.subtle.digest('SHA-256', data);
}

/**
 * HMAC-SHA256 signature, hex encoded.
 * @param {ArrayBuffer} keyBuffer - Signing key.
 * @param {string} data - Text to sign.
 * @param {Crypto} cryptoImpl - WebCrypto implementation.
 * @returns {Promise<string>} Hex signature.
 */
export async function hmacSha256Hex(keyBuffer, data, cryptoImpl) {
    const key = await cryptoImpl.subtle.importKey('raw', keyBuffer, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
    const signature = await cryptoImpl.subtle.sign('HMAC', key, ENC.encode(data));
    return bufferToHex(signature);
}

/**
 * AES-CBC encrypt with the token halves as IV/key.
 * @param {ArrayBuffer} secretTokenBuffer - The 32-byte token.
 * @param {string} dataStr - Plaintext.
 * @param {Crypto} cryptoImpl - WebCrypto implementation.
 * @returns {Promise<string>} Base64 ciphertext.
 */
export async function aesEncrypt(secretTokenBuffer, dataStr, cryptoImpl) {
    const { initVector, keyRaw } = splitToken(secretTokenBuffer);
    const key = await cryptoImpl.subtle.importKey('raw', keyRaw, { name: 'AES-CBC' }, false, ['encrypt']);
    const encryptedBuffer = await cryptoImpl.subtle.encrypt({ name: 'AES-CBC', iv: initVector }, key, ENC.encode(dataStr));
    return bufferToBase64(encryptedBuffer);
}

/**
 * AES-CBC decrypt with the token halves as IV/key.
 * @param {ArrayBuffer} secretTokenBuffer - The 32-byte token.
 * @param {string} dataBase64 - Base64 ciphertext.
 * @param {Crypto} cryptoImpl - WebCrypto implementation.
 * @returns {Promise<string>} Plaintext.
 */
export async function aesDecrypt(secretTokenBuffer, dataBase64, cryptoImpl) {
    const { initVector, keyRaw } = splitToken(secretTokenBuffer);
    const key = await cryptoImpl.subtle.importKey('raw', keyRaw, { name: 'AES-CBC' }, false, ['decrypt']);
    const decryptedBuffer = await cryptoImpl.subtle.decrypt({ name: 'AES-CBC', iv: initVector }, key, base64ToBuffer(dataBase64));
    return DEC.decode(decryptedBuffer);
}
