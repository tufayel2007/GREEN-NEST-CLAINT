import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

// প্ল্যান্টের ডাটা (তুমি এখান থেকে বা API থেকে আনতে পারো)
const plants = [
  {
    id: 1,
    plantName: "Snake Plant",
    image:
      "https://cdn.pixabay.com/photo/2017/08/30/00/44/sansevieria-2698283_1280.jpg",
  },
  {
    id: 2,
    plantName: "Monstera",
    image:
      "https://cdn.pixabay.com/photo/2020/05/16/08/25/monstera-5176572_1280.jpg",
  },
  {
    id: 3,
    plantName: "Fiddle Leaf Fig",
    image:
      "https://cdn.pixabay.com/photo/2020/05/16/08/25/plant-5176573_1280.jpg",
  },
  {
    id: 4,
    plantName: "Aloe Vera",
    image:
      "https://cdn.pixabay.com/photo/2017/02/16/23/10/aloe-vera-2076429_1280.jpg",
  },
];

const PlantSwiper = () => {
  return (
    <div className="max-w-4xl mx-auto py-10">
      <Swiper
        spaceBetween={20}
        slidesPerView={3}
        grabCursor={true}
        // responsive breakpoints
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {plants.map((plant) => (
          <SwiperSlide key={plant.id}>
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <img
                src={plant.image}
                alt={plant.plantName}
                className="w-full h-48 object-cover"
              />
              <h3 className="text-center text-lg font-semibold p-3">
                {plant.plantName}
              </h3>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default PlantSwiper;
