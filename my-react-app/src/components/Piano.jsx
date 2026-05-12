import { useEffect, useCallback } from 'react';
import './Piano.css';

const pianoKeyMap = {
  g3:  '/sounds/piano-g3.wav',
  gb3: '/sounds/piano-gs3.wav',
  a3:  '/sounds/piano-a3.wav',
  ab3: '/sounds/piano-as3.wav',
  b3:  '/sounds/piano-b3.wav',
  c4:  '/sounds/piano-c4.wav',
  cb4: '/sounds/piano-cs4.wav',
  d4:  '/sounds/piano-d4.wav',
  db4: '/sounds/piano-ds4.wav',
  e4:  '/sounds/piano-e4.wav',
  f4:  '/sounds/piano-f4.wav',
  fb4: '/sounds/piano-fs4.wav',
  g4:  '/sounds/piano-g4.wav',
  gb4: '/sounds/piano-gs4.wav',
  a4:  '/sounds/piano-a4.wav',
  ab4: '/sounds/piano-as4.wav',
  b4:  '/sounds/piano-b4.wav',
  c5:  '/sounds/piano-c5.wav',
  cb5: '/sounds/piano-cs5.wav',
  d5:  '/sounds/piano-d5.wav',
  db5: '/sounds/piano-ds5.wav',
  e5:  '/sounds/piano-e5.wav',
};

const keyboardMap = {
  CapsLock: 'g3',
  q: 'gb3',
  a: 'a3',
  w: 'ab3',
  s: 'b3',
  d: 'c4',
  r: 'cb4',
  f: 'd4',
  t: 'db4',
  g: 'e4',
  h: 'f4',
  u: 'fb4',
  j: 'g4',
  i: 'gb4',
  k: 'a4',
  o: 'ab4',
  l: 'b4',
  ';': 'c5',
  '[': 'cb5',
  "'": 'd5',
  ']': 'db5',
  '\\': 'e5',
};

const whiteKeyMappings = [
  { key: 'Caps Lock', note: 'G3' },
  { key: 'A', note: 'A3' },
  { key: 'S', note: 'B3' },
  { key: 'D', note: 'C4' },
  { key: 'F', note: 'D4' },
  { key: 'G', note: 'E4' },
  { key: 'H', note: 'F4' },
  { key: 'J', note: 'G4' },
  { key: 'K', note: 'A4' },
  { key: 'L', note: 'B4' },
  { key: ';', note: 'C5' },
  { key: "'", note: 'D5' },
  { key: '\\', note: 'E5' },
];

const blackKeyMappings = [
  { key: 'Q', note: 'G#3' },
  { key: 'W', note: 'A#3' },
  { key: 'R', note: 'C#4' },
  { key: 'T', note: 'D#4' },
  { key: 'U', note: 'F#4' },
  { key: 'I', note: 'G#4' },
  { key: 'O', note: 'A#4' },
  { key: '[', note: 'C#5' },
  { key: ']', note: 'D#5' },
];

// Keys in DOM order (white keys first, then black keys positioned absolutely)
const keys = [
  { id: 'g3',  type: 'white' },
  { id: 'gb3', type: 'black' },
  { id: 'a3',  type: 'white' },
  { id: 'ab3', type: 'black' },
  { id: 'b3',  type: 'white' },
  { id: 'c4',  type: 'white' },
  { id: 'cb4', type: 'black' },
  { id: 'd4',  type: 'white' },
  { id: 'db4', type: 'black' },
  { id: 'e4',  type: 'white' },
  { id: 'f4',  type: 'white' },
  { id: 'fb4', type: 'black' },
  { id: 'g4',  type: 'white' },
  { id: 'gb4', type: 'black' },
  { id: 'a4',  type: 'white' },
  { id: 'ab4', type: 'black' },
  { id: 'b4',  type: 'white' },
  { id: 'c5',  type: 'white' },
  { id: 'cb5', type: 'black' },
  { id: 'd5',  type: 'white' },
  { id: 'db5', type: 'black' },
  { id: 'e5',  type: 'white' },
];

function playSound(audioFile) {
  try {
    const audio = new Audio(audioFile);
    audio.play().catch(err => console.error('Error playing audio:', err));
  } catch (err) {
    console.error('Error creating audio:', err);
  }
}

function Piano() {
  const handleKeyPress = useCallback((noteId) => {
    const audioFile = pianoKeyMap[noteId];
    if (!audioFile) return;
    playSound(audioFile);

    const btn = document.getElementById(noteId);
    if (btn) {
      btn.classList.add('pressed');
      setTimeout(() => btn.classList.remove('pressed'), 150);
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      const noteId = keyboardMap[e.key];
      if (noteId) {
        e.preventDefault();
        handleKeyPress(noteId);
      }
    };

    const handleKeyUp = (e) => {
      const noteId = keyboardMap[e.key];
      if (noteId) {
        const btn = document.getElementById(noteId);
        if (btn) btn.classList.remove('pressed');
      }
    };

    const preventContext = (e) => e.preventDefault();

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keyup', handleKeyUp);
    document.addEventListener('contextmenu', preventContext);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('keyup', handleKeyUp);
      document.removeEventListener('contextmenu', preventContext);
    };
  }, [handleKeyPress]);

  return (
    <div className="main-container">
      <h1 className="piano-title">Piano</h1>
      <h2 className="piano-subtitle">by Ai Egao</h2>

      <div className="piano-container">
        <div className="piano">
          {keys.map(({ id, type }) => (
            <button
              key={id}
              id={id}
              className={`key ${type}`}
              onClick={() => handleKeyPress(id)}
            >
              {id.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="keyboard-legend">
        <h3>Keyboard Controls</h3>
        <div className="legend-container">
          <div className="legend-section">
            <h4>White Keys:</h4>
            <div className="key-mappings">
              {whiteKeyMappings.map(({ key, note }) => (
                <span key={note} className="key-mapping">{key} → {note}</span>
              ))}
            </div>
          </div>
          <div className="legend-section">
            <h4>Black Keys:</h4>
            <div className="key-mappings">
              {blackKeyMappings.map(({ key, note }) => (
                <span key={note} className="key-mapping">{key} → {note}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Piano;