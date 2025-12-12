import { motion } from 'framer-motion';
import { Dices, Loader2 } from 'lucide-react';

interface GenerateButtonProps {
  onClick: () => void;
  isGenerating: boolean;
}

export function GenerateButton({ onClick, isGenerating }: GenerateButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      disabled={isGenerating}
      className="w-full bg-gradient-to-r from-primary to-secondary text-white py-4 px-6 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      whileHover={{ scale: isGenerating ? 1 : 1.02 }}
      whileTap={{ scale: isGenerating ? 1 : 0.98 }}
    >
      {isGenerating ? (
        <>
          <Loader2 className="w-6 h-6 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Dices className="w-6 h-6" />
          Generate Keys
        </>
      )}
    </motion.button>
  );
}
