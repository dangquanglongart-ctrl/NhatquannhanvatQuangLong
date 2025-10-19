
import React from 'react';

interface PromptDisplayProps {
  prompt: string;
}

export const PromptDisplay: React.FC<PromptDisplayProps> = ({ prompt }) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(prompt);
  };

  return (
    <div className="bg-base-200 p-6 rounded-lg shadow-lg h-full flex flex-col">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-bold text-brand-light">Câu lệnh cuối cùng</h2>
        <button onClick={handleCopy} className="text-sm text-brand-light hover:text-white transition-colors p-2 rounded-md bg-base-300 hover:bg-brand-secondary" aria-label="Sao chép câu lệnh">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
        </button>
      </div>
      <div className="bg-base-300 rounded-md p-4 text-sm text-base-content flex-grow overflow-y-auto">
        <p style={{ whiteSpace: 'pre-wrap' }}>{prompt}</p>
      </div>
    </div>
  );
};
