import React from 'react';
import { SermonResponse } from '../types';

interface OutputDisplayProps {
  data: SermonResponse;
}

export const OutputDisplay: React.FC<OutputDisplayProps> = ({ data }) => {
  return (
    <div className="space-y-8 animate-fade-in pt-4 border-t border-stone-100 mt-6">
      
      {/* Summary Section */}
      <section>
        <h3 className="flex items-center gap-2 text-lg font-bold text-indigo-900 mb-3">
          <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7"></path></svg>
          Summary
        </h3>
        <div className="bg-indigo-50/50 p-5 rounded-xl border border-indigo-100 text-stone-700 leading-relaxed whitespace-pre-wrap">
          {data.summary}
        </div>
      </section>

      {/* Questions Section */}
      <section>
        <h3 className="flex items-center gap-2 text-lg font-bold text-indigo-900 mb-3">
          <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          Reflection Questions
        </h3>
        <div className="bg-white p-2">
          <ol className="list-decimal list-outside ml-5 space-y-3 text-stone-700">
            {data.questions.map((question, index) => (
              <li key={index} className="pl-1">
                {question}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Action Section */}
      <section>
        <h3 className="flex items-center gap-2 text-lg font-bold text-indigo-900 mb-3">
          <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
          This Week’s Action
        </h3>
        <div className="bg-emerald-50 p-5 rounded-xl border border-emerald-100 flex items-start gap-3">
          <div className="mt-1 min-w-[20px]">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-200 text-emerald-700 text-xs font-bold">
              !
            </span>
          </div>
          <p className="text-stone-800 font-medium leading-relaxed">
            {data.action}
          </p>
        </div>
      </section>
    </div>
  );
};