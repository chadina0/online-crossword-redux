import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  usedHints: 0,
  seconds: 0,
  isFinished: false
};

const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    incrementHints: (state) => {
      state.usedHints += 1;
    },
    incrementSeconds: (state) => {
      state.seconds += 1;
    },
    finishGame: (state) => {
      state.isFinished = true;
    },
    resetGame: () => initialState
  }
});

export const {
  incrementHints,
  incrementSeconds,
  finishGame,
  resetGame
} = gameSlice.actions;

export default gameSlice.reducer;
