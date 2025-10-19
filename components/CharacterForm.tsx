
import React from 'react';
import type { Character } from '../types';

interface CharacterFormProps {
  character: Character;
  setCharacter: React.Dispatch<React.SetStateAction<Character>>;
}

export const CharacterForm: React.FC<CharacterFormProps> = ({ character, setCharacter }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCharacter(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="bg-base-200 p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-brand-light flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
        1. Xác định nhân vật
      </h2>
      <div className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-base-content mb-1">Tên nhân vật</label>
          <input
            type="text"
            id="name"
            name="name"
            value={character.name}
            onChange={handleChange}
            className="w-full bg-base-300 border border-base-100 rounded-md p-2 focus:ring-brand-secondary focus:border-brand-secondary"
            placeholder="ví dụ: Aria, Kael, v.v."
          />
        </div>
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-base-content mb-1">Mô tả ngoại hình</label>
          <textarea
            id="description"
            name="description"
            value={character.description}
            onChange={handleChange}
            rows={4}
            className="w-full bg-base-300 border border-base-100 rounded-md p-2 focus:ring-brand-secondary focus:border-brand-secondary"
            placeholder="ví dụ: Một cô gái trẻ với đôi mắt cơ khí màu xanh lam phát sáng..."
          />
        </div>
        <div>
          <label htmlFor="clothing" className="block text-sm font-medium text-base-content mb-1">Trang phục & Trang bị</label>
          <textarea
            id="clothing"
            name="clothing"
            value={character.clothing}
            onChange={handleChange}
            rows={2}
            className="w-full bg-base-300 border border-base-100 rounded-md p-2 focus:ring-brand-secondary focus:border-brand-secondary"
            placeholder="chiếc áo dài và nón lá truyền thống."
          />
        </div>
      </div>
    </div>
  );
};
