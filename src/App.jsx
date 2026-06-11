import { Routes, Route } from 'react-router-dom';

import HomePage from './pages/HomePage';
import GamePage from './pages/GamePage';
import RulesPage from './pages/RulesPage';
import ResultsPage from './pages/ResultsPage';

function App() {
  return (
    <Routes>
      <Route path="/" Component={HomePage} />
      <Route path="/game" element={<GamePage />} />
      <Route path="/rules" element={<RulesPage />} />
      <Route path="/results" element={<ResultsPage />} />
    </Routes>
  );
}

export default App;