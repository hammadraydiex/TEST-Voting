function OptionButton({ option, voted, total, onClick }) {
  const percent = total === 0 ? 0 : Math.round((option.votes / total) * 100);

  return (
    <button
      onClick={onClick}
      disabled={voted}
      className={`w-full p-4 rounded-lg border text-left font-medium shadow-md transition 
        ${voted ? "bg-gray-200 cursor-default" : "bg-white hover:bg-gray-100"}
      `}
    >
      <div className="flex justify-between items-center">
        <span>{option.text}</span>
        {voted && <span className="font-bold text-gray-700">{percent}%</span>}
      </div>

      {voted && (
        <div className="mt-2 h-2 bg-gray-300 rounded-full overflow-hidden">
          <div
            className="h-2 bg-green-400 rounded-full transition-all duration-500"
            style={{ width: `${percent}%` }}
          />
        </div>
      )}
    </button>
  );
}

export default OptionButton;
