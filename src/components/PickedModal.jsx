// Shows after "Pick for Me" — asks if you actually went before saving lastVisited
export default function PickedModal({
  restaurant,
  onConfirm,
  onRepick,
  onClose,
}) {
  const { name, categories } = restaurant;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl p-6 w-full max-w-sm text-center shadow-lg">
        <div className="text-4xl mb-3">🎲</div>
        <h2 className="text-lg font-semibold mb-1">{name}</h2>
        <p className="text-sm text-gray-400 mb-6">{categories.join(", ")}</p>

        <p className="text-sm text-gray-500 mb-4">Proceed to FT?</p>

        <div className="flex flex-col gap-2">
          <button
            onClick={onConfirm}
            className="w-full py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors"
          >
            Yes, we went! ✓
          </button>

          <button
            onClick={onRepick}
            className="w-full py-2 rounded-lg border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
          >
            Pick again
          </button>

          <button
            onClick={onClose}
            className="text-xs text-gray-400 hover:text-gray-500 mt-1 transition-colors"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
}
