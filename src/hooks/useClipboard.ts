import { useState } from 'react';
import toast from 'react-hot-toast';

export function useClipboard() {
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const copyToClipboard = async (text: string): Promise<boolean> => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedText(text);
      toast.success('Copied to clipboard!', {
        duration: 2000,
        position: 'bottom-center',
      });

      setTimeout(() => setCopiedText(null), 2000);
      return true;
    } catch (error) {
      console.error('Failed to copy to clipboard:', error);
      toast.error('Failed to copy', {
        duration: 2000,
        position: 'bottom-center',
      });
      return false;
    }
  };

  return { copiedText, copyToClipboard };
}
