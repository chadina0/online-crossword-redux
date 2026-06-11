import { createContext, useContext, useState } from 'react';

const GameContext = createContext();

export function GameProvider({ children }) {
  const [usedHints, setUsedHints] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const resetGame = () => {
    setUsedHints(0);
    setSeconds(0);
    setIsFinished(false);
  };

  return (
    <GameContext.Provider
      value={{
        usedHints,
        setUsedHints,
        seconds,
        setSeconds,
        isFinished,
        setIsFinished,
        resetGame
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  return useContext(GameContext);
}