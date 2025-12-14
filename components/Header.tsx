import React from 'react';

export const Header: React.FC = () => {
  return (
    <div className="text-center space-y-3">
      <h1 className="text-3xl sm:text-4xl font-bold text-stone-800 tracking-tight">
        Sermon Notes Cleaner
      </h1>
      <p className="text-stone-600 text-lg max-w-lg mx-auto leading-relaxed">
        Paste your sermon notes and get a clean summary, reflection questions, and one action for this week.
      </p>
    </div>
  );
};