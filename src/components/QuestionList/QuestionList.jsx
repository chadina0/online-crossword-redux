import styles from './QuestionList.module.css';

function QuestionList({
  words,
  activeQuestion,
  setActiveQuestion,
  setFocusWordId,
  openRandomLetter,
  usedHints,
  time
}) {
  return (
    <div className={styles.questions}>
      <div className={styles.timerBox}>
        <h2>Час гри</h2>
        <div className={styles.timer}>{time}</div>
      </div>

      <h2>Питання</h2>

      {words.map(word => (
        <div
          key={word.id}
          onClick={() => {
            setActiveQuestion(word.id);
            setFocusWordId(word.id);
          }}
          className={`${styles.question} ${
            word.id === activeQuestion
              ? styles.activeQuestion
              : ''
          }`}
        >
          {word.id}. {word.clue}

          <span className={styles.direction}>
            {word.direction === 'horizontal'
              ? ' →'
              : ' ↓'}
          </span>
        </div>
      ))}

      <div className={styles.hints}>
        <h2>Підказки</h2>

        <button
          className={styles.hintButton}
          onClick={openRandomLetter}
        >
          Відкрити випадкову букву
        </button>

        <p className={styles.hintCounter}>
          Використано підказок: {usedHints}
        </p>
      </div>
    </div>
  );
}

export default QuestionList;