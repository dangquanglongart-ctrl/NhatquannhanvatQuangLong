
import React from 'react';

interface ErrorDisplayProps {
  message: string;
}

export const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ message }) => {
  return (
    <div className="bg-red-900 border border-red-700 text-red-200 px-4 py-2 rounded-md mt-4 text-sm" role="alert">
      <strong className="font-bold">Lỗi: </strong>
      <span>{message}</span>
    </div>
  );
};
