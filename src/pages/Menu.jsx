import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Skeleton from "../components/Skeleton";

const Menu = () => {
  const [menus, setMenus] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [quantities, setQuantities] = useState({});
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/api/v1/menus`)
      .then((res) => setMenus(res.data.data || []))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const categories = ["All"];
  menus.forEach((menu) => {
    menu.categories?.forEach((cat) => {
      if (!categories.includes(cat.name)) categories.push(cat.name);
    });
  });

  const filteredMenus =
    activeCategory === "All"
      ? menus
      : menus.filter((menu) =>
          menu.categories?.some((cat) => cat.name === activeCategory)
        );

  const addToPacket = (menu) => {
    const packet = JSON.parse(localStorage.getItem("packet")) || [];
    const quantity = quantities[menu.id] || 1;
    const existing = packet.find((p) => p.menu_id === menu.id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      packet.push({
        menu_id: menu.id,
        name: menu.name,
        price: menu.price,
        quantity: quantity,
        image_url: menu.image_url,
      });
    }
    localStorage.setItem("packet", JSON.stringify(packet));
    alert(`${menu.name} added to your packet!`);
  };

  const skeletonCount = 4;

  return (
    <div className="min-h-screen text-white pl-[250px] p-8 relative font-inter">
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed z-0"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg')`,
        }}
      ></div>

      <div className="relative z-10">
        <h1 className="text-4xl font-extrabold text-yellow-400 text-center mb-12">
          Our Menu
        </h1>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-4 justify-center mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                activeCategory === cat
                  ? "bg-yellow-400 text-black shadow-lg"
                  : "bg-black/40 text-yellow-400 hover:bg-yellow-500/60"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {loading
            ? Array.from({ length: skeletonCount }).map((_, i) => (
                <div
                  key={i}
                  className="flex items-center gap-6 bg-black/40 p-5 rounded-xl shadow-lg animate-pulse"
                >
                  <Skeleton width="112px" height="112px" className="rounded-full" />
                  <div className="flex-1 space-y-2">
                    <Skeleton width="60%" height="24px" />
                    <Skeleton width="80%" height="16px" />
                    <Skeleton width="50%" height="32px" />
                  </div>
                </div>
              ))
            : filteredMenus.map((menu) => (
                <div
                  key={menu.id}
                  className="flex items-center gap-6 bg-black/40 p-5 rounded-xl shadow-lg hover:scale-[1.02] transition-all"
                >
                  <img
                    src={menu.image_url}
                    alt={menu.name}
                    className="w-28 h-28 rounded-full object-cover border-4 border-yellow-400 shadow-xl"
                    loading="lazy"
                  />
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold text-yellow-300">{menu.name}</h3>
                    <p className="text-gray-300 mt-1">{menu.description}</p>
                    <div className="mt-3 flex items-center gap-2">
                      <input
                        type="number"
                        min="1"
                        value={quantities[menu.id] || 1}
                        onChange={(e) =>
                          setQuantities({ ...quantities, [menu.id]: Number(e.target.value) })
                        }
                        className="w-16 p-1 rounded text-black"
                      />
                      <button
                        onClick={() => addToPacket(menu)}
                        className="bg-yellow-400 text-black px-4 py-1 rounded hover:bg-yellow-500 transition"
                      >
                        Add to Packet
                      </button>
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-yellow-400 whitespace-nowrap mt-4 md:mt-0">
                    AFG {menu.price}
                  </p>
                </div>
              ))}
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => navigate("/order")}
            className="bg-green-500 hover:bg-green-600 px-6 py-2 rounded text-black font-bold"
          >
            Go to My Packet
          </button>
        </div>
      </div>
    </div>
  );
};

export default Menu;
