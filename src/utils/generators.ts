import { v4 as uuidv4, v1 as uuidv1 } from 'uuid';
import { nanoid, customAlphabet } from 'nanoid';
import CryptoJS from 'crypto-js';
import bcrypt from 'bcryptjs';
import forge from 'node-forge';
import nacl from 'tweetnacl';
import { KeyType, KeyGeneratorOptions, HashAlgorithm, AESMode } from '../types';

export const generateUUIDv4 = (): string => {
  return uuidv4();
};

export const generateUUIDv1 = (): string => {
  return uuidv1();
};

export const generateRandomString = (options: KeyGeneratorOptions): string => {
  let chars = '';

  if (options.includeUppercase) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  if (options.includeLowercase) chars += 'abcdefghijklmnopqrstuvwxyz';
  if (options.includeNumbers) chars += '0123456789';
  if (options.includeSpecialChars) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';

  if (chars.length === 0) chars = 'abcdefghijklmnopqrstuvwxyz0123456789';

  const customNanoid = customAlphabet(chars, options.length);
  const randomStr = customNanoid();

  return `${options.prefix}${randomStr}${options.suffix}`;
};

export const generateAPIKey = (options: KeyGeneratorOptions): string => {
  const key = nanoid(options.length || 32);
  return `${options.prefix || 'sk_'}${key}${options.suffix}`;
};

export const generateJWTSecret = (options: KeyGeneratorOptions): string => {
  const length = options.length || 64;
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  const customNanoid = customAlphabet(chars, length);
  return customNanoid();
};

export const generateHash = (input: string, algorithm: HashAlgorithm): string => {
  switch (algorithm) {
    case 'MD5':
      return CryptoJS.MD5(input).toString();
    case 'SHA1':
      return CryptoJS.SHA1(input).toString();
    case 'SHA256':
      return CryptoJS.SHA256(input).toString();
    case 'SHA512':
      return CryptoJS.SHA512(input).toString();
    default:
      return CryptoJS.SHA256(input).toString();
  }
};

export const generateHMAC = (input: string, secret: string, algorithm: HashAlgorithm = 'SHA256'): string => {
  switch (algorithm) {
    case 'MD5':
      return CryptoJS.HmacMD5(input, secret).toString();
    case 'SHA1':
      return CryptoJS.HmacSHA1(input, secret).toString();
    case 'SHA256':
      return CryptoJS.HmacSHA256(input, secret).toString();
    case 'SHA512':
      return CryptoJS.HmacSHA512(input, secret).toString();
    default:
      return CryptoJS.HmacSHA256(input, secret).toString();
  }
};

export const encodeBase64 = (input: string): string => {
  return CryptoJS.enc.Base64.stringify(CryptoJS.enc.Utf8.parse(input));
};

export const decodeBase64 = (input: string): string => {
  try {
    return CryptoJS.enc.Base64.parse(input).toString(CryptoJS.enc.Utf8);
  } catch (error) {
    throw new Error('Invalid Base64 string');
  }
};

export const generatePasswordHash = (password: string): string => {
  // Simulated bcrypt-like format (client-side only, not cryptographically secure for real use)
  const salt = nanoid(22);
  const hash = CryptoJS.SHA256(password + salt).toString().substring(0, 31);
  return `$2b$10$${salt}${hash}`;
};

// Real bcrypt implementation
export const generateBcryptHash = async (password: string, rounds: number = 10): Promise<string> => {
  const salt = await bcrypt.genSalt(rounds);
  return await bcrypt.hash(password, salt);
};

// AES Encryption
export const encryptAES = (plaintext: string, password: string, mode: AESMode = 'CBC'): string => {
  try {
    let encrypted: string;

    switch (mode) {
      case 'CBC':
        encrypted = CryptoJS.AES.encrypt(plaintext, password).toString();
        break;
      case 'CTR':
        encrypted = CryptoJS.AES.encrypt(plaintext, password, {
          mode: CryptoJS.mode.CTR,
          padding: CryptoJS.pad.NoPadding
        }).toString();
        break;
      case 'GCM':
        // CryptoJS doesn't support GCM natively, falling back to CBC
        encrypted = CryptoJS.AES.encrypt(plaintext, password).toString();
        break;
      default:
        encrypted = CryptoJS.AES.encrypt(plaintext, password).toString();
    }

    return encrypted;
  } catch (error) {
    throw new Error('Encryption failed');
  }
};

// AES Decryption
export const decryptAES = (ciphertext: string, password: string, mode: AESMode = 'CBC'): string => {
  try {
    let decrypted: CryptoJS.lib.WordArray;

    switch (mode) {
      case 'CBC':
        decrypted = CryptoJS.AES.decrypt(ciphertext, password);
        break;
      case 'CTR':
        decrypted = CryptoJS.AES.decrypt(ciphertext, password, {
          mode: CryptoJS.mode.CTR,
          padding: CryptoJS.pad.NoPadding
        });
        break;
      case 'GCM':
        // CryptoJS doesn't support GCM natively, falling back to CBC
        decrypted = CryptoJS.AES.decrypt(ciphertext, password);
        break;
      default:
        decrypted = CryptoJS.AES.decrypt(ciphertext, password);
    }

    return decrypted.toString(CryptoJS.enc.Utf8);
  } catch (error) {
    throw new Error('Decryption failed - wrong password or corrupted data');
  }
};

