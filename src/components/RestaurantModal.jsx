import { useState } from "react";
import { CATEGORIES } from "../data/foodtrip";

export default function RestaurantModal({
  initial,
  onSave,
  onDelete,
  onClose,
}) {
  const [name, setName] = useState(initial?.name ?? "");
  const [categories, setCategories] = useState(initial?.categories ?? []);

  const isEditing = !!initial?.id;

  function toggleCategory(cat) {
    if (categories.includes(cat)) {
      setCategories(categories.filter((c) => c !== cat));
    } else {
      setCategories([...categories, cat]);
    }
  }

  function handleSave() {
    if (!name.trim() || categories.length === 0) return;
    onSave({ ...initial, name: name.trim(), categories });
  }

  function handleDelete() {
    if (window.confirm(`Remove "${name}"?`)) {
      onDelete(initial.id);
    }
  }

  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-xl p-6 w-full max-w-sm shadow-lg">
        <h2 className="text-base font-semibold mb-4">
          {isEditing ? "Edit Place" : "Add a Place"}
        </h2>

        {/* Name input */}
        <div className="mb-4">
          <label className="text-xs text-gray-500 block mb-1">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Jollibee"
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />
        </div>

        {/* Category checkboxes */}
        <div className="mb-5">
          <label className="text-xs text-gray-500 block mb-2">
            Categories{" "}
            <span className="text-gray-400">(pick at least one)</span>
          </label>
          <div className="grid grid-cols-2 gap-1.5">
            {CATEGORIES.map((cat) => {
              const isSelected = categories.includes(cat);
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => toggleCategory(cat)}
                  className={`text-sm px-3 py-1.5 rounded-lg border text-left transition-colors ${
                    isSelected
                      ? "bg-indigo-50 border-indigo-300 text-indigo-700"
                      : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {isSelected ? "✓ " : ""}
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex gap-2">
          {isEditing && (
            <button
              onClick={handleDelete}
              className="px-4 py-2 rounded-lg text-sm text-red-500 border border-red-200 hover:bg-red-50 transition-colors"
            >
              Delete
            </button>
          )}
          <button
            onClick={onClose}
            className="ml-auto px-4 py-2 rounded-lg text-sm text-gray-500 border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!name.trim() || categories.length === 0}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-40 transition-colors"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
