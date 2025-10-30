/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";
import {
  Heart,
  Share2,
  ShoppingCart,
  MessageCircle,
  Download,
  Volume2,
  Star,
  StarHalf,
  AlertCircle,
  Sun,
  Droplets,
  Thermometer,
  ChevronLeft,
  ChevronRight,
  X,
  Copy,
  Mail,
  Camera,
  Play,
} from "lucide-react";
import { useParams, useNavigate } from "react-router-dom";

// Safe Parse
const safeParse = (key, fallback) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
};

// Lightbox Modal
const Lightbox = ({ src, onClose }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
    onClick={onClose}
  >
    <motion.img
      initial={{ scale: 0.8 }}
      animate={{ scale: 1 }}
      src={src}
      alt="Zoomed"
      className="max-w-full max-h-full rounded-xl shadow-2xl"
      onClick={(e) => e.stopPropagation()}
    />
    <button
      onClick={onClose}
      className="absolute top-4 right-4 p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/40 transition"
    >
      <X className="w-6 h-6 text-white" />
    </button>
  </motion.div>
);

// Review Item
const ReviewItem = ({ review }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm"
  >
    <div className="flex items-center gap-3 mb-2">
      <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold">
        {review.name[0]}
      </div>
      <div>
        <p className="font-semibold text-gray-900 dark:text-white">
          {review.name}
        </p>
        <div className="flex">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < review.rating
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
    <p className="text-sm text-gray-600 dark:text-gray-300">{review.comment}</p>
  </motion.div>
);

