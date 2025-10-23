import React, { useState } from "react";
import { useLoaderData, useNavigate } from "react-router-dom";
import Login from "../Componaneas/Swiper";
import { SwatchBook } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const renderStars = (rating) => "★".repeat(Math.round(rating));

const Home = () => {
  const plantData = useLoaderData();
  const [selectedPlant, setSelectedPlant] = useState(null);
  const [addedPlant, setAddedPlant] = useState(null);
  const navigate = useNavigate();

  const handleAddToCart = (plant) => {
    alert(`✅ "${plant.plantName}" Cards is adeedd!`);
    setAddedPlant(plant);
  };

  const handleViewDetails = (plantId) => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedInUser) {
      alert("!Please login to see details.");
      navigate("/login");
    } else {
      navigate(`/DetalUi/${plantId}`);
    }
  };
  const plantDataz = [
    {
      name: "Leonardo DiCaprio",
      image:
        "https://assets.vogue.com/photos/5891292a736d5f2410e36c7b/master/pass/leonardo-dicaprio-five-things.jpg",
      location: "USA",
    },
    {
      name: "Greta Thunberg",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdyMfpm68LIUDN0AWdA8fDBSfOCZ4FJYaRAg&s",
      location: "Sweden",
    },
    {
      name: "Shailene Woodley",
      image:
        "https://www.shutterstock.com/image-photo/environmental-engineers-inspect-water-qualitybring-260nw-2312861171.jpg",
      location: "USA",
    },
    {
      name: "Emma Watson",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOYuylY2PFq_44oF0CXC46GoVkaJfbVGjH_A&s",
      location: "UK",
    },
    {
      name: "Greta Thunberg",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdyMfpm68LIUDN0AWdA8fDBSfOCZ4FJYaRAg&s",
      location: "Sweden",
    },
    {
      name: "Shailene Woodley",
      image:
        "https://www.shutterstock.com/image-photo/environmental-engineers-inspect-water-qualitybring-260nw-2312861171.jpg",
      location: "USA",
    },
    {
      name: "Emma Watson",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOYuylY2PFq_44oF0CXC46GoVkaJfbVGjH_A&s",
      location: "UK",
    },
  ];

  return (
    <div className="p-6">
      <div>
        <Swiper
          // --- Mobile First Settings (Default) ---
          // On mobile, show 1.2 slides to hint at more content
          slidesPerView={1.2}
          spaceBetween={15} // Adjusted space for smaller screens
          // --- Responsive Breakpoints ---
          // Use 'breakpoints' object to define behavior at different screen sizes
          breakpoints={{
            // 768px and up (Tailwind's 'md' breakpoint)
            768: {
              slidesPerView: 3,
              spaceBetween: 30, // Increase space a bit for tablets
            },
            // 1024px and up (Tailwind's 'lg' breakpoint)
            1024: {
              slidesPerView: 5, // Original desktop view
              spaceBetween: 20,
            },
          }}
          grabCursor={true}
          aria-label="Plant Collection Carousel"
        >
          {plantDataz.map((plant, index) => (
            <SwiperSlide key={index} className="group">
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden transform transition-all duration-500 hover:scale-[1.03] cursor-pointer">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={plant.image}
                    alt={plant.name}
                    className="w-full h-full object-cover transition-all duration-500 group-hover:filter group-hover:grayscale-0 group-hover:saturate-150 filter grayscale-[10%]"
                  />

                  <div className="absolute inset-0 bg-black/20 transition-all duration-300 group-hover:bg-black/10"></div>
                  <div className="absolute bottom-0 left-0 w-full p-4 transform translate-y-0 transition-transform duration-500 group-hover:-translate-y-1">
                    <h3 className="text-white text-xl font-extrabold tracking-wide drop-shadow-lg leading-tight">
                      {plant.name}
                    </h3>
                    <p className="text-lime-200 text-sm font-medium opacity-90">
                      {plant.location}
                    </p>
                  </div>

                  <div className="absolute top-3 right-3 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    View
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div>
        <h2 className="text-6xl font-bold text-center text-green-700 mb-8 mt-20">
          🌿 Our Indoor Plants Collection
        </h2>
      </div>
      {/* Add to Cart মেসেজ */}
      {addedPlant && (
        <div className="bg-green-100 border border-green-400 text-green-800 p-4 rounded-xl mb-6 shadow-md">
          <h3 className="font-bold text-lg">
            {addedPlant.plantName} cards add
          </h3>
          <p className="text-sm text-gray-700">{addedPlant.description}</p>
        </div>
      )}

      {/* Image Modal */}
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

      {/* Plant Cards */}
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
            plantId,
          } = plantItem;

          return (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-2xl transition-transform duration-300 hover:scale-[1.02] max-w-sm mx-auto border border-gray-100"
            >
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
                  <button
                    onClick={() => handleAddToCart(plantItem)}
                    className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-full transition-colors duration-200 shadow-lg shadow-green-500/50"
                  >
                    Add to Cart
                  </button>

                  <button
                    onClick={() => handleViewDetails(plantId)}
                    className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-full shadow-lg"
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
