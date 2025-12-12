import { Toaster } from 'react-hot-toast';
import { Header } from './components/Header';
import { KeyTypeSelector } from './components/KeyTypeSelector';
import { OptionsPanel } from './components/OptionsPanel';
import { GenerateButton } from './components/GenerateButton';
import { ResultsDisplay } from './components/ResultsDisplay';
import { HistoryPanel } from './components/HistoryPanel';
import { useKeyGenerator } from './hooks/useKeyGenerator';
import { useEffect } from 'react';

function App() {
  const {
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
  } = useKeyGenerator();

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        e.preventDefault();
        generate();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [generate]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Hero Section */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Free Developer Key Generator
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Generate secure keys, UUIDs, hashes, and more. All processing happens in your browser.
            </p>
          </div>

          {/* Key Type Selector */}
          <KeyTypeSelector
            selectedType={selectedType}
            onTypeChange={setSelectedType}
          />

          {/* Options Panel */}
          <OptionsPanel
            selectedType={selectedType}
            options={options}
            onOptionChange={updateOption}
          />

          {/* Generate Button */}
          <GenerateButton onClick={generate} isGenerating={isGenerating} />

          {/* Results Display */}
          <ResultsDisplay keys={generatedKeys} />

          {/* History Panel */}
          <HistoryPanel
            history={history}
            onClearHistory={clearHistory}
            onDeleteItem={deleteFromHistory}
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-slate-700 py-6 mt-12">
        <div className="container mx-auto px-4 text-center text-sm text-gray-600 dark:text-gray-400">
          <p className="mb-2">
            All key generation happens in your browser. No data is sent to any server.
          </p>
          <p>
            © 2024 KeyGen |{' '}
            <a href="#" className="hover:text-primary dark:hover:text-primary-light">
              Privacy
            </a>{' '}
            |{' '}
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary dark:hover:text-primary-light"
            >
              GitHub
            </a>
          </p>
        </div>
      </footer>

      {/* Toast Notifications */}
      <Toaster />
    </div>
  );
}

export default App;
