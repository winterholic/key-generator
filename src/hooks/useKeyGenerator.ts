import { useState } from 'react';
import { nanoid } from 'nanoid';
import { KeyType, KeyGeneratorOptions, GeneratedKey } from '../types';
import { generateKeys } from '../utils/generators';
import { useLocalStorage } from './useLocalStorage';

const DEFAULT_OPTIONS: KeyGeneratorOptions = {
  length: 32,
  includeUppercase: true,
  includeLowercase: true,
  includeNumbers: true,
  includeSpecialChars: false,
  prefix: '',
  suffix: '',
  count: 1,
  hashAlgorithm: 'SHA256',
  inputText: '',
  secretKey: '',
  aesMode: 'CBC',
  rsaKeySize: 2048,
  bcryptRounds: 10,
};

export function useKeyGenerator() {
  const [selectedType, setSelectedType] = useState<KeyType>('uuid-v4');
  const [options, setOptions] = useState<KeyGeneratorOptions>(DEFAULT_OPTIONS);
  const [generatedKeys, setGeneratedKeys] = useState<GeneratedKey[]>([]);
  const [history, setHistory] = useLocalStorage<GeneratedKey[]>('key-history', []);
  const [isGenerating, setIsGenerating] = useState(false);

  const updateOption = <K extends keyof KeyGeneratorOptions>(
    key: K,
    value: KeyGeneratorOptions[K]
  ) => {
    setOptions((prev) => ({ ...prev, [key]: value }));
  };

  const generate = async () => {
    setIsGenerating(true);

    try {
      const keys = await generateKeys(selectedType, options);
      const newGeneratedKeys: GeneratedKey[] = keys.map((keyData) => ({
        id: nanoid(),
        value: keyData.value,
        type: selectedType,
        timestamp: Date.now(),
        options: { ...options },
        publicKey: keyData.publicKey,
        privateKey: keyData.privateKey,
      }));

      setGeneratedKeys(newGeneratedKeys);

      // Add to history (keep last 50)
      setHistory((prev) => {
        const updated = [...newGeneratedKeys, ...prev].slice(0, 50);
        return updated;
      });
    } catch (error) {
      console.error('Error generating keys:', error);
    } finally {
      setTimeout(() => setIsGenerating(false), 300);
    }
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const deleteFromHistory = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  return {
    selectedType,
    setSelectedType,
    options,
    updateOption,
    generatedKeys,
    history,
    isGenerating,
    generate,
    clearHistory,
    deleteFromHistory,
  };
}
