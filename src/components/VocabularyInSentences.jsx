import { useState, useEffect } from 'react';
import { vocabulary } from '../data/vocabulary';

export default function VocabularyInSentences() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showTranslation, setShowTranslation] = useState(false);
  const [learnedCount, setLearnedCount] = useState(0);
  const [currentWords, setCurrentWords] = useState([]);

  useEffect(() => {
    // Zufällige 20 Vokabeln für diese Session
    const shuffled = [...vocabulary].sort(() => 0.5 - Math.random()).slice(0, 20);
    setCurrentWords(shuffled);
  }, []);

  const currentWord = currentWords[currentIndex];

  const handleNext = () => {
    if (currentIndex < currentWords.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setShowTranslation(false);
      setLearnedCount(learnedCount + 1);
    } else {
      // Neustart mit neuen Wörtern
      const shuffled = [...vocabulary].sort(() => 0.5 - Math.random()).slice(0, 20);
      setCurrentWords(shuffled);
      setCurrentIndex(0);
      setShowTranslation(false);
      setLearnedCount(learnedCount + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setShowTranslation(false);
    }
  };

  if (!currentWord) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Lade Vokabeln...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-4 px-2 sm:py-8 sm:px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-8">
          {/* Header */}
          <div className="mb-4 sm:mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg sm:text-2xl font-bold text-gray-800">Vokabeln in Sätzen</h2>
              <div className="text-xs sm:text-sm text-gray-600">
                {currentIndex + 1} / {currentWords.length}
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 sm:h-3">
              <div
                className="bg-indigo-600 h-2 sm:h-3 rounded-full transition-all duration-300"
                style={{ width: `${((currentIndex + 1) / currentWords.length) * 100}%` }}
              ></div>
            </div>
            <div className="mt-3 sm:mt-4 text-center text-xs sm:text-sm text-gray-600">
              Gelernt heute: {learnedCount}
            </div>
          </div>

          {/* Main Content */}
          <div className="text-center space-y-4 sm:space-y-8">
            {/* Word Card */}
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl p-4 sm:p-8 text-white shadow-lg transform transition-transform active:scale-95">
              <div className="text-xs sm:text-sm uppercase tracking-wide mb-3 sm:mb-4 opacity-80">
                Vokabel
              </div>
              <h1 className="text-3xl sm:text-5xl font-bold mb-3 sm:mb-4 break-all">{currentWord.word}</h1>
              <div className="text-xs sm:text-sm opacity-80">Level: {currentWord.level}</div>
            </div>

            {/* Sentence Card */}
            <div className="bg-gray-50 rounded-xl p-4 sm:p-6 border-2 border-indigo-200">
              <div className="text-xs sm:text-sm text-gray-500 mb-2">Beispielsatz:</div>
              <p className="text-base sm:text-xl text-gray-800 leading-relaxed break-words">
                {currentWord.example}
              </p>
            </div>

            {/* Translation Card */}
            <button
              onClick={() => setShowTranslation(!showTranslation)}
              className="w-full bg-indigo-100 active:bg-indigo-200 rounded-xl p-4 sm:p-6 transition-all duration-200 transform active:scale-95 touch-manipulation min-h-[80px]"
            >
              <div className="text-xs sm:text-sm text-gray-500 mb-2">Übersetzung:</div>
              {showTranslation ? (
                <div className="text-lg sm:text-2xl font-semibold text-indigo-700 break-words">
                  {currentWord.translation}
                </div>
              ) : (
                <div className="text-base sm:text-2xl font-semibold text-indigo-400">
                  👆 Tippe hier für die Übersetzung
                </div>
              )}
            </button>

            {/* Navigation Buttons */}
            <div className="flex flex-col sm:flex-row justify-center gap-2 sm:gap-4 pt-4">
              <button
                onClick={handlePrevious}
                disabled={currentIndex === 0}
                className="min-h-[48px] px-6 py-3 bg-gray-300 active:bg-gray-400 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-semibold text-gray-700 transition-colors touch-manipulation text-base sm:text-lg"
              >
                ← Zurück
              </button>
              <button
                onClick={handleNext}
                className="min-h-[48px] px-6 sm:px-8 py-3 bg-indigo-600 active:bg-indigo-700 rounded-lg font-semibold text-white transition-colors shadow-lg transform active:scale-95 touch-manipulation text-base sm:text-lg"
              >
                {currentIndex < currentWords.length - 1 ? 'Weiter →' : 'Neu starten ↻'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

