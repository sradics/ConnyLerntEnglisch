import { useState, useEffect } from 'react';
import { vocabulary } from '../data/vocabulary';

// Funktion zur Erstellung einprägsamer Geschichten
const createStory = (station, word, translation) => {
  const stationName = station.name.toLowerCase();
  const wordUpper = word.toUpperCase();
  
  // Verschiedene einprägsame Geschichten-Vorlagen basierend auf Station
  const stories = {
    'sofa': `🏃‍♂️ Auf dem ${station.emoji} Sofa springt jemand auf und ruft: "Ich werde jetzt "${wordUpper}" (${translation})!" - und setzt sich dann triumphierend wieder hin. Stelle dir vor, wie er ${word} mit Stolz praktiziert!`,
    'fenster': `👀 Am ${station.emoji} Fenster klebt ein riesiges, leuchtendes Schild mit "${wordUpper}" (${translation}) drauf! Jedes Mal, wenn du vorbeigehst, blinkt es und du denkst: "Ah, ${word}!"`,
    'regal': `📖 Im ${station.emoji} Regal springt ein Buch heraus, auf dessen Cover riesig "${wordUpper}" (${translation}) steht! Das Buch tanzt und ruft dir zu: "Merke dir ${word}!"`,
    'tisch': `✨ Auf dem ${station.emoji} Tisch schwebt magisch das Wort "${wordUpper}" (${translation}) in der Luft! Es dreht sich und leuchtet bunt - jedes Mal wenn du am Tisch sitzt, siehst du ${word}!`,
    'lampe': `💫 Die ${station.emoji} Lampe blinkt im Morse-Code: "${wordUpper}" (${translation})! Jedes Blinken erinnert dich an ${word}. Stelle dir vor, wie die Lampe dir wörtlich das Wort "zeigt"!`,
    'teppich': `🎨 Auf dem ${station.emoji} Teppich ist "${wordUpper}" (${translation}) in riesigen, bunten Buchstaben eingewebt! Du läufst darüber und fühlst ${word} buchstäblich unter deinen Füßen!`,
    'bild': `🖼️ Das ${station.emoji} Bild zeigt eine Comic-Figur, die ein Schild hält: "${wordUpper}" (${translation})! Die Figur winkt dir zu und ruft: "Hey, ${word}!"`,
    'pflanze': `🌱 Die ${station.emoji} Pflanze wächst in Form der Buchstaben "${wordUpper}" (${translation})! Die Blätter formen das Wort ${word} - jedes Mal beim Gießen siehst du es!`,
    'schrank': `🚪 Der ${station.emoji} Schrank öffnet sich von selbst und ein Neon-Schild springt heraus: "${wordUpper}" (${translation})! Es blinkt und singt: "${word}, ${word}, ${word}!"`,
    'kamin': `🔥 Im ${station.emoji} Kamin formen die Flammen die Buchstaben "${wordUpper}" (${translation})! Das Feuer tanzt und zeigt dir ${word} - magisch und unvergesslich!`,
    'herd': `👨‍🍳 Am ${station.emoji} Herd kocht eine lachende Pfanne, die "${wordUpper}" (${translation}) auf sich geschrieben hat! Sie blubbert: "Ich bin ${word}!" während sie kocht.`,
    'kühlschrank': `🧲 Der ${station.emoji} Kühlschrank ist voller bunter Magnete, die alle "${wordUpper}" (${translation}) zeigen! Sie tanzen und formen das Wort ${word} an der Tür!`,
    'spüle': `💧 An der ${station.emoji} Spüle schreibt das Wasser selbst das Wort "${wordUpper}" (${translation}) in die Luft! Die Tropfen formen ${word} - magisch und kristallklar!`,
    'schränke': `🗄️ Die ${station.emoji} Schränke öffnen sich wie von Geisterhand und zeigen Töpfe, die alle "${wordUpper}" (${translation}) rufen! Sie klappern und singen: "${word}!"`,
    'mikrowelle': `📻 Die ${station.emoji} Mikrowelle zeigt auf ihrem Display große Buchstaben: "${wordUpper}" (${translation})! Beim Piepen hörst du eine Stimme: "Das ist ${word}!"`,
    'besteck': `🍴 Das ${station.emoji} Besteck liegt in Form von "${wordUpper}" (${translation}) auf dem Tisch! Die Gabeln und Messer formen das Wort ${word} - kreativ angeordnet!`,
    'töpfe': `🍲 Die ${station.emoji} Töpfe haben Deckel, die beim Kochen "${wordUpper}" (${translation}) zeigen! Sie wippen und rufen: "Merke dir ${word}!"`,
    'backofen': `🥖 Der ${station.emoji} Backofen backt ein Brot in Form von "${wordUpper}" (${translation})! Du siehst das Brot wachsen und ${word} formen - köstlich und einprägsam!`,
  };
  
  // Fallback-Geschichte
  return stories[stationName] || 
    `An diesem ${station.emoji} ${station.name} findest du das Wort "${wordUpper}" (${translation}). Stelle dir vor, wie ${word} hier einen Platz hat und du es dir jedes Mal merkst, wenn du hier vorbeikommst.`;
};

