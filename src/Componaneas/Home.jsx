import { Link } from "react-router-dom";

import React, { useState } from "react";
import { useLoaderData } from "react-router-dom";

// Dummy star renderer
const renderStars = (rating) => "★".repeat(Math.round(rating));

const Home = () => {
  const plantData = useLoaderData();
  const [selectedPlant, setSelectedPlant] = useState(null);
  const [addedPlant, setAddedPlant] = useState(null);

  // Add to Cart function
  const handleAddToCart = (plant) => {
    alert(`✅ "${plant.plantName}" আপনার কার্টে যোগ হয়েছে!`);
    setAddedPlant(plant);
  };

  return (
    <div className="p-6">
      {/* 🔼 Add to Cart তথ্য দেখাবে */}
      {addedPlant && (
        <div className="bg-green-100 border border-green-400 text-green-800 p-4 rounded-xl mb-6 shadow-md">
          <h3 className="font-bold text-lg">
            {addedPlant.plantName} কার্টে যোগ হয়েছে!
          </h3>
          <p className="text-sm text-gray-700">{addedPlant.description}</p>
        </div>
      )}

      {/* 🔼 Image Modal (যখন ইমেজে ক্লিক করবে তখন বড় দেখাবে) */}
      {selectedPlant && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
          onClick={() => setSelectedPlant(null)}
        >
          <div
            className="bg-white rounded-2xl p-5 max-w-lg w-full mx-4 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-2 right-2 text-gray-600 hover:text-red-500 text-2xl"
              onClick={() => setSelectedPlant(null)}
            >
              ✕
            </button>
            <img
              src={selectedPlant.image}
              alt={selectedPlant.plantName}
              className="w-full h-auto rounded-xl mb-4"
            />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {selectedPlant.plantName}
            </h2>
            <p className="text-gray-700 mb-2">{selectedPlant.description}</p>
            <p className="font-semibold text-green-700 text-lg">
              Price: ${selectedPlant.price?.toFixed(2) ?? "N/A"}
            </p>
          </div>
        </div>
      )}

      {/* 🌱 Plant Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plantData.map((plantItem, index) => {
          const {
            plantName,
            category,
            price,
            rating,
            availableStock,
            careLevel,
            description,
            image,
            providerName,
          } = plantItem;

          return (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-2xl transition-transform duration-300 hover:scale-[1.02] max-w-sm mx-auto border border-gray-100"
            >
              {/* Image Section → এখন clickable */}
              <div
                className="relative h-64 overflow-hidden cursor-pointer"
                onClick={() => setSelectedPlant(plantItem)}
              >
                <img
                  src={image}
                  alt={plantName}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "https://placehold.co/400x400/86efac/333333?text=Plant+Image";
                  }}
                />
                <span className="absolute top-3 right-3 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md uppercase tracking-wider">
                  {category}
                </span>
              </div>

              {/* Content Section */}
              <div className="p-5">
                <div className="flex justify-between items-start mb-3">
                  <h2 className="text-2xl font-extrabold text-gray-900 leading-snug">
                    {plantName}
                  </h2>
                  <p className="text-3xl font-black text-green-700 ml-4">
                    ${price ? price.toFixed(2) : "N/A"}
                  </p>
                </div>

                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {description}
                </p>

                <div className="grid grid-cols-2 gap-3 text-sm mb-5 border-t border-b py-3 border-gray-100">
                  <div className="flex items-center space-x-2">
                    <span className="text-yellow-500">
                      {renderStars(rating)}
                    </span>
                    <span className="font-semibold text-gray-700">
                      {rating}
                    </span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <span className="font-medium text-gray-700">
                      {careLevel}
                    </span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <span className="font-medium text-gray-700">
                      {availableStock} in Stock
                    </span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <span className="font-medium text-gray-700">
                      {providerName}
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 justify-center">
                  {/* Add to Cart Button */}
                  <button
                    onClick={() => handleAddToCart(plantItem)}
                    className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-full transition-colors duration-200 shadow-lg shadow-green-500/50"
                  >
                    Add to Cart
                  </button>

                  {/* View Details Button */}
                  <Link to={`/DetalUi/${plantItem.plantId}`}>
                    <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-full shadow-lg">
                      View Details
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Home;
