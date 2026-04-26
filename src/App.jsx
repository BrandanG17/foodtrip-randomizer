import { useState } from "react";
import RestaurantCard from "./components/RestaurantCard";
import SearchBar from "./components/SearchBar";
import RestaurantModal from "./components/RestaurantModal";
import PickedModal from "./components/PickedModal";
import { SAMPLE_RESTAURANTS, PAGE_SIZE } from "./data/foodtrip";

// localStorage and pre-set restaurants
function loadRestaurants() {
  const saved = localStorage.getItem("restaurants");
  return saved ? JSON.parse(saved) : SAMPLE_RESTAURANTS;
}

function App() {
  const [restaurants, setRestaurants] = useState(loadRestaurants);
  const [filters, setFilters] = useState({ search: "", category: "All" });
  const [page, setPage] = useState(1);
  const [modalData, setModalData] = useState(null);
  const [picked, setPicked] = useState(null);

  // --- Helpers ---

  function saveToStorage(updated) {
    localStorage.setItem("restaurants", JSON.stringify(updated));
  }

  // --- CRUD ---

  function addRestaurant(newRestaurant) {
    const updated = [
      ...restaurants,
      { ...newRestaurant, id: Date.now(), lastVisited: null },
    ];
    setRestaurants(updated);
    saveToStorage(updated);
    setModalData(null);
  }

  function editRestaurant(updatedRestaurant) {
    const updated = restaurants.map((r) =>
      r.id === updatedRestaurant.id ? updatedRestaurant : r,
    );
    setRestaurants(updated);
    saveToStorage(updated);
    setModalData(null);
  }

  function deleteRestaurant(id) {
    const updated = restaurants.filter((r) => r.id !== id);
    setRestaurants(updated);
    saveToStorage(updated);
    setModalData(null);
  }

  // --- Randomizer ---

  function pickRandom() {
    if (filtered.length === 0) return;
    const random = filtered[Math.floor(Math.random() * filtered.length)];
    setPicked(random);
  }

  function confirmVisit() {
    // Write today's date as lastVisited on the picked restaurant
    const updated = restaurants.map((r) =>
      r.id === picked.id
        ? { ...r, lastVisited: new Date().toLocaleDateString() }
        : r,
    );
    setRestaurants(updated);
    saveToStorage(updated);
    setPicked(null);
  }

  // --- Filter and Pagination ---

  const filtered = restaurants.filter((r) => {
    const matchSearch = r.name
      .toLowerCase()
      .includes(filters.search.toLowerCase());
    const matchCategory =
      filters.category === "All" || r.categories.includes(filters.category);
    return matchSearch && matchCategory;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function handleFilterChange(key, value) {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(1);
  }

  // --- Main Page ---

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div>
            <h1 className="text-xl font-semibold text-gray-800">
              Where to Foodtrip?
            </h1>
            <p className="text-xs text-gray-400 mt-0.5">
              {restaurants.length} places saved
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={pickRandom}
              className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors cursor-pointer"
            >
              🎲 Pick for Me
            </button>
            <button
              onClick={() => setModalData({})}
              className="px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium hover:bg-gray-100 transition-colors cursor-pointer"
            >
              Add +
            </button>
          </div>
        </div>

        <SearchBar
          search={filters.search}
          category={filters.category}
          onChange={handleFilterChange}
        />

        {/* Grid */}
        {paginated.length === 0 ? (
          <p className="text-center text-gray-400 text-sm py-16">
            No restaurants match your filters.
          </p>
        ) : (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-3">
            {paginated.map((r) => (
              <RestaurantCard
                key={r.id}
                restaurant={r}
                onEdit={() => setModalData(r)}
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-6">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-3 py-1.5 rounded-lg border border-gray-200 text-sm text-gray-500 disabled:opacity-30 hover:bg-gray-100 transition-colors cursor-pointer"
            >
              ← Prev
            </button>
            <span className="text-sm text-gray-400">
              {page} / {totalPages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-3 py-1.5 rounded-lg border border-gray-200 text-sm text-gray-500 disabled:opacity-30 hover:bg-gray-100 transition-colors cursor-pointer"
            >
              Next →
            </button>
          </div>
        )}
      </div>

      {/* Add/Edit Modal — only mounts when modalData is not null */}
      {modalData !== null && (
        <RestaurantModal
          initial={modalData}
          onSave={modalData.id ? editRestaurant : addRestaurant}
          onDelete={deleteRestaurant}
          onClose={() => setModalData(null)}
        />
      )}

      {/* Pick Result Modal — only mounts when something was picked */}
      {picked && (
        <PickedModal
          restaurant={picked}
          onConfirm={confirmVisit}
          onRepick={pickRandom}
          onClose={() => setPicked(null)}
        />
      )}
    </div>
  );
}

export default App;
