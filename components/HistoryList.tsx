import React from 'react';
import { SermonHistoryItem } from '../types';

interface HistoryListProps {
  history: SermonHistoryItem[];
  onSelect: (item: SermonHistoryItem) => void;
  onDelete: (id: string) => void;
}

export const HistoryList: React.FC<HistoryListProps> = ({ history, onSelect, onDelete }) => {
  if (history.length === 0) return null;

  return (
    <div className="space-y-6 pt-8 border-t border-stone-100 mt-8 animate-fade-in">
      <div className="flex items-center gap-2 text-stone-400 uppercase tracking-widest text-xs font-bold">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        <span>Previously Saved</span>
      </div>
      
      <div className="grid gap-4 sm:grid-cols-2">
        {history.map((item) => (
          <div 
            key={item.id}
            onClick={() => onSelect(item)}
            className="group relative bg-white p-5 rounded-xl border border-stone-100 shadow-sm hover:shadow-md hover:border-indigo-100 transition-all cursor-pointer text-left flex flex-col h-full"
          >
            <div className="flex justify-between items-start mb-3">
              <span className="text-xs font-semibold text-indigo-500 bg-indigo-50 px-2 py-1 rounded-md">
                {new Date(item.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(item.id);
                }}
                className="text-stone-300 hover:text-red-500 p-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
                title="Delete from history"
                aria-label="Delete saved note"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
              </button>
            </div>
            
            <p className="text-stone-600 text-sm line-clamp-3 mb-2 flex-grow font-medium leading-relaxed">
              {item.response.summary}
            </p>
            
            <div className="text-xs text-stone-400 pt-2 border-t border-stone-50 flex items-center gap-1 mt-auto">
               <span className="truncate max-w-full italic">"{item.originalNotes.substring(0, 30)}{item.originalNotes.length > 30 ? '...' : ''}"</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};