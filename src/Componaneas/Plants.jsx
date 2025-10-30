/* eslint-disable no-unused-vars */
import React, { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";
import {
  Search,
  Heart,
  ShoppingCart,
  Filter,
  X,
  Grid,
  List,
  Moon,
  Sun,
  Share2,
  Star,
  AlertCircle,
  Leaf,
  Droplets,
  SunDim,
  Thermometer,
  Loader2,
} from "lucide-react";

// Safe JSON Parse
const safeParse = (key, fallback) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
};

// Skeleton Card
const SkeletonCard = () => (
  <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-md overflow-hidden animate-pulse">
    <div className="w-full h-48 bg-gray-200 dark:bg-gray-700" />
    <div className="p-4 space-y-3">
      <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
      <div className="flex justify-between">
        <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-16" />
        <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-12" />
      </div>
      <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded mt-3" />
    </div>
  </div>
);

// Quick View Modal
const QuickViewModal = React.memo(
  ({ plant, onClose, onAddToCart, favorites, setFavorites }) => {
    const isFavorite =
      Array.isArray(favorites) && favorites.includes(plant.plantId);

    const handleFavorite = () => {
      const updated = isFavorite
        ? favorites.filter((id) => id !== plant.plantId)
        : [...favorites, plant.plantId];
      setFavorites(updated);
      localStorage.setItem("favorites", JSON.stringify(updated));
      toast.success(
        isFavorite ? "Removed from favorites" : "Added to favorites!"
      );
    };

    const sharePlant = () => {
      const url = `${window.location.origin}/DetalUi/${plant.plantId}`;
      if (navigator.share) {
        navigator.share({ title: plant.plantName, url });
      } else {
        navigator.clipboard.writeText(url);
        toast.success("Link copied!");
      }
    };

    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.8, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.8, y: 20 }}
          className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-4xl w-full my-8"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="grid md:grid-cols-2 gap-6 p-6">
            <div className="relative group overflow-hidden rounded-2xl">
              <img
                src={plant.image}
                alt={plant.plantName}
                className="w-full h-80 md:h-96 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {plant.discount && (
                <span className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  -{plant.discount}%
                </span>
              )}
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                  {plant.plantName}
                </h2>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <p className="text-sm text-gray-600 dark:text-gray-300">
                {plant.category}
              </p>

              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(plant.rating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300 dark:text-gray-500"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-300">
                  ({plant.reviews || 0} reviews)
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-3xl font-bold text-green-600">
                  $
                  {(
                    (plant.price * (100 - (plant.discount || 0))) /
                    100
                  ).toFixed(2)}
                </span>
                {plant.discount && (
                  <span className="text-lg text-gray-600 dark:text-gray-300 line-through">
                    ${plant.price.toFixed(2)}
                  </span>
                )}
              </div>

              <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base">
                {plant.description ||
                  "A beautiful indoor plant that brings life to any space."}
              </p>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                  <Droplets className="w-4 h-4 text-blue-500" />
                  <span>Water: {plant.care?.water || "Moderate"}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                  <SunDim className="w-4 h-4 text-yellow-500" />
                  <span>Light: {plant.care?.light || "Indirect"}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                  <Thermometer className="w-4 h-4 text-red-500" />
                  <span>Temp: {plant.care?.temp || "65-75°F"}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                  <Leaf className="w-4 h-4 text-green-500" />
                  <span>Growth: {plant.care?.growth || "Medium"}</span>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => {
                    onAddToCart(plant);
                    onClose();
                  }}
                  className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:shadow-lg transition"
                >
                  <ShoppingCart className="w-5 h-5" /> Add to Cart
                </button>
                <button
                  onClick={handleFavorite}
                  className={`p-3 rounded-xl border-2 transition ${
                    isFavorite
                      ? "border-red-500 bg-red-50 text-red-500"
                      : "border-gray-300"
                  } hover:scale-110`}
                >
                  <Heart
                    className={`w-5 h-5 ${isFavorite ? "fill-current" : ""}`}
                  />
                </button>
                <button
                  onClick={sharePlant}
                  className="p-3 rounded-xl border-2 border-gray-300 hover:scale-110 transition"
                >
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    );
  }
);

const Plants = () => {
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState([0, 200]);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState("name");
  const [viewMode, setViewMode] = useState("grid");
  const [isDarkMode, setIsDarkMode] = useState(() =>
    safeParse("darkMode", false)
  );
  const [cart, setCart] = useState(() => safeParse("cart", []));
  const [favorites, setFavorites] = useState(() => safeParse("favorites", []));
  const [showFilters, setShowFilters] = useState(false);
  const [quickViewPlant, setQuickViewPlant] = useState(null);
  const navigate = useNavigate();

  // Load Data
  useEffect(() => {
    fetch("/TreeData.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load plants");
        return res.json();
      })
      .then((data) => {
        const enriched = data.map((p) => ({
          ...p,
          discount:
            p.discount ||
            (Math.random() > 0.7
              ? [10, 15, 20][Math.floor(Math.random() * 3)]
              : 0),
          reviews: p.reviews || Math.floor(Math.random() * 200) + 10,
          care: p.care || {
            water: ["Low", "Moderate", "High"][Math.floor(Math.random() * 3)],
            light: ["Low", "Indirect", "Bright"][Math.floor(Math.random() * 3)],
            temp: "65-75°F",
            growth: ["Slow", "Medium", "Fast"][Math.floor(Math.random() * 3)],
          },
        }));
        setPlants(enriched);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
        toast.error("Failed to load plants.");
      });
  }, []);

  // Theme
  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(isDarkMode));
    document.documentElement.classList.toggle("dark", isDarkMode);
  }, [isDarkMode]);

  // Sync Cart & Favorites
  useEffect(() => localStorage.setItem("cart", JSON.stringify(cart)), [cart]);
  useEffect(
    () => localStorage.setItem("favorites", JSON.stringify(favorites)),
    [favorites]
  );

  // Filter & Sort
  const filteredAndSortedPlants = useMemo(() => {
    let filtered = plants.filter((plant) => {
      const matchesSearch = plant.plantName
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === "all" || plant.category === selectedCategory;
      const matchesPrice =
        plant.price >= priceRange[0] && plant.price <= priceRange[1];
      const matchesRating = plant.rating >= minRating;
      return matchesSearch && matchesCategory && matchesPrice && matchesRating;
    });

    filtered.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.plantName.localeCompare(b.plantName);
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating;
        default:
          return 0;
      }
    });

    return filtered;
  }, [plants, searchTerm, selectedCategory, priceRange, minRating, sortBy]);

  const categories = useMemo(
    () => ["all", ...new Set(plants.map((p) => p.category))],
    [plants]
  );

  const addToCart = (plant) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.plantId === plant.plantId);
      if (existing) {
        return prev.map((item) =>
          item.plantId === plant.plantId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...plant, quantity: 1 }];
    });
    toast.success(`${plant.plantName} added to cart!`, { icon: "Success" });
  };

  const totalCartItems = Array.isArray(cart)
    ? cart.reduce((sum, item) => sum + (item.quantity || 0), 0)
    : 0;

  // View Details with Login Check
  const handleViewDetails = (plantId) => {
    const loggedInUser = safeParse("loggedInUser", null);
    if (!loggedInUser) {
      toast.error("Please login to view details.", { icon: "Warning" });
      navigate("/login");
    } else {
      navigate(`/DetalUi/${plantId}`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 dark:from-gray-900 dark:to-gray-800 p-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {[...Array(8)].map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl text-center max-w-md">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            Error
          </h3>
          <p className="text-gray-600 dark:text-gray-300 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-green-600 text-white px-6 py-2 rounded-xl hover:bg-green-700 transition"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 dark:from-gray-900 dark:to-gray-800 transition-all duration-500">
        <Toaster position="top-center" />

        {/* Header */}
        <header className="sticky top-0 z-40 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md shadow-md">
          <div className="max-w-7xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
            <h1 className="text-2xl sm:text-3xl font-bold text-green-700 dark:text-green-400 flex items-center gap-2">
              <Leaf className="w-8 h-8" /> GreenNest
            </h1>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-2 rounded-xl bg-gray-100 dark:bg-gray-700 hover:scale-110 transition"
              >
                {isDarkMode ? (
                  <Sun className="w-5 h-5 text-yellow-500" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </button>
              <div className="relative">
                <ShoppingCart className="w-6 h-6 text-green-600 cursor-pointer hover:scale-110 transition" />
                {totalCartItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                    {totalCartItems}
                  </span>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Search & Filters */}
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search plants..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-green-200 dark:border-green-700 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm focus:ring-2 focus:ring-green-400 outline-none transition"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="px-4 py-3 rounded-xl bg-white dark:bg-gray-800 border border-green-200 dark:border-green-700 flex items-center gap-2 hover:shadow-md transition"
              >
                <Filter className="w-5 h-5" /> Filters
              </button>
              <button
                onClick={() =>
                  setViewMode(viewMode === "grid" ? "list" : "grid")
                }
                className="p-3 rounded-xl bg-white dark:bg-gray-800 border border-green-200 dark:border-green-700 hover:shadow-md transition"
              >
                {viewMode === "grid" ? (
                  <List className="w-5 h-5" />
                ) : (
                  <Grid className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Filter Panel */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 mb-6 shadow-lg overflow-x-auto"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 min-w-[600px] sm:min-w-0">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-900 dark:text-white">
                      Category
                    </label>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat.charAt(0).toUpperCase() + cat.slice(1)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-900 dark:text-white">
                      Price Range
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="range"
                        min="0"
                        max="200"
                        value={priceRange[1]}
                        onChange={(e) =>
                          setPriceRange([
                            priceRange[0],
                            parseInt(e.target.value),
                          ])
                        }
                        className="flex-1"
                      />
                      <span className="text-sm font-medium w-12 text-right text-gray-900 dark:text-white">
                        ${priceRange[1]}
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-900 dark:text-white">
                      Min Rating
                    </label>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((rating) => (
                        <button
                          key={rating}
                          onClick={() => setMinRating(rating)}
                          className={`p-1 rounded ${
                            minRating >= rating
                              ? "text-yellow-400"
                              : "text-gray-300 dark:text-gray-500"
                          }`}
                        >
                          <Star className="w-5 h-5 fill-current" />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-900 dark:text-white">
                      Sort By
                    </label>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="name">Name</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="rating">Rating</option>
                    </select>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Results */}
          <div className="flex justify-between items-center mb-4 flex-wrap gap-2">
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Showing {filteredAndSortedPlants.length} of {plants.length} plants
            </p>
            {(searchTerm ||
              selectedCategory !== "all" ||
              priceRange[1] < 200 ||
              minRating > 0) && (
              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("all");
                  setPriceRange([0, 200]);
                  setMinRating(0);
                }}
                className="text-sm text-green-600 hover:underline flex items-center gap-1"
              >
                <X className="w-4 h-4" /> Clear filters
              </button>
            )}
          </div>

          {/* Plant Grid/List */}
          {filteredAndSortedPlants.length === 0 ? (
            <div className="text-center py-20">
              <Leaf className="w-20 h-20 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <p className="text-xl text-gray-600 dark:text-gray-300">
                No plants found.
              </p>
            </div>
          ) : (
            <div
              className={`grid gap-6 ${
                viewMode === "grid"
                  ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
                  : "grid-cols-1"
              }`}
            >
              {filteredAndSortedPlants.map((plant, index) => (
                <motion.div
                  key={plant.plantId}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: viewMode === "grid" ? -8 : 0 }}
                  className={`group ${
                    viewMode === "list"
                      ? "flex gap-4 items-center bg-white/80 dark:bg-gray-800/80 rounded-2xl p-4 shadow-md hover:shadow-lg transition"
                      : ""
                  }`}
                >
                  <div
                    className={`${
                      viewMode === "list"
                        ? "w-32 h-32 flex-shrink-0"
                        : "relative overflow-hidden rounded-t-2xl"
                    }`}
                  >
                    <img
                      src={plant.image}
                      alt={plant.plantName}
                      className={`${
                        viewMode === "grid"
                          ? "w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                          : "w-full h-full object-cover rounded-xl"
                      }`}
                      loading="lazy"
                    />
                    {plant.discount && viewMode === "grid" && (
                      <span className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold animate-pulse">
                        -{plant.discount}%
                      </span>
                    )}
                  </div>

                  <div className={`p-4 ${viewMode === "list" ? "flex-1" : ""}`}>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-green-600 transition">
                      {plant.plantName}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {plant.category}
                    </p>

                    <div className="flex items-center gap-1 my-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(plant.rating)
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-300 dark:text-gray-500"
                          }`}
                        />
                      ))}
                      <span className="text-xs text-gray-600 dark:text-gray-300 ml-1">
                        ({plant.reviews})
                      </span>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div>
                        <span className="text-xl font-bold text-green-600">
                          $
                          {(
                            (plant.price * (100 - (plant.discount || 0))) /
                            100
                          ).toFixed(2)}
                        </span>
                        {plant.discount && (
                          <span className="text-sm text-gray-600 dark:text-gray-300 line-through ml-2">
                            ${plant.price.toFixed(2)}
                          </span>
                        )}
                      </div>
                    </div>

                    <div
                      className={`flex gap-2 mt-3 ${
                        viewMode === "list" ? "flex-col sm:flex-row" : ""
                      }`}
                    >
                      <button
                        onClick={() => setQuickViewPlant(plant)}
                        className="flex-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-white py-2 rounded-lg text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition"
                      >
                        Quick View
                      </button>
                      <button
                        onClick={() => addToCart(plant)}
                        className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-2 rounded-lg text-sm font-bold hover:shadow-lg transition flex items-center justify-center gap-1"
                      >
                        <ShoppingCart className="w-4 h-4" /> Add
                      </button>
                    </div>

                    <button
                      onClick={() => handleViewDetails(plant.plantId)}
                      className="w-full mt-3 bg-green-600 text-white py-2 rounded-lg text-sm font-bold hover:bg-green-700 transition"
                    >
                      View Details
                    </button>
                  </div>

                  {viewMode === "grid" && (
                    <button
                      onClick={() => {
                        const updated =
                          Array.isArray(favorites) &&
                          favorites.includes(plant.plantId)
                            ? favorites.filter((id) => id !== plant.plantId)
                            : [
                                ...(Array.isArray(favorites) ? favorites : []),
                                plant.plantId,
                              ];
                        setFavorites(updated);
                        localStorage.setItem(
                          "favorites",
                          JSON.stringify(updated)
                        );
                      }}
                      className="absolute top-3 right-3 p-2 rounded-full bg-white/80 backdrop-blur-sm shadow-md hover:scale-110 transition"
                    >
                      <Heart
                        className={`w-5 h-5 ${
                          Array.isArray(favorites) &&
                          favorites.includes(plant.plantId)
                            ? "fill-red-500 text-red-500"
                            : "text-gray-600 dark:text-gray-400"
                        }`}
                      />
                    </button>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Quick View Modal */}
        <AnimatePresence>
          {quickViewPlant && (
            <QuickViewModal
              plant={quickViewPlant}
              onClose={() => setQuickViewPlant(null)}
              onAddToCart={addToCart}
              favorites={favorites}
              setFavorites={setFavorites}
            />
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default Plants;