const rooms = [
  {
    id: 'living-room',
    name: 'Wohnzimmer',
    emoji: '🛋️',
    stations: [
      { id: 1, name: 'Sofa', emoji: '🛋️', position: 'center-left' },
      { id: 2, name: 'Fenster', emoji: '🪟', position: 'top-right' },
      { id: 3, name: 'Regal', emoji: '📚', position: 'right' },
      { id: 4, name: 'Tisch', emoji: '🪑', position: 'center' },
      { id: 5, name: 'Lampe', emoji: '💡', position: 'top-left' },
      { id: 6, name: 'Teppich', emoji: '🏠', position: 'bottom' },
      { id: 7, name: 'Bild', emoji: '🖼️', position: 'top' },
      { id: 8, name: 'Pflanze', emoji: '🌿', position: 'bottom-right' },
      { id: 9, name: 'Schrank', emoji: '🚪', position: 'left' },
      { id: 10, name: 'Kamin', emoji: '🔥', position: 'center-right' },
    ]
  },
  {
    id: 'kitchen',
    name: 'Küche',
    emoji: '🍳',
    stations: [
      { id: 11, name: 'Herd', emoji: '🔥', position: 'center-left' },
      { id: 12, name: 'Kühlschrank', emoji: '🧊', position: 'left' },
      { id: 13, name: 'Spüle', emoji: '💧', position: 'right' },
      { id: 14, name: 'Tisch', emoji: '🪑', position: 'center' },
      { id: 15, name: 'Schränke', emoji: '🗄️', position: 'top' },
      { id: 16, name: 'Mikrowelle', emoji: '📻', position: 'top-right' },
      { id: 17, name: 'Fenster', emoji: '🪟', position: 'top-left' },
      { id: 18, name: 'Besteck', emoji: '🍴', position: 'bottom-left' },
      { id: 19, name: 'Töpfe', emoji: '🍲', position: 'bottom-right' },
      { id: 20, name: 'Backofen', emoji: '🥖', position: 'center-right' },
    ]
  }
];

