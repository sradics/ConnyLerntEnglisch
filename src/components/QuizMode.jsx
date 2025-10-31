import { useState, useEffect } from 'react';
import { vocabulary } from '../data/vocabulary';

export default function QuizMode() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [totalAnswered, setTotalAnswered] = useState(0);
  const [quizWords, setQuizWords] = useState([]);
  const [gameMode, setGameMode] = useState('de-en'); // 'de-en' oder 'en-de'
  const [timeStarted, setTimeStarted] = useState(null);
  const [timeElapsed, setTimeElapsed] = useState(0);

  useEffect(() => {
    // Zufällige 20 Vokabeln für diese Session
    const shuffled = [...vocabulary].sort(() => 0.5 - Math.random()).slice(0, 20);
    setQuizWords(shuffled);
    setTimeStarted(Date.now());
  }, []);

  useEffect(() => {
    if (timeStarted && !showResult) {
      const interval = setInterval(() => {
        setTimeElapsed(Math.floor((Date.now() - timeStarted) / 1000));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timeStarted, showResult]);

  const currentWord = quizWords[currentIndex];

  const handleAnswerChange = (e) => {
    if (!showResult) {
      setUserAnswer(e.target.value);
    }
  };

  const handleSubmit = () => {
    if (userAnswer.trim()) {
      setShowResult(true);
      setTotalAnswered(totalAnswered + 1);
      
      const userAnswerLower = userAnswer.trim().toLowerCase();
      const correctAnswer = gameMode === 'de-en' 
        ? currentWord.word.toLowerCase()
        : currentWord.translation.toLowerCase();
      
      // Flexibler Vergleich (behandelt mehrere Übersetzungen)
      const correctAnswers = correctAnswer.split(',').map(a => a.trim().toLowerCase());
      if (correctAnswers.some(ans => userAnswerLower === ans || userAnswerLower.includes(ans) || ans.includes(userAnswerLower))) {
        setScore(score + 1);
      }
    }
  };

  const handleNext = () => {
    if (currentIndex < quizWords.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setUserAnswer('');
      setShowResult(false);
    } else {
      // Quiz beendet
      setCurrentIndex(quizWords.length);
    }
  };

  const handleRestart = () => {
    const shuffled = [...vocabulary].sort(() => 0.5 - Math.random()).slice(0, 20);
    setQuizWords(shuffled);
    setCurrentIndex(0);
    setUserAnswer('');
    setShowResult(false);
    setScore(0);
    setTotalAnswered(0);
    setTimeStarted(Date.now());
    setTimeElapsed(0);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!currentWord && currentIndex < quizWords.length) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Lade Quiz...</div>
      </div>
    );
  }

  // Quiz beendet
  if (currentIndex >= quizWords.length) {
    const percentage = totalAnswered > 0 ? Math.round((score / totalAnswered) * 100) : 0;
    const avgTime = totalAnswered > 0 ? Math.round(timeElapsed / totalAnswered) : 0;

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="text-6xl mb-6">
              {percentage >= 80 ? '🎉' : percentage >= 60 ? '👍' : '💪'}
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Quiz beendet!</h2>
            
            <div className="space-y-4 mb-8">
              <div className="bg-purple-100 rounded-xl p-4">
                <div className="text-sm text-purple-600 mb-1">Punktzahl</div>
                <div className="text-4xl font-bold text-purple-700">
                  {score} / {totalAnswered}
                </div>
                <div className="text-2xl font-semibold text-purple-600 mt-2">
                  {percentage}%
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-100 rounded-xl p-4">
                  <div className="text-sm text-blue-600 mb-1">Zeit</div>
                  <div className="text-2xl font-bold text-blue-700">{formatTime(timeElapsed)}</div>
                </div>
                <div className="bg-green-100 rounded-xl p-4">
                  <div className="text-sm text-green-600 mb-1">Durchschnitt</div>
                  <div className="text-2xl font-bold text-green-700">{formatTime(avgTime)}</div>
                  <div className="text-xs text-green-600 mt-1">pro Frage</div>
                </div>
              </div>
            </div>

            <button
              onClick={handleRestart}
              className="px-8 py-4 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold text-white transition-colors shadow-lg transform hover:scale-105 text-lg"
            >
              Neues Quiz starten ↻
            </button>
          </div>
        </div>
      </div>
    );
  }

  const correctAnswer = gameMode === 'de-en' 
    ? currentWord.word
    : currentWord.translation;
  
  const userAnswerLower = userAnswer.trim().toLowerCase();
  const correctAnswerLower = correctAnswer.toLowerCase();
  const isCorrect = showResult && (
    userAnswerLower === correctAnswerLower ||
    correctAnswerLower.split(',').some(ans => 
      ans.trim().toLowerCase() === userAnswerLower ||
      userAnswerLower.includes(ans.trim().toLowerCase()) ||
      ans.trim().toLowerCase().includes(userAnswerLower)
    )
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 py-4 px-2 sm:py-8 sm:px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-8">
          {/* Header */}
          <div className="mb-4 sm:mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg sm:text-2xl font-bold text-gray-800">Vokabel-Abfrage</h2>
              <div className="text-xs sm:text-sm text-gray-600">
                {currentIndex + 1} / {quizWords.length}
              </div>
            </div>
            
            {/* Mode Selector */}
            <div className="flex flex-col sm:flex-row justify-center gap-2 mb-4">
              <button
                onClick={() => {
                  setGameMode('de-en');
                  setUserAnswer('');
                  setShowResult(false);
                }}
                className={`min-h-[48px] px-4 py-3 rounded-lg font-semibold text-sm sm:text-base transition-colors touch-manipulation ${
                  gameMode === 'de-en'
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-200 text-gray-700 active:bg-gray-300'
                }`}
              >
                Deutsch → Englisch
              </button>
              <button
                onClick={() => {
                  setGameMode('en-de');
                  setUserAnswer('');
                  setShowResult(false);
                }}
                className={`min-h-[48px] px-4 py-3 rounded-lg font-semibold text-sm sm:text-base transition-colors touch-manipulation ${
                  gameMode === 'en-de'
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-200 text-gray-700 active:bg-gray-300'
                }`}
              >
                Englisch → Deutsch
              </button>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-2 sm:h-3">
              <div
                className="bg-purple-600 h-2 sm:h-3 rounded-full transition-all duration-300"
                style={{ width: `${((currentIndex + 1) / quizWords.length) * 100}%` }}
              ></div>
            </div>
            
            <div className="mt-3 sm:mt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs sm:text-sm text-gray-600">
              <div>
                Punktzahl: {score} / {totalAnswered}
                {totalAnswered > 0 && (
                  <span className="ml-2 text-purple-600 font-semibold">
                    ({Math.round((score / totalAnswered) * 100)}%)
                  </span>
                )}
              </div>
              <div className="font-semibold">
                ⏱️ {formatTime(timeElapsed)}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="space-y-4 sm:space-y-6">
            {/* Question Card */}
            <div className="bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl p-4 sm:p-8 text-white shadow-lg text-center">
              <div className="text-xs sm:text-sm uppercase tracking-wide mb-3 sm:mb-4 opacity-80">
                Übersetze:
              </div>
              <h1 className="text-3xl sm:text-5xl font-bold mb-3 sm:mb-4 break-words">
                {gameMode === 'de-en' ? currentWord.translation : currentWord.word}
              </h1>
              {gameMode === 'en-de' && currentWord.example && (
                <div className="text-xs sm:text-sm opacity-80 mt-3 sm:mt-4 italic break-words">
                  Beispiel: {currentWord.example}
                </div>
              )}
            </div>

            {/* Answer Input */}
            <div className="space-y-3 sm:space-y-4">
              <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2">
                Deine Antwort:
              </label>
              <input
                type="text"
                value={userAnswer}
                onChange={handleAnswerChange}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && !showResult && userAnswer.trim()) {
                    handleSubmit();
                  }
                }}
                disabled={showResult}
                placeholder="Tippe deine Antwort hier..."
                className={`w-full p-4 text-lg sm:text-xl border-2 rounded-lg font-semibold transition-all touch-manipulation ${
                  showResult
                    ? isCorrect
                      ? 'bg-green-50 border-green-500 text-green-800'
                      : 'bg-red-50 border-red-500 text-red-800'
                    : 'bg-white border-purple-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200'
                }`}
                autoFocus
                autoComplete="off"
              />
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
                      <span className="text-lg sm:text-xl font-bold text-green-700">Richtig! Sehr gut!</span>
                    </>
                  ) : (
                    <>
                      <span className="text-2xl sm:text-3xl">❌</span>
                      <span className="text-lg sm:text-xl font-bold text-red-700">Leider nicht richtig</span>
                    </>
                  )}
                </div>
                <div className="text-sm sm:text-base text-gray-700">
                  <p className="break-words">
                    <span className="font-semibold">Richtige Antwort:</span>{' '}
                    <span className={`font-bold ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                      {correctAnswer}
                    </span>
                  </p>
                  {currentWord.example && (
                    <p className="mt-3 italic text-gray-600 break-words">
                      Beispielsatz: {currentWord.example}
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
                  disabled={!userAnswer.trim()}
                  className="min-h-[48px] w-full sm:w-auto px-8 py-3 bg-purple-600 active:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-semibold text-white transition-colors shadow-lg transform active:scale-95 touch-manipulation text-base sm:text-lg"
                >
                  Antwort absenden ✓
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="min-h-[48px] w-full sm:w-auto px-8 py-3 bg-purple-600 active:bg-purple-700 rounded-lg font-semibold text-white transition-colors shadow-lg transform active:scale-95 touch-manipulation text-base sm:text-lg"
                >
                  Nächste Frage →
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

