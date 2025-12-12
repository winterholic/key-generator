import { KeyType } from '../types';
import { motion } from 'framer-motion';

interface KeyTypeSelectorProps {
  selectedType: KeyType;
  onTypeChange: (type: KeyType) => void;
}

const KEY_TYPES: { value: KeyType; label: string; category?: string }[] = [
  { value: 'uuid-v4', label: 'UUID v4', category: 'ID' },
  { value: 'uuid-v1', label: 'UUID v1', category: 'ID' },
  { value: 'random-string', label: 'Random String', category: 'Random' },
  { value: 'api-key', label: 'API Key', category: 'Random' },
  { value: 'jwt-secret', label: 'JWT Secret', category: 'Random' },
  { value: 'hash', label: 'Hash', category: 'Hash' },
  { value: 'hmac', label: 'HMAC', category: 'Hash' },
  { value: 'bcrypt', label: 'Bcrypt', category: 'Hash' },
  { value: 'password-hash', label: 'Password Hash', category: 'Hash' },
  { value: 'base64', label: 'Base64 Encode', category: 'Encode' },
  { value: 'aes-encrypt', label: 'AES Encrypt', category: 'Crypto' },
  { value: 'aes-decrypt', label: 'AES Decrypt', category: 'Crypto' },
  { value: 'rsa-keypair', label: 'RSA Key Pair', category: 'KeyPair' },
  { value: 'ssh-keypair', label: 'SSH Key Pair', category: 'KeyPair' },
  { value: 'ed25519-keypair', label: 'ED25519 Key Pair', category: 'KeyPair' },
];

export function KeyTypeSelector({ selectedType, onTypeChange }: KeyTypeSelectorProps) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-slate-700">
      <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
        Select Key Type
      </h2>
      <div className="flex flex-wrap gap-2">
        {KEY_TYPES.map((type) => (
          <motion.button
            key={type.value}
            onClick={() => onTypeChange(type.value)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              selectedType === type.value
                ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-md'
                : 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-600'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {type.label}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
