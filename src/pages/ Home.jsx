import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import SignatureDishes from "../components/SignatureDishes";
import Skeleton from "../components/Skeleton";
import { motion } from "framer-motion";

const Home = () => {
  const navigate = useNavigate();
  const handleBookNow = () => navigate("/reservations");

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/api/v1/categories`)
      .then((res) => setCategories(res.data.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const skeletonCount = 6;

  // Framer Motion variants
  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: (i = 1) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.5 },
    }),
  };

  return (
    <div className="relative w-full min-h-screen text-white font-inter overflow-x-hidden">
      {/* Hero Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed z-0"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0), rgba(0,0,0,0.7)), url('images/10.jpg')`,
        }}
      />
      <div className="absolute inset-0 bg-black/60 z-0"></div>

      <div className="relative z-10 flex flex-col items-center justify-start min-h-screen p-8 space-y-20">
        {/* Hero Section */}
        <motion.section
          className="flex flex-col items-center justify-center text-center mt-20 md:mt-32 space-y-4"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          <motion.h1
            className="text-5xl md:text-6xl font-extrabold text-yellow-400 drop-shadow-lg"
            variants={fadeUp}
            custom={0.1}
          >
            Blue Sky Restaurant 
          </motion.h1>
          <motion.h1
            className="text-5xl md:text-6xl font-extrabold text-yellow-600 drop-shadow-lg"
            variants={fadeUp}
            custom={0.1}
          >
            Welcome to Our Restaurant
          </motion.h1>
          <motion.p
            className="text-gray-200 text-lg md:text-xl drop-shadow-md max-w-2xl"
            variants={fadeUp}
            custom={0.2}
          >
            Discover the best culinary experience with our luxurious dishes and cozy atmosphere.
          </motion.p>
        </motion.section>

        {/* Categories Section */}
        <section className="w-full max-w-6xl">
          <h2 className="text-4xl font-bold text-yellow-400 mb-8 text-center drop-shadow-lg">
            Explore Categories
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading
              ? Array.from({ length: skeletonCount }).map((_, i) => (
                  <div
                    key={i}
                    className="glass-card p-4 flex flex-col items-center justify-start animate-pulse"
                  >
                    <Skeleton width="100%" height="180px" className="rounded-md mb-3" />
                    <Skeleton width="60%" height="24px" />
                    <Skeleton width="80%" height="16px" />
                  </div>
                ))
              : categories.map((category, index) => (
                  <motion.div
                    key={category.id}
                    className="glass-card hover:scale-105 transition-transform duration-300 cursor-pointer border border-yellow-400 shadow-lg"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index, duration: 0.4 }}
                  >
                    <img
                      src={category.image_url}
                      alt={category.name}
                      className="w-full h-48 object-cover rounded-md mb-3"
                      loading="lazy"
                    />
                    <h3 className="text-xl font-bold text-yellow-400 mb-1">{category.name}</h3>
                    <p className="text-gray-200">{category.description}</p>
                  </motion.div>
                ))}
          </div>
        </section>

        {/* About Section */}
        <motion.section
          className="w-full max-w-6xl bg-black/50 backdrop-blur-md p-8 rounded-xl flex flex-col md:flex-row items-center gap-6"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <img
            src="/images/4.jpg"
            alt="About us"
            className="w-full md:w-1/2 h-64 object-cover rounded-lg"
            loading="lazy"
          />
          <div className="md:w-1/2 text-center md:text-left space-y-4">
            <h2 className="text-3xl font-bold text-yellow-400">About Our Restaurant</h2>
            <p className="text-gray-200">
              Our restaurant combines elegance and taste, offering a premium dining experience.
              Enjoy carefully prepared dishes, fresh ingredients, and a cozy atmosphere that
              makes every meal special.
            </p>
          </div>
        </motion.section>

        {/* Signature Dishes */}
        <SignatureDishes loading={loading} />

        {/* Call-to-Action Section */}
        <motion.section
          className="w-full max-w-6xl bg-yellow-400/10 backdrop-blur-md p-8 rounded-xl text-center space-y-4"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-yellow-400 drop-shadow-lg">Reserve Your Table Now</h2>
          <p className="text-gray-200">
            Experience luxury dining with delicious food. Book your table online or contact us today.
          </p>
          <button
            onClick={handleBookNow}
            className="bg-yellow-400 text-black font-bold px-6 py-3 rounded-full hover:scale-105 hover:shadow-lg transition-transform"
          >
            Book Now
          </button>
        </motion.section>
      </div>
    </div>
  );
};

export default Home;
