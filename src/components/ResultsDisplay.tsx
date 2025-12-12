import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check } from 'lucide-react';
import { GeneratedKey } from '../types';
import { useClipboard } from '../hooks/useClipboard';

interface ResultsDisplayProps {
  keys: GeneratedKey[];
}

export function ResultsDisplay({ keys }: ResultsDisplayProps) {
  const { copiedText, copyToClipboard } = useClipboard();

  if (keys.length === 0) {
    return null;
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-slate-700">
      <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
        Generated Keys
      </h2>

      <div className="space-y-4">
        <AnimatePresence>
          {keys.map((key, index) => (
            <motion.div
              key={key.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="space-y-2"
            >
              {/* Regular key display */}
              {!key.publicKey && !key.privateKey && (
                <div className="group flex items-center gap-2 p-3 bg-gray-50 dark:bg-slate-900 rounded-lg border border-gray-200 dark:border-slate-700 hover:border-primary dark:hover:border-primary-light transition-colors">
                  <code className="flex-1 text-sm font-mono text-gray-800 dark:text-gray-200 break-all">
                    {key.value}
                  </code>
                  <button
                    onClick={() => copyToClipboard(key.value)}
                    className="p-2 rounded-md hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors flex-shrink-0"
                    aria-label="Copy to clipboard"
                  >
                    {copiedText === key.value ? (
                      <Check className="w-5 h-5 text-green-500" />
                    ) : (
                      <Copy className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                    )}
                  </button>
                </div>
              )}

              {/* Key pair display */}
              {key.publicKey && key.privateKey && (
                <div className="space-y-2 p-4 bg-gray-50 dark:bg-slate-900 rounded-lg border border-gray-200 dark:border-slate-700">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                      {key.value}
                    </span>
                  </div>

                  {/* Public Key */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-green-600 dark:text-green-400">
                        Public Key
                      </span>
                      <button
                        onClick={() => copyToClipboard(key.publicKey!)}
                        className="p-1.5 rounded-md hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"
                        aria-label="Copy public key"
                      >
                        {copiedText === key.publicKey ? (
                          <Check className="w-4 h-4 text-green-500" />
                        ) : (
                          <Copy className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                        )}
                      </button>
                    </div>
                    <pre className="p-3 bg-white dark:bg-slate-800 rounded border border-gray-300 dark:border-slate-600 overflow-x-auto">
                      <code className="text-xs font-mono text-gray-800 dark:text-gray-200 whitespace-pre">
                        {key.publicKey}
                      </code>
                    </pre>
                  </div>

                  {/* Private Key */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-red-600 dark:text-red-400">
                        Private Key (Keep Secret!)
                      </span>
                      <button
                        onClick={() => copyToClipboard(key.privateKey!)}
                        className="p-1.5 rounded-md hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"
                        aria-label="Copy private key"
                      >
                        {copiedText === key.privateKey ? (
                          <Check className="w-4 h-4 text-green-500" />
                        ) : (
                          <Copy className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                        )}
                      </button>
                    </div>
                    <pre className="p-3 bg-white dark:bg-slate-800 rounded border border-gray-300 dark:border-slate-600 overflow-x-auto">
                      <code className="text-xs font-mono text-gray-800 dark:text-gray-200 whitespace-pre">
                        {key.privateKey}
                      </code>
                    </pre>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
