import { createContext, useContext, useEffect, useRef, useState } from "react";

const NUM_HOLES = 9;
const TIME_LIMIT = 15;

const GameContext = createContext();

/** Game logic for Whack-a-Mole */
export function GameProvider({ children }) {
  const [field, setField] = useState(makeField());
  const [score, setScore] = useState(0);
  const [highScores, setHighScores] = useState([]);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(TIME_LIMIT);

  const timer = useRef(null);

  // Stop the game when timer reaches 0
  useEffect(() => {
    if (time <= 0 && playing) stop();
  }, [time, playing]);

  /** Whack a mole → new field + score +1 */
  const whack = () => {
    setField(makeField(field));
    setScore((prev) => prev + 1);
  };

  /** Start a new game */
  const start = () => {
    clearInterval(timer.current); // ✅ stop any existing timer
    setScore(0);
    setField(makeField());
    setTime(TIME_LIMIT); // ✅ reset time to full
    setPlaying(true);

    timer.current = setInterval(() => {
      setTime((prevTime) => prevTime - 1);
    }, 1000);
  };

  /** Stop the game */
  const stop = () => {
    setPlaying(false);

    // ✅ update high scores
    const newScores = [...highScores, score].sort((a, b) => b - a);
    setHighScores(newScores.slice(0, 5));

    clearInterval(timer.current); // ✅ stop timer
    timer.current = null;
    setTime(TIME_LIMIT); // ✅ reset timer display
  };

  const value = {
    field,
    score,
    highScores,
    playing,
    time,
    whack,
    start,
    stop,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

/** Hook to use game state anywhere */
export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw Error("useGame must be used inside a GameProvider.");
  }
  return context;
}

/** @returns an array of booleans; false = hole, true = mole */
function makeField(field = []) {
  const newField = Array(NUM_HOLES).fill(false);
  let mole = Math.floor(Math.random() * NUM_HOLES);

  // ✅ prevent infinite loop (max 10 tries)
  let attempts = 0;
  while (field[mole] && attempts < 10) {
    mole = Math.floor(Math.random() * NUM_HOLES);
    attempts++;
  }

  newField[mole] = true;
  return newField;
}
