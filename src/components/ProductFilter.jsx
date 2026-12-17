import { SlidersHorizontal, RotateCcw } from "lucide-react";

const ProductFilter = ({
  categories,
  brands,
  selectedCategory,
  setSelectedCategory,
  selectedBrand,
  setSelectedBrand,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  availability,
  setAvailability,
  clearFilters,
}) => {
  return (
    <aside className="bg-white border border-gray-200 rounded-xl p-5 h-fit">

      <div className="flex justify-between items-center mb-6">
        <h2 className="font-bold text-lg flex items-center gap-2">
          <SlidersHorizontal size={19} />
          Filters
        </h2>

        <button
          onClick={clearFilters}
          className="text-xs text-blue-600 font-semibold flex items-center gap-1"
        >
          <RotateCcw size={13} />
          Clear all
        </button>
      </div>

      {/* Categories */}
      <div className="mb-7">
        <h3 className="font-semibold mb-3">Categories</h3>

        <div className="space-y-3">
          <label className="flex gap-2 text-sm cursor-pointer">
            <input
              type="radio"
              name="category"
              checked={selectedCategory === "All"}
              onChange={() => setSelectedCategory("All")}
            />
            All Categories
          </label>

          {categories.map((category) => (
            <label
              key={category}
              className="flex gap-2 text-sm cursor-pointer"
            >
              <input
                type="radio"
                name="category"
                checked={selectedCategory === category}
                onChange={() => setSelectedCategory(category)}
              />
              {category}
            </label>
          ))}
        </div>
      </div>

      <hr className="border-gray-100 mb-6" />

      {/* Brands */}
      <div className="mb-7">
        <h3 className="font-semibold mb-3">Brands</h3>

        <select
          value={selectedBrand}
          onChange={(e) => setSelectedBrand(e.target.value)}
          className="w-full border border-gray-200 rounded-lg p-3 text-sm outline-none focus:border-blue-500"
        >
          <option value="All">All Brands</option>

          {brands.map((brand) => (
            <option key={brand} value={brand}>
              {brand}
            </option>
          ))}
        </select>
      </div>

      <hr className="border-gray-100 mb-6" />

      {/* Price */}
      <div className="mb-7">
        <h3 className="font-semibold mb-3">Price Range (₦)</h3>

        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            min="0"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-full border border-gray-200 rounded-lg p-2 text-sm outline-none focus:border-blue-500"
          />

          <input
            type="number"
            min="0"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full border border-gray-200 rounded-lg p-2 text-sm outline-none focus:border-blue-500"
          />
        </div>
      </div>

      <hr className="border-gray-100 mb-6" />

      {/* Availability */}
      <div>
        <h3 className="font-semibold mb-3">Availability</h3>

        <div className="space-y-3">
          {[
            { label: "All Products", value: "All" },
            { label: "In Stock", value: "Available" },
            { label: "Out of Stock", value: "Unavailable" },
          ].map((item) => (
            <label
              key={item.value}
              className="flex items-center gap-2 text-sm cursor-pointer"
            >
              <input
                type="radio"
                name="availability"
                checked={availability === item.value}
                onChange={() => setAvailability(item.value)}
              />
              {item.label}
            </label>
          ))}
        </div>
      </div>

    </aside>
  );
};

export default ProductFilter;
