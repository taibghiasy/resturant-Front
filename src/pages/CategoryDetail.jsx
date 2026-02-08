import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const CategoryDetail = () => {
  const { id } = useParams();
  const [category, setCategory] = useState(null);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/api/v1/categories/${id}`)
      .then((res) => setCategory(res.data.data)) // adjust according to API
      .catch((err) => console.error(err));
  }, [id]);

  if (!category) return <div className="text-center mt-20 text-white">Loading...</div>;

  return (
    <div className="min-h-screen text-white pl-[250px] p-8 relative font-inter">
      {/* Background Image + Gradient */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed z-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.6)),
            url('https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1950&q=80')
          `,
        }}
      ></div>

      {/* Page Content */}
      <div className="relative z-10">
        {/* Category Header */}
        <h1 className="text-4xl font-extrabold text-yellow-400 mb-4 text-center drop-shadow-lg">
          {category.name}
        </h1>
        <p className="text-gray-300 mb-12 text-center">{category.description}</p>

        {/* Menus Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {category.menus.length === 0 ? (
            <p className="text-center text-gray-400 col-span-full">
              No menu items available for this category.
            </p>
          ) : (
            category.menus.map((menu) => (
              <div
                key={menu.id}
                className="flex items-center gap-6 bg-black/40 p-5 rounded-xl shadow-lg border border-yellow-500 hover:scale-[1.02] transition-all"
              >
                {/* Image */}
                <img
                  src={menu.image_url}
                  alt={menu.name}
                  className="w-28 h-28 rounded-full object-cover border-4 border-yellow-400 shadow-xl"
                />

                {/* Text */}
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-yellow-300">{menu.name}</h3>
                  <p className="text-gray-300 mt-1">{menu.description}</p>
                </div>

                {/* Price */}
                <p className="text-2xl font-bold text-yellow-400 whitespace-nowrap">
                  ${menu.price}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoryDetail;
