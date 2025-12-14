import React from 'react';

interface InputAreaProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

export const InputArea: React.FC<InputAreaProps> = ({ value, onChange, onSubmit, isLoading }) => {
  
  const handleSubmit = () => {
    if (!value.trim()) return;
    onSubmit();
  };

  return (
    <div className="space-y-4">
      <div className="relative">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={isLoading}
          placeholder="Paste your sermon notes here right after service..."
          className="w-full h-48 p-4 text-stone-800 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all resize-none placeholder-stone-400 text-base shadow-inner disabled:opacity-50 disabled:cursor-not-allowed"
        />
      </div>
      
      <button
        onClick={handleSubmit}
        disabled={isLoading || !value.trim()}
        className={`w-full py-4 px-6 rounded-xl font-semibold text-white shadow-md transition-all transform active:scale-[0.98] flex justify-center items-center gap-2
          ${isLoading || !value.trim() 
            ? 'bg-stone-300 cursor-not-allowed' 
            : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-lg'
          }`}
      >
        {isLoading ? (
          <>
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Processing...</span>
          </>
        ) : (
          <span>Clean & Summarize My Notes</span>
        )}
      </button>

      <p className="text-center text-xs text-stone-400 italic">
        Always compare summaries with Scripture and what your pastor actually said.
      </p>
    </div>
  );
};