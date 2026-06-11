import { useState, useEffect, useRef } from 'react';
import styles from './Crossword.module.css';

function Crossword({
  layout,
  activeQuestion,
  setActiveQuestion,
  gridState,
  setGridState,
  lockedCells,
  setLockedCells,
  onFinishGame,
  focusWordId,
  setFocusWordId,
  }) {
  const [foundWords, setFoundWords] = useState([]);
  const [message, setMessage] = useState('');

  const inputRefs = useRef({});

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

  const isActiveCell = (row, col) => {
    return getWordCells(activeWord).some(
      cell => cell.row === row && cell.col === col
    );
  };

  const focusCell = (row, col) => {
    const key = `${row}-${col}`;
    inputRefs.current[key]?.focus();
  };
  useEffect(() => {
    if (!focusWordId) return;

    const word = layout.placedWords.find(
      item => item.id === focusWordId
    );

    if (!word) return;

    const firstCell = getWordCells(word)[0];

    if (firstCell) {
      setTimeout(() => {
        focusCell(firstCell.row, firstCell.col);
      }, 0);
    }

    setFocusWordId(null);
  }, [focusWordId]);

  const moveToNextCell = (word, row, col) => {
    if (!word) return;

    const cells = getWordCells(word);

    const index = cells.findIndex(
      cell => cell.row === row && cell.col === col
    );

    const nextCell = cells[index + 1];

    if (nextCell) {
      focusCell(nextCell.row, nextCell.col);
    }
  };

  const moveToPreviousCell = (word, row, col) => {
    if (!word) return;

    const cells = getWordCells(word);

    const index = cells.findIndex(
      cell => cell.row === row && cell.col === col
    );

    const prevCell = cells[index - 1];

    if (prevCell) {
      focusCell(prevCell.row, prevCell.col);
    }
  };

  const handleCellClick = (cell) => {
    if (!cell) return;

    if (activeQuestion && cell.wordIds.includes(activeQuestion)) {
      return;
    }

    const verticalWord = layout.placedWords.find(
      word =>
        cell.wordIds.includes(word.id) &&
        word.direction === 'vertical'
    );

    const horizontalWord = layout.placedWords.find(
      word =>
        cell.wordIds.includes(word.id) &&
        word.direction === 'horizontal'
    );

    const selectedWord = verticalWord || horizontalWord;

    if (selectedWord) {
      setActiveQuestion(selectedWord.id);
    }
  };

  const handleChange = (row, col, value) => {
    const key = `${row}-${col}`;

    if (lockedCells[key]) return;

    const cleanValue = value
      .toLowerCase()
      .replace(/[^а-яіїєґa-z]/gi, '')
      .slice(-1);

    setGridState(prev => ({
      ...prev,
      [key]: cleanValue
    }));

    if (cleanValue) {
      moveToNextCell(activeWord, row, col);
    }
  };

  const handleKeyDown = (event, row, col) => {
    const key = `${row}-${col}`;

    if (event.key === 'Backspace' && !gridState[key]) {
      event.preventDefault();
      moveToPreviousCell(activeWord, row, col);
    }
  };

  useEffect(() => {
    if (!activeWord) return;

    const cells = getWordCells(activeWord);

    const isFilled = cells.every(
      cell => gridState[cell.key]
    );

    if (!isFilled) return;

    const userAnswer = cells
      .map(cell => gridState[cell.key])
      .join('');

    if (
      userAnswer ===
      activeWord.answer.toLowerCase()
    ) {
      setFoundWords(prev =>
        prev.includes(activeWord.id)
          ? prev
          : [...prev, activeWord.id]
      );

      setLockedCells(prev => {
        const updated = { ...prev };

        cells.forEach(cell => {
          updated[cell.key] = true;
        });

        return updated;
      });

      setMessage('✔ Правильно!');
    } else {
      setMessage('❌ Є помилка в слові');
    }
  }, [gridState, activeWord]);

  useEffect(() => {
    if (
      foundWords.length === layout.placedWords.length &&
      layout.placedWords.length > 0
    ) {
      setMessage('🎉 Кросворд розгадано!');
      onFinishGame();
    }
  }, [foundWords, layout.placedWords.length, onFinishGame]);

  return (
    <div>
      {message && (
        <h3 className={styles.message}>
          {message}
        </h3>
      )}

      <div className={styles.crossword}>
        {layout.grid.map((row, rIdx) => (
          <div key={rIdx} className={styles.row}>
            {row.map((cell, cIdx) => {
              const key = `${rIdx}-${cIdx}`;

              if (!cell) {
                return (
                  <div
                    key={cIdx}
                    className={styles.emptyCell}
                  />
                );
              }

              return (
                <div
                  key={cIdx}
                  className={styles.cellWrapper}
                  onClick={() =>
                    handleCellClick(cell)
                  }
                >
                  {cell.startWordId && (
                    <span className={styles.number}>
                      {cell.startWordId}
                    </span>
                  )}

                  <input
                    ref={(el) => {
                      inputRefs.current[key] = el;
                    }}
                    className={`${styles.cell} ${
                      isActiveCell(rIdx, cIdx)
                        ? styles.activeCell
                        : ''
                    } ${
                      lockedCells[key]
                        ? styles.locked
                        : ''
                    }`}
                    maxLength={1}
                    value={gridState[key] || ''}
                    onChange={(e) =>
                      handleChange(
                        rIdx,
                        cIdx,
                        e.target.value
                      )
                    }
                    onKeyDown={(e) =>
                      handleKeyDown(
                        e,
                        rIdx,
                        cIdx
                      )
                    }
                    disabled={lockedCells[key]}
                  />
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Crossword;