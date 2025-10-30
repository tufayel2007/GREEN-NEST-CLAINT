/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useMemo, Suspense, lazy } from "react";
import { useLoaderData } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import toast, { Toaster } from "react-hot-toast";
import {
  FaHandHoldingWater,
  FaHeart,
  FaRegHeart,
  FaShoppingCart,
  FaShareAlt,
  FaStar,
  FaRegStar,
  FaPrint,
  FaVideo,
  FaLeaf,
  FaShieldAlt,
  FaTruck,
  FaUndo,
  FaHeadset,
  FaTag,
  FaRuler,
  FaCheckCircle,
  FaExclamationTriangle,
  FaCopy,
  FaWhatsapp,
  FaFacebook,
  FaCloud,
  FaSun,
  FaMoon,
} from "react-icons/fa";
import {
  StarIcon,
  ChevronDown,
  ChevronUp,
  ZoomIn,
  X,
  Menu,
  MessageCircle,
  Printer,
  AlertCircle,
  Package,
  RefreshCw,
  Truck,
  Shield,
  Headphones,
  Tag,
  Ruler,
  CheckCircle,
  XCircle,
  Copy,
  Sun,
  Moon,
} from "lucide-react";
import { FacebookShareButton, WhatsappShareButton } from "react-share";

const ImageModal = lazy(() => import("./ImageModal"));

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  message: z.string().optional(),
});

const ConditionPill = ({ icon, label, value, className = "" }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    className={`flex flex-col items-center p-3 rounded-xl bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 shadow-md border border-gray-100 dark:border-gray-700 w-full ${className}`}
  >
    <div className="text-teal-600 dark:text-teal-400 text-2xl mb-1">{icon}</div>
    <p className="text-xs font-bold text-gray-500 dark:text-gray-400">
      {label}
    </p>
    <p className="text-sm font-bold text-gray-800 dark:text-gray-200 mt-0.5">
      {value}
    </p>
  </motion.div>
);

const ReviewCard = ({ review }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border dark:border-gray-700"
  >
    <div className="flex items-center gap-2 mb-2">
      <div className="w-10 h-10 bg-teal-100 dark:bg-teal-900 rounded-full flex items-center justify-center font-bold text-teal-700 dark:text-teal-300">
        {review.name[0]}
      </div>
      <div>
        <p className="font-semibold text-sm dark:text-white">{review.name}</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          {review.date}
        </p>
      </div>
    </div>
    <div className="flex mb-2">{renderStars(review.rating)}</div>
    <p className="text-sm text-gray-700 dark:text-gray-300">{review.comment}</p>
  </motion.div>
);

const renderStars = (rating) => {
  const fullStars = Math.floor(rating);
  return Array.from({ length: 5 }).map((_, i) => (
    <StarIcon
      key={i}
      size={16}
      fill={i < fullStars ? "#facc15" : "none"}
      className={
        i < fullStars ? "text-yellow-400" : "text-gray-300 dark:text-gray-600"
      }
    />
  ));
};

