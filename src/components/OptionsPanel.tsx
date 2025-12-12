import { KeyType, KeyGeneratorOptions, HashAlgorithm, AESMode, RSAKeySize } from '../types';

interface OptionsPanelProps {
  selectedType: KeyType;
  options: KeyGeneratorOptions;
  onOptionChange: <K extends keyof KeyGeneratorOptions>(
    key: K,
    value: KeyGeneratorOptions[K]
  ) => void;
}

const HASH_ALGORITHMS: HashAlgorithm[] = ['MD5', 'SHA1', 'SHA256', 'SHA512'];
const AES_MODES: AESMode[] = ['CBC', 'CTR', 'GCM'];
const RSA_KEY_SIZES: RSAKeySize[] = [1024, 2048, 4096];

export function OptionsPanel({ selectedType, options, onOptionChange }: OptionsPanelProps) {
  const needsInput = ['hash', 'hmac', 'base64', 'password-hash', 'bcrypt', 'aes-encrypt', 'aes-decrypt'].includes(selectedType);
  const needsSecret = ['hmac', 'aes-encrypt', 'aes-decrypt'].includes(selectedType);
  const needsHashAlgorithm = ['hash', 'hmac'].includes(selectedType);
  const needsAESMode = ['aes-encrypt', 'aes-decrypt'].includes(selectedType);
  const needsRSAKeySize = ['rsa-keypair', 'ssh-keypair'].includes(selectedType);
  const needsBcryptRounds = selectedType === 'bcrypt';
  const showCharOptions = ['random-string'].includes(selectedType);
  const showLengthSlider = ['random-string', 'api-key', 'jwt-secret'].includes(selectedType);
  const showPrefixSuffix = ['random-string', 'api-key'].includes(selectedType);
  const isKeyPair = ['rsa-keypair', 'ssh-keypair', 'ed25519-keypair'].includes(selectedType);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-slate-700">
      <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
        Options
      </h2>

      <div className="space-y-4">
        {needsInput && (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {selectedType === 'base64' ? 'Text to Encode' :
               selectedType === 'password-hash' || selectedType === 'bcrypt' ? 'Password' :
               selectedType === 'aes-encrypt' ? 'Text to Encrypt' :
               selectedType === 'aes-decrypt' ? 'Encrypted Text' :
               'Input Text'}
            </label>
            <textarea
              value={options.inputText}
              onChange={(e) => onOptionChange('inputText', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-md focus:ring-2 focus:ring-primary dark:bg-slate-700 dark:text-white font-mono text-sm"
              rows={selectedType === 'aes-decrypt' ? 5 : 3}
              placeholder="Enter text here..."
            />
          </div>
        )}

        {needsSecret && (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {selectedType.startsWith('aes-') ? 'Password/Key' : 'Secret Key'}
            </label>
            <input
              type="text"
              value={options.secretKey}
              onChange={(e) => onOptionChange('secretKey', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-md focus:ring-2 focus:ring-primary dark:bg-slate-700 dark:text-white font-mono text-sm"
              placeholder="Enter secret key..."
            />
          </div>
        )}

        {needsHashAlgorithm && (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Hash Algorithm
            </label>
            <select
              value={options.hashAlgorithm}
              onChange={(e) => onOptionChange('hashAlgorithm', e.target.value as HashAlgorithm)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-md focus:ring-2 focus:ring-primary dark:bg-slate-700 dark:text-white"
            >
              {HASH_ALGORITHMS.map((algo) => (
                <option key={algo} value={algo}>
                  {algo}
                </option>
              ))}
            </select>
          </div>
        )}

        {needsAESMode && (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              AES Mode
            </label>
            <select
              value={options.aesMode}
              onChange={(e) => onOptionChange('aesMode', e.target.value as AESMode)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-md focus:ring-2 focus:ring-primary dark:bg-slate-700 dark:text-white"
            >
              {AES_MODES.map((mode) => (
                <option key={mode} value={mode}>
                  {mode}
                </option>
              ))}
            </select>
          </div>
        )}

        {needsRSAKeySize && (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Key Size (bits)
            </label>
            <select
              value={options.rsaKeySize}
              onChange={(e) => onOptionChange('rsaKeySize', parseInt(e.target.value) as RSAKeySize)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-md focus:ring-2 focus:ring-primary dark:bg-slate-700 dark:text-white"
            >
              {RSA_KEY_SIZES.map((size) => (
                <option key={size} value={size}>
                  {size} bits
                </option>
              ))}
            </select>
          </div>
        )}

        {needsBcryptRounds && (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Salt Rounds: {options.bcryptRounds}
            </label>
            <input
              type="range"
              min="4"
              max="16"
              value={options.bcryptRounds}
              onChange={(e) => onOptionChange('bcryptRounds', parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
              <span>4 (Fast)</span>
              <span>16 (Slow, More Secure)</span>
            </div>
          </div>
        )}

        {showLengthSlider && (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Length: {options.length}
            </label>
            <input
              type="range"
              min="8"
              max="512"
              value={options.length}
              onChange={(e) => onOptionChange('length', parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
              <span>8</span>
              <span>128</span>
              <span>256</span>
              <span>512</span>
            </div>
          </div>
        )}

        {showCharOptions && (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Character Types
            </label>
            <div className="grid grid-cols-2 gap-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={options.includeUppercase}
                  onChange={(e) => onOptionChange('includeUppercase', e.target.checked)}
                  className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">Uppercase</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={options.includeLowercase}
                  onChange={(e) => onOptionChange('includeLowercase', e.target.checked)}
                  className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">Lowercase</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={options.includeNumbers}
                  onChange={(e) => onOptionChange('includeNumbers', e.target.checked)}
                  className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">Numbers</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={options.includeSpecialChars}
                  onChange={(e) => onOptionChange('includeSpecialChars', e.target.checked)}
                  className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">Special Chars</span>
              </label>
            </div>
          </div>
        )}

        {showPrefixSuffix && (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Prefix
              </label>
              <input
                type="text"
                value={options.prefix}
                onChange={(e) => onOptionChange('prefix', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-md focus:ring-2 focus:ring-primary dark:bg-slate-700 dark:text-white text-sm"
                placeholder="Optional"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Suffix
              </label>
              <input
                type="text"
                value={options.suffix}
                onChange={(e) => onOptionChange('suffix', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-md focus:ring-2 focus:ring-primary dark:bg-slate-700 dark:text-white text-sm"
                placeholder="Optional"
              />
            </div>
          </div>
        )}

        {!needsInput && !isKeyPair && (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Count: {options.count}
            </label>
            <input
              type="range"
              min="1"
              max="20"
              value={options.count}
              onChange={(e) => onOptionChange('count', parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </div>
        )}
      </div>
    </div>
  );
}
