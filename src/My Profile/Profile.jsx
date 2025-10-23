import React from "react";
import logoIMG from "../assets/image.png";

const Profile = () => {
  const [user, setUser] = React.useState(null);
  const [isEditing, setIsEditing] = React.useState(false);
  const [previewImage, setPreviewImage] = React.useState(null);

  const [formData, setFormData] = React.useState({
    fullName: "",
    email: "",
    bio: "",
    favoritePlants: "",
    facebook: "",
    instagram: "",
    twitter: "",
    linkedin: "",
    photoURL: "",
  });

  React.useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (loggedInUser) {
      setUser(loggedInUser);
      setFormData({
        fullName: loggedInUser.fullName || "",
        email: loggedInUser.email || "",
        bio: loggedInUser.bio || "",
        favoritePlants: loggedInUser.favoritePlants || "",
        facebook: loggedInUser.facebook || "",
        instagram: loggedInUser.instagram || "",
        twitter: loggedInUser.twitter || "",
        linkedin: loggedInUser.linkedin || "",
        photoURL: loggedInUser.photoURL || "",
      });
    }
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
        setFormData((prev) => ({ ...prev, photoURL: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    const updatedUser = { ...user, ...formData };
    setUser(updatedUser);
    localStorage.setItem("loggedInUser", JSON.stringify(updatedUser));
    setIsEditing(false);
  };

  if (!user)
    return (
      <div className="p-10 text-center text-xl text-gray-700">
        Please login first.
      </div>
    );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-green-100 to-green-200 p-6">
      <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-2xl p-8 w-full max-w-2xl transition-all">
        <div className="flex flex-col items-center gap-4">
          <img
            className="w-32 h-32 rounded-full object-cover shadow-lg border-4 border-green-400"
            src={previewImage || user.photoURL || logoIMG}
            alt={user.fullName}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = logoIMG;
            }}
          />
          <h2 className="text-3xl font-extrabold text-green-800 mt-2">
            {user.fullName || "No Name Added"}
          </h2>

          {!isEditing ? (
            <div className="w-full mt-6 space-y-4 text-left">
              <div className="p-4 bg-green-50 border-l-4 border-green-400 rounded-md shadow-sm">
                <p className="text-gray-700 text-lg">
                  📧 <b>Email:</b> {user.email || "Not added yet"}
                </p>
              </div>

              {user.bio && (
                <div className="p-4 bg-green-50 border-l-4 border-green-400 rounded-md shadow-sm">
                  <p className="text-gray-700 text-lg">
                    🌱 <b>Bio:</b> {user.bio}
                  </p>
                </div>
              )}

              {user.favoritePlants && (
                <div className="p-4 bg-green-50 border-l-4 border-green-400 rounded-md shadow-sm">
                  <p className="text-gray-700 text-lg">
                    🌿 <b>Favorite Plants:</b> {user.favoritePlants}
                  </p>
                </div>
              )}

              {(user.facebook ||
                user.instagram ||
                user.twitter ||
                user.linkedin) && (
                <div className="p-4 bg-green-50 border-l-4 border-green-400 rounded-md shadow-sm">
                  <h3 className="font-semibold text-green-800 mb-2">
                    🔗 Social Media Links:
                  </h3>
                  <div className="space-y-2 text-lg">
                    {user.facebook && (
                      <p>
                        🔵{" "}
                        <a
                          href={user.facebook}
                          target="_blank"
                          rel="noreferrer"
                          className="text-blue-600 underline hover:text-blue-800"
                        >
                          Facebook
                        </a>
                      </p>
                    )}
                    {user.instagram && (
                      <p>
                        🟣{" "}
                        <a
                          href={user.instagram}
                          target="_blank"
                          rel="noreferrer"
                          className="text-pink-600 underline hover:text-pink-800"
                        >
                          Instagram
                        </a>
                      </p>
                    )}
                    {user.twitter && (
                      <p>
                        🔷{" "}
                        <a
                          href={user.twitter}
                          target="_blank"
                          rel="noreferrer"
                          className="text-sky-600 underline hover:text-sky-800"
                        >
                          Twitter
                        </a>
                      </p>
                    )}
                    {user.linkedin && (
                      <p>
                        💼{" "}
                        <a
                          href={user.linkedin}
                          target="_blank"
                          rel="noreferrer"
                          className="text-blue-700 underline hover:text-blue-900"
                        >
                          LinkedIn
                        </a>
                      </p>
                    )}
                  </div>
                </div>
              )}

              <button
                onClick={() => setIsEditing(true)}
                className="mt-6 bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition-all shadow-md"
              >
                Edit Profile
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleUpdate}
              className="w-full mt-4 space-y-3 text-left"
            >
              <label className="block">
                <span className="text-gray-700 font-semibold">
                  Profile Photo
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="mt-1 block w-full text-sm border border-gray-300 rounded-lg p-2"
                />
              </label>

              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Full Name"
                className="w-full border rounded-lg p-2 outline-green-400"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                className="w-full border rounded-lg p-2 outline-green-400"
              />
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                placeholder="Write a short bio..."
                className="w-full border rounded-lg p-2 outline-green-400"
              />
              <input
                type="text"
                name="favoritePlants"
                value={formData.favoritePlants}
                onChange={handleChange}
                placeholder="Your favorite plants (comma separated)"
                className="w-full border rounded-lg p-2 outline-green-400"
              />

              {/* Social links */}
              <input
                type="text"
                name="facebook"
                value={formData.facebook}
                onChange={handleChange}
                placeholder="Facebook link"
                className="w-full border rounded-lg p-2 outline-green-400"
              />
              <input
                type="text"
                name="instagram"
                value={formData.instagram}
                onChange={handleChange}
                placeholder="Instagram link"
                className="w-full border rounded-lg p-2 outline-green-400"
              />
              <input
                type="text"
                name="twitter"
                value={formData.twitter}
                onChange={handleChange}
                placeholder="Twitter link"
                className="w-full border rounded-lg p-2 outline-green-400"
              />
              <input
                type="text"
                name="linkedin"
                value={formData.linkedin}
                onChange={handleChange}
                placeholder="LinkedIn link"
                className="w-full border rounded-lg p-2 outline-green-400"
              />

              <div className="flex gap-3 justify-center pt-3">
                <button
                  type="submit"
                  className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition-all shadow-md"
                >
                  Update
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="bg-gray-300 px-6 py-2 rounded-lg hover:bg-gray-400 transition-all"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
