import React, { useState, useEffect } from "react";
import { useLoaderData, useNavigate } from "react-router-dom";
import SwiperComponent from "./SwiperComponent/SwiperComponent";
import { ShoppingCart, Star, Leaf, AlertTriangle } from "lucide-react";

const renderStars = (rating) =>
  "★".repeat(Math.round(rating)) + "☆".repeat(5 - Math.round(rating));

const Home = () => {
  const loaderData = useLoaderData();
  const [plantData, setPlantData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPlant, setSelectedPlant] = useState(null);
  const [addedPlantName, setAddedPlantName] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    if (loaderData) {
      setTimeout(() => {
        setPlantData(loaderData);
        setLoading(false);
      }, 1000);
    }
  }, [loaderData]);

  const handleAddToCart = (plant) => {
    setAddedPlantName(plant.plantName);
    setTimeout(() => setAddedPlantName(null), 3000);
  };

  const handleViewDetails = (plantId) => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedInUser) {
      alert("Please login to see details.🚀");
      navigate("/login");
    } else {
      navigate(`/DetalUi/${plantId}`);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen bg-green-50">
        <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-green-700 text-lg font-semibold">
          Loading Home...
        </p>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      {addedPlantName && (
        <div className="fixed top-5 right-5 z-50 p-4 bg-green-600 text-white rounded-lg shadow-2xl transition-opacity duration-300 animate-slideInRight">
          <p className="flex items-center font-semibold">
            <ShoppingCart className="w-5 h-5 mr-2" />"{addedPlantName}"
            Successfully added to cart!
          </p>
        </div>
      )}

      <div className="mb-16">
        <SwiperComponent />
      </div>

      <h2 className="text-5xl font-extrabold text-center text-gray-800 mb-12 mt-12">
        🪴 Our Indoor <span className="text-green-600">Plant Collection</span>
      </h2>

      {selectedPlant && (
        <div
          className="fixed inset-0 bg-black/75 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedPlant(null)}
        >
          <div
            className="bg-white rounded-3xl p-6 max-w-lg w-full shadow-2xl relative transform transition-all duration-300 scale-100"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 text-gray-600 hover:text-red-600 p-2 rounded-full bg-gray-100 transition-colors"
              onClick={() => setSelectedPlant(null)}
            >
              ✕
            </button>
            <img
              src={selectedPlant.image}
              alt={selectedPlant.plantName}
              className="w-full h-80 object-cover rounded-xl mb-4 shadow-lg"
            />
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              {selectedPlant.plantName}
            </h2>
            <p className="text-gray-700 mb-2 italic">
              {selectedPlant.description}
            </p>
            <p className="font-extrabold text-green-700 text-2xl mt-4">
              ${selectedPlant.price?.toFixed(2) ?? "N/A"}
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8">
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
            plantId,
          } = plantItem;

          const isLowStock = availableStock < 5;
          const stockClass = isLowStock
            ? "border-red-400 hover:ring-red-200"
            : "border-gray-200 hover:ring-green-200";

          return (
            <div
              key={index}
              className={`bg-white rounded-3xl overflow-hidden shadow-xl transition-all duration-300 hover:scale-[1.03] border-4 ${stockClass} hover:ring-8`}
            >
              <div
                className="relative h-64 overflow-hidden cursor-pointer"
                onClick={() => setSelectedPlant(plantItem)}
              >
                <img
                  src={image}
                  alt={plantName}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "https://placehold.co/400x400/86efac/333333?text=Image+Not+Found";
                  }}
                />

                <span className="absolute top-3 left-3 bg-gray-900 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg uppercase tracking-wider">
                  {category}
                </span>
                {isLowStock && (
                  <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg flex items-center">
                    <AlertTriangle className="w-3 h-3 mr-1" /> Low Stock!
                  </span>
                )}
              </div>

              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h2 className="text-2xl font-extrabold text-gray-900 leading-tight">
                    {plantName}
                  </h2>
                  <p className="text-3xl font-black text-green-700 ml-4">
                    ${price ? price.toFixed(2) : "N/A"}
                  </p>
                </div>

                <div className="flex items-center mb-4 text-sm">
                  <span className="text-yellow-500 text-lg mr-2">
                    {renderStars(rating)}
                  </span>
                  <span className="font-semibold text-gray-700">
                    {rating} ({availableStock} in Stock)
                  </span>
                </div>

                <p className="text-sm text-gray-600 mb-5 line-clamp-3 min-h-[48px]">
                  {description}
                </p>

                <div className="flex justify-between text-xs text-gray-500 border-t pt-3 mt-3">
                  <span className="flex items-center font-medium">
                    <Leaf className="w-4 h-4 mr-1 text-green-500" /> Care:{" "}
                    {careLevel}
                  </span>
                  <span className="flex items-center font-medium">
                    Provider: {providerName}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-between mt-5">
                  <button
                    onClick={() => handleAddToCart(plantItem)}
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-xl transition-colors duration-200 shadow-md shadow-green-600/50"
                  >
                    <ShoppingCart className="w-5 h-5 inline mr-2" /> Add to Cart
                  </button>

                  <button
                    onClick={() => handleViewDetails(plantId)}
                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-4 rounded-xl shadow-md"
                  >
                    View Details
                  </button>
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
