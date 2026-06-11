import { useMemo, useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import '../App.css';

import words from '../data/words';
import Crossword from '../components/Crossword/Crossword';
import QuestionList from '../components/QuestionList/QuestionList';
import { generateCrossword } from '../utils/generateCrossword';
import {
  incrementHints,
  incrementSeconds,
  finishGame
} from '../store/gameSlice';

function GamePage() {
  const [activeQuestion, setActiveQuestion] = useState(null);
  const [gridState, setGridState] = useState({});
  const [lockedCells, setLockedCells] = useState({});
  const [showResultModal, setShowResultModal] = useState(false);
  const [focusWordId, setFocusWordId] = useState(null);

  const dispatch = useDispatch();
  const { usedHints, seconds, isFinished } = useSelector(
    state => state.game
  );

  const navigate = useNavigate();

  const layout = useMemo(() => {
    return generateCrossword(words, 12);
  }, []);

  useEffect(() => {
    if (isFinished) return;

    const timer = setInterval(() => {
      dispatch(incrementSeconds());
    }, 1000);

    return () => clearInterval(timer);
  }, [isFinished, dispatch]);

  const formatTime = (totalSeconds) => {
    const minutes = Math.floor(totalSeconds / 60);
    const sec = totalSeconds % 60;

    return `${minutes}:${sec.toString().padStart(2, '0')}`;
  };

  const activeWord = layout.placedWords.find(
    word => word.id === activeQuestion
  );

  const getWordCells = (word) => {
    if (!word) return [];

    return word.answer.split('').map((_, i) => {
      const row =
        word.row + (word.direction === 'vertical' ? i : 0);

      const col =
        word.col + (word.direction === 'horizontal' ? i : 0);

      return { row, col, key: `${row}-${col}` };
    });
  };

  const openRandomLetter = () => {
    if (!activeWord) {
      alert('Спочатку оберіть питання');
      return;
    }

    const cells = getWordCells(activeWord);

    const closedCells = cells.filter(cell => {
      return !gridState[cell.key] && !lockedCells[cell.key];
    });

    if (closedCells.length === 0) {
      alert('У цьому слові вже відкриті всі букви');
      return;
    }

    const randomCell =
      closedCells[Math.floor(Math.random() * closedCells.length)];

    const index = cells.findIndex(
      cell => cell.key === randomCell.key
    );

    setGridState(prev => ({
      ...prev,
      [randomCell.key]: activeWord.answer[index].toLowerCase()
    }));

    dispatch(incrementHints());
  };

  const handleFinishGame = () => {
    dispatch(finishGame());
    setShowResultModal(true);
  };

  return (
    <div className="app">
      <div className="top-navigation">
        <Link to="/">На головну</Link>
        <Link to="/rules">Правила</Link>
        <Link to="/results">Результати</Link>
      </div>

      <h1>Онлайн-кросворд</h1>

      <div className="game-layout">
        <div className="crossword-side">
          <Crossword
            layout={layout}
            activeQuestion={activeQuestion}
            setActiveQuestion={setActiveQuestion}
            focusWordId={focusWordId}
            setFocusWordId={setFocusWordId}
            gridState={gridState}
            setGridState={setGridState}
            lockedCells={lockedCells}
            setLockedCells={setLockedCells}
            onFinishGame={handleFinishGame}
          />
        </div>

        <div className="questions-side">
          <QuestionList
            words={layout.placedWords}
            activeQuestion={activeQuestion}
            setActiveQuestion={setActiveQuestion}
            setFocusWordId={setFocusWordId}
            openRandomLetter={openRandomLetter}
            usedHints={usedHints}
            time={formatTime(seconds)}
          />
        </div>
      </div>

      {showResultModal && (
        <div className="modal-overlay">
          <div className="result-modal">
            <button
              className="modal-close"
              onClick={() => setShowResultModal(false)}
            >
              ×
            </button>

            <h2>🎉 Вітаємо!</h2>

            <p>Ви успішно розгадали кросворд.</p>

            <p>
              Час проходження: <strong>{formatTime(seconds)}</strong>
            </p>

            <p>
              Використано підказок: <strong>{usedHints}</strong>
            </p>

            <button
              className="modal-ok"
              onClick={() => navigate('/results')}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default GamePage;
