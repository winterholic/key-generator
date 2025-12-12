export type KeyType =
  | 'uuid-v4'
  | 'uuid-v1'
  | 'random-string'
  | 'api-key'
  | 'jwt-secret'
  | 'hash'
  | 'hmac'
  | 'base64'
  | 'password-hash'
  | 'bcrypt'
  | 'aes-encrypt'
  | 'aes-decrypt'
  | 'rsa-keypair'
  | 'ssh-keypair'
  | 'ed25519-keypair';

export type HashAlgorithm = 'MD5' | 'SHA1' | 'SHA256' | 'SHA512';
export type AESMode = 'CBC' | 'CTR' | 'GCM';
export type RSAKeySize = 1024 | 2048 | 4096;

export interface KeyGeneratorOptions {
  length: number;
  includeUppercase: boolean;
  includeLowercase: boolean;
  includeNumbers: boolean;
  includeSpecialChars: boolean;
  prefix: string;
  suffix: string;
  count: number;
  hashAlgorithm?: HashAlgorithm;
  inputText?: string;
  secretKey?: string;
  aesMode?: AESMode;
  rsaKeySize?: RSAKeySize;
  bcryptRounds?: number;
}

export interface GeneratedKey {
  id: string;
  value: string;
  type: KeyType;
  timestamp: number;
  options?: Partial<KeyGeneratorOptions>;
  publicKey?: string;
  privateKey?: string;
}

export interface FavoritePreset {
  id: string;
  name: string;
  type: KeyType;
  options: KeyGeneratorOptions;
  createdAt: number;
}

export interface Theme {
  mode: 'light' | 'dark';
}