const PlantDetailCard = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [plant, setPlant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [setCart] = useState(() => safeParse("cart", []));
  const [showLightbox, setShowLightbox] = useState(false);
  const [userRating, setUserRating] = useState(0);
  const [reviews, setReviews] = useState([]);
  const [showQuiz, setShowQuiz] = useState(false);
  const [setQuizAnswer] = useState("");
  const [email, setEmail] = useState("");
  const imageRef = useRef(null);

  useEffect(() => {
    fetch("/TreeData.json")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((p) => p.plantId === parseInt(id));
        if (!found) throw new Error("Plant not found");
        setPlant(found);
        setLoading(false);

        // Load favorites
        const favorites = safeParse("favorites", []);
        setIsFavorite(favorites.includes(found.plantId));

        // Load reviews
        const saved = safeParse(`reviews_${found.plantId}`, []);
        setReviews(saved);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  useEffect(() => {
    if (plant) {
      const favorites = safeParse("favorites", []);
      localStorage.setItem(
        "favorites",
        JSON.stringify(
          isFavorite
            ? [
                ...favorites.filter((fid) => fid !== plant.plantId),
                plant.plantId,
              ]
            : favorites.filter((fid) => fid !== plant.plantId)
        )
      );
    }
  }, [isFavorite, plant]);

  const addToCart = () => {
    setCart((prev) => {
      const existing = prev.find((item) => item.plantId === plant.plantId);
      const updated = existing
        ? prev.map((item) =>
            item.plantId === plant.plantId
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        : [...prev, { ...plant, quantity: 1 }];
      localStorage.setItem("cart", JSON.stringify(updated));
      return updated;
    });
    toast.success("Added to cart!", { icon: "Success" });
  };

  const sharePlant = () => {
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({ title: plant.plantName, url });
    } else {
      navigator.clipboard.writeText(url);
      toast.success("Link copied!");
    }
  };

  const speakName = () => {
    const utterance = new SpeechSynthesisUtterance(plant.plantName);
    utterance.rate = 0.8;
    window.speechSynthesis.speak(utterance);
  };

  const handleRating = (rating) => {
    setUserRating(rating);
    const name = prompt("Your name?");
    const comment = prompt("Your review?");
    if (name && comment) {
      const newReview = {
        name,
        rating,
        comment,
        date: new Date().toLocaleDateString(),
      };
      const updated = [...reviews, newReview];
      setReviews(updated);
      localStorage.setItem(`reviews_${plant.plantId}`, JSON.stringify(updated));
      toast.success("Thank you for your review!");
    }
  };

  const downloadCareGuide = () => {
    const content = `
      CARE GUIDE: ${plant.plantName}
      Light: ${plant.growthConditions.light}
      Water: ${plant.growthConditions.water}
      Temperature: ${plant.growthConditions.temperature}
      Care Level: ${plant.careLevel}
    `;
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${plant.plantName.replace(/\s+/g, "_")}_Care_Guide.txt`;
    a.click();
  };

  const subscribe = () => {
    if (email) {
      localStorage.setItem("subscribed", "true");
      toast.success("Subscribed! You'll get updates.");
      setEmail("");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (error || !plant) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl text-center max-w-md">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            Not Found
          </h3>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            {error || "Plant not found"}
          </p>
          <button
            onClick={() => navigate(-1)}
            className="bg-green-600 text-white px-6 py-2 rounded-xl hover:bg-green-700 transition"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <Toaster position="top-center" />
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 dark:from-gray-900 dark:to-gray-800 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden"
            style={{ perspective: 1000 }}
          >
            <div className="grid lg:grid-cols-2 gap-0">
              {/* Image Section */}
              <motion.div
                className="relative overflow-hidden cursor-zoom-in"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                onClick={() => setShowLightbox(true)}
              >
                <img
                  ref={imageRef}
                  src={plant.image}
                  alt={plant.plantName}
                  className="w-full h-96 lg:h-full object-cover"
                  onError={(e) => {
                    e.target.src =
                      "https://placehold.co/600x800/0d9488/ffffff?text=No+Image";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <p className="text-white text-lg font-bold">Click to zoom</p>
                </div>
                <span className="absolute top-4 left-4 bg-teal-600 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                  {plant.category}
                </span>
                {plant.discount && (
                  <span className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold animate-pulse">
                    -{plant.discount}%
                  </span>
                )}
              </motion.div>

              {/* Details */}
              <div className="p-6 lg:p-10 space-y-6 overflow-y-auto max-h-screen">
                <div className="flex justify-between items-start">
                  <div>
                    <h1 className="text-3xl lg:text-5xl font-black text-gray-900 dark:text-white">
                      {plant.plantName}
                    </h1>
                    <p className="text-lg text-gray-500 italic mt-1">
                      {plant.scientificName}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setIsFavorite(!isFavorite)}
                      className={`p-3 rounded-full transition-all ${
                        isFavorite
                          ? "bg-red-100 text-red-600"
                          : "bg-gray-100 dark:bg-gray-700"
                      } hover:scale-110`}
                    >
                      <Heart
                        className={`w-6 h-6 ${
                          isFavorite ? "fill-current" : ""
                        }`}
                      />
                    </button>
                    <button
                      onClick={sharePlant}
                      className="p-3 rounded-full bg-gray-100 dark:bg-gray-700 hover:scale-110 transition"
                    >
                      <Share2 className="w-6 h-6" />
                    </button>
                    <button
                      onClick={speakName}
                      className="p-3 rounded-full bg-gray-100 dark:bg-gray-700 hover:scale-110 transition"
                    >
                      <Volume2 className="w-6 h-6" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-4xl font-black text-teal-600">
                      $
                      {(
                        (plant.price * (100 - (plant.discount || 0))) /
                        100
                      ).toFixed(2)}
                    </p>
                    {plant.discount && (
                      <p className="text-lg text-gray-500 line-through">
                        ${plant.price.toFixed(2)}
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${
                            i < Math.floor(plant.rating)
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                      <span className="ml-2 font-bold">{plant.rating}</span>
                    </div>
                    <p
                      className={`text-sm ${
                        plant.availableStock < 5
                          ? "text-red-600"
                          : "text-gray-600"
                      }`}
                    >
                      {plant.availableStock} left
                    </p>
                  </div>
                </div>

                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {plant.description}
                </p>

                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-teal-50 dark:bg-teal-900/20 p-4 rounded-xl text-center">
                    <Sun className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                    <p className="text-xs font-bold text-teal-700 dark:text-teal-300">
                      Light
                    </p>
                    <p className="font-semibold">
                      {plant.growthConditions.light}
                    </p>
                  </div>
                  <div className="bg-teal-50 dark:bg-teal-900/20 p-4 rounded-xl text-center">
                    <Droplets className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                    <p className="text-xs font-bold text-teal-700 dark:text-teal-300">
                      Water
                    </p>
                    <p className="font-semibold">
                      {plant.growthConditions.water}
                    </p>
                  </div>
                  <div className="bg-teal-50 dark:bg-teal-900/20 p-4 rounded-xl text-center">
                    <Thermometer className="w-8 h-8 text-red-500 mx-auto mb-2" />
                    <p className="text-xs font-bold text-teal-700 dark:text-teal-300">
                      Temp
                    </p>
                    <p className="font-semibold">
                      {plant.growthConditions.temperature}
                    </p>
                  </div>
                </div>

                <button
                  onClick={addToCart}
                  className="w-full bg-gradient-to-r from-teal-500 to-emerald-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3"
                >
                  <ShoppingCart className="w-6 h-6" /> Add to Cart
                </button>

                <div className="flex gap-3">
                  <button
                    onClick={downloadCareGuide}
                    className="flex-1 bg-gray-100 dark:bg-gray-700 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-200 dark:hover:bg-gray-600 transition"
                  >
                    <Download className="w-5 h-5" /> Care Guide
                  </button>
                  <button
                    onClick={() => setShowQuiz(true)}
                    className="flex-1 bg-purple-100 dark:bg-purple-900/30 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-purple-200 dark:hover:bg-purple-800 transition"
                  >
                    <Play className="w-5 h-5" /> Quiz
                  </button>
                </div>

                {/* Reviews */}
                <div>
                  <h3 className="text-xl font-bold mb-4">Customer Reviews</h3>
                  <div className="flex gap-1 mb-3">
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <button key={rating} onClick={() => handleRating(rating)}>
                        <Star
                          className={`w-6 h-6 ${
                            userRating >= rating
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-300 hover:text-yellow-400"
                          } transition`}
                        />
                      </button>
                    ))}
                  </div>
                  <div className="space-y-3 max-h-60 overflow-y-auto">
                    {reviews.length === 0 ? (
                      <p className="text-gray-500 text-center py-4">
                        No reviews yet. Be the first!
                      </p>
                    ) : (
                      reviews.map((r, i) => <ReviewItem key={i} review={r} />)
                    )}
                  </div>
                </div>

                {/* Newsletter */}
                <div className="bg-gradient-to-r from-teal-50 to-emerald-50 dark:from-teal-900/20 dark:to-emerald-900/20 p-4 rounded-xl">
                  <p className="font-bold mb-2">Get Care Tips!</p>
                  <div className="flex gap-2">
                    <input
                      type="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="flex-1 px-3 py-2 rounded-lg border border-teal-200 dark:border-teal-700 dark:bg-gray-800"
                    />
                    <button
                      onClick={subscribe}
                      className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition"
                    >
                      <Mail className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="flex gap-3 text-sm">
                  <a
                    href="#"
                    className="flex-1 text-center py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                  >
                    <Camera className="w-5 h-5 mx-auto mb-1" /> AR View
                  </a>
                  <a
                    href="#"
                    className="flex-1 text-center py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                  >
                    <MessageCircle className="w-5 h-5 mx-auto mb-1" /> Live Chat
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Related Plants */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-6">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -8 }}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden cursor-pointer"
                  onClick={() => navigate(`/DetalUi/${plant.plantId + i}`)}
                >
                  <div className="h-32 bg-gray-200 dark:bg-gray-700" />
                  <div className="p-3">
                    <p className="font-semibold text-sm">Similar Plant {i}</p>
                    <p className="text-teal-600 font-bold">$XX.XX</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {showLightbox && (
            <Lightbox
              src={plant.image}
              onClose={() => setShowLightbox(false)}
            />
          )}
        </AnimatePresence>

        {/* Quiz Modal */}
        <AnimatePresence>
          {showQuiz && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setShowQuiz(false)}
            >
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-md w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <h3 className="text-xl font-bold mb-4">
                  Is this plant for you?
                </h3>
                <p className="mb-4">Do you have a sunny window?</p>
                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      setQuizAnswer("yes");
                      setShowQuiz(false);
                      toast.success("Perfect match!");
                    }}
                    className="flex-1 bg-green-600 text-white py-2 rounded-lg"
                  >
                    Yes
                  </button>
                  <button
                    onClick={() => {
                      setQuizAnswer("no");
                      setShowQuiz(false);
                      toast("Try low-light plants!");
                    }}
                    className="flex-1 bg-gray-600 text-white py-2 rounded-lg"
                  >
                    No
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default PlantDetailCard;