// RSA Key Pair Generation
export const generateRSAKeyPair = (keySize: number = 2048): { publicKey: string; privateKey: string } => {
  const keypair = forge.pki.rsa.generateKeyPair({ bits: keySize, e: 0x10001 });

  const publicKeyPem = forge.pki.publicKeyToPem(keypair.publicKey);
  const privateKeyPem = forge.pki.privateKeyToPem(keypair.privateKey);

  return {
    publicKey: publicKeyPem,
    privateKey: privateKeyPem
  };
};

// SSH Key Pair Generation (RSA format)
export const generateSSHKeyPair = (keySize: number = 2048): { publicKey: string; privateKey: string } => {
  const keypair = forge.pki.rsa.generateKeyPair({ bits: keySize, e: 0x10001 });

  // Convert to SSH format
  const publicKeySSH = forge.ssh.publicKeyToOpenSSH(keypair.publicKey, 'user@host');
  const privateKeySSH = forge.ssh.privateKeyToOpenSSH(keypair.privateKey);

  return {
    publicKey: publicKeySSH,
    privateKey: privateKeySSH
  };
};

// ED25519 Key Pair Generation
export const generateED25519KeyPair = (): { publicKey: string; privateKey: string } => {
  const keypair = nacl.sign.keyPair();

  // Convert to base64 for easy display
  const publicKeyB64 = Buffer.from(keypair.publicKey).toString('base64');
  const privateKeyB64 = Buffer.from(keypair.secretKey).toString('base64');

  return {
    publicKey: `ED25519-PUBLIC: ${publicKeyB64}`,
    privateKey: `ED25519-PRIVATE: ${privateKeyB64}`
  };
};

export const generateKeys = async (type: KeyType, options: KeyGeneratorOptions): Promise<Array<{
  value: string;
  publicKey?: string;
  privateKey?: string;
}>> => {
  const keys: Array<{
    value: string;
    publicKey?: string;
    privateKey?: string;
  }> = [];

  for (let i = 0; i < options.count; i++) {
    let result: {
      value: string;
      publicKey?: string;
      privateKey?: string;
    };

    switch (type) {
      case 'uuid-v4':
        result = { value: generateUUIDv4() };
        break;
      case 'uuid-v1':
        result = { value: generateUUIDv1() };
        break;
      case 'random-string':
        result = { value: generateRandomString(options) };
        break;
      case 'api-key':
        result = { value: generateAPIKey(options) };
        break;
      case 'jwt-secret':
        result = { value: generateJWTSecret(options) };
        break;
      case 'hash':
        result = { value: generateHash(options.inputText || '', options.hashAlgorithm || 'SHA256') };
        break;
      case 'hmac':
        result = { value: generateHMAC(options.inputText || '', options.secretKey || '', options.hashAlgorithm || 'SHA256') };
        break;
      case 'base64':
        result = { value: encodeBase64(options.inputText || '') };
        break;
      case 'password-hash':
        result = { value: generatePasswordHash(options.inputText || '') };
        break;
      case 'bcrypt':
        result = { value: await generateBcryptHash(options.inputText || '', options.bcryptRounds || 10) };
        break;
      case 'aes-encrypt':
        result = { value: encryptAES(options.inputText || '', options.secretKey || '', options.aesMode || 'CBC') };
        break;
      case 'aes-decrypt':
        try {
          result = { value: decryptAES(options.inputText || '', options.secretKey || '', options.aesMode || 'CBC') };
        } catch (error) {
          result = { value: `Error: ${error instanceof Error ? error.message : 'Decryption failed'}` };
        }
        break;
      case 'rsa-keypair':
        const rsaPair = generateRSAKeyPair(options.rsaKeySize || 2048);
        result = {
          value: 'RSA Key Pair Generated',
          publicKey: rsaPair.publicKey,
          privateKey: rsaPair.privateKey
        };
        break;
      case 'ssh-keypair':
        const sshPair = generateSSHKeyPair(options.rsaKeySize || 2048);
        result = {
          value: 'SSH Key Pair Generated',
          publicKey: sshPair.publicKey,
          privateKey: sshPair.privateKey
        };
        break;
      case 'ed25519-keypair':
        const ed25519Pair = generateED25519KeyPair();
        result = {
          value: 'ED25519 Key Pair Generated',
          publicKey: ed25519Pair.publicKey,
          privateKey: ed25519Pair.privateKey
        };
        break;
      default:
        result = { value: generateUUIDv4() };
    }

    keys.push(result);
  }

  return keys;
};
