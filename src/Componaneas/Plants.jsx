import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Plants = () => {
  const [plants, setPlants] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("/TreeData.json")
      .then((res) => res.json())
      .then((data) => setPlants(data))
      .catch((err) => console.error("Error loading plant data:", err));
  }, []);

  const handleViewDetails = (plantId) => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedInUser) {
      alert("❗ Please login to view details.");
      navigate("/login");
    } else {
      navigate(`/DetalUi/${plantId}`);
    }
  };

  // Safely filter plants
  const filteredPlants = plants.filter((plant) =>
    plant?.plantName?.toLowerCase().includes(searchTerm?.toLowerCase() || "")
  );

  return (
    <div className="bg-green-50 min-h-screen py-10 px-4">
      <h2 className="text-3xl font-bold text-center text-green-700 mb-8">
        🌿 Our Indoor Plants Collection
      </h2>

      <div className="flex justify-center items-center mb-8">
        <label className="label">
          <div className="shortcut">⌘k</div>
          <input
            type="text"
            className="search_bar"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search for something..."
          />
        </label>
      </div>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-w-6xl mx-auto">
        {filteredPlants.map((plant) => (
          <div
            key={plant.plantId}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
          >
            <img
              src={plant.image}
              alt={plant.plantName}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold text-green-800">
                {plant.plantName}
              </h3>
              <p className="text-sm text-gray-500 mb-2">{plant.category}</p>

              <div className="flex justify-between items-center mt-2">
                <span className="text-green-600 font-bold">
                  ${plant.price.toFixed(2)}
                </span>
                <span className="text-yellow-500 text-sm">
                  ⭐ {plant.rating}
                </span>
              </div>

              <button
                onClick={() => handleViewDetails(plant.plantId)}
                className="block w-full mt-4 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-all duration-200"
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Plants;
