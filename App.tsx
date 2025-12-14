import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { InputArea } from './components/InputArea';
import { OutputDisplay } from './components/OutputDisplay';
import { HistoryList } from './components/HistoryList';
import { cleanSermonNotes } from './services/gemini';
import { SermonResponse, SermonHistoryItem } from './types';

const HISTORY_STORAGE_KEY = 'sermon_notes_cleaner_history';

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notes, setNotes] = useState('');
  const [result, setResult] = useState<SermonResponse | null>(null);
  const [history, setHistory] = useState<SermonHistoryItem[]>([]);

  // Load history on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(HISTORY_STORAGE_KEY);
      if (stored) {
        setHistory(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to parse history from localStorage", e);
    }
  }, []);

  const saveToHistory = (originalNotes: string, response: SermonResponse) => {
    const newItem: SermonHistoryItem = {
      id: crypto.randomUUID(),
      timestamp: Date.now(),
      originalNotes,
      response
    };

    const updatedHistory = [newItem, ...history];
    setHistory(updatedHistory);
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(updatedHistory));
  };

  const handleDeleteHistoryItem = (id: string) => {
    const updatedHistory = history.filter(item => item.id !== id);
    setHistory(updatedHistory);
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(updatedHistory));
  };

  const handleSelectHistoryItem = (item: SermonHistoryItem) => {
    setNotes(item.originalNotes);
    setResult(item.response);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCleanNotes = async () => {
    if (!notes.trim()) return;
    
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await cleanSermonNotes(notes);
      setResult(data);
      saveToHistory(notes, data);
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center py-8 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-2xl space-y-8">
        <Header />
        
        <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-stone-100">
          <div className="p-6 sm:p-8 space-y-6">
            <InputArea 
              value={notes}
              onChange={setNotes}
              onSubmit={handleCleanNotes} 
              isLoading={loading} 
            />
            
            {error && (
              <div className="p-4 rounded-lg bg-red-50 border border-red-100 text-red-700 text-sm text-center animate-pulse">
                {error}
              </div>
            )}

            {result && (
              <OutputDisplay data={result} />
            )}
            
            <HistoryList 
              history={history} 
              onSelect={handleSelectHistoryItem}
              onDelete={handleDeleteHistoryItem}
            />
          </div>
        </div>
        
        <footer className="text-center text-stone-400 text-xs mt-8 pb-8">
          <p>© {new Date().getFullYear()} Sermon Notes Cleaner. Powered by Gemini.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;