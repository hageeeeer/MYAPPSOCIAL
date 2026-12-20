
export default function Loading() {
  return (
    <div className="fixed inset-0 bg-gray-400/45 flex justify-center items-center z-50">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="black"
        height="80px"
        width="80px"
        viewBox="0 0 330 330"
        className="animate-spin"
      >
        {/* Keep your existing SVG paths here */}
      </svg>
    </div>
  );
}
