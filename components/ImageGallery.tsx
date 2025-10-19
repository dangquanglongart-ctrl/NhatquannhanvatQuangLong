import React, { useState, useEffect } from 'react';
import type { GeneratedImage } from '../types';

interface ImageGalleryProps {
  images: GeneratedImage[];
  isLoading: boolean;
}

const Placeholder: React.FC = () => (
    <div className="aspect-square bg-base-200 rounded-lg flex items-center justify-center p-4 col-span-1 sm:col-span-2">
        <div className="text-center text-base-content">
            <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-base-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            <p className="mt-2 text-sm font-semibold">Hình ảnh bạn tạo sẽ xuất hiện ở đây.</p>
            <p className="mt-1 text-xs">Điền vào các biểu mẫu và nhấp vào "Tạo hình ảnh" để bắt đầu.</p>
        </div>
    </div>
);


const LoadingSkeleton: React.FC = () => (
    <div className="aspect-square bg-base-200 rounded-lg animate-pulse"></div>
);

export const ImageGallery: React.FC<ImageGalleryProps> = ({ images, isLoading }) => {
  const [selectedImage, setSelectedImage] = useState<GeneratedImage | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedImage(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div className="bg-base-200 p-6 rounded-lg shadow-lg h-full">
      <h2 className="text-2xl font-bold mb-4 text-brand-light">Hình ảnh đã tạo</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[80vh] overflow-y-auto pr-2">
            {isLoading && <LoadingSkeleton />}
            {images.length === 0 && !isLoading && <Placeholder />}
            {images.map(image => (
                <div
                  key={image.id}
                  className="group relative overflow-hidden rounded-lg cursor-pointer aspect-square"
                  onClick={() => setSelectedImage(image)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setSelectedImage(image)}
                  aria-label="Xem ảnh chi tiết"
                >
                  <img src={image.url} alt={image.prompt.slice(0, 50)} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-opacity duration-300 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                  </div>
                </div>
            ))}
        </div>

      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4 transition-opacity duration-300"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="image-modal-title"
        >
          <div
            className="bg-base-200 rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 relative flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-3 right-3 text-base-content hover:text-white z-10 p-1 bg-base-300 rounded-full"
              aria-label="Đóng"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            
            <div className="flex-grow flex items-center justify-center mb-4">
                <img
                src={selectedImage.url}
                alt={selectedImage.prompt}
                className="w-full h-auto object-contain rounded-md max-h-[65vh]"
                />
            </div>
            
            <div className="flex-shrink-0">
              <div>
                <h3 id="image-modal-title" className="text-lg font-semibold text-brand-light mb-2">Câu lệnh</h3>
                <p className="text-sm bg-base-300 p-3 rounded-md max-h-24 overflow-y-auto">{selectedImage.prompt}</p>
              </div>
              
              <div className="mt-6 flex justify-end">
                <a
                  href={selectedImage.url}
                  download={`character-image-${selectedImage.id}.jpeg`}
                  className="inline-flex items-center justify-center px-5 py-3 bg-brand-primary hover:bg-brand-secondary text-white font-bold rounded-lg transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Tải xuống hình ảnh
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
