import React, { useEffect, useState } from "react";

const SignatureDishes = () => {
  const [dishes, setDishes] = useState([]);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/v1/signature-dishes`)
      .then((res) => res.json())
      .then((resData) => setDishes(resData.data))
      .catch((err) => console.log("Error:", err));
  }, []);

  return (
    <section className="py-16 ">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-10">Signature Dishes</h2>

        <div className="grid md:grid-cols-4 gap-8">
          {dishes.length === 0 ? (
            <p className="text-center col-span-3">No dishes added yet.</p>
          ) : (
            dishes.map((dish) => (
              <div key={dish.id} className="glass-card  shadow-lg rounded-lg overflow-hidden">
                <img
                  src={
                    dish.image_url
                      ? `${import.meta.env.VITE_API_URL}${dish.image_url}` // remove extra slash
                      : "/images/default-dish.jpg"
                  }
                  alt={dish.name || "Dish"}
                  className="w-full h-56 object-cover glass-card "
                />
                <div className="p-4">
                  <h3 className="text-xl font-semibold text-gray-500">{dish.name || "No name"}</h3>
                  <p className="text-gray-600 mt-2">{dish.description || "No description"}</p>
                  <p className="text-gray-800 font-bold mt-2">AFG {dish.price || 0}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default SignatureDishes;
