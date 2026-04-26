export default function RestaurantCard({ restaurant, onEdit }) {
  const { name, categories, lastVisited } = restaurant;

  return (
    <div className="bg-white rounded-lg p-4 flex flex-col gap-2 border border-gray-200">
      {/* Name */}
      <span className="text-sm font-medium leading-snug text-gray-800">
        {name}
      </span>

      {/* Category badges */}
      <div className="flex flex-wrap gap-1">
        {categories.map((cat) => (
          <span
            key={cat}
            className="text-xs px-2 py-0.5 rounded-md bg-gray-100 text-gray-600"
          >
            {cat}
          </span>
        ))}
      </div>

      {/* Last visited */}
      {lastVisited && (
        <p className="text-xs text-gray-400">Last visited: {lastVisited}</p>
      )}

      <button
        onClick={onEdit}
        className="mt-auto text-xs text-gray-400 hover:text-gray-600 text-left transition-colors cursor-pointer"
      >
        Edit
      </button>
    </div>
  );
}
