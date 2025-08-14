import { useGame } from "./components/GameContext.jsx";

import Field from "./components/Field.jsx";
import Scoreboard from "./components/Scoreboard.jsx";
import Welcome from "./components/Welcome.jsx";

export default function App() {
  const { playing } = useGame();
  return (
    <>
      <h1>Whack a Mole</h1>
      {playing ? (
        <>
          <Scoreboard />
          <Field />
        </>
      ) : (
        <Welcome />
      )}
    </>
  );
}
