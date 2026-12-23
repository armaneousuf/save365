import { useState } from "react";
import Boxes from "./components/Boxes";

const totalTk = 66795;
export default function App() {
  const [saveDays, setSaveDays] = useState([]);

  function handleDays(day) {
    setSaveDays((prevDays) => [...prevDays, day]);
  }

  const savedTk = saveDays.reduce((acc, num) => acc + num, 0);
  return (
    <main className="max-w-2xl mx-auto px-4">
      <header className="mt-10 bg-primary p-5 text-white rounded-xl">
        <p className="text-mint text-xs md:text-xl p-1">
          365 Day Saving Challenge
        </p>
        <h1 className="text-4xl md:text-5xl">
          Tk <span>{savedTk.toLocaleString()}</span> saved
        </h1>
        <p className="mt-1 text-xs md:text-[15px] text-mint">
          <span>{saveDays.length}</span> of 365 days • Tk{" "}
          <span>{(totalTk - savedTk).toLocaleString()}</span> remaining
        </p>
      </header>
      <div className="flex justify-between items-center gap-12 mt-5">
        <p className="text-secondary text-xs md:text-sm">
          Tap a day to save that amount
        </p>
        <button
          className="text-primary border border-mint text-[10px] md:text-sm px-1 md:p-2 rounded-xl cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-disable"
          disabled={saveDays.length === 0}
        >
          Undo last
        </button>
      </div>
      <Boxes handleDays={handleDays} saveDays={saveDays} />
    </main>
  );
}
