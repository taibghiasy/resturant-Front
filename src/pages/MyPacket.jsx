import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import { downloadBillPDF } from "./downloadBillPDF";
const MyPacket = () => {
  const [packet, setPacket] = useState([]);
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    district: "",
    address: "",
    delivery_date: "",
    delivery_time: "",
  });
  const navigate = useNavigate();

  useEffect(() => {
    const storedPacket = JSON.parse(localStorage.getItem("packet")) || [];
    console.log("Packet items:", storedPacket);
    setPacket(storedPacket);
  }, []);

  const handleQuantityChange = (menu_id, qty) => {
    const updated = packet.map((item) =>
      item.menu_id === menu_id ? { ...item, quantity: qty } : item
    );
    setPacket(updated);
    localStorage.setItem("packet", JSON.stringify(updated));
  };

  const handleRemove = (menu_id) => {
    const updated = packet.filter((item) => item.menu_id !== menu_id);
    setPacket(updated);
    localStorage.setItem("packet", JSON.stringify(updated));
  };

  const handleChange = (e) => {
    setCustomer({ ...customer, [e.target.name]: e.target.value });
  };

  const totalPrice = packet.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );


const handleOrder = async () => {
  if (!window.confirm("Are you sure you want to place this order?")) return;

  try {
    const response = await axios.post("http://127.0.0.1:8000/api/orders", {
      customer_name: customer.name,
      customer_phone: customer.phone,
      address: customer.address,
      district: customer.district,
      delivery_date: customer.delivery_date,
      delivery_time: customer.delivery_time,
      total_price: totalPrice,
      items: packet.map((i) => ({
        menu_id: i.menu_id,
        quantity: i.quantity,
        price: i.price,
        name: i.name,
      })),
    });

    const savedOrder = response.data.order;

    // Download PDF automatically
    downloadBillPDF(savedOrder);

    localStorage.removeItem("packet");

    alert("Your order has been placed! You can find your bill in your Downloads folder.");

    // Redirect to home page
    navigate("/");

  } catch (err) {
    console.error(err);
    alert("Failed to place order. Please try again.");
  }
};


  return (
    <div className="min-h-screen text-white pl-[250px] p-8 relative font-inter">
      {/* Background Image + Gradient */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed z-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(10,10,10,0.8), rgba(10,10,10,0.8)),
            url('https://images.pexels.com/photos/262959/pexels-photo-262959.jpeg')
          `,
        }}
      ></div>

      {/* Page Content */}
      <div className="relative z-10 max-w-7xl mx-auto">
        <h1 className="text-4xl font-extrabold text-green-400 text-center mb-12">
          My Packet
        </h1>

        {packet.length === 0 ? (
          <p className="text-center text-gray-400 text-xl">
            Your packet is empty. Go add some delicious food!
          </p>
        ) : (
          <div className="flex flex-col md:flex-row gap-8">
            {/* Left Side - Packet Items */}
            <div className="flex-1 space-y-6 max-h-[80vh] overflow-y-auto pr-4">
              {packet.map((item) => (
                <div
                  key={item.menu_id}
                  className="flex items-center gap-6 bg-black/50 p-5 rounded-xl shadow-lg border border-green-400 hover:scale-[1.02] transition-all relative"
                >
                  {/* Image */}
<div className="w-28 h-28 rounded-full overflow-hidden border-4 border-green-400 shadow-xl ">
  <img
    src={item.image_url} // make sure this URL exists!
    alt={item.name}
    className="block w-full h-full object-cover"
  />
</div>


                  {/* Text & Quantity */}
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold text-green-300">
                      {item.name}
                    </h3>
                    <p className="text-white mt-1">
                      Price:AFG {item.price} x{" "}
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) =>
                          handleQuantityChange(item.menu_id, Number(e.target.value))
                        }
                        className="w-15 p-1  border-2 border-green-600 rounded-2xl text-white"
                      />{" "}
                      = AFG {(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => handleRemove(item.menu_id)}
                    className="bg-red-600 hover:bg-red-700 px-4 py-1 rounded text-white"
                  >
                    Remove
                  </button>
                </div>
              ))}

              <p className="text-right text-2xl font-bold text-green-400">
                Total: AFG {totalPrice.toFixed(2)}
              </p>
            </div>

            {/* Right Side - Customer Info Form */}
            <div className="w-full md:w-1/2  sticky top-8">
              <div className="bg-black/40 p-6 rounded-xl shadow-lg border border-green-400">
                <h2 className="text-2xl font-bold text-green-300 mb-4">
                  Customer Info
                </h2>
                <div className="grid grid-cols-1 gap-4">
                  {/* Name */}
                  <div>
                    <label className="block text-white mb-1">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={customer.name}
                      onChange={handleChange}
                      placeholder="Full Name"
                      className="p-3 rounded w-full bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-400"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-white mb-1">Phone Number</label>
                    <input
                      type="text"
                      name="phone"
                      value={customer.phone}
                      onChange={handleChange}
                      placeholder="Phone Number"
                      className="p-3 rounded w-full bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-400"
                    />
                  </div>

                  {/* District */}
                  <div>
                    <label className="block text-white mb-1">District</label>
                    <input
                      type="text"
                      name="district"
                      value={customer.district}
                      onChange={handleChange}
                      placeholder="District"
                      className="p-3 rounded w-full bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-400"
                    />
                  </div>

                  {/* Address */}
                  <div>
                    <label className="block text-white mb-1">Address</label>
                    <input
                      type="text"
                      name="address"
                      value={customer.address}
                      onChange={handleChange}
                      placeholder="Address"
                      className="p-3 rounded w-full bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-400"
                    />
                  </div>

                  {/* Delivery Date */}
                  <div>
                    <label className="block text-white mb-1">Delivery Date</label>
                    <input
                      type="date"
                      name="delivery_date"
                      value={customer.delivery_date}
                      onChange={handleChange}
                      className="p-3 rounded w-full bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-400"
                    />
                  </div>

                  {/* Delivery Time */}
                  <div>
                    <label className="block text-white mb-1">Delivery Time</label>
                    <input
                      type="time"
                      name="delivery_time"
                      value={customer.delivery_time}
                      onChange={handleChange}
                      className="p-3 rounded w-full bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-400"
                    />
                  </div>

                  {/* Place Order Button */}
                  <div className="text-center mt-4">
                    <button
                      onClick={handleOrder}
                      className="bg-green-500 hover:bg-green-600 px-8 py-3 rounded text-black font-bold text-xl w-full"
                    >
                      Place Order
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyPacket;
