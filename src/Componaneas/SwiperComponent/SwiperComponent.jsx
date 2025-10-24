import React, { useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  Navigation,
  Pagination,
  EffectCoverflow,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";

const allPersonalitiesData = [
  {
    name: "Reinhold Messner",
    image:
      "https://c8.alamy.com/comp/M61D11/mountaineer-legend-reinhold-messner-on-5-july-1991-in-italy-usage-M61D11.jpg",
    location: "Italy",
    famousFor:
      "Mountaineer and conservationist advocating for mountain environment preservation.",
    tags: ["Mountaineer", "Conservationist"],
  },
  {
    name: "A. P. J. Abdul Kalam",
    image:
      "https://t3.ftcdn.net/jpg/02/76/30/92/360_F_276309268_K1jLwU02Qy0Dk3J8uL0dO2k825bI5X5d.jpg",
    location: "India",
    famousFor: "Aerospace Scientist and 11th President of India.",
    tags: ["Scientist", "President"],
  },
  {
    name: "Marie Curie",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Marie_Curie_%281867-1934%29_-_Nobel_Prize_in_Physics_1903.jpg/1200px-Marie_Curie_%281867-1934%29_-_Nobel_Prize_in_Physics_1903.jpg",
    location: "Poland/France",
    famousFor:
      "Pioneering research on radioactivity; first woman to win a Nobel Prize.",
    tags: ["Scientist", "Nobel Laureate"],
  },

  {
    name: "Wangari Maathai",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGs0PgXJgjSdTG1H-3dYKl2YsONgc-jz-HqA&s",
    location: "Kenya",
    famousFor:
      "Founder of the Green Belt Movement and Nobel Peace Prize winner for environmental and women's rights work.",
    tags: ["Activist", "Nobel Laureate"],
  },
  {
    name: "Jane Goodall",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3uUK7fL1RMtsQrmzx4XBezetkuXkzIDIdIA&s",
    location: "UK / Tanzania",
    famousFor:
      "Primatologist and founder of the Jane Goodall Institute; renowned for chimpanzee research and global environmental advocacy.",
    tags: ["Primatologist", "Activist"],
  },
  {
    name: "Al Gore",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9cmFvB-YTulfjFETsd2_xIYFt987Km_Yh0w&s",
    location: "USA",
    famousFor:
      "Former US Vice President, environmental activist, and creator of the climate documentary 'An Inconvenient Truth'.",
    tags: ["Politician", "Activist"],
  },
];

const SwiperComponent = () => {
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [isFavorite, setIsFavorite] = useState({});

  const handleMouseEnter = () => {
    if (swiperInstance && swiperInstance.autoplay.running) {
      swiperInstance.autoplay.stop();
    }
  };

  const handleMouseLeave = () => {
    if (swiperInstance && !swiperInstance.autoplay.running) {
      swiperInstance.autoplay.start();
    }
  };

  const toggleFavorite = (name) => {
    setIsFavorite((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  const dataToDisplay =
    allPersonalitiesData.length > 0
      ? allPersonalitiesData
      : [
          {
            name: "Loading...",
            image: "...",
            location: "",
            famousFor: "Please wait while data loads.",
            tags: ["Loading"],
          },
        ];

  return (
    <div className="py-12 bg-gray-50">
      <h2 className="text-4xl font-extrabold text-center mb-4 text-gray-800">
        Global Environmental <span className="text-green-600">Advocates</span>{" "}
        🌍
      </h2>
      <p className="text-center text-gray-500 mb-10 text-lg max-w-2xl mx-auto">
        Explore profiles of influential individuals advocating for a greener and
        sustainable future.
      </p>

      <Swiper
        modules={[Autoplay, Navigation, Pagination, EffectCoverflow]}
        slidesPerView={1}
        spaceBetween={20}
        effect={"coverflow"}
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 100,
          modifier: 2,
          slideShadows: true,
        }}
        breakpoints={{
          640: { slidesPerView: 2, spaceBetween: 20 },
          1024: { slidesPerView: 3, spaceBetween: 30 },
        }}
        grabCursor={true}
        loop={true}
        aria-label="Environmental Advocates Carousel"
        autoplay={{
          delay: 4000,
          disableOnInteraction: true,
        }}
        navigation={true}
        pagination={{ clickable: true }}
        onSwiper={setSwiperInstance}
        className="pb-12 px-6"
      >
        {dataToDisplay.map((person, index) => (
          <SwiperSlide
            key={index}
            className="group"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <div
              className="bg-white rounded-3xl shadow-2xl overflow-hidden transform transition-all duration-500 hover:scale-[1.03] cursor-pointer ring-4 ring-transparent hover:ring-green-500/50"
              role="article"
              aria-label={`${person.name}'s profile`}
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={person.image}
                  alt={person.name}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-[1.10] filter brightness-[80%] group-hover:brightness-100"
                  loading="lazy"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "https://placehold.co/400x400/CCCCCC/333333?text=Image+Missing";
                  }}
                />

                <div className="absolute inset-0 bg-black/40 transition-all duration-300 group-hover:bg-black/10"></div>

                {person.tags && (
                  <div className="absolute top-3 left-3 flex gap-2">
                    {person.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-green-600 text-white text-xs font-medium px-3 py-1 rounded-full shadow-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="absolute bottom-0 left-0 w-full p-4 transform translate-y-0 transition-transform duration-500 group-hover:-translate-y-1">
                  <h3 className="text-white text-2xl font-extrabold tracking-wide drop-shadow-xl leading-tight mb-1">
                    {person.name}
                  </h3>
                  <p className="text-lime-300 text-sm font-semibold opacity-90 drop-shadow-md flex items-center">
                    <i className="fas fa-map-marker-alt mr-1"></i>
                    {person.location}
                  </p>
                </div>

                <div className="absolute top-3 right-3 flex space-x-2">
                  <button
                    className={`p-2 rounded-full transition-colors duration-200 shadow-lg ${
                      isFavorite[person.name]
                        ? "bg-red-500 text-white"
                        : "bg-white/80 text-gray-700 hover:bg-white"
                    } opacity-0 group-hover:opacity-100 transform transition-transform duration-300 group-hover:scale-100 scale-90`}
                    aria-label={
                      isFavorite[person.name]
                        ? `Remove ${person.name} from favorites`
                        : `Add ${person.name} to favorites`
                    }
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(person.name);
                    }}
                  >
                    <i className={`fas fa-heart text-sm`}></i>
                  </button>

                  <a
                    href={`/details/${index}`}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-center shadow-lg transform transition-transform duration-300 group-hover:scale-100 scale-90"
                    aria-label={`View full profile of ${person.name}`}
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                  >
                    Read Story
                  </a>
                </div>
              </div>

              {/* সংক্ষিপ্ত বিবরণ */}
              <div className="p-4 bg-white">
                <p className="text-gray-600 text-sm leading-snug min-h-[40px]">
                  {person.famousFor.substring(0, 90) +
                    (person.famousFor.length > 90 ? "..." : "")}
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default SwiperComponent;