const DetalUi = () => {
  const plant = useLoaderData();
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState(plant.image);
  const [activeTab, setActiveTab] = useState("description");
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [viewCount] = useState(Math.floor(Math.random() * 500) + 100);
  const [darkMode, setDarkMode] = useState(false);

  const shareUrl = window.location.href;
  const shareTitle = `${plant.plantName} - Premium Plant`;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(formSchema),
  });

  const totalPrice = useMemo(
    () => (plant.price * quantity).toFixed(2),
    [plant.price, quantity]
  );

  const stockLevel =
    plant.availableStock > 50
      ? "High"
      : plant.availableStock > 20
      ? "Medium"
      : "Low";
  const stockColor =
    stockLevel === "High"
      ? "text-green-600"
      : stockLevel === "Medium"
      ? "text-yellow-600"
      : "text-red-600";

  const images = [
    plant.image,
    "https://placehold.co/600x600/065f46/white?text=View+2",
    "https://placehold.co/600x600/064e3b/white?text=View+3",
  ];

  const relatedPlants = [
    {
      id: 1,
      name: "Monstera Deliciosa",
      price: 45,
      rating: 4.8,
      image: "https://placehold.co/400x400/166534/white?text=Monstera",
    },
    {
      id: 2,
      name: "Snake Plant",
      price: 25,
      rating: 4.9,
      image: "https://placehold.co/400x400/14532d/white?text=Snake",
    },
    {
      id: 3,
      name: "Peace Lily",
      price: 35,
      rating: 4.7,
      image: "https://placehold.co/400x400/22c55e/white?text=Lily",
    },
  ];

  const reviews = [
    {
      name: "Sarah K.",
      rating: 5,
      date: "2 days ago",
      comment: "Absolutely stunning! Arrived healthy and well-packaged.",
    },
    {
      name: "Mike D.",
      rating: 4,
      date: "1 week ago",
      comment: "Great quality, but shipping took a bit longer than expected.",
    },
    {
      name: "Lisa M.",
      rating: 5,
      date: "2 weeks ago",
      comment: "My new favorite plant! Thriving in my living room.",
    },
  ];

  useEffect(() => {
    document.title = `${plant.plantName} | GreenHaven`;
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [plant.plantName, darkMode]);

  const onSubmit = (data) => {
    console.log("Consultation booked:", data, plant.plantName);
    toast.success("Booking successful! We'll contact you soon.");
    reset();
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareUrl);
    toast.success("Link copied!");
  };

  return (
    <>
      <Toaster position="bottom-right" />
      <div
        className={`min-h-screen bg-gradient-to-br from-green-50 via-teal-50 to-emerald-50 dark:from-gray-900 dark:to-teal-950 p-4 sm:p-6 font-sans ${
          darkMode ? "dark" : ""
        }`}
      >
        {/* Dark Mode Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="fixed top-4 right-4 z-50 bg-white dark:bg-gray-800 p-2 rounded-full shadow-lg"
        >
          {darkMode ? (
            <Sun className="text-yellow-500" />
          ) : (
            <Moon className="text-gray-700" />
          )}
        </button>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setShowMobileMenu(!showMobileMenu)}
          className="lg:hidden fixed top-4 left-4 z-50 bg-white dark:bg-gray-800 p-2 rounded-full shadow-lg"
        >
          <Menu size={24} />
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-7xl mx-auto"
        >
          {/* Hero Card */}
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden lg:flex lg:h-[680px] border border-white/30 dark:border-gray-700">
            {/* Image Gallery */}
            <div className="lg:w-1/2 p-4 lg:p-6 flex flex-col">
              <div className="relative group">
                <img
                  src={selectedImage}
                  alt={plant.plantName}
                  className="w-full h-80 lg:h-full object-cover rounded-2xl cursor-zoom-in transition-transform duration-500 group-hover:scale-105"
                  onClick={() => setShowImageModal(true)}
                  onError={(e) =>
                    (e.target.src =
                      "https://placehold.co/600x600/0d9488/ffffff?text=Plant")
                  }
                />
                <button
                  onClick={() => setShowImageModal(true)}
                  className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <ZoomIn className="text-white" size={40} />
                </button>
                <span className="absolute top-4 left-4 bg-teal-600 text-white px-4 py-1.5 rounded-full text-sm font-bold shadow-lg flex items-center gap-1">
                  <FaLeaf /> {plant.category}
                </span>
                {plant.isNew && (
                  <span className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold animate-pulse">
                    NEW
                  </span>
                )}
              </div>

              {/* Thumbnail Gallery */}
              <div className="flex gap-2 mt-3 overflow-x-auto">
                {images.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={`View ${i + 1}`}
                    className={`w-20 h-20 object-cover rounded-lg cursor-pointer border-2 transition-all ${
                      selectedImage === img
                        ? "border-teal-600"
                        : "border-gray-200 dark:border-gray-600"
                    }`}
                    onClick={() => setSelectedImage(img)}
                  />
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="lg:w-1/2 p-6 lg:p-8 flex flex-col justify-between overflow-y-auto">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <h1 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white">
                    {plant.plantName}
                  </h1>
                  <button
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    className="text-2xl transition-all"
                  >
                    {isWishlisted ? (
                      <FaHeart className="text-red-500" />
                    ) : (
                      <FaRegHeart className="text-gray-400 dark:text-gray-500" />
                    )}
                  </button>
                </div>
                <p className="text-lg text-gray-600 dark:text-gray-400 italic mb-3">
                  {plant.scientificName}
                </p>

                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <div className="flex items-center gap-1">
                    {renderStars(plant.rating)}
                    <span className="ml-1 font-bold">{plant.rating}</span>
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    • {viewCount}+ views
                  </span>
                  <span className={`text-sm font-bold ${stockColor}`}>
                    • {stockLevel} Stock
                  </span>
                </div>

                <div className="flex items-center justify-between mb-5">
                  <div>
                    <span className="text-4xl font-black text-teal-700 dark:text-teal-400">
                      ${totalPrice}
                    </span>
                    {quantity > 1 && (
                      <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">
                        (${plant.price} each)
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center font-bold"
                    >
                      -
                    </button>
                    <span className="w-12 text-center font-bold">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex gap-2 mb-5">
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 bg-teal-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg hover:bg-teal-700"
                  >
                    <FaShoppingCart /> Add to Cart
                  </motion.button>
                  <button className="p-3 bg-gray-100 dark:bg-gray-700 rounded-xl">
                    <FaShareAlt />
                  </button>
                  <button
                    onClick={copyToClipboard}
                    className="p-3 bg-gray-100 dark:bg-gray-700 rounded-xl"
                  >
                    <FaCopy />
                  </button>
                </div>

                {/* Tabs */}
                <div className="flex border-b dark:border-gray-700 mb-4">
                  {["description", "care", "reviews", "faq"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-4 py-2 font-semibold capitalize transition-all ${
                        activeTab === tab
                          ? "text-teal-600 dark:text-teal-400 border-b-2 border-teal-600"
                          : "text-gray-500 dark:text-gray-400"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  {activeTab === "description" && (
                    <motion.p
                      key="desc"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed"
                    >
                      {plant.description}
                    </motion.p>
                  )}

                  {activeTab === "care" && (
                    <motion.div
                      key="care"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-3 gap-3">
                        <ConditionPill
                          icon={<IoMdSunny />}
                          label="Light"
                          value={plant.growthConditions?.light}
                        />
                        <ConditionPill
                          icon={<FaHandHoldingWater />}
                          label="Water"
                          value={plant.growthConditions?.water}
                        />
                        <ConditionPill
                          icon={<CiTempHigh />}
                          label="Temp"
                          value={plant.growthConditions?.temperature}
                        />
                      </div>
                      <div className="bg-teal-50 dark:bg-teal-900/30 p-4 rounded-xl">
                        <p className="font-bold text-teal-800 dark:text-teal-300 mb-1">
                          Pro Tip
                        </p>
                        <p className="text-sm">
                          Water when top 2 inches of soil is dry. Loves indirect
                          sunlight.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "reviews" && (
                    <motion.div
                      key="reviews"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-4"
                    >
                      <div className="flex justify-between items-center mb-3">
                        <h3 className="font-bold">Customer Reviews</h3>
                        <button className="text-teal-600 dark:text-teal-400 text-sm font-semibold">
                          Write a Review
                        </button>
                      </div>
                      {reviews.map((r, i) => (
                        <ReviewCard key={i} review={r} />
                      ))}
                    </motion.div>
                  )}

                  {activeTab === "faq" && (
                    <motion.div
                      key="faq"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-3"
                    >
                      {[
                        "How often should I water?",
                        "Is it pet-friendly?",
                        "What pot size is best?",
                      ].map((q, i) => (
                        <details
                          key={i}
                          className="bg-gray-50 dark:bg-gray-700 rounded-xl p-3"
                        >
                          <summary className="font-semibold cursor-pointer flex justify-between text-gray-800 dark:text-gray-200">
                            {q}
                            <ChevronDown className="w-5 h-5" />
                          </summary>
                          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                            Answer goes here...
                          </p>
                        </details>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Booking Form */}
                <div className="mt-8 pt-6 border-t dark:border-gray-700">
                  <h3 className="text-xl font-bold text-center mb-4">
                    Book Free Consultation
                  </h3>
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
                    <input
                      {...register("name")}
                      placeholder="Your Name"
                      className="w-full p-3 rounded-xl border dark:border-gray-600 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-teal-500"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-xs">
                        {errors.name.message}
                      </p>
                    )}

                    <input
                      {...register("email")}
                      type="email"
                      placeholder="Your Email"
                      className="w-full p-3 rounded-xl border dark:border-gray-600 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-teal-500"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-xs">
                        {errors.email.message}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 text-white py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all"
                    >
                      {isSubmitting ? "Booking..." : "Book Now"}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>

          {/* Related Plants */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mt-12"
          >
            <h2 className="text-2xl font-bold mb-6 text-center dark:text-white">
              You May Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedPlants.map((p) => (
                <motion.div
                  key={p.id}
                  whileHover={{ y: -8 }}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden"
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-bold dark:text-white">{p.name}</h3>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-xl font-bold text-teal-600 dark:text-teal-400">
                        ${p.price}
                      </span>
                      <div className="flex">{renderStars(p.rating)}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Image Modal */}
        <Suspense fallback={null}>
          <AnimatePresence>
            {showImageModal && (
              <ImageModal
                image={selectedImage}
                onClose={() => setShowImageModal(false)}
              />
            )}
          </AnimatePresence>
        </Suspense>
      </div>
    </>
  );
};

export default DetalUi;
