/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  Navigation,
  Pagination,
  EffectCoverflow,
  Keyboard,
  Mousewheel,
  A11y,
} from "swiper/modules";
import toast, { Toaster } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Share2,
  Copy,
  Download,
  QrCode,
  ZoomIn,
  Info,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Sparkles,
  Globe,
  MapPin,
  Award,
  Calendar,
  Clock,
  TrendingUp,
  Eye,
  EyeOff,
  RefreshCw,
  Sun,
  Moon,
  Palette,
  Maximize2,
  Minimize2,
  Grid3X3,
  List,
  Filter,
  Search,
  X,
  Star,
  StarHalf,
  AlertCircle,
} from "lucide-react";
import {
  SiWhatsapp,
  SiFacebook,
  SiX,
  SiInstagram,
  SiLinkedin,
  SiTiktok,
  SiYoutube,
  SiPinterest,
  SiTelegram,
  SiReddit,
  SiGithub,
} from "react-icons/si";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";
import "swiper/css/a11y";

const allPersonalitiesData = [
  {
    id: 1,
    name: "Reinhold Messner",
    image:
      "https://c8.alamy.com/comp/M61D11/mountaineer-legend-reinhold-messner-on-5-july-1991-in-italy-usage-M61D11.jpg",
    location: "Italy",
    famousFor:
      "Mountaineer and conservationist advocating for mountain environment preservation.",
    tags: ["Mountaineer", "Conservationist"],
    achievements: 14,
    yearActive: "1970–Present",
    impact: "Protected 10+ alpine regions",
    rating: 4.9,
    views: 128000,
  },
  {
    id: 2,
    name: "A. P. J. Abdul Kalam",
    image:
      "https://t3.ftcdn.net/jpg/02/76/30/92/360_F_276309268_K1jLwU02Qy0Dk3J8uL0dO2k825bI5X5d.jpg",
    location: "India",
    famousFor: "Aerospace Scientist and 11th President of India.",
    tags: ["Scientist", "President"],
    achievements: 8,
    yearActive: "1960–2015",
    impact: "ISRO Missile Program",
    rating: 5.0,
    views: 320000,
  },
  {
    id: 3,
    name: "Marie Curie",
    image:
      "https://geniuses.club/public/storage/016/120/013/090/360_360_6071f816d3054.jpg",
    location: "Poland/France",
    famousFor:
      "Pioneering research on radioactivity; first woman to win a Nobel Prize.",
    tags: ["Scientist", "Nobel Laureate"],
    achievements: 2,
    yearActive: "1891–1934",
    impact: "2 Nobel Prizes",
    rating: 5.0,
    views: 890000,
  },
  {
    id: 4,
    name: "Wangari Maathai",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGs0PgXJgjSdTG1H-3dYKl2YsONgc-jz-HqA&s",
    location: "Kenya",
    famousFor:
      "Founder of the Green Belt Movement and Nobel Peace Prize winner.",
    tags: ["Activist", "Nobel Laureate"],
    achievements: 1,
    yearActive: "1977–2011",
    impact: "50M+ trees planted",
    rating: 4.8,
    views: 210000,
  },
  {
    id: 5,
    name: "Jane Goodall",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3uUK7fL1RMtsQrmzx4XBezetkuXkzIDIdIA&s",
    location: "UK / Tanzania",
    famousFor: "Primatologist and founder of the Jane Goodall Institute.",
    tags: ["Primatologist", "Activist"],
    achievements: 60,
    yearActive: "1960–Present",
    impact: "Global chimpanzee conservation",
    rating: 4.9,
    views: 560000,
  },
  {
    id: 6,
    name: "Al Gore",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9cmFvB-YTulfjFETsd2_xIYFt987Km_Yh0w&s",
    location: "USA",
    famousFor:
      "Former US Vice President, environmental activist, and creator of 'An Inconvenient Truth'.",
    tags: ["Politician", "Activist"],
    achievements: 1,
    yearActive: "1993–Present",
    impact: "Climate awareness",
    rating: 4.7,
    views: 420000,
  },
];

