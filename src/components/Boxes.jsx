export default function Boxes() {
  const boxes = Array.from({ length: 365 }, (_, index) => index + 1);
  return (
    <div className="grid grid-cols-16 gap-5 mt-10">
      {boxes.map((box) => (
        <button key={box}>{box}</button>
      ))}
    </div>
  );
}
