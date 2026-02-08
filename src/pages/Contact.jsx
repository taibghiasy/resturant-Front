import React from "react";

const Contact = () => {
  return (
    <div className="min-h-screen pl-[250px] relative text-white font-inter p-8">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed z-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.6)),
            url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1950&q=80')
          `,
        }}
      ></div>

      <div className="relative z-10 max-w-lg mx-auto text-center">
        <h1 className="text-4xl font-extrabold text-yellow-400 mb-12 drop-shadow-lg">
          Contact Us
        </h1>

        <div className="bg-black/40 backdrop-blur-md p-8 rounded-3xl shadow-2xl border border-yellow-500 space-y-6 hover:scale-[1.02] transition-transform">
          <p className="text-gray-200 text-lg">
            <span className="font-semibold text-yellow-400">Phone:</span> +93 700 123 456
          </p>
          <p className="text-gray-200 text-lg">
            <span className="font-semibold text-yellow-400">Email:</span> info@restaurant.com
          </p>
          <p className="text-gray-200 text-lg">
            <span className="font-semibold text-yellow-400">Address:</span> Kabul, Afghanistan
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