export default function LociMethod() {
  const [currentRoom, setCurrentRoom] = useState(0);
  const [currentStation, setCurrentStation] = useState(null);
  const [stationWords, setStationWords] = useState({});
  const [showWord, setShowWord] = useState(false);
  const [visitedStations, setVisitedStations] = useState(new Set());
  const [learnedWords, setLearnedWords] = useState(0);

  useEffect(() => {
    // Zufällige Vokabeln den Stationen zuordnen
    const shuffled = [...vocabulary].sort(() => 0.5 - Math.random());
    const wordsMap = {};
    
    rooms.forEach(room => {
      room.stations.forEach((station, index) => {
        const wordIndex = rooms.indexOf(room) * 10 + index;
        if (shuffled[wordIndex]) {
          wordsMap[station.id] = shuffled[wordIndex];
        }
      });
    });
    
    setStationWords(wordsMap);
  }, []);

  const handleStationClick = (station) => {
    setCurrentStation(station);
    setShowWord(false);
    setVisitedStations(prev => new Set([...prev, station.id]));
    if (!visitedStations.has(station.id)) {
      setLearnedWords(prev => prev + 1);
    }
  };

  const handleNextRoom = () => {
    if (currentRoom < rooms.length - 1) {
      setCurrentRoom(currentRoom + 1);
      setCurrentStation(null);
      setShowWord(false);
    }
  };

  const handlePreviousRoom = () => {
    if (currentRoom > 0) {
      setCurrentRoom(currentRoom - 1);
      setCurrentStation(null);
      setShowWord(false);
    }
  };

  const currentRoomData = rooms[currentRoom];
  const currentWord = currentStation ? stationWords[currentStation.id] : null;
  const roomStationsVisited = currentRoomData.stations.filter(s => visitedStations.has(s.id)).length;

  const getPositionClasses = (position) => {
    const positions = {
      'top-left': 'top-4 left-4',
      'top': 'top-4 left-1/2 -translate-x-1/2',
      'top-right': 'top-4 right-4',
      'left': 'left-4 top-1/2 -translate-y-1/2',
      'center-left': 'left-20 top-1/2 -translate-y-1/2',
      'center': 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2',
      'center-right': 'right-20 top-1/2 -translate-y-1/2',
      'right': 'right-4 top-1/2 -translate-y-1/2',
      'bottom-left': 'bottom-4 left-4',
      'bottom': 'bottom-4 left-1/2 -translate-x-1/2',
      'bottom-right': 'bottom-4 right-4',
    };
    return positions[position] || positions.center;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 py-4 px-2 sm:py-8 sm:px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-8">
          {/* Header */}
          <div className="mb-4 sm:mb-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800">LOCI-Methode 🧠</h2>
                <p className="text-xs sm:text-sm text-gray-600">Methode der Orte - Vokabeln mit Räumen verknüpfen</p>
              </div>
              <div className="text-right sm:text-right">
                <div className="text-xs sm:text-sm text-gray-600">Raum {currentRoom + 1} / {rooms.length}</div>
                <div className="text-xs sm:text-sm text-gray-600">Gelernt: {learnedWords}</div>
              </div>
            </div>
            
            {/* Room Navigation */}
            <div className="flex flex-col sm:flex-row justify-center gap-2 sm:gap-4 mb-4">
              {rooms.map((room, index) => (
                <button
                  key={room.id}
                  onClick={() => {
                    setCurrentRoom(index);
                    setCurrentStation(null);
                    setShowWord(false);
                  }}
                  className={`min-h-[48px] px-4 sm:px-6 py-3 rounded-lg font-semibold text-base sm:text-lg transition-all touch-manipulation ${
                    currentRoom === index
                      ? 'bg-amber-600 text-white shadow-lg scale-105'
                      : 'bg-gray-200 text-gray-700 active:bg-gray-300'
                  }`}
                >
                  <span className="text-xl sm:text-2xl mr-2">{room.emoji}</span>
                  {room.name}
                </button>
              ))}
            </div>

            {/* Progress */}
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-amber-600 h-3 rounded-full transition-all duration-300"
                style={{ width: `${(roomStationsVisited / currentRoomData.stations.length) * 100}%` }}
              ></div>
            </div>
            <div className="mt-2 text-center text-sm text-gray-600">
              Stationen besucht: {roomStationsVisited} / {currentRoomData.stations.length}
            </div>
          </div>

          {/* Room View */}
          <div className="mb-4 sm:mb-8">
            <div className="relative bg-gradient-to-br from-amber-100 to-orange-100 rounded-xl p-4 sm:p-8 h-80 sm:h-96 border-4 border-amber-300 overflow-hidden">
              <h3 className="text-center text-lg sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6">
                {currentRoomData.emoji} {currentRoomData.name}
              </h3>
              
              {/* Stations */}
              {currentRoomData.stations.map(station => {
                const isVisited = visitedStations.has(station.id);
                const isActive = currentStation?.id === station.id;
                
                return (
                  <button
                    key={station.id}
                    onClick={() => handleStationClick(station)}
                    className={`absolute ${getPositionClasses(station.position)} transform transition-all duration-200 touch-manipulation active:scale-95 ${
                      isActive
                        ? 'scale-125 z-10'
                        : 'active:scale-110 z-5'
                    }`}
                    style={{ minWidth: '60px', minHeight: '60px' }}
                  >
                    <div
                      className={`p-2 sm:p-4 rounded-full shadow-lg border-4 transition-all ${
                        isActive
                          ? 'bg-amber-600 border-amber-800 text-white'
                          : isVisited
                          ? 'bg-green-500 border-green-700 text-white'
                          : 'bg-white border-amber-400 text-gray-800 active:border-amber-600'
                      }`}
                    >
                      <div className="text-2xl sm:text-3xl mb-1">{station.emoji}</div>
                      <div className="text-[10px] sm:text-xs font-semibold whitespace-nowrap">
                        {station.name}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Word Display */}
          {currentStation && currentWord && (
            <div className="bg-gradient-to-r from-amber-500 to-orange-600 rounded-xl p-4 sm:p-8 text-white shadow-lg">
              <div className="text-center space-y-3 sm:space-y-4">
                <div className="text-xs sm:text-sm uppercase tracking-wide opacity-80">
                  Station: {currentStation.name} {currentStation.emoji}
                </div>
                
                <button
                  onClick={() => setShowWord(!showWord)}
                  className="w-full text-left touch-manipulation"
                >
                  {!showWord ? (
                    <div className="text-center py-4">
                      <div className="text-4xl sm:text-6xl mb-2 sm:mb-4">👆</div>
                      <div className="text-base sm:text-xl opacity-80">
                        Tippe hier für die Vokabel
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4 sm:space-y-6">
                      <div>
                        <div className="text-xs sm:text-sm uppercase tracking-wide mb-2 opacity-80">
                          Vokabel
                        </div>
                        <h1 className="text-3xl sm:text-5xl font-bold mb-2 break-all">{currentWord.word}</h1>
                        <div className="text-sm sm:text-lg opacity-80">Level: {currentWord.level}</div>
                      </div>
                      
                      <div className="bg-white/20 rounded-lg p-3 sm:p-4">
                        <div className="text-xs sm:text-sm uppercase tracking-wide mb-2">
                          Übersetzung
                        </div>
                        <div className="text-xl sm:text-3xl font-semibold break-words">{currentWord.translation}</div>
                      </div>
                      
                      <div className="bg-white/20 rounded-lg p-3 sm:p-4">
                        <div className="text-xs sm:text-sm uppercase tracking-wide mb-2">
                          Beispielsatz
                        </div>
                        <p className="text-sm sm:text-lg italic break-words">{currentWord.example}</p>
                      </div>
                      
                      <div className="bg-white/30 rounded-lg p-3 sm:p-4 mt-4">
                        <div className="text-xs sm:text-sm font-semibold mb-2">🧠 LOCI-Geschichte:</div>
                        <p className="text-xs sm:text-sm leading-relaxed italic break-words">
                          {createStory(currentStation, currentWord.word, currentWord.translation)}
                        </p>
                        <div className="mt-3 pt-3 border-t border-white/20">
                          <p className="text-[10px] sm:text-xs opacity-90 break-words">
                            💡 Tipp: Visualisiere diese Geschichte bildlich in deinem Kopf! 
                            Je lebendiger und verrückter die Vorstellung, desto besser bleibt die Vokabel im Gedächtnis.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Navigation */}
          {!currentStation && (
            <div className="mt-4 sm:mt-8 text-center text-gray-600">
              <p className="text-sm sm:text-lg mb-2 sm:mb-4">
                👆 Tippe auf eine Station im Raum, um die dort versteckte Vokabel zu finden!
              </p>
              <p className="text-xs sm:text-sm">
                Die LOCI-Methode hilft dir, Vokabeln besser zu merken, indem du sie mit Orten verknüpfst.
              </p>
            </div>
          )}

          {/* Room Navigation Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-2 sm:gap-4 mt-4 sm:mt-8">
            <button
              onClick={handlePreviousRoom}
              disabled={currentRoom === 0}
              className="min-h-[48px] px-6 py-3 bg-gray-300 active:bg-gray-400 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-semibold text-gray-700 transition-colors touch-manipulation text-base sm:text-lg"
            >
              ← Vorheriger Raum
            </button>
            <button
              onClick={handleNextRoom}
              disabled={currentRoom === rooms.length - 1}
              className="min-h-[48px] px-6 py-3 bg-amber-600 active:bg-amber-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-semibold text-white transition-colors shadow-lg touch-manipulation text-base sm:text-lg"
            >
              Nächster Raum →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

