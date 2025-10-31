import { useState, useEffect } from 'react';
import { grammarExercises } from '../data/grammar';

export default function GrammarPractice() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [totalAnswered, setTotalAnswered] = useState(0);
  const [currentExercises, setCurrentExercises] = useState([]);

  useEffect(() => {
    // Zufällige 10 Übungen für diese Session
    const shuffled = [...grammarExercises].sort(() => 0.5 - Math.random()).slice(0, 10);
    setCurrentExercises(shuffled);
  }, []);

  const currentExercise = currentExercises[currentIndex];

  const handleAnswerSelect = (answer) => {
    if (!showResult) {
      setSelectedAnswer(answer);
    }
  };

  const handleSubmit = () => {
    if (selectedAnswer) {
      setShowResult(true);
      setTotalAnswered(totalAnswered + 1);
      if (selectedAnswer === currentExercise.correctAnswer) {
        setScore(score + 1);
      }
    }
  };

  const handleNext = () => {
    if (currentIndex < currentExercises.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer('');
      setShowResult(false);
    } else {
      // Neustart mit neuen Übungen
      const shuffled = [...grammarExercises].sort(() => 0.5 - Math.random()).slice(0, 10);
      setCurrentExercises(shuffled);
      setCurrentIndex(0);
      setSelectedAnswer('');
      setShowResult(false);
    }
  };

  if (!currentExercise) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Lade Übungen...</div>
      </div>
    );
  }

  const isCorrect = selectedAnswer === currentExercise.correctAnswer;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 py-4 px-2 sm:py-8 sm:px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-8">
          {/* Header */}
          <div className="mb-4 sm:mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg sm:text-2xl font-bold text-gray-800">Grammatikübungen</h2>
              <div className="text-xs sm:text-sm text-gray-600">
                {currentIndex + 1} / {currentExercises.length}
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 sm:h-3">
              <div
                className="bg-emerald-600 h-2 sm:h-3 rounded-full transition-all duration-300"
                style={{ width: `${((currentIndex + 1) / currentExercises.length) * 100}%` }}
              ></div>
            </div>
            <div className="mt-3 sm:mt-4 text-center text-xs sm:text-sm text-gray-600">
              Punktzahl: {score} / {totalAnswered}
              {totalAnswered > 0 && (
                <span className="ml-2 text-emerald-600 font-semibold">
                  ({Math.round((score / totalAnswered) * 100)}%)
                </span>
              )}
            </div>
          </div>

          {/* Main Content */}
          <div className="space-y-4 sm:space-y-6">
            {/* Topic */}
            <div className="bg-emerald-100 rounded-lg p-2 sm:p-3 text-center">
              <span className="text-xs sm:text-sm text-emerald-700 font-semibold">
                Thema: {currentExercise.topic}
              </span>
            </div>

            {/* Question */}
            <div className="bg-gray-50 rounded-xl p-4 sm:p-6 border-2 border-emerald-200">
              <div className="text-xs sm:text-sm text-gray-500 mb-2">Frage:</div>
              <p className="text-base sm:text-xl text-gray-800 leading-relaxed break-words">
                {currentExercise.question}
              </p>
            </div>

            {/* Options */}
            <div className="space-y-2 sm:space-y-3">
              {currentExercise.options.map((option, index) => {
                const isSelected = selectedAnswer === option;
                const isCorrectOption = option === currentExercise.correctAnswer;
                let buttonClass = "w-full text-left p-3 sm:p-4 rounded-lg border-2 transition-all duration-200 font-semibold min-h-[48px] touch-manipulation text-sm sm:text-base break-words";

                if (showResult) {
                  if (isCorrectOption) {
                    buttonClass += " bg-green-100 border-green-500 text-green-800";
                  } else if (isSelected && !isCorrect) {
                    buttonClass += " bg-red-100 border-red-500 text-red-800";
                  } else {
                    buttonClass += " bg-gray-50 border-gray-300 text-gray-600";
                  }
                } else {
                  buttonClass += isSelected
                    ? " bg-emerald-100 border-emerald-500 text-emerald-800 transform scale-105"
                    : " bg-white border-gray-300 text-gray-700 active:border-emerald-400 active:bg-emerald-50";
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(option)}
                    disabled={showResult}
                    className={buttonClass}
                  >
                    {String.fromCharCode(65 + index)}. {option}
                  </button>
                );
              })}
            </div>

            {/* Result */}
            {showResult && (
              <div
                className={`rounded-xl p-4 sm:p-6 ${
                  isCorrect
                    ? 'bg-green-50 border-2 border-green-200'
                    : 'bg-red-50 border-2 border-red-200'
                }`}
              >
                <div className="flex items-center gap-2 sm:gap-3 mb-3">
                  {isCorrect ? (
                    <>
                      <span className="text-2xl sm:text-3xl">✅</span>
                      <span className="text-lg sm:text-xl font-bold text-green-700">Richtig!</span>
                    </>
                  ) : (
                    <>
                      <span className="text-2xl sm:text-3xl">❌</span>
                      <span className="text-lg sm:text-xl font-bold text-red-700">Leider falsch</span>
                    </>
                  )}
                </div>
                <div className="text-sm sm:text-base text-gray-700">
                  <p className="font-semibold mb-2">Erklärung:</p>
                  <p className="break-words">{currentExercise.explanation}</p>
                  {!isCorrect && (
                    <p className="mt-2 break-words">
                      <span className="font-semibold">Richtige Antwort:</span>{' '}
                      <span className="text-green-700">{currentExercise.correctAnswer}</span>
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex justify-center gap-2 sm:gap-4 pt-4">
              {!showResult ? (
                <button
                  onClick={handleSubmit}
                  disabled={!selectedAnswer}
                  className="min-h-[48px] w-full sm:w-auto px-8 py-3 bg-emerald-600 active:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-semibold text-white transition-colors shadow-lg transform active:scale-95 touch-manipulation text-base sm:text-lg"
                >
                  Antwort absenden
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="min-h-[48px] w-full sm:w-auto px-8 py-3 bg-emerald-600 active:bg-emerald-700 rounded-lg font-semibold text-white transition-colors shadow-lg transform active:scale-95 touch-manipulation text-base sm:text-lg"
                >
                  {currentIndex < currentExercises.length - 1 ? 'Nächste Frage →' : 'Neu starten ↻'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

