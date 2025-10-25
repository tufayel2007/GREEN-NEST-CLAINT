import React, { useState, useEffect } from "react";
import logoIMG from "../assets/ProfileLOgo.png";
import toast, { Toaster } from "react-hot-toast";
import {
  Mail,
  User,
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
  Loader2,
} from "lucide-react";

const FloatingInput = ({ label, type = "text", ...props }) => (
  <div className="relative z-0 w-full mb-6 group">
    {type === "textarea" ? (
      <textarea
        {...props}
        placeholder=" "
        rows={type === "textarea" ? 3 : undefined}
        className="block py-2.5 px-0 w-full text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-gray-100 dark:border-gray-600 dark:focus:border-green-400 focus:outline-none focus:ring-0 focus:border-green-600 peer resize-none"
      />
    ) : (
      <input
        {...props}
        type={type}
        placeholder=" "
        className="block py-2.5 px-0 w-full text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-gray-100 dark:border-gray-600 dark:focus:border-green-400 focus:outline-none focus:ring-0 focus:border-green-600 peer"
      />
    )}
    <label className="absolute text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
      {label}
    </label>
  </div>
);

const LoadingSpinner = () => (
  <div className="flex flex-col items-center justify-center p-10 min-h-screen text-green-600 dark:text-green-400">
    <Loader2 className="w-12 h-12 animate-spin mb-4" />
    <p className="text-xl font-medium dark:text-gray-300">
      Loading profile data...
    </p>
  </div>
);

