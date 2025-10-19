
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import type { Character, Style, Scene, GeneratedImage } from './types';
import { generateCharacterImage } from './services/geminiService';
import { CharacterForm } from './components/CharacterForm';
import { StyleForm } from './components/StyleForm';
import { SceneForm } from './components/SceneForm';
import { PromptDisplay } from './components/PromptDisplay';
import { ImageGallery } from './components/ImageGallery';
import { Header } from './components/Header';
import { Loader } from './components/Loader';
import { ErrorDisplay } from './components/ErrorDisplay';

const App: React.FC = () => {
  const [character, setCharacter] = useState<Character>({
    name: 'Mr Q.LongArt',
    description: 'Một cô gái trẻ 25 tuổi với đôi mắt dịu dàng, mái tóc dài xoăn nhẹ thả trên ngực trái.',
    clothing: 'chiếc áo dài và nón lá truyền thống.',
  });

  const [style, setStyle] = useState<Style>({
    artStyle: 'Tranh kỹ thuật số, cyberpunk',
    artistInfluence: 'theo phong cách của Josan Gonzalez và Maciej Kuciara',
    technicalDetails: 'ánh sáng điện ảnh, chi tiết cao, 8K, màu neon rực rỡ',
  });

  const [scene, setScene] = useState<Scene>({
    action: 'đứng trên con đường làng nhìn về phương tròi xa vào buổi trưa hè.',
    mood: 'Trầm tư và hơi cô đơn.',
  });

  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [consistencyToken, setConsistencyToken] = useState<string>('');

  useEffect(() => {
    // Generate a unique token for this character session to aid consistency.
    setConsistencyToken(`char_${Math.random().toString(36).substring(2, 10)}`);
  }, []);

  const fullPrompt = useMemo(() => {
    const parts = [
      `[Character ID: ${consistencyToken}]`,
      character.description,
      character.clothing,
      scene.action,
      `Tâm trạng: ${scene.mood}`,
      `Phong cách: ${style.artStyle}, ${style.artistInfluence}, ${style.technicalDetails}.`,
    ];
    return parts.filter(p => p && p.trim() !== '').join(' ');
  }, [character, style, scene, consistencyToken]);

  const handleGenerateImage = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const imageUrl = await generateCharacterImage(fullPrompt);
      const newImage: GeneratedImage = {
        id: Date.now().toString(),
        url: imageUrl,
        prompt: fullPrompt,
      };
      setGeneratedImages(prevImages => [newImage, ...prevImages]);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'Đã xảy ra lỗi không xác định khi tạo hình ảnh.');
    } finally {
      setIsLoading(false);
    }
  }, [fullPrompt]);

  return (
    <div className="min-h-screen bg-base-100 font-sans">
      <Header />
      <main className="container mx-auto p-4 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Forms */}
          <div className="lg:col-span-4 space-y-6">
            <CharacterForm character={character} setCharacter={setCharacter} />
            <StyleForm style={style} setStyle={setStyle} />
          </div>

          {/* Middle Column: Scene, Prompt, and Action */}
          <div className="lg:col-span-3 space-y-6 flex flex-col">
            <SceneForm scene={scene} setScene={setScene} />
            <PromptDisplay prompt={fullPrompt} />
            <div className="mt-auto">
              <button
                onClick={handleGenerateImage}
                disabled={isLoading}
                className="w-full bg-brand-primary hover:bg-brand-secondary text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 disabled:bg-base-300 disabled:cursor-not-allowed flex items-center justify-center text-lg"
              >
                {isLoading ? (
                  <Loader />
                ) : (
                  <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                  Tạo hình ảnh
                  </>
                )}
              </button>
              {error && <ErrorDisplay message={error} />}
            </div>
          </div>

          {/* Right Column: Gallery */}
          <div className="lg:col-span-5">
            <ImageGallery images={generatedImages} isLoading={isLoading} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;