export default function Boxes({ handleDays, saveDays }) {
  const boxes = Array.from({ length: 365 }, (_, index) => index + 1);
  return (
    <div className="grid grid-cols-6 sm:grid-cols-10 md:grid-cols-12 gap-2 mt-10">
      {boxes.map((box) => (
        <button
          onClick={() => handleDays(box)}
          key={box}
          className="cursor-pointer rounded-xl border border-[#DCE3E0] text-primary text-sm py-3 bg-white disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-disable"
          disabled={saveDays.includes(box)}
        >
          {box}
        </button>
      ))}
    </div>
  );
}