const Profile = () => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [previewCoverImage, setPreviewCoverImage] = useState(null);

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

  useEffect(() => {
    const timer = setTimeout(() => {
      const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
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
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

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
    setIsEditing(false);
    setPreviewCoverImage(updatedUser.photoURL || logoIMG);
    toast.success("Profile updated successfully! 🌱");
  };

  const handleCancel = () => {
    setFormData({ ...user });

    setPreviewCoverImage(user.photoURL || logoIMG);
    setIsEditing(false);
    /* eslint-disable no-unused-vars */
    toast("Changes discarded", { icon: "⚠️" });
  };

  const fieldsToCheck = Object.keys(formData).filter(
    (key) => key !== "lastUpdated" && key !== "avatarURL" && key !== "photoURL"
  );
  const completion = Math.round(
    (fieldsToCheck.filter((key) => formData[key] && formData[key].length > 0)
      .length /
      fieldsToCheck.length) *
      100
  );

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4 dark:bg-gray-900 w-full">
        <LoadingSpinner />
      </div>
    );
  }

  if (!user)
    return (
      <div className="p-10 text-center text-xl text-gray-700 bg-gray-50 min-h-screen dark:bg-gray-900 dark:text-gray-300">
        Please login first.
      </div>
    );

  const DetailListItem = ({ icon: Icon, title, value }) => {
    if (!value) return null;
    let displayValue = value;

    if (title === "Last Updated" && value) {
      displayValue = new Date(value).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    }

    if (title === "Website") {
      const url = value.startsWith("http") ? value : `https://${value}`;
      displayValue = (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-green-600 hover:text-green-500 underline flex items-center group/link"
        >
          {value}
          <ExternalLink className="w-4 h-4 ml-2 text-green-500 opacity-0 group-hover/link:opacity-100 transition-opacity" />
        </a>
      );
    }

    return (
      <div className="flex items-start space-x-4 border-b border-green-100 py-3 px-2 rounded-lg dark:border-green-800">
        <Icon className="w-5 h-5 flex-shrink-0 text-green-700 mt-1 dark:text-green-400" />
        <div className="flex-grow min-w-0">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
            {title}
          </p>
          <p className="text-lg font-semibold text-gray-800 break-words dark:text-gray-100">
            {displayValue}
          </p>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4 transition-colors duration-500 dark:bg-gray-900">
      <Toaster position="top-right" reverseOrder={false} />

      <div className="bg-white rounded-3xl shadow-2xl border border-green-100 p-4 sm:p-8 w-full max-w-lg md:max-w-xl transition-all duration-500 transform hover:shadow-green-300/50 dark:bg-gray-800 dark:border-gray-700 dark:shadow-gray-900/50">
        <div className="relative w-full h-32 sm:h-40 rounded-2xl overflow-hidden mb-0">
          <img
            src={previewCoverImage || user.photoURL || logoIMG}
            alt="Cover"
            className="w-full h-full object-cover"
          />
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
                className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 hover:opacity-100 transition cursor-pointer"
              >
                <Camera className="w-8 h-8 text-white" />
              </label>

              {formData.photoURL && (
                <button
                  type="button"
                  onClick={() => {
                    setFormData((p) => ({ ...p, photoURL: "" }));
                    setPreviewCoverImage(logoIMG);
                  }}
                  className="absolute top-2 right-2 p-1 bg-red-500 rounded-full text-white shadow-lg z-10 hover:bg-red-600 transition"
                  title="Remove Cover Photo"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </>
          )}
        </div>

        <div className="relative -mt-16 sm:-mt-20 flex justify-center mb-6">
          <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-white dark:border-gray-800 shadow-xl overflow-hidden">
            <img
              src={formData.avatarURL || logoIMG}
              alt="Avatar"
              className="w-full h-full object-cover"
            />
          </div>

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
                className="absolute inset-0 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 sm:w-32 sm:h-32 rounded-full flex items-center justify-center bg-black/40 opacity-0 hover:opacity-100 transition cursor-pointer"
              >
                <Camera className="w-6 h-6 text-white" />
              </label>

              {formData.avatarURL && (
                <button
                  type="button"
                  onClick={() => setFormData((p) => ({ ...p, avatarURL: "" }))}
                  className="absolute top-0 right-0 p-1 bg-red-500 rounded-full text-white shadow-lg z-10 hover:bg-red-600 transition"
                  style={{ transform: "translate(40%, -40%)" }}
                  title="Remove Profile Picture"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </>
          )}
        </div>

        <header className="flex flex-col items-center mb-6 text-center">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-green-800 dark:text-green-300 break-words max-w-full">
            {user.fullName || "Your Garden Profile"}
          </h1>
          <p className="text-sm sm:text-md text-gray-500 dark:text-gray-400 break-words max-w-full">
            <Mail className="w-4 h-4 inline mr-1 -mt-0.5" />
            {user.email}
          </p>
        </header>

        <div className="w-full bg-gray-200 h-3 rounded-full mb-4 dark:bg-gray-700">
          <div
            className="bg-green-500 h-3 rounded-full transition-all"
            style={{ width: `${completion}%` }}
            role="progressbar"
            aria-valuenow={completion}
            aria-valuemin="0"
            aria-valuemax="100"
          ></div>
        </div>
        <p className="text-right text-xs text-gray-500 dark:text-gray-400 mb-6">
          {completion}% complete
        </p>

        {!isEditing ? (
          <>
            <section className="space-y-2 mb-4">
              <DetailListItem title="Bio" value={user.bio} icon={BookOpen} />
              <DetailListItem
                title="Favorite Plants"
                value={user.favoritePlants}
                icon={Leaf}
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

            <div className="flex space-x-5 mt-6 justify-center">
              {user.facebook && (
                <a
                  href={user.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook profile"
                  className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                >
                  <Facebook className="w-7 h-7 text-blue-600 hover:scale-110 transition" />
                </a>
              )}
              {user.instagram && (
                <a
                  href={user.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram profile"
                  className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                >
                  <Instagram className="w-7 h-7 text-pink-500 hover:scale-110 transition" />
                </a>
              )}
              {user.twitter && (
                <a
                  href={user.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter profile"
                  className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                >
                  <Twitter className="w-7 h-7 text-blue-400 hover:scale-110 transition" />
                </a>
              )}
              {user.linkedin && (
                <a
                  href={user.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                >
                  <Linkedin className="w-7 h-7 text-blue-700 hover:scale-110 transition" />
                </a>
              )}
            </div>

            <div className="flex justify-center mt-8">
              <button
                onClick={() => setIsEditing(true)}
                className="bg-green-600 text-white px-5 py-2 rounded-xl hover:bg-green-700 transition shadow-lg flex items-center text-lg font-medium"
              >
                <Edit className="w-5 h-5 inline mr-2" /> Edit Profile
              </button>
            </div>
          </>
        ) : (
          <form onSubmit={handleUpdate} className="space-y-4">
            <FloatingInput
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              label="Full Name"
              icon={User}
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
            />
            <FloatingInput
              name="favoritePlants"
              value={formData.favoritePlants}
              onChange={handleChange}
              label="Favorite Plants (e.g., Roses, Succulents)"
            />
            <FloatingInput
              name="location"
              value={formData.location}
              onChange={handleChange}
              label="Location (City, Country)"
            />
            <FloatingInput
              name="gardeningLevel"
              value={formData.gardeningLevel}
              onChange={handleChange}
              label="Gardening Level (e.g., Expert, Beginner)"
            />
            <FloatingInput
              name="website"
              value={formData.website}
              onChange={handleChange}
              label="Website/Portfolio URL (e.g., https://mygarden.com)"
            />

            <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 pt-4 border-t border-gray-200 dark:border-gray-700">
              Social Media Links
            </h3>
            <FloatingInput
              name="facebook"
              value={formData.facebook}
              onChange={handleChange}
              label="Facebook Profile URL"
            />
            <FloatingInput
              name="instagram"
              value={formData.instagram}
              onChange={handleChange}
              label="Instagram Profile URL"
            />
            <FloatingInput
              name="twitter"
              value={formData.twitter}
              onChange={handleChange}
              label="Twitter Profile URL"
            />
            <FloatingInput
              name="linkedin"
              value={formData.linkedin}
              onChange={handleChange}
              label="LinkedIn Profile URL"
            />

            <div className="flex flex-col sm:flex-row justify-center gap-3 mt-8">
              <button
                type="submit"
                className="bg-green-600 text-white px-5 py-2 rounded-xl hover:bg-green-700 transition flex items-center justify-center font-medium shadow-md"
              >
                <Save className="w-5 h-5 inline mr-2" /> Save Changes
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="bg-gray-300 text-gray-800 px-5 py-2 rounded-xl hover:bg-gray-400 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600 transition flex items-center justify-center font-medium shadow-md"
              >
                <X className="w-5 h-5 inline mr-2" /> Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Profile;
