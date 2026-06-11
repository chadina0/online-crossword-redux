export function generateCrossword(words, size = 15) {
  const grid = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => null)
  );

  const placedWords = [];

  const canPlace = (word, row, col, dir) => {
    for (let i = 0; i < word.length; i++) {
      const r = dir === 'horizontal' ? row : row + i;
      const c = dir === 'horizontal' ? col + i : col;

      if (r < 0 || c < 0 || r >= size || c >= size) {
        return false;
      }

      const cell = grid[r][c];

      if (cell && cell.letter !== word[i]) {
        return false;
      }
    }

    return true;
  };

  const place = (wordObj, row, col, dir) => {
    const { answer, id } = wordObj;

    for (let i = 0; i < answer.length; i++) {
      const r = dir === 'horizontal' ? row : row + i;
      const c = dir === 'horizontal' ? col + i : col;

      if (!grid[r][c]) {
        grid[r][c] = {
          letter: answer[i],
          wordIds: [id],
          startWordId: i === 0 ? id : null
        };
      } else {
        grid[r][c].wordIds.push(id);

        if (i === 0) {
          grid[r][c].startWordId = id;
        }
      }
    }

    placedWords.push({
      ...wordObj,
      row,
      col,
      direction: dir
    });
  };

  const first = words[0];
  const center = Math.floor(size / 2);

  place(
    first,
    center,
    center - Math.floor(first.answer.length / 2),
    'horizontal'
  );

  for (let w = 1; w < words.length; w++) {
    const word = words[w].answer;

    let placed = false;

    for (let r = 0; r < size && !placed; r++) {
      for (let c = 0; c < size && !placed; c++) {
        for (let i = 0; i < word.length; i++) {
          if (grid[r][c]?.letter === word[i]) {
            if (canPlace(word, r - i, c, 'vertical')) {
              place(words[w], r - i, c, 'vertical');
              placed = true;
              break;
            }

            if (canPlace(word, r, c - i, 'horizontal')) {
              place(words[w], r, c - i, 'horizontal');
              placed = true;
              break;
            }
          }
        }
      }
    }
  }

  return { grid, placedWords };
}