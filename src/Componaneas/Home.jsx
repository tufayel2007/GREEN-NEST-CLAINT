/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useRef } from "react";
import { useLoaderData, useNavigate } from "react-router-dom";
import SwiperComponent from "./SwiperComponent/SwiperComponent";
import toast, { Toaster } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingCart,
  Heart,
  HeartOff,
  Filter,
  Search,
  Sun,
  Moon,
  List,
  Grid3X3,
  TrendingUp,
  Share2,
  Copy,
  QrCode,
  AlertTriangle,
  Leaf,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  X,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Sparkles,
  Globe,
  MapPin,
  Award,
  Calendar,
  Eye,
  Star,
  StarHalf,
  Info,
  Maximize2,
  Minimize2,
  RefreshCw,
  Palette,
} from "lucide-react";
import { SiWhatsapp, SiFacebook, SiX, SiInstagram } from "react-icons/si";

const renderStars = (rating) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return (
    <>
      {"★".repeat(full)}
      {half ? <span className="text-yellow-400">★</span> : ""}
      {"☆".repeat(empty)}
    </>
  );
};

const safeParse = (key, fallback) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
};

const Home = () => {
  const loaderData = useLoaderData();
  const navigate = useNavigate();
  const gridRef = useRef(null);

  // States
  const [plantData, setPlantData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [wishlist, setWishlist] = useState(safeParse("wishlist", []));
  const [compareList, setCompareList] = useState(safeParse("compareList", []));
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterCareLevel, setFilterCareLevel] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [showQuickView, setShowQuickView] = useState(null);
  const [darkMode, setDarkMode] = useState(safeParse("darkMode", false));
  const [themeColor, setThemeColor] = useState(
    safeParse("themeColor", "green")
  );
  const [showShareMenu, setShowShareMenu] = useState(null);
  const [showQR, setShowQR] = useState(null);
  const [qrCodeData, setQrCodeData] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [autoplayEnabled, setAutoplayEnabled] = useState(true);
  const itemsPerPage = 6;

  // Theme
  const themeClasses = {
    green: "bg-green-600 hover:bg-green-700 text-green-600",
    emerald: "bg-emerald-600 hover:bg-emerald-700 text-emerald-600",
    teal: "bg-teal-600 hover:bg-teal-700 text-teal-600",
    cyan: "bg-cyan-600 hover:bg-cyan-700 text-cyan-600",
  };
  const currentTheme = themeClasses[themeColor] || themeClasses.green;

  // Load Data
  useEffect(() => {
    setLoading(true);
    if (loaderData) {
      setTimeout(() => {
        const enrichedData = loaderData.map((plant) => ({
          ...plant,
          rating: plant.rating || Math.random() * 2 + 3,
          reviews: plant.reviews || Math.floor(Math.random() * 200),
          tags: plant.tags || ["Indoor", "Air Purifier", "Low Light"],
          light: plant.light || "Medium",
          water: plant.water || "Weekly",
          careLevel: plant.careLevel || "Easy",
        }));
        setPlantData(enrichedData);
        setLoading(false);
      }, 800);
    }
  }, [loaderData]);

  // Persist
  useEffect(
    () => localStorage.setItem("wishlist", JSON.stringify(wishlist)),
    [wishlist]
  );
  useEffect(
    () => localStorage.setItem("compareList", JSON.stringify(compareList)),
    [compareList]
  );
  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);
  useEffect(() => localStorage.setItem("themeColor", themeColor), [themeColor]);
  useEffect(
    () => localStorage.setItem("soundEnabled", JSON.stringify(soundEnabled)),
    [soundEnabled]
  );

  // Handlers
  const handleAddToCart = (plant) => {
    if (soundEnabled) {
      const audio = new Audio(
        "https://assets.mixkit.co/sfx/preview/mixkit-confirmation-tone-2342.mp3"
      );
      audio.play().catch(() => {});
    }
    toast.success(`"${plant.plantName}" added to cart!`, {
      icon: "ShoppingCart",
    });
  };

  const handleViewDetails = (plantId) => {
    const loggedInUser = safeParse("loggedInUser", null);
    if (!loggedInUser) {
      toast.error("Please login to see details.", { icon: "Lock" });
      navigate("/login");
    } else {
      navigate(`/DetalUi/${plantId}`);
    }
  };

  const toggleWishlist = (plantId) => {
    setWishlist((prev) =>
      prev.includes(plantId)
        ? prev.filter((id) => id !== plantId)
        : [...prev, plantId]
    );
    if (soundEnabled) {
      const audio = new Audio(
        "https://assets.mixkit.co/sfx/preview/mixkit-heart-beat-747.mp3"
      );
      audio.play().catch(() => {});
    }
  };

  const toggleCompare = (plantId) => {
    if (compareList.length >= 3 && !compareList.includes(plantId)) {
      toast.error("Max 3 items for comparison");
      return;
    }
    setCompareList((prev) =>
      prev.includes(plantId)
        ? prev.filter((id) => id !== plantId)
        : [...prev, plantId]
    );
  };

  // Filter & Sort
  const filteredAndSorted = plantData
    .filter((plant) => {
      const matchesSearch =
        plant.plantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        plant.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        filterCategory === "all" || plant.category === filterCategory;
      const matchesCare =
        filterCareLevel === "all" || plant.careLevel === filterCareLevel;
      return matchesSearch && matchesCategory && matchesCare;
    })
    .sort((a, b) => {
      if (sortBy === "name") return a.plantName.localeCompare(b.plantName);
      if (sortBy === "priceLow") return a.price - b.price;
      if (sortBy === "priceHigh") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });

  const totalPages = Math.ceil(filteredAndSorted.length / itemsPerPage);
  const paginatedData = filteredAndSorted.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Share & QR
  const sharePlant = (plant, platform) => {
    const url = `${window.location.origin}/DetalUi/${plant.plantId}`;
    const text = `Check out ${plant.plantName} - $${plant.price}`;
    if (platform === "copy") {
      navigator.clipboard.writeText(url);
      toast.success("Link copied!");
    } else if (platform === "whatsapp") {
      window.open(
        `https://wa.me/?text=${encodeURIComponent(text + " " + url)}`
      );
    }
    setShowShareMenu(null);
  };

  const generateQR = async (plantId) => {
    try {
      const QRCode = (await import("qrcode")).default;
      const data = await QRCode.toDataURL(
        `${window.location.origin}/DetalUi/${plantId}`
      );
      setQrCodeData(data);
      setShowQR(plantId);
    } catch {
      toast.error("QR generation failed");
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen bg-green-50 dark:bg-gray-900 p-4">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-14 h-14 border-4 border-green-500 border-t-transparent rounded-full"
        />
        <p className="mt-4 text-green-700 dark:text-green-400 text-base font-medium animate-pulse">
          Loading plants...
        </p>
      </div>
    );
  }

  return (
    <>
      <div
        className={`min-h-screen transition-colors duration-500 ${
          darkMode ? "bg-gray-900 text-gray-100" : "bg-green-50"
        } p-3 sm:p-4 md:p-6`}
      >
        <Toaster
          position="top-center"
          toastOptions={{ className: "text-sm" }}
        />

        {/* Floating Controls - FULL MOBILE RESPONSIVE */}

        <div className="max-w-7xl mx-auto">
          {/* Swiper */}
          <div className="mb-10 sm:mb-12 md:mb-16">
            <SwiperComponent />
          </div>

          {/* Header */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center text-gray-800 dark:text-white mb-8 sm:mb-10 md:mb-12 px-4"
          >
            Our Indoor{" "}
            <span className={`text-${themeColor}-600`}>Plant Collection</span>
          </motion.h2>

          {/* Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-4 sm:p-6 mb-6 sm:mb-8 shadow-xl overflow-hidden mx-2 sm:mx-0"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-9 sm:pl-10 pr-3 py-2.5 sm:py-3 text-sm border rounded-xl dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="px-3 py-2.5 sm:py-3 text-sm border rounded-xl dark:bg-gray-700 dark:border-gray-600"
                  >
                    <option value="all">All Categories</option>
                    <option>Succulent</option>
                    <option>Fern</option>
                    <option>Flowering</option>
                  </select>
                  <select
                    value={filterCareLevel}
                    onChange={(e) => setFilterCareLevel(e.target.value)}
                    className="px-3 py-2.5 sm:py-3 text-sm border rounded-xl dark:bg-gray-700 dark:border-gray-600"
                  >
                    <option value="all">All Care</option>
                    <option>Easy</option>
                    <option>Medium</option>
                    <option>Hard</option>
                  </select>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-3 py-2.5 sm:py-3 text-sm border rounded-xl dark:bg-gray-700 dark:border-gray-600"
                  >
                    <option value="name">Name</option>
                    <option value="priceLow">Price: Low</option>
                    <option value="priceHigh">Price: High</option>
                    <option value="rating">Rating</option>
                  </select>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Plant Grid */}
          <motion.div
            layout
            ref={gridRef}
            className={`grid gap-4 sm:gap-6 md:gap-8 ${
              viewMode === "grid"
                ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3"
                : "grid-cols-1"
            }`}
          >
            <AnimatePresence>
              {paginatedData.map((plantItem) => {
                const isLowStock = plantItem.availableStock < 5;
                const inWishlist = wishlist.includes(plantItem.plantId);
                const inCompare = compareList.includes(plantItem.plantId);

                return (
                  <motion.div
                    key={plantItem.plantId}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    whileHover={{ y: -4 }}
                    className={`bg-white dark:bg-gray-800 rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg sm:shadow-xl transition-all duration-300 border-2 sm:border-4 ${
                      isLowStock
                        ? "border-red-400"
                        : "border-gray-200 dark:border-gray-700"
                    } hover:ring-4 sm:hover:ring-8 hover:ring-green-200 dark:hover:ring-green-700 relative`}
                  >
                    {/* Share Menu */}
                    <AnimatePresence>
                      {showShareMenu === plantItem.plantId && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          className="absolute right-2 top-14 sm:right-3 sm:top-16 w-40 sm:w-48 bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-2xl p-2 sm:p-3 z-50 border grid grid-cols-3 gap-1.5 sm:gap-2"
                        >
                          <button
                            onClick={() => sharePlant(plantItem, "copy")}
                            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                          >
                            <Copy className="w-4 h-4 sm:w-5 sm:h-5 mx-auto" />
                          </button>
                          <button
                            onClick={() => sharePlant(plantItem, "whatsapp")}
                            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                          >
                            <SiWhatsapp className="w-4 h-4 sm:w-5 sm:h-5 mx-auto text-green-500" />
                          </button>
                          <button
                            onClick={() => generateQR(plantItem.plantId)}
                            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                          >
                            <QrCode className="w-4 h-4 sm:w-5 sm:h-5 mx-auto" />
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Image */}
                    <div
                      className="relative h-48 sm:h-56 md:h-64 overflow-hidden group cursor-pointer"
                      onClick={() => setShowQuickView(plantItem)}
                    >
                      <img
                        src={plantItem.image}
                        alt={plantItem.plantName}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src =
                            "https://placehold.co/400x400/86efac/333333?text=No+Image";
                        }}
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <ZoomIn className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-white" />
                      </div>

                      <span className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-gray-900 text-white text-xs font-bold px-2 py-1 sm:px-3 sm:py-1 rounded-full shadow-lg uppercase text-xs">
                        {plantItem.category}
                      </span>
                      {isLowStock && (
                        <span className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-red-500 text-white text-xs font-bold px-2 py-1 sm:px-3 sm:py-1 rounded-full shadow-lg flex items-center text-xs">
                          <AlertTriangle className="w-3 h-3 mr-1" /> Low!
                        </span>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-3 sm:p-4 md:p-6">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-2 gap-2">
                        <h3 className="text-lg sm:text-xl md:text-2xl font-extrabold text-gray-900 dark:text-white leading-tight line-clamp-2">
                          {plantItem.plantName}
                        </h3>
                        <p className="text-xl sm:text-2xl md:text-3xl font-black text-green-700 dark:text-green-500">
                          ${plantItem.price?.toFixed(2) ?? "N/A"}
                        </p>
                      </div>

                      <div className="flex items-center mb-2 text-xs sm:text-sm">
                        <span className="text-yellow-500 mr-1">
                          {renderStars(plantItem.rating)}
                        </span>
                        <span className="font-medium text-gray-600 dark:text-gray-400">
                          {plantItem.rating} ({plantItem.reviews})
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                        {plantItem.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {plantItem.tags?.slice(0, 3).map((tag, i) => (
                          <span
                            key={i}
                            className="text-xs bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded-full text-xs"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 border-t pt-2">
                        <span className="flex items-center font-medium">
                          <Leaf className="w-3 h-3 sm:w-4 sm:h-4 mr-1 text-green-500" />{" "}
                          {plantItem.careLevel}
                        </span>
                        <span className="font-medium">
                          Stock: {plantItem.availableStock}
                        </span>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-1.5 sm:gap-2 mt-4">
                        <button
                          onClick={() => handleAddToCart(plantItem)}
                          className={`${currentTheme} text-white font-bold py-2.5 px-3 sm:py-3 sm:px-4 rounded-xl text-sm sm:text-base shadow-md flex-1 flex items-center justify-center gap-1.5`}
                        >
                          <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" /> Add
                        </button>
                        <button
                          onClick={() => toggleWishlist(plantItem.plantId)}
                          className={`p-2.5 sm:p-3 rounded-xl border ${
                            inWishlist
                              ? "bg-red-500 text-white border-red-500"
                              : "bg-white dark:bg-gray-700 border-gray-300"
                          } transition`}
                        >
                          {inWishlist ? (
                            <Heart className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
                          ) : (
                            <HeartOff className="w-4 h-4 sm:w-5 sm:h-5" />
                          )}
                        </button>
                        <button
                          onClick={() => toggleCompare(plantItem.plantId)}
                          className={`p-2.5 sm:p-3 rounded-xl border ${
                            inCompare
                              ? "bg-blue-500 text-white border-blue-500"
                              : "bg-white dark:bg-gray-700 border-gray-300"
                          } transition`}
                        >
                          <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5" />
                        </button>
                        <button
                          onClick={() => setShowShareMenu(plantItem.plantId)}
                          className="p-2.5 sm:p-3 rounded-xl bg-white dark:bg-gray-700 border border-gray-300"
                        >
                          <Share2 className="w-4 h-4 sm:w-5 sm:h-5" />
                        </button>
                      </div>

                      <button
                        onClick={() => handleViewDetails(plantItem.plantId)}
                        className="w-full mt-3 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-bold py-2.5 sm:py-3 px-4 rounded-xl text-sm sm:text-base shadow-md transition"
                      >
                        View Details
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-8 sm:mt-10 md:mt-12">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="p-2 rounded-lg bg-white dark:bg-gray-800 shadow disabled:opacity-50"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`px-3 sm:px-4 py-2 rounded-lg text-sm sm:text-base ${
                    currentPage === i + 1
                      ? currentTheme + " text-white"
                      : "bg-white dark:bg-gray-800"
                  } shadow`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                onClick={() =>
                  setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                }
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg bg-white dark:bg-gray-800 shadow disabled:opacity-50"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          )}
        </div>

        {/* Quick View Modal */}
        <AnimatePresence>
          {showQuickView && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/75 flex items-center justify-center z-50 p-4"
              onClick={() => setShowQuickView(null)}
            >
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                className="bg-white dark:bg-gray-800 rounded-2xl sm:rounded-3xl p-4 sm:p-6 max-w-xl w-full shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  className="absolute top-3 right-3 sm:top-4 sm:right-4 text-gray-600 hover:text-red-600 p-2 rounded-full bg-gray-100"
                  onClick={() => setShowQuickView(null)}
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <img
                    src={showQuickView.image}
                    alt={showQuickView.plantName}
                    className="w-full h-60 sm:h-80 object-cover rounded-xl"
                  />
                  <div className="flex flex-col justify-between">
                    <div>
                      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2">
                        {showQuickView.plantName}
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400 mb-3 text-sm sm:text-base">
                        {showQuickView.description}
                      </p>
                      <p className="text-2xl sm:text-3xl font-bold text-green-600 mb-3">
                        ${showQuickView.price?.toFixed(2)}
                      </p>
                      <div className="space-y-1 text-sm">
                        <p>
                          <strong>Light:</strong> {showQuickView.light}
                        </p>
                        <p>
                          <strong>Water:</strong> {showQuickView.water}
                        </p>
                        <p>
                          <strong>Care:</strong> {showQuickView.careLevel}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        handleAddToCart(showQuickView);
                        setShowQuickView(null);
                      }}
                      className={`${currentTheme} text-white w-full py-3 rounded-xl mt-4 font-bold text-sm sm:text-base`}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* QR Modal */}
        <AnimatePresence>
          {showQR && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
            >
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-xs w-full"
              >
                <h3 className="text-lg font-bold mb-4 text-center">Scan QR</h3>
                <img src={qrCodeData} alt="QR" className="w-full rounded-lg" />
                <button
                  onClick={() => setShowQR(null)}
                  className="mt-4 w-full bg-gray-200 dark:bg-gray-700 py-2 rounded-xl font-medium text-sm"
                >
                  Close
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default Home;
