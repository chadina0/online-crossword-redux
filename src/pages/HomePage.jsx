import { Link } from 'react-router-dom';
import '../App.css';

function HomePage() {
  return (
    <div className="app">
      <h1>Онлайн-кросворд</h1>

      <div className="menu">
        <Link to="/game">Почати гру</Link>
        <Link to="/rules">Правила гри</Link>
        <Link to="/results">Результати</Link>
      </div>
    </div>
  );
}

export default HomePage;