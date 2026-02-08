import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaHome, FaUtensils, FaThLarge, FaRegCalendarAlt, FaEnvelope, FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const menuItems = [
    { name: "Home", icon: <FaHome />, path: "/" },
    { name: "Menu", icon: <FaUtensils />, path: "/menu" },
    { name: "Categories", icon: <FaThLarge />, path: "/categories" },
    { name: "Reservations", icon: <FaRegCalendarAlt />, path: "/reservations" },
    { name: "Contact", icon: <FaEnvelope />, path: "/contact" },
    { name: "Order", icon: <FaEnvelope />, path: "/order" },
    

  ];

  return (
    <div className="fixed top-0 right-0 h-full z-50"> 
 <img 
    src="/images/9.png"  // or a URL like "https://source.unsplash.com/600x400/?salmon,food"
    alt="Logo" 
    className="w-42 h-32 object-cover mx-auto my-4 rounded-full" 
  />
    <div className={`fixed top-0 left-0 h-full z-50 transition-all duration-300 ${open ? 'w-60' : 'w-20'}`}>
     <div className="flex flex-col h-full bg-black/70 backdrop-blur-lg border-r border-yellow-400 shadow-lg">
  {/* Logo and toggle */}
 


        <div className="flex items-center justify-between p-4 border-b border-yellow-400">
          <div className={`text-yellow-400 font-bold text-lg ${open ? 'block' : 'hidden'}`}>
            My Restaurant
          </div>
          <button onClick={() => setOpen(!open)} className="text-yellow-400 text-xl">
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Menu items */}
        <ul className="flex flex-col mt-4 space-y-2">
          {menuItems.map((item, idx) => (
            <li key={idx}>
              <Link
                to={item.path}
                className={`flex items-center gap-4 text-gray-100 hover:text-yellow-400 p-3 transition-colors duration-300`}
              >
                <span className="text-xl">{item.icon}</span>
                <span className={`${open ? 'block' : 'hidden'} font-semibold`}>{item.name}</span>
              </Link>
              
            </li>
          ))}
        </ul>
      </div>
    </div>
    </div>
  );
};

export default Navbar;
