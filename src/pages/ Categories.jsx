import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Skeleton from "../components/Skeleton";

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/api/v1/categories`)
      .then((res) => setCategories(res.data.data || []))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const skeletonCount = 6;

  return (
    <div className="min-h-screen text-white pl-[250px] p-8 relative font-inter">
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed z-0"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1950&q=80')`,
        }}
      ></div>

      <div className="relative z-10">
        <h1 className="text-4xl font-extrabold text-yellow-400 mb-12 text-center drop-shadow-lg">
          Explore Categories
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading
            ? Array.from({ length: skeletonCount }).map((_, i) => (
                <div
                  key={i}
                  className="relative group bg-black/40 backdrop-blur-md rounded-xl overflow-hidden shadow-lg p-4 animate-pulse"
                >
                  <Skeleton width="100%" height="200px" className="rounded-t-xl mb-3" />
                  <Skeleton width="60%" height="24px" />
                  <Skeleton width="80%" height="16px" />
                </div>
              ))
            : categories.map((category) => (
                <Link
                  key={category.id}
                  to={`/categories/${category.id}`}
                  className="relative group bg-black/40 backdrop-blur-md rounded-xl overflow-hidden shadow-lg border border-yellow-400 hover:scale-105 transition-transform"
                >
                  <img
                    src={category.image_url}
                    alt={category.name}
                    className="w-full h-64 object-cover rounded-t-xl"
                    loading="lazy"
                  />
                  <div className="p-6">
                    <h2 className="text-2xl font-bold text-yellow-400 mb-2">{category.name}</h2>
                    <p className="text-gray-300">{category.description}</p>
                  </div>
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
                </Link>
              ))}
        </div>
      </div>
    </div>
  );
};

export default Categories;
