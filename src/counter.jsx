import { useState } from "react";

export default function BangladeshBatsmanScore() {
  const [runs, setRuns] = useState(0);
  const [sixes, setSixes] = useState(0);
  const [fours, setFours] = useState(0);

  // Add 6 runs (six)
  const handleSix = () => {
    setRuns(runs + 6);
    setSixes(sixes + 1);
  };

  // Add 4 runs (four)
  const handleFour = () => {
    setRuns(runs + 4);
    setFours(fours + 1);
  };

  // Add single run
  const handleSingle = () => {
    setRuns(runs + 1);
  };

  const scoreStyle = {
    border: "2px solid green",
    margin: "20px",
    padding: "20px",
    borderRadius: "10px",
    backgroundColor: "#12e012ce"
  };

  return (
    <div style={scoreStyle}>
      <h1>Bangladesh Player Batting Score 🏏</h1>
      <h3>Total Runs: {runs}</h3>
      <p>Sixes: {sixes}</p>
      <p>Fours: {fours}</p>

      <button onClick={handleSix}>Hit Six (6️⃣)</button>
      <button onClick={handleFour}>Hit Four (4️⃣)</button>
      <button onClick={handleSingle}>Single Run (1️⃣)</button>
    </div>
  );
}
