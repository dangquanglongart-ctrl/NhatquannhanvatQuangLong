
import React from 'react';
import type { Style } from '../types';

interface StyleFormProps {
  style: Style;
  setStyle: React.Dispatch<React.SetStateAction<Style>>;
}

export const StyleForm: React.FC<StyleFormProps> = ({ style, setStyle }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setStyle(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="bg-base-200 p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-brand-light flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
        2. Thiết lập phong cách
      </h2>
      <div className="space-y-4">
        <div>
          <label htmlFor="artStyle" className="block text-sm font-medium text-base-content mb-1">Phong cách nghệ thuật</label>
          <input
            type="text"
            id="artStyle"
            name="artStyle"
            value={style.artStyle}
            onChange={handleChange}
            className="w-full bg-base-300 border border-base-100 rounded-md p-2 focus:ring-brand-secondary focus:border-brand-secondary"
            placeholder="ví dụ: Chân thực, Anime, Màu nước"
          />
        </div>
        <div>
          <label htmlFor="artistInfluence" className="block text-sm font-medium text-base-content mb-1">Ảnh hưởng từ nghệ sĩ</label>
          <input
            id="artistInfluence"
            name="artistInfluence"
            value={style.artistInfluence}
            onChange={handleChange}
            className="w-full bg-base-300 border border-base-100 rounded-md p-2 focus:ring-brand-secondary focus:border-brand-secondary"
            placeholder="ví dụ: theo phong cách của Hayao Miyazaki"
          />
        </div>
        <div>
          <label htmlFor="technicalDetails" className="block text-sm font-medium text-base-content mb-1">Chi tiết kỹ thuật</label>
          <input
            id="technicalDetails"
            name="technicalDetails"
            value={style.technicalDetails}
            onChange={handleChange}
            className="w-full bg-base-300 border border-base-100 rounded-md p-2 focus:ring-brand-secondary focus:border-brand-secondary"
            placeholder="ví dụ: 4K, chi tiết cao, ánh sáng điện ảnh"
          />
        </div>
      </div>
    </div>
  );
};
