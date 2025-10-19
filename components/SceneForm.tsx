
import React from 'react';
import type { Scene } from '../types';

interface SceneFormProps {
  scene: Scene;
  setScene: React.Dispatch<React.SetStateAction<Scene>>;
}

export const SceneForm: React.FC<SceneFormProps> = ({ scene, setScene }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setScene(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="bg-base-200 p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-brand-light flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
        3. Mô tả bối cảnh
      </h2>
      <div className="space-y-4">
        <div>
          <label htmlFor="action" className="block text-sm font-medium text-base-content mb-1">Hành động / Bối cảnh</label>
          <textarea
            id="action"
            name="action"
            value={scene.action}
            onChange={handleChange}
            rows={4}
            className="w-full bg-base-300 border border-base-100 rounded-md p-2 focus:ring-brand-secondary focus:border-brand-secondary"
            placeholder="ví dụ: uống cà phê trong một quán cà phê ấm cúng..."
          />
        </div>
        <div>
          <label htmlFor="mood" className="block text-sm font-medium text-base-content mb-1">Tâm trạng / Không khí</label>
          <input
            id="mood"
            name="mood"
            value={scene.mood}
            onChange={handleChange}
            className="w-full bg-base-300 border border-base-100 rounded-md p-2 focus:ring-brand-secondary focus:border-brand-secondary"
            placeholder="ví dụ: Thanh bình và yên tĩnh, hỗn loạn..."
          />
        </div>
      </div>
    </div>
  );
};
