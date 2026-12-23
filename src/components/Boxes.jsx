export default function Boxes() {
  const boxes = Array.from({ length: 365 }, (_, index) => index + 1);
  return (
    <div className="grid grid-cols-6 sm:grid-cols-10 md:grid-cols-12 gap-2 mt-10">
      {boxes.map((box) => (
        <button
          key={box}
          className="cursor-pointer rounded-xl border border-[#DCE3E0] text-primary text-sm py-3 bg-white"
        >
          {box}
        </button>
      ))}
    </div>
  );
}
