import { useState } from 'react';
import VocabularyInSentences from './components/VocabularyInSentences';
import GrammarPractice from './components/GrammarPractice';
import QuizMode from './components/QuizMode';
import LociMethod from './components/LociMethod';

function App() {
  const [currentMode, setCurrentMode] = useState('home');

  const getColorClasses = (color) => {
    const colors = {
      indigo: {
        text: 'text-indigo-600',
        bg: 'bg-indigo-100',
        bgText: 'text-indigo-700',
        border: 'hover:border-indigo-400'
      },
      emerald: {
        text: 'text-emerald-600',
        bg: 'bg-emerald-100',
        bgText: 'text-emerald-700',
        border: 'hover:border-emerald-400'
      },
      purple: {
        text: 'text-purple-600',
        bg: 'bg-purple-100',
        bgText: 'text-purple-700',
        border: 'hover:border-purple-400'
      },
      amber: {
        text: 'text-amber-600',
        bg: 'bg-amber-100',
        bgText: 'text-amber-700',
        border: 'hover:border-amber-400'
      }
    };
    return colors[color] || colors.indigo;
  };

  const modes = [
    { id: 'vocabulary', name: 'Vokabeln in Sätzen', icon: '📚', color: 'indigo' },
    { id: 'grammar', name: 'Grammatik', icon: '✏️', color: 'emerald' },
    { id: 'quiz', name: 'Abfrage & Quiz', icon: '🎯', color: 'purple' },
    { id: 'loci', name: 'LOCI-Methode', icon: '🧠', color: 'amber' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {currentMode === 'home' ? (
        <div className="min-h-screen flex items-center justify-center px-4 py-12">
          <div className="max-w-5xl w-full">
            {/* Header */}
            <div className="text-center mb-12">
              <h1 className="text-6xl font-bold text-white mb-4">
                🇬🇧 Conny Lernt Englisch
              </h1>
              <p className="text-xl text-gray-300 mb-2">
                Englisch-Lernprogramm für die 10. Klasse
              </p>
              <p className="text-lg text-gray-400">
                500 Vokabeln • Grammatik • Interaktive Übungen
              </p>
            </div>

            {/* Mode Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {modes.map((mode) => {
                const colorClasses = getColorClasses(mode.color);
                return (
                  <button
                    key={mode.id}
                    onClick={() => setCurrentMode(mode.id)}
                    className={`bg-white rounded-2xl p-8 shadow-2xl transform transition-all duration-300 hover:scale-105 hover:shadow-3xl border-4 border-transparent ${colorClasses.border}`}
                  >
                    <div className="text-6xl mb-4">{mode.icon}</div>
                    <h2 className={`text-2xl font-bold ${colorClasses.text} mb-3`}>
                      {mode.name}
                    </h2>
                    <div className="text-gray-600">
                      {mode.id === 'vocabulary' && (
                        <p>Lerne Vokabeln in Beispielsätzen und im Kontext</p>
                      )}
                      {mode.id === 'grammar' && (
                        <p>Übe Grammatikregeln mit interaktiven Aufgaben</p>
                      )}
                      {mode.id === 'quiz' && (
                        <p>Teste dein Wissen mit Vokabel-Abfragen</p>
                      )}
                      {mode.id === 'loci' && (
                        <p>Vokabeln mit Orten verknüpfen - Gedächtnispalast</p>
                      )}
                    </div>
                    <div className={`mt-6 inline-block px-6 py-2 ${colorClasses.bg} ${colorClasses.bgText} rounded-lg font-semibold`}>
                      Los geht's →
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Stats */}
            <div className="mt-12 bg-gray-800 rounded-2xl p-6 text-center">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <div className="text-3xl font-bold text-white mb-2">500</div>
                  <div className="text-gray-400">Vokabeln</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white mb-2">25+</div>
                  <div className="text-gray-400">Grammatikübungen</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white mb-2">4</div>
                  <div className="text-gray-400">Lernmodi</div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-8 text-center text-gray-400 text-sm">
              <p>Viel Erfolg beim Lernen! 🚀</p>
            </div>
          </div>
        </div>
      ) : (
        <div>
          {/* Navigation Bar */}
          <nav className="bg-gray-800 shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-16">
                <button
                  onClick={() => setCurrentMode('home')}
                  className="text-white hover:text-gray-300 font-semibold text-lg flex items-center gap-2"
                >
                  ← Zurück zur Startseite
                </button>
                <div className="text-white font-bold text-xl">
                  {modes.find(m => m.id === currentMode)?.name}
                </div>
                <div className="w-32"></div> {/* Spacer for centering */}
              </div>
            </div>
          </nav>

          {/* Content */}
          {currentMode === 'vocabulary' && <VocabularyInSentences />}
          {currentMode === 'grammar' && <GrammarPractice />}
          {currentMode === 'quiz' && <QuizMode />}
          {currentMode === 'loci' && <LociMethod />}
        </div>
      )}
    </div>
  );
}

export default App;
