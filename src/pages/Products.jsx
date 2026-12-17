import { useEffect, useMemo, useState } from "react";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  RefreshCw,
} from "lucide-react";
import { useSearchParams } from "react-router-dom";

import ProductCard from "../components/ProductCard";
import ProductFilter from "../components/ProductFilter";
import { getProducts } from "../services/productService";

const ITEMS_PER_PAGE = 6;

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const [selectedBrand, setSelectedBrand] = useState("All");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [availability, setAvailability] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCategory = searchParams.get("category") || "All";

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getProducts();

      setProducts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to load products:", err);
      setError("Unable to load products. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  // Reload catalogue when returning to this browser tab.
  useEffect(() => {
    const handleFocus = () => loadProducts();

    window.addEventListener("focus", handleFocus);

    return () => {
      window.removeEventListener("focus", handleFocus);
    };
  }, []);

  const categories = useMemo(
    () => [
      ...new Set(
        products
          .map((product) => product.category)
          .filter(Boolean)
      ),
    ],
    [products]
  );

  const brands = useMemo(
    () => [
      ...new Set(
        products
          .map((product) => product.brand)
          .filter(Boolean)
      ),
    ],
    [products]
  );

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (search.trim()) {
      const term = search.toLowerCase();

      result = result.filter((product) =>
        [
          product.name,
          product.brand,
          product.category,
          product.description,
        ]
          .join(" ")
          .toLowerCase()
          .includes(term)
      );
    }

    if (selectedCategory !== "All") {
      result = result.filter(
        (product) => product.category === selectedCategory
      );
    }

    if (selectedBrand !== "All") {
      result = result.filter(
        (product) => product.brand === selectedBrand
      );
    }

    if (minPrice !== "") {
      result = result.filter(
        (product) => Number(product.price) >= Number(minPrice)
      );
    }

    if (maxPrice !== "") {
      result = result.filter(
        (product) => Number(product.price) <= Number(maxPrice)
      );
    }

    if (availability === "Available") {
      result = result.filter(
        (product) =>
          product.isAvailable !== false &&
          Number(product.stock) > 0
      );
    }

    if (availability === "Unavailable") {
      result = result.filter(
        (product) =>
          product.isAvailable === false ||
          Number(product.stock) <= 0
      );
    }

    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;

      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;

      case "newest":
        result.sort(
          (a, b) =>
            new Date(b.createdAt || 0) -
            new Date(a.createdAt || 0)
        );
        break;

      case "popular":
        result.sort(
          (a, b) => (b.reviews || 0) - (a.reviews || 0)
        );
        break;

      case "featured":
        result.sort(
          (a, b) =>
            Number(b.isFeatured) - Number(a.isFeatured)
        );
        break;

      default:
        break;
    }

    return result;
  }, [
    products,
    search,
    selectedCategory,
    selectedBrand,
    minPrice,
    maxPrice,
    availability,
    sortBy,
  ]);

  const totalPages = Math.ceil(
    filteredProducts.length / ITEMS_PER_PAGE
  );

  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [
    search,
    selectedCategory,
    selectedBrand,
    minPrice,
    maxPrice,
    availability,
    sortBy,
  ]);

  const clearFilters = () => {
    setSearch("");
    setSearchParams({});
    setSelectedBrand("All");
    setMinPrice("");
    setMaxPrice("");
    setAvailability("All");
    setSortBy("featured");
    setCurrentPage(1);
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <section className="bg-slate-950 py-14 text-white">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="text-sm font-semibold text-blue-400">
            CODECRAFT COLLECTION
          </p>

          <h1 className="mt-3 text-3xl font-bold md:text-4xl">
            Explore Our Products
          </h1>

          <p className="mt-3 max-w-xl text-gray-400">
            Find the perfect technology for your lifestyle.
            Explore quality electronics and flexible payment options.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row">
          <div className="relative max-w-xl flex-1">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by product, brand or category..."
              className="w-full rounded-xl border border-gray-200 bg-white py-3.5 pl-12 pr-4 outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-3 lg:hidden"
            >
              <SlidersHorizontal size={18} />
              Filters
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest Arrivals</option>
              <option value="popular">Most Popular</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[250px_1fr]">
          <div className={`${showFilters ? "block" : "hidden"} lg:block`}>
            <ProductFilter
              categories={categories}
              brands={brands}
              selectedCategory={selectedCategory}
              setSelectedCategory={(category) => {
                if (category === "All") {
                  setSearchParams({});
                } else {
                  setSearchParams({ category });
                }
              }}
              selectedBrand={selectedBrand}
              setSelectedBrand={setSelectedBrand}
              minPrice={minPrice}
              setMinPrice={setMinPrice}
              maxPrice={maxPrice}
              setMaxPrice={setMaxPrice}
              availability={availability}
              setAvailability={setAvailability}
              clearFilters={clearFilters}
            />
          </div>

          <div>
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-gray-600">
                Showing <strong>{filteredProducts.length}</strong> products
              </p>

              <button
                onClick={clearFilters}
                className="text-sm font-semibold text-blue-600"
              >
                Reset Filters
              </button>
            </div>

            {loading ? (
              <div className="py-24 text-center">
                <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
                <p className="mt-4 text-gray-500">
                  Loading products...
                </p>
              </div>
            ) : error ? (
              <div className="rounded-xl border border-red-200 bg-white p-12 text-center">
                <p className="text-red-600">{error}</p>

                <button
                  onClick={loadProducts}
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-white"
                >
                  <RefreshCw size={17} />
                  Try Again
                </button>
              </div>
            ) : paginatedProducts.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {paginatedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-gray-200 bg-white p-16 text-center">
                <Search
                  className="mx-auto text-gray-300"
                  size={45}
                />

                <h3 className="mt-4 text-xl font-bold">
                  No products found
                </h3>

                <p className="mt-2 text-gray-500">
                  Try changing your search or filters.
                </p>

                <button
                  onClick={clearFilters}
                  className="mt-5 rounded-lg bg-blue-600 px-6 py-3 text-white"
                >
                  Clear Filters
                </button>
              </div>
            )}

            {totalPages > 1 && (
              <div className="mt-12 flex items-center justify-center gap-3">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((page) => page - 1)}
                  className="rounded-lg border p-3 disabled:opacity-40"
                >
                  <ChevronLeft size={18} />
                </button>

                {Array.from(
                  { length: totalPages },
                  (_, index) => index + 1
                ).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`h-10 w-10 rounded-lg font-semibold ${
                      currentPage === page
                        ? "bg-blue-600 text-white"
                        : "border border-gray-200 bg-white"
                    }`}
                  >
                    {page}
                  </button>
                ))}

                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((page) => page + 1)}
                  className="rounded-lg border p-3 disabled:opacity-40"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Products;
