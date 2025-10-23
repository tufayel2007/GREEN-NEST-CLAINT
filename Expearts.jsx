import React from "react";

// --- MOCK DATA FOR ALICE GREEN ---
const expert = {
  name: "Alice Green",
  specialization: "Indoor Plants",
  image: "https://placehold.co/120x120/0d9488/ffffff?text=AG", // Placeholder image
  rating: 4.9,
  reviews: 145,
};

const ExpertCard = ({ expert }) => {
  // Styling for the stars (using Lucide icons, which are usually available in these environments)
  const StarIcon = ({ fill = false }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={`w-4 h-4 transition-colors duration-200 ${
        fill ? "text-yellow-400 fill-yellow-400" : "text-gray-300 fill-gray-300"
      }`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
    </svg>
  );

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6 sm:p-10">
      {/* Main Card Container */}
      <div
        className="
                    w-full max-w-sm 
                    bg-white 
                    p-8 rounded-3xl 
                    shadow-2xl shadow-teal-200/50 
                    border-t-4 border-teal-500 
                    transform transition-all duration-500 
                    hover:scale-[1.03] hover:shadow-teal-300/80
                "
      >
        {/* Profile Image & Specialization Badge */}
        <div className="flex flex-col items-center mb-6">
          <div className="relative">
            <img
              src={expert.image}
              alt={expert.name}
              className="w-32 h-32 rounded-full object-cover border-6 border-white shadow-xl shadow-teal-500/20 p-1 bg-white"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src =
                  "https://placehold.co/128x128/0d9488/ffffff?text=Expert";
              }}
            />
            {/* Badge for Specialization */}
            <span className="absolute bottom-0 right-0 bg-teal-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg border-2 border-white">
              {expert.specialization}
            </span>
          </div>
        </div>

        {/* Name */}
        <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-1">
          {expert.name}
        </h2>

        {/* Rating and Reviews */}
        <div className="flex justify-center items-center space-x-2 mb-6">
          {/* Stars */}
          <div className="flex">
            <StarIcon fill={true} />
            <StarIcon fill={true} />
            <StarIcon fill={true} />
            <StarIcon fill={true} />
            <StarIcon fill={false} />
          </div>
          <span className="text-md font-bold text-gray-800">
            {expert.rating}
          </span>
          <span className="text-sm text-gray-500">
            ({expert.reviews} reviews)
          </span>
        </div>

        {/* Description/Bio */}
        <p className="text-center text-gray-600 mb-6 italic text-sm">
          "Helping your indoor jungle thrive one leaf at a time. Expert in
          propagation and pest control."
        </p>

        {/* Action Button */}
        <button
          className="
                        w-full 
                        bg-teal-600 text-white 
                        py-3 rounded-full 
                        font-bold text-lg 
                        shadow-lg shadow-teal-500/40 
                        transition-all duration-300 
                        hover:bg-teal-700 hover:shadow-teal-500/60 active:scale-95
                    "
        >
          Book Consultation
        </button>
      </div>
    </div>
  );
};

// Renamed to App for standalone execution
const App = () => <ExpertCard expert={expert} />;

export default App;