const SwiperComponent = () => {
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [isFavorite, setIsFavorite] = useState({});
  const [darkMode, setDarkMode] = useState(false);
  const [autoplayEnabled, setAutoplayEnabled] = useState(true);
  const [showShareMenu, setShowShareMenu] = useState(null);
  const [showQR, setShowQR] = useState(null);
  const [qrCodeData, setQrCodeData] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterTag, setFilterTag] = useState("all");
  const [viewMode, setViewMode] = useState("coverflow");
  const [showFilters, setShowFilters] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [themeColor, setThemeColor] = useState("green");
  const [showQuickView, setShowQuickView] = useState(null);
  const [imageLoaded, setImageLoaded] = useState({});
  const [showStats, setShowStats] = useState(false);

  const gridRef = useRef(null);

  // Theme Classes
  const themeClasses = {
    green: "bg-green-600 hover:bg-green-700 text-green-600",
    blue: "bg-blue-600 hover:bg-blue-700 text-blue-600",
    purple: "bg-purple-600 hover:bg-purple-700 text-purple-600",
    red: "bg-red-600 hover:bg-red-700 text-red-600",
  };
  const currentTheme = themeClasses[themeColor] || themeClasses.green;

  // Filter Data
  const filteredData = allPersonalitiesData.filter((person) => {
    const matchesSearch =
      person.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      person.famousFor.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = filterTag === "all" || person.tags.includes(filterTag);
    return matchesSearch && matchesTag;
  });

  // Autoplay Progress
  useEffect(() => {
    if (!swiperInstance || !autoplayEnabled) return;
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 100 / (4000 / 100)));
    }, 100);
    return () => clearInterval(interval);
  }, [swiperInstance, autoplayEnabled]);

  // Persist Favorites
  useEffect(() => {
    const saved = localStorage.getItem("favorites");
    if (saved) setIsFavorite(JSON.parse(saved));
  }, []);
  useEffect(
    () => localStorage.setItem("favorites", JSON.stringify(isFavorite)),
    [isFavorite]
  );

  // Toggle Favorite
  const toggleFavorite = (name) => {
    setIsFavorite((prev) => {
      const updated = { ...prev, [name]: !prev[name] };
      toast.success(
        prev[name] ? "Removed from favorites" : "Added to favorites",
        {
          icon: prev[name] ? "HeartOff" : "Heart",
        }
      );
      return updated;
    });
  };

  // Share Function
  const shareProfile = async (person, platform) => {
    const url = `${window.location.origin}/details/${person.id}`;
    const text = `Meet ${person.name} - ${person.famousFor.substring(
      0,
      60
    )}...`;
    const platforms = {
      copy: () => {
        navigator.clipboard.writeText(url);
        toast.success("Link copied!");
      },
      whatsapp: () =>
        window.open(
          `https://wa.me/?text=${encodeURIComponent(text + " " + url)}`
        ),
      facebook: () =>
        window.open(`https://facebook.com/sharer/sharer.php?u=${url}`),
      x: () =>
        window.open(
          `https://x.com/intent/tweet?text=${encodeURIComponent(
            text
          )}&url=${url}`
        ),
      linkedin: () =>
        window.open(
          `https://linkedin.com/shareArticle?url=${url}&title=${person.name}`
        ),
    };
    if (platforms[platform]) platforms[platform]();
    setShowShareMenu(null);
  };

  // Generate QR
  const generateQR = async (personId) => {
    try {
      const QRCode = (await import("qrcode")).default;
      const data = await QRCode.toDataURL(
        `${window.location.origin}/details/${personId}`
      );
      setQrCodeData(data);
      setShowQR(personId);
    } catch {
      toast.error("QR generation failed");
    }
  };

  // Image Load
  const handleImageLoad = (id) =>
    setImageLoaded((prev) => ({ ...prev, [id]: true }));

  if (filteredData.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="text-gray-500">No advocates found.</p>
      </div>
    );
  }

  return (
    <>
      <div
        className={`py-8 sm:py-12 transition-colors duration-500 ${
          darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-50"
        } relative overflow-hidden`}
      >
        <Toaster
          position="top-center"
          toastOptions={{ className: "text-sm" }}
        />

        {/* Floating Controls */}
        {/* <motion.div
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          className="fixed top-3 right-3 sm:top-4 sm:right-4 flex gap-1.5 sm:gap-2 z-50 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm p-1.5 rounded-full shadow-xl"
        >
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            {darkMode ? (
              <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500" />
            ) : (
              <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700" />
            )}
          </button>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            <Filter className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
          <button
            onClick={() => setAutoplayEnabled(!autoplayEnabled)}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            {autoplayEnabled ? (
              <Pause className="w-4 h-4 sm:w-5 sm:h-5" />
            ) : (
              <Play className="w-4 h-4 sm:w-5 sm:h-5" />
            )}
          </button>
          <button
            onClick={() =>
              setViewMode(viewMode === "coverflow" ? "slide" : "coverflow")
            }
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            {viewMode === "coverflow" ? (
              <Grid3X3 className="w-4 h-4 sm:w-5 sm:h-5" />
            ) : (
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
            )}
          </button>
        </motion.div> */}

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8 sm:mb-10 px-4"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-800 dark:text-white">
            Global Environmental{" "}
            <span className={`text-${themeColor}-600`}>Advocates</span> Earth
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-2 text-sm sm:text-base max-w-3xl mx-auto">
            Explore profiles of influential individuals advocating for a greener
            and sustainable future.
          </p>
        </motion.div>

        {/* Filters */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              exit={{ height: 0 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-4 mb-6 shadow-xl mx-4"
            >
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search advocates..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 text-sm border rounded-xl dark:bg-gray-700 dark:border-gray-600"
                  />
                </div>
                <select
                  value={filterTag}
                  onChange={(e) => setFilterTag(e.target.value)}
                  className="px-3 py-2.5 text-sm border rounded-xl dark:bg-gray-700 dark:border-gray-600"
                >
                  <option value="all">All Tags</option>
                  <option>Mountaineer</option>
                  <option>Scientist</option>
                  <option>Activist</option>
                  <option>President</option>
                </select>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Swiper */}
        <div className="px-2 sm:px-4 md:px-6">
          <Swiper
            modules={[
              Autoplay,
              Navigation,
              Pagination,
              EffectCoverflow,
              Keyboard,
              Mousewheel,
              A11y,
            ]}
            effect={viewMode}
            coverflowEffect={{
              rotate: 0,
              stretch: 0,
              depth: 100,
              modifier: 2,
              slideShadows: true,
            }}
            slidesPerView={1}
            spaceBetween={20}
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 20 },
              1024: { slidesPerView: 3, spaceBetween: 30 },
            }}
            grabCursor={true}
            loop={true}
            keyboard={{ enabled: true }}
            mousewheel={{ invert: false }}
            autoplay={
              autoplayEnabled
                ? { delay: 4000, disableOnInteraction: true }
                : false
            }
            navigation={{
              prevEl: ".swiper-button-prev",
              nextEl: ".swiper-button-next",
            }}
            pagination={{ clickable: true, dynamicBullets: true }}
            onSwiper={setSwiperInstance}
            onSlideChange={(s) => setCurrentIndex(s.realIndex)}
            className="pb-12"
          >
            {filteredData.map((person) => (
              <SwiperSlide key={person.id} className="group">
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ y: -8 }}
                  className="bg-white dark:bg-gray-800 rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl transition-all duration-500 cursor-pointer relative"
                  role="article"
                  aria-label={`${person.name}'s profile`}
                >
                  {/* Image Container */}
                  <div
                    className="relative h-64 sm:h-72 md:h-80 overflow-hidden"
                    onClick={() => setShowQuickView(person)}
                  >
                    {!imageLoaded[person.id] && (
                      <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700 animate-pulse" />
                    )}
                    <img
                      src={person.image}
                      alt={person.name}
                      className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${
                        imageLoaded[person.id] ? "opacity-100" : "opacity-0"
                      }`}
                      loading="lazy"
                      onLoad={() => handleImageLoad(person.id)}
                      onError={(e) => {
                        e.target.src =
                          "https://placehold.co/400x400/86efac/333333?text=No+Image";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                    {/* Tags */}
                    <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
                      {person.tags.map((tag) => (
                        <span
                          key={tag}
                          className="bg-green-600 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-md"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Stats */}
                    <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm text-xs px-2 py-1 rounded-full flex items-center gap-1">
                        <Eye className="w-3 h-3" />{" "}
                        {person.views.toLocaleString()}
                      </div>
                      <div className="bg-yellow-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                        <Star className="w-3 h-3" /> {person.rating}
                      </div>
                    </div>

                    {/* Name & Location */}
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="text-xl sm:text-2xl font-extrabold drop-shadow-lg">
                        {person.name}
                      </h3>
                      <p className="text-sm font-medium flex items-center gap-1">
                        <MapPin className="w-4 h-4" /> {person.location}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(person.name);
                        }}
                        className={`p-2 rounded-full shadow-lg transition-all ${
                          isFavorite[person.name]
                            ? "bg-red-500 text-white"
                            : "bg-white/80 text-gray-700"
                        }`}
                        aria-label={
                          isFavorite[person.name]
                            ? "Remove from favorites"
                            : "Add to favorites"
                        }
                      >
                        {isFavorite[person.name] ? (
                          <Heart className="w-4 h-4 fill-current" />
                        ) : (
                          <Heart className="w-4 h-4" />
                        )}
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowShareMenu(person.id);
                        }}
                        className="p-2 bg-white/80 rounded-full shadow-lg"
                      >
                        <Share2 className="w-4 h-4 text-gray-700" />
                      </button>
                    </div>

                    {/* Read Story */}
                    <a
                      href={`/details/${person.id}`}
                      className="absolute inset-0 flex items-end justify-center pb-4 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg flex items-center gap-2">
                        <Info className="w-4 h-4" /> Read Story
                      </span>
                    </a>
                  </div>

                  {/* Bottom Content */}
                  <div className="p-4 sm:p-5 space-y-3">
                    <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2">
                      {person.famousFor}
                    </p>
                    <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                      <span className="flex items-center gap-1">
                        <Award className="w-3 h-3" /> {person.achievements}{" "}
                        Awards
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {person.yearActive}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation */}
          <div className="swiper-button-prev !text-green-600 !w-10 !h-10 after:!text-2xl" />
          <div className="swiper-button-next !text-green-600 !w-10 !h-10 after:!text-2xl" />
        </div>

        {/* Quick View Modal */}
        <AnimatePresence>
          {showQuickView && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
              onClick={() => setShowQuickView(null)}
            >
              {/* <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                className="bg-white dark:bg-gray-800 rounded-3xl p-6 max-w-2xl w-full shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  className="absolute top-4 right-4 p-2 rounded-full bg-gray-200 dark:bg-gray-700"
                  onClick={() => setShowQuickView(null)}
                >
                  <X className="w-5 h-5" />
                </button>
                <img
                  src={showQuickView.image}
                  alt={showQuickView.name}
                  className="w-full h-64 object-cover rounded-xl mb-4"
                />
                <h2 className="text-2xl font-bold mb-2">
                  {showQuickView.name}
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {showQuickView.famousFor}
                </p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <strong>Location:</strong> {showQuickView.location}
                  </div>
                  <div>
                    <strong>Impact:</strong> {showQuickView.impact}
                  </div>
                </div>
                <button
                  onClick={() => {
                    toggleFavorite(showQuickView.name);
                    setShowQuickView(null);
                  }}
                  className={`${currentTheme} text-white w-full py-3 rounded-xl mt-6 font-bold`}
                >
                  {isFavorite[showQuickView.name]
                    ? "Remove from Favorites"
                    : "Add to Favorites"}
                </button>
              </motion.div> */}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Share Menu */}
        <AnimatePresence>
          {showShareMenu && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            >
              <motion.div
                initial={{ y: 20 }}
                animate={{ y: 0 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-sm w-full"
              >
                <h3 className="text-lg font-bold mb-4">Share Profile</h3>
                <div className="grid grid-cols-4 gap-3">
                  <button
                    onClick={() =>
                      shareProfile(
                        filteredData.find((p) => p.id === showShareMenu),
                        "copy"
                      )
                    }
                    className="p-3 bg-gray-100 dark:bg-gray-700 rounded-xl"
                  >
                    <Copy className="w-5 h-5 mx-auto" />
                  </button>
                  <button
                    onClick={() =>
                      shareProfile(
                        filteredData.find((p) => p.id === showShareMenu),
                        "whatsapp"
                      )
                    }
                    className="p-3 bg-green-500 text-white rounded-xl"
                  >
                    <SiWhatsapp className="w-5 h-5 mx-auto" />
                  </button>
                  <button
                    onClick={() =>
                      shareProfile(
                        filteredData.find((p) => p.id === showShareMenu),
                        "facebook"
                      )
                    }
                    className="p-3 bg-blue-600 text-white rounded-xl"
                  >
                    <SiFacebook className="w-5 h-5 mx-auto" />
                  </button>
                  <button
                    onClick={() =>
                      shareProfile(
                        filteredData.find((p) => p.id === showShareMenu),
                        "x"
                      )
                    }
                    className="p-3 bg-black text-white rounded-xl"
                  >
                    <SiX className="w-5 h-5 mx-auto" />
                  </button>
                  <button
                    onClick={() => generateQR(showShareMenu)}
                    className="p-3 bg-purple-600 text-white rounded-xl"
                  >
                    <QrCode className="w-5 h-5 mx-auto" />
                  </button>
                </div>
                <button
                  onClick={() => setShowShareMenu(null)}
                  className="mt-4 w-full bg-gray-200 dark:bg-gray-700 py-2 rounded-xl"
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

export default SwiperComponent;
