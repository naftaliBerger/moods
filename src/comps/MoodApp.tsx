import { useState } from "react";

const moods = ["😊 Happy","😢 Sad","😡 Angry"];
export default function MoodApp() {
  const [currentMood, setCurrentMood] = useState("😐 Neutral");
  const [history, setHistory] = useState([""]);
  const [counts, setCounts] = useState<{ [mood: string]: number }>({});

  const setMood = (mood: string) => {
    setHistory((prev) => [currentMood, ...prev].slice(0, 3));
    setCurrentMood(mood);
    setCounts((prev) => ({...prev,[mood]: (prev[mood] || 0) + 1}));
  };
  return (
    <div>
      <div>Current mood: {currentMood}</div>
      {moods.map((mood) => (
        <button onClick={() => setMood(mood)}>Set {mood}</button>
      ))}
      <div>
        <h4>Button click counts:</h4>
        {moods.map((mood) => (
          <div>
            {mood}: {counts[mood] || 0}
          </div>
        ))}
      </div>
      <div>
        <h4>Last 3 moods:</h4>
        {history.map((m) => (
          <div>{m}</div>
        ))}
      </div>
    </div>
  );
}
