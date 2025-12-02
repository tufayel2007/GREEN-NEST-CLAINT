/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import logoIMG from "../assets/ProfileLOgo.png";
import toast, { Toaster } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import QRCode from "qrcode";
import saveAs from "file-saver";
import {
  Mail,
  Leaf,
  Briefcase,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Edit,
  Save,
  X,
  Camera,
  BookOpen,
  MapPin,
  Link,
  Clock,
  ExternalLink,
  Trophy,
  LogIn,
  ArrowRight,
  Sparkles,
  QrCode,
  Settings,
  Palette,
  Download,
  Share2,
  Printer,
  User,
  Sun,
  Moon,
} from "lucide-react";

// Safe Parse for localStorage
const safeParse = (key, fallback) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
};

// Auth Check Hook
const useAuthCheck = () => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const check = async () => {
      await new Promise((r) => setTimeout(r, 600));
      const user = safeParse("loggedInUser", null);
      setIsLoggedIn(!!user?.email);
      setIsChecking(false);
    };
    check();
  }, [navigate]);

  return { isLoggedIn, isChecking };
};

// Login Alert
const LoginAlert = ({ onLogin }) => (
  <div className="fixed inset-0 bg-gradient-to-br from-green-50 to-emerald-100 dark:from-gray-900 dark:to-gray-800 backdrop-blur-sm flex items-center justify-center p-4 z-50">
    <motion.div
      initial={{ scale: 0.8, opacity: 0, y: 20 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 max-w-md w-full border border-green-200 dark:border-green-700"
    >
      <motion.div
        animate={{ rotate: [0, -15, 15, -10, 10, 0] }}
        transition={{ duration: 0.6 }}
        className="flex justify-center mb-6"
      >
        <div className="p-5 bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900 dark:to-emerald-900 rounded-full shadow-lg">
          <Leaf className="w-14 h-14 text-green-600 dark:text-green-400" />
        </div>
      </motion.div>
      <h2 className="text-3xl font-bold text-center text-green-800 dark:text-green-300 mb-3">
        Welcome to Your Garden
      </h2>
      <p className="text-center text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
        Log in to access your personalized profile, track your plants, and
        connect with the community.
      </p>
      <div className="flex flex-col gap-4">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          onClick={onLogin}
          className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-3 shadow-xl hover:shadow-2xl transition-all text-lg"
        >
          <LogIn className="w-6 h-6" />
          Login Now
          <ArrowRight className="w-6 h-6" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => window.history.back()}
          className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium py-3.5 rounded-2xl flex items-center justify-center gap-2 transition-all"
        >
          Go Back
        </motion.button>
      </div>
      <motion.div
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="mt-8 text-center"
      >
        <p className="text-sm text-green-600 dark:text-green-400 flex items-center justify-center gap-2">
          <Sparkles className="w-4 h-4" />
          Your plants are growing... don’t miss out!
          <Sparkles className="w-4 h-4" />
        </p>
      </motion.div>
    </motion.div>
  </div>
);

// Floating Input
const FloatingInput = ({
  label,
  type = "text",
  maxLength,
  showCount,
  disabled,
  ...props
}) => (
  <div className="relative z-0 w-full mb-6 group">
    {type === "textarea" ? (
      <textarea
        {...props}
        disabled={disabled}
        placeholder=" "
        rows={3}
        maxLength={maxLength}
        className={`block py-2.5 px-0 w-full text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-gray-100 dark:border-gray-600 dark:focus:border-green-400 focus:outline-none focus:ring-0 focus:border-green-600 peer resize-none ${
          disabled ? "bg-gray-200 dark:bg-gray-700 cursor-not-allowed" : ""
        }`}
      />
    ) : (
      <input
        {...props}
        type={type}
        disabled={disabled}
        placeholder=" "
        maxLength={maxLength}
        className={`block py-2.5 px-0 w-full text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-gray-100 dark:border-gray-600 dark:focus:border-green-400 focus:outline-none focus:ring-0 focus:border-green-600 peer ${
          disabled ? "bg-gray-200 dark:bg-gray-700 cursor-not-allowed" : ""
        }`}
      />
    )}
    <label className="absolute text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
      {label}
    </label>
    {showCount && (
      <div className="absolute right-0 -bottom-5 text-xs text-gray-500 dark:text-gray-400">
        {props.value?.length || 0}/{maxLength}
      </div>
    )}
  </div>
);

// Loading Spinner
const LoadingSpinner = () => (
  <div className="flex flex-col items-center justify-center p-10 min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 dark:from-gray-900 dark:to-gray-800">
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
    >
      <Leaf className="w-16 h-16 text-green-600 dark:text-green-400" />
    </motion.div>
    <p className="text-xl font-medium text-green-700 dark:text-green-300 mt-4">
      Growing your profile...
    </p>
  </div>
);

// Main Profile Component
const Profile = () => {
  const { isLoggedIn, isChecking } = useAuthCheck();
  const navigate = useNavigate();
  const profileRef = useRef(null);

  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [previewCoverImage, setPreviewCoverImage] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(safeParse("darkMode", false));
  const [themeColor, setThemeColor] = useState(
    safeParse("themeColor", "emerald")
  );
  const [showQR, setShowQR] = useState(false);
  const [qrCodeData, setQrCodeData] = useState("");
  const [showActionMenu, setShowActionMenu] = useState(false);
  const [showThemePicker, setShowThemePicker] = useState(false);
  const [autoSave, setAutoSave] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    bio: "",
    favoritePlants: "",
    facebook: "",
    instagram: "",
    twitter: "",
    linkedin: "",
    photoURL: "",
    avatarURL: "",
    location: "",
    gardeningLevel: "",
    website: "",
    lastUpdated: null,
  });

  // Load Data
  useEffect(() => {
    const timer = setTimeout(() => {
      const loggedInUser = safeParse("loggedInUser", null);
      if (loggedInUser) {
        const defaultPhoto =
          loggedInUser.photoURL || loggedInUser.avatarURL || logoIMG;
        setUser(loggedInUser);
        setFormData({
          ...formData,
          ...loggedInUser,
          avatarURL: loggedInUser.avatarURL || defaultPhoto,
          photoURL: loggedInUser.photoURL || defaultPhoto,
        });
        setPreviewCoverImage(loggedInUser.photoURL || defaultPhoto);
      }
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, [isLoggedIn]);

  // Auto Save
  useEffect(() => {
    if (isEditing) {
      const timer = setTimeout(() => {
        localStorage.setItem("profileDraft", JSON.stringify(formData));
        setAutoSave(true);
        setTimeout(() => setAutoSave(false), 2000);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [formData, isEditing]);

  // Theme Mode
  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(isDarkMode));
    document.documentElement.classList.toggle("dark", isDarkMode);
  }, [isDarkMode]);
  useEffect(() => localStorage.setItem("themeColor", themeColor), [themeColor]);

  const themeClasses = {
    emerald: "from-emerald-500 to-green-600",
    teal: "from-teal-500 to-cyan-600",
    lime: "from-lime-500 to-yellow-600",
    amber: "from-amber-500 to-orange-600",
    rose: "from-rose-500 to-pink-600",
  };
  const currentGradient = themeClasses[themeColor] || themeClasses.emerald;

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleCoverImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewCoverImage(reader.result);
        setFormData((prev) => ({ ...prev, photoURL: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, avatarURL: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailRegex.test(formData.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    const updatedUser = {
      ...user,
      ...formData,
      lastUpdated: new Date().toISOString(),
    };
    setUser(updatedUser);
    localStorage.setItem("loggedInUser", JSON.stringify(updatedUser));
    localStorage.removeItem("profileDraft");
    setIsEditing(false);
    setPreviewCoverImage(updatedUser.photoURL || logoIMG);
    toast.success("Profile updated successfully!");
  };

  const handleCancel = () => {
    const draft = safeParse("profileDraft", null);
    if (draft) {
      const restore = window.confirm("Restore unsaved changes?");
      if (restore) {
        setFormData(draft);
        setPreviewCoverImage(draft.photoURL || logoIMG);
        toast.success("Draft restored!");
        return;
      }
    }
    setFormData({ ...user });
    setPreviewCoverImage(user.photoURL || logoIMG);
    setIsEditing(false);
    localStorage.removeItem("profileDraft");
    toast("Changes discarded", { icon: "Warning" });
  };

  const generateQR = async () => {
    try {
      const data = await QRCode.toDataURL(window.location.href);
      setQrCodeData(data);
      setShowQR(true);
    } catch {
      toast.error("QR generation failed");
    }
  };

  const exportPDF = async () => {
    if (!profileRef.current) return;
    try {
      const canvas = await html2canvas(profileRef.current, { scale: 2 });
      const img = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const width = pdf.internal.pageSize.getWidth();
      const height = (canvas.height * width) / canvas.width;
      pdf.addImage(img, "PNG", 0, 0, width, height);
      pdf.save(`${user.fullName.replace(/\s+/g, "_")}_profile.pdf`);
      toast.success("PDF downloaded!");
    } catch {
      toast.error("Export failed");
    }
  };

  const downloadVCard = () => {
    const vCard = `BEGIN:VCARD
VERSION:3.0
FN:${user.fullName}
EMAIL:${user.email}
URL:${user.website || ""}
END:VCARD`;
    const blob = new Blob([vCard], { type: "text/vcard" });
    saveAs(blob, `${user.fullName}.vcf`);
    toast.success("vCard downloaded!");
  };

  const shareProfile = () => {
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({ title: `${user.fullName}'s Garden`, url });
    } else {
      navigator.clipboard.writeText(url);
      toast.success("Link copied!");
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(user.email);
    toast.success("Email copied!");
  };

  // Completion calculation
  const fieldsToCheck = Object.keys(formData).filter(
    (k) => !["lastUpdated", "avatarURL", "photoURL"].includes(k)
  );
  const completion = Math.round(
    (fieldsToCheck.filter((k) => formData[k] && formData[k].length > 0).length /
      fieldsToCheck.length) *
      100
  );

  // Dynamic badge logic
  const badges = [];
  if (completion >= 25) badges.push("Sprout Star");
  if (completion >= 50) badges.push("Leaf Master");
  if (completion >= 75) badges.push("Eco Expert");
  if (completion === 100) badges.push("Green Guru");
  if (formData.favoritePlants?.match(/rose|orchid|cactus/i)) {
    badges.push("Plant Collector");
  }

  // Level calculation (every 20% = 1 level)
  const level = Math.floor(completion / 20);

  if (isChecking) return <LoadingSpinner />;
  if (!isLoggedIn) return <LoginAlert onLogin={() => navigate("/login")} />;
  if (isLoading) return <LoadingSpinner />;

  // Profile field suggestions/tips (simple)
  const plantTip = formData.favoritePlants?.toLowerCase().includes("cactus")
    ? "Cacti need low water! 🌵"
    : formData.favoritePlants?.toLowerCase().includes("rose")
    ? "Roses love sunlight! 🌹"
    : formData.favoritePlants?.toLowerCase().includes("orchid")
    ? "Orchids need shade and filtered light! 🌸"
    : "";

  // Detail ListItem component
  const DetailListItem = ({ icon: Icon, title, value, badge }) => {
    if (!value) return null;
    let displayValue = value;
    if (title === "Last Updated" && value) {
      displayValue = new Date(value).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    }
    if (title === "Website") {
      const url = value.startsWith("http") ? value : `https://${value}`;
      displayValue = (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-emerald-600 hover:text-emerald-500 underline flex items-center group/link"
        >
          {value}
          <ExternalLink className="w-4 h-4 ml-2 text-emerald-500 opacity-0 group-hover/link:opacity-100 transition-opacity" />
        </a>
      );
    }
    return (
      <motion.div
        whileHover={{ x: 4 }}
        className="flex items-start space-x-4 border-b border-green-100 dark:border-green-800 py-3 px-2 rounded-lg"
      >
        <Icon className="w-5 h-5 flex-shrink-0 text-emerald-700 mt-1 dark:text-emerald-400" />
        <div className="flex-grow min-w-0">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center gap-2">
            {title}
            {badge && (
              <span className="px-2 py-0.5 text-xs rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300">
                {badge}
              </span>
            )}
          </p>
          <p className="text-lg font-semibold text-gray-800 break-words dark:text-gray-100">
            {displayValue}
          </p>
        </div>
      </motion.div>
    );
  };

  return (
    <>
      <div
        className={`min-h-screen bg-gradient-to-br ${currentGradient} dark:from-gray-900 dark:to-gray-800 p-4 transition-all duration-500`}
      >
        <Toaster position="top-right" reverseOrder={false} />
        <div
          ref={profileRef}
          className="bg-white/90 dark:bg-gray-800/90 rounded-3xl shadow-2xl border border-green-200 dark:border-green-700 p-6 sm:p-10 w-full max-w-2xl mx-auto backdrop-blur-sm"
        >
          {/* Cover */}
          <div className="relative w-full h-40 sm:h-56 rounded-2xl overflow-hidden mb-6 shadow-lg">
            <img
              src={previewCoverImage || user.photoURL || logoIMG}
              alt="Cover"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            {isEditing && (
              <>
                <input
                  type="file"
                  id="cover-upload"
                  accept="image/*"
                  onChange={handleCoverImageChange}
                  className="hidden"
                />
                <label
                  htmlFor="cover-upload"
                  className="absolute bottom-4 right-4 p-3 bg-white/80 dark:bg-gray-800/80 rounded-full cursor-pointer shadow-lg hover:bg-white dark:hover:bg-gray-700 transition"
                >
                  <Camera className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                </label>
              </>
            )}
          </div>
          {/* Avatar */}
          <div className="relative -mt-20 flex justify-center mb-6">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="w-32 h-32 sm:w-40 sm:h-40 rounded-full border-8 border-white dark:border-gray-800 shadow-2xl overflow-hidden"
            >
              <img
                src={formData.avatarURL || logoIMG}
                alt="Avatar"
                className="w-full h-full object-cover"
              />
            </motion.div>
            {isEditing && (
              <>
                <input
                  type="file"
                  id="avatar-upload"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  className="hidden"
                />
                <label
                  htmlFor="avatar-upload"
                  className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 hover:opacity-100 transition cursor-pointer rounded-full"
                >
                  <Camera className="w-8 h-8 text-white" />
                </label>
              </>
            )}
          </div>
          {/* Header */}
          <header className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 dark:text-white mb-2">
              {user.fullName || "Your Garden Profile"}
            </h1>
            <p className="text-lg text-emerald-600 dark:text-emerald-400 flex items-center justify-center gap-2">
              <Mail className="w-5 h-5" />
              <span
                onClick={copyEmail}
                className="cursor-pointer hover:underline"
              >
                {user.email}
              </span>
            </p>
            <div className="flex justify-center gap-2 mt-3 flex-wrap">
              <span className="px-3 py-1 text-xs rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300">
                Level {level} Gardener
              </span>
              {completion === 100 && (
                <span className="px-3 py-1 text-xs rounded-full bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300 animate-pulse">
                  Completed
                </span>
              )}
              {badges.map((badge) => (
                <span
                  key={badge}
                  className="px-2 py-1 bg-emerald-200 text-emerald-800 rounded-full text-xs font-semibold"
                >
                  {badge}
                </span>
              ))}
            </div>
          </header>
          {/* Progress */}
          <div className="mb-6">
            <div className="flex justify-between text-sm mb-2">
              <span className="font-medium text-gray-700 dark:text-gray-300">
                Profile Completion
              </span>
              <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                {completion}%
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${completion}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-emerald-500 to-green-600 rounded-full shadow-inner"
              />
            </div>
          </div>
          {/* View Mode */}
          {!isEditing ? (
            <>
              <section className="space-y-3 mb-6">
                <DetailListItem
                  title="Bio"
                  value={user.bio}
                  icon={BookOpen}
                  badge={user.bio?.length > 100 ? "Detailed" : null}
                />
                <DetailListItem
                  title="Favorite Plants"
                  value={user.favoritePlants}
                  icon={Leaf}
                  badge={
                    user.favoritePlants?.match(/rose|orchid|cactus/i)
                      ? "Collector"
                      : null
                  }
                />
                <DetailListItem
                  title="Location"
                  value={user.location}
                  icon={MapPin}
                />
                <DetailListItem
                  title="Gardening Level"
                  value={user.gardeningLevel}
                  icon={Briefcase}
                />
                <DetailListItem
                  title="Website"
                  value={user.website}
                  icon={Link}
                />
                <DetailListItem
                  title="Last Updated"
                  value={user.lastUpdated}
                  icon={Clock}
                />
              </section>
              <div className="flex justify-center gap-3 mb-8">
                {user.facebook && (
                  <a
                    href={user.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 hover:scale-110 transition"
                  >
                    <Facebook className="w-6 h-6" />
                  </a>
                )}
                {user.instagram && (
                  <a
                    href={user.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-pink-100 dark:bg-pink-900 text-pink-600 dark:text-pink-400 hover:scale-110 transition"
                  >
                    <Instagram className="w-6 h-6" />
                  </a>
                )}
                {user.twitter && (
                  <a
                    href={user.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-sky-100 dark:bg-sky-900 text-sky-600 dark:text-sky-400 hover:scale-110 transition"
                  >
                    <Twitter className="w-6 h-6" />
                  </a>
                )}
                {user.linkedin && (
                  <a
                    href={user.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 hover:scale-110 transition"
                  >
                    <Linkedin className="w-6 h-6" />
                  </a>
                )}
              </div>
              {/* Action Bar */}
              <div className="flex items-center justify-center gap-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsEditing(true)}
                  className="bg-gradient-to-r from-emerald-500 to-green-600 text-white px-6 py-3 rounded-2xl font-bold shadow-lg flex items-center gap-3 text-lg"
                >
                  <Edit className="w-5 h-5" /> Edit Profile
                </motion.button>
                <div className="relative">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setShowActionMenu(!showActionMenu)}
                    className="p-3 rounded-full bg-gray-100 dark:bg-gray-700 shadow-md hover:shadow-lg transition"
                  >
                    <Settings className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                  </motion.button>
                  <AnimatePresence>
                    {showActionMenu && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: -10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: -10 }}
                        className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-green-200 dark:border-green-700 overflow-hidden z-50"
                      >
                        <div className="p-2">
                          <button
                            onClick={() => {
                              setIsDarkMode(!isDarkMode);
                              setShowActionMenu(false);
                            }}
                            className="w-full px-4 py-3 text-left text-sm flex items-center gap-3 hover:bg-green-50 dark:hover:bg-green-900/30 rounded-xl transition"
                          >
                            {isDarkMode ? (
                              <Sun className="w-5 h-5 text-yellow-500" />
                            ) : (
                              <Moon className="w-5 h-5" />
                            )}
                            {isDarkMode ? "Light Mode" : "Dark Mode"}
                          </button>
                          <button
                            onClick={() => {
                              setShowThemePicker(true);
                              setShowActionMenu(false);
                            }}
                            className="w-full px-4 py-3 text-left text-sm flex items-center gap-3 hover:bg-green-50 dark:hover:bg-green-900/30 rounded-xl transition"
                          >
                            <Palette className="w-5 h-5" /> Change Theme
                          </button>
                          <button
                            onClick={() => {
                              generateQR();
                              setShowActionMenu(false);
                            }}
                            className="w-full px-4 py-3 text-left text-sm flex items-center gap-3 hover:bg-green-50 dark:hover:bg-green-900/30 rounded-xl transition"
                          >
                            <QrCode className="w-5 h-5" /> Show QR Code
                          </button>
                          <button
                            onClick={() => {
                              exportPDF();
                              setShowActionMenu(false);
                            }}
                            className="w-full px-4 py-3 text-left text-sm flex items-center gap-3 hover:bg-green-50 dark:hover:bg-green-900/30 rounded-xl transition"
                          >
                            <Download className="w-5 h-5" /> Download PDF
                          </button>
                          <button
                            onClick={() => {
                              downloadVCard();
                              setShowActionMenu(false);
                            }}
                            className="w-full px-4 py-3 text-left text-sm flex items-center gap-3 hover:bg-green-50 dark:hover:bg-green-900/30 rounded-xl transition"
                          >
                            <User className="w-5 h-5" /> Download vCard
                          </button>
                          <button
                            onClick={() => {
                              shareProfile();
                              setShowActionMenu(false);
                            }}
                            className="w-full px-4 py-3 text-left text-sm flex items-center gap-3 hover:bg-green-50 dark:hover:bg-green-900/30 rounded-xl transition"
                          >
                            <Share2 className="w-5 h-5" /> Share Profile
                          </button>
                          <button
                            onClick={() => {
                              window.print();
                              setShowActionMenu(false);
                            }}
                            className="w-full px-4 py-3 text-left text-sm flex items-center gap-3 hover:bg-green-50 dark:hover:bg-green-900/30 rounded-xl transition"
                          >
                            <Printer className="w-5 h-5" /> Print Profile
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </>
          ) : (
            /* Edit Form */
            <form onSubmit={handleUpdate} className="space-y-5">
              <FloatingInput
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                label="Full Name"
              />
              <FloatingInput
                name="email"
                value={formData.email}
                onChange={handleChange}
                label="Email"
                type="email"
              />
              <FloatingInput
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                label="Bio"
                type="textarea"
                maxLength={300}
                showCount
              />
              <FloatingInput
                name="favoritePlants"
                value={formData.favoritePlants}
                onChange={handleChange}
                label="Favorite Plants"
              />
              {/* Field tip on favoritePlants */}
              {plantTip && (
                <div className="mt-[-16px] mb-2 text-xs text-emerald-500">
                  {plantTip}
                </div>
              )}
              <FloatingInput
                name="location"
                value={formData.location}
                onChange={handleChange}
                label="Location"
              />
              <FloatingInput
                name="gardeningLevel"
                value={formData.gardeningLevel}
                onChange={handleChange}
                label="Gardening Level"
              />
              <FloatingInput
                name="website"
                value={formData.website}
                onChange={handleChange}
                label="Website URL"
              />
              <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 pt-4 border-t border-gray-200 dark:border-gray-700">
                Social Media
              </h3>
              <FloatingInput
                name="facebook"
                value={formData.facebook}
                onChange={handleChange}
                label="Facebook"
              />
              <FloatingInput
                name="instagram"
                value={formData.instagram}
                onChange={handleChange}
                label="Instagram"
              />
              <FloatingInput
                name="twitter"
                value={formData.twitter}
                onChange={handleChange}
                label="Twitter"
              />
              <FloatingInput
                name="linkedin"
                value={formData.linkedin}
                onChange={handleChange}
                label="LinkedIn"
              />
              <div className="flex flex-col sm:flex-row gap-3 mt-8">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-emerald-500 to-green-600 text-white py-3 rounded-2xl font-bold shadow-lg flex items-center justify-center gap-2"
                >
                  <Save className="w-5 h-5" /> Save Changes
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-3 rounded-2xl font-medium flex items-center justify-center gap-2"
                >
                  <X className="w-5 h-5" /> Cancel
                </button>
              </div>
              {autoSave && (
                <div className="mt-3 text-xs text-green-600 dark:text-green-400 font-semibold flex items-center gap-2">
                  <Sparkles className="w-4 h-4" /> Draft Auto-Saved!
                </div>
              )}
            </form>
          )}
        </div>
        {/* Modals */}
        <AnimatePresence>
          {showThemePicker && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            >
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                className="bg-white dark:bg-gray-800 rounded-3xl p-8 max-w-sm w-full shadow-2xl"
              >
                <h3 className="text-2xl font-bold text-center mb-6">
                  Choose Your Garden Theme
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  {Object.entries(themeClasses).map(([key, value]) => (
                    <button
                      key={key}
                      onClick={() => {
                        setThemeColor(key);
                        setShowThemePicker(false);
                      }}
                      className={`h-20 rounded-2xl bg-gradient-to-br ${value} ${
                        themeColor === key
                          ? "ring-4 ring-offset-4 ring-emerald-500"
                          : ""
                      } transition-all`}
                    />
                  ))}
                </div>
                <button
                  onClick={() => setShowThemePicker(false)}
                  className="mt-6 w-full bg-gray-200 dark:bg-gray-700 py-3 rounded-2xl font-medium"
                >
                  Close
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {showQR && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
            >
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="bg-white dark:bg-gray-800 rounded-3xl p-8 max-w-sm w-full shadow-2xl"
              >
                <h3 className="text-2xl font-bold text-center mb-6">
                  Scan to Share
                </h3>
                <img
                  src={qrCodeData}
                  alt="QR"
                  className="w-full rounded-2xl shadow-lg"
                />
                <button
                  onClick={() => setShowQR(false)}
                  className="mt-6 w-full bg-emerald-600 text-white py-3 rounded-2xl font-bold"
                >
                  Close
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        {/* 🎉 Completion Modal */}
        <AnimatePresence>
          {completion === 100 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="fixed inset-0 bg-black/80 flex justify-center items-center z-50"
            >
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                className="bg-white dark:bg-gray-900 p-10 max-w-md rounded-3xl text-center shadow-2xl"
              >
                <Trophy className="w-10 h-10 mx-auto text-yellow-500 mb-3" />
                <h2 className="text-2xl font-bold mb-2 text-emerald-700 dark:text-emerald-300">
                  Congratulations!
                </h2>
                <p className="mt-2 mb-4 font-medium text-gray-700 dark:text-gray-200">
                  You are now a <b>Green Guru! 🌿</b>
                </p>
                <div className="flex gap-2 justify-center mb-6">
                  {badges.map((badge) => (
                    <span
                      key={badge}
                      className="px-2 py-1 bg-emerald-200 text-emerald-800 rounded-full text-xs font-semibold"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
                <button
                  className="mt-6 py-3 px-6 bg-emerald-600 rounded-xl text-white font-bold"
                  onClick={() => window.location.reload()}
                >
                  Celebrate!
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default Profile;
