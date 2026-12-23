import Boxes from "./components/Boxes";

export default function App() {
  return (
    <main className="max-w-2xl mx-auto px-4">
    <header className="mt-10 bg-primary p-5 text-white rounded-xl">
      <p className="text-mint text-xl p-1">365 Day Saving Challenge</p>
      <h1 className="text-5xl">Tk <span>191</span> saved</h1>
      <p className="mt-1 text-[15px] text-mint"><span>6</span> of 365 days  •  Tk <span>66,604</span> remaining</p>
    </header>
    <div className="flex justify-between items-center gap-12 mt-5">
      <p className="text-secondary text-sm">Tap a day to save that amount</p>
      <button className="text-primary border border-text-mint text-sm p-2 rounded-xl cursor-pointer">Undo last</button>
    </div>
    <Boxes />
    </main>
  )
}