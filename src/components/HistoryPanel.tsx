import { motion } from 'framer-motion';
import { History, Copy, X } from 'lucide-react';
import { GeneratedKey } from '../types';
import { useClipboard } from '../hooks/useClipboard';

interface HistoryPanelProps {
  history: GeneratedKey[];
  onClearHistory: () => void;
  onDeleteItem: (id: string) => void;
}

export function HistoryPanel({ history, onClearHistory, onDeleteItem }: HistoryPanelProps) {
  const { copyToClipboard } = useClipboard();

  if (history.length === 0) {
    return null;
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-slate-700">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <History className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Recent History
          </h2>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            ({history.length})
          </span>
        </div>
        <button
          onClick={onClearHistory}
          className="text-sm text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300 transition-colors"
        >
          Clear All
        </button>
      </div>

      <div className="space-y-2 max-h-96 overflow-y-auto">
        {history.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="group flex items-start gap-2 p-3 bg-gray-50 dark:bg-slate-900 rounded-lg border border-gray-200 dark:border-slate-700 hover:border-primary dark:hover:border-primary-light transition-colors"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-medium text-primary dark:text-primary-light">
                  {item.type}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {new Date(item.timestamp).toLocaleTimeString()}
                </span>
              </div>
              <code className="block text-sm font-mono text-gray-800 dark:text-gray-200 break-all">
                {item.value}
              </code>
            </div>
            <div className="flex gap-1 flex-shrink-0">
              <button
                onClick={() => copyToClipboard(item.value)}
                className="p-1.5 rounded hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"
                aria-label="Copy"
              >
                <Copy className="w-4 h-4 text-gray-500 dark:text-gray-400" />
              </button>
              <button
                onClick={() => onDeleteItem(item.id)}
                className="p-1.5 rounded hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors"
                aria-label="Delete"
              >
                <X className="w-4 h-4 text-red-500 dark:text-red-400" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
