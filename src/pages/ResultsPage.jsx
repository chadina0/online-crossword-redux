import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { resetGame } from '../store/gameSlice';
import '../App.css';

function ResultsPage() {
  const dispatch = useDispatch();
  const { usedHints, seconds } = useSelector(state => state.game);

  const formatTime = (totalSeconds) => {
    const minutes = Math.floor(totalSeconds / 60);
    const sec = totalSeconds % 60;

    return `${minutes}:${sec.toString().padStart(2, '0')}`;
  };

  return (
    <div className="app">
      <h1>Результати гри</h1>

      <div className="page-card">
        <p>
          Час проходження: <strong>{formatTime(seconds)}</strong>
        </p>

        <p>
          Використано підказок: <strong>{usedHints}</strong>
        </p>
      </div>

      <div className="menu">
        <Link to="/game" onClick={() => dispatch(resetGame())}>
          Почати заново
        </Link>

        <Link to="/">
          На головну
        </Link>
      </div>
    </div>
  );
}

export default ResultsPage;
