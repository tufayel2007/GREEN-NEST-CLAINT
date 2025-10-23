// src/Componaneas/DetalUi.jsx
import React from "react";
import { useLoaderData } from "react-router-dom";
import { IoMdSunny } from "react-icons/io";
import { FaHandHoldingWater } from "react-icons/fa";
import { CiTempHigh } from "react-icons/ci";
import { StarIcon } from "lucide-react";

// ছোট হেল্পার কম্পোনেন্ট — কন্ডিশন পিল
const ConditionPill = ({ icon, label, value }) => (
  <div className="flex flex-col items-center p-2 rounded-lg bg-white shadow-sm w-1/3">
    {icon}
    <p className="text-xs font-semibold text-gray-500 mt-1">{label}</p>
    <p className="text-sm font-bold text-gray-800 text-center">{value}</p>
  </div>
);

// বুকিং ফর্ম (যেটা আগের মতোই থাকবে)
const BookingForm = ({ plantName }) => {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [isSuccess, setIsSuccess] = React.useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email) {
      alert("অনুগ্রহ করে আপনার নাম ও ইমেইল দিন।");
      return;
    }

    console.log(`Consultation booked for ${plantName} by ${name} (${email})`);
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 4000);
    setName("");
    setEmail("");
  };

  return (
    <div className="mt-6 pt-4 border-t border-gray-200">
      <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
        🌿 Book Consultation
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-xl focus:ring-teal-500 focus:border-teal-500"
          required
        />
        <input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-xl focus:ring-teal-500 focus:border-teal-500"
          required
        />

        <button
          type="submit"
          className="w-full bg-teal-600 text-white py-3 rounded-xl font-bold text-lg shadow-lg hover:bg-teal-700 transition-all"
        >
          Book Now (বুক করুন)
        </button>
      </form>

      {isSuccess && (
        <div className="fixed bottom-5 right-5 z-50 p-4 bg-green-600 text-white rounded-xl shadow-2xl">
          <p className="font-bold">✅ বুকিং সফল হয়েছে!</p>
          <p className="text-sm mt-1">আমরা শীঘ্রই আপনার সাথে যোগাযোগ করবো।</p>
        </div>
      )}
    </div>
  );
};

// ----------------------------
// 🔹 মূল কম্পোনেন্ট
// ----------------------------
const DetalUi = () => {
  const plant = useLoaderData(); // ← ডাটা রাউটার থেকে আসবে

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    return Array.from({ length: 5 }).map((_, i) => (
      <StarIcon
        key={i}
        className={i < fullStars ? "text-yellow-400" : "text-gray-300"}
        size={20}
      />
    ));
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4 sm:p-10 font-sans">
      <div
        className="
          w-full max-w-4xl lg:flex lg:h-[550px]
          bg-white 
          p-0 rounded-3xl 
          shadow-2xl shadow-gray-300/50 
          transform transition-all duration-300 
          hover:shadow-gray-400/70
        "
      >
        {/* 🌿 Left Side - Image */}
        <div className="lg:w-1/2 p-4 flex flex-col justify-between">
          <div className="relative overflow-hidden rounded-2xl h-80 lg:h-full">
            <img
              src={plant.image}
              alt={plant.plantName}
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src =
                  "https://placehold.co/600x600/0d9488/ffffff?text=Plant+Image";
              }}
            />
            <span className="absolute top-4 left-4 bg-teal-600 text-white text-sm font-semibold px-4 py-1 rounded-full shadow-md">
              {plant.category}
            </span>
          </div>
        </div>

        {/* 🌿 Right Side - Details */}
        <div className="lg:w-1/2 p-6 md:p-10 lg:p-8 flex flex-col justify-between overflow-y-auto">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-1">
              {plant.plantName}
            </h1>
            <p className="text-md text-gray-500 italic mb-4">
              {plant.scientificName}
            </p>

            {/* ⭐ Price & Rating */}
            <div className="flex items-center justify-between border-b pb-3 mb-4">
              <span className="text-4xl font-black text-teal-700">
                ${plant.price.toFixed(2)}
              </span>
              <div className="flex items-center space-x-2">
                <div className="flex">{renderStars(plant.rating)}</div>
                <span className="text-lg font-bold text-gray-800">
                  {plant.rating}
                </span>
                <span className="text-sm text-gray-500">
                  | {plant.availableStock} in stock
                </span>
              </div>
            </div>

            {/* 📖 Description */}
            <p className="text-gray-700 mb-4 text-sm leading-relaxed">
              {plant.description}
            </p>

            {/* 🪴 Info Cards */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-3 bg-teal-50 rounded-lg border border-teal-200">
                <p className="text-xs font-bold text-teal-700 uppercase">
                  Care Level
                </p>
                <p className="text-lg font-semibold text-gray-800">
                  {plant.careLevel}
                </p>
              </div>
              <div className="p-3 bg-teal-50 rounded-lg border border-teal-200">
                <p className="text-xs font-bold text-teal-700 uppercase">
                  Origin
                </p>
                <p className="text-lg font-semibold text-gray-800">
                  {plant.originCountry}
                </p>
              </div>
            </div>

            {/* 🌤 Growth Conditions */}
            <h3 className="text-lg font-bold text-gray-800 mb-2 mt-4 border-t pt-4">
              Growth Conditions
            </h3>
            <div className="flex justify-between space-x-4 mb-2 text-center">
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
          </div>

          {/* 🌿 Booking Form */}
          <BookingForm plantName={plant.plantName} />
        </div>
      </div>
    </div>
  );
};

export default DetalUi;
