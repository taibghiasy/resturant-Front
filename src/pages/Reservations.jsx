import React, { useState, useEffect } from "react";
import axios from "axios";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const Reservations = () => {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    tel_number: "",
    email: "",
    table_id: "",
    res_date: null,
    res_start_time: "",
    res_end_time: "",
    guest_number: "",
  });

  const [tables, setTables] = useState([]);
  const [successMessage, setSuccessMessage] = useState("");

  // Fetch available tables whenever date/time changes
  useEffect(() => {
    if (!formData.res_date || !formData.res_start_time || !formData.res_end_time) return;

    const dateStr =
      formData.res_date.getFullYear() +
      "-" +
      String(formData.res_date.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(formData.res_date.getDate()).padStart(2, "0");

    const addSeconds = (t) => (t && t.length === 5 ? t + ":00" : t);

    axios
      .get(
        `${import.meta.env.VITE_API_URL}/api/v1/tables?res_date=${dateStr}&res_start_time=${addSeconds(
          formData.res_start_time
        )}&res_end_time=${addSeconds(formData.res_end_time)}`
      )
      .then((res) => setTables(res.data.data || []))
      .catch((err) => console.error(err));
  }, [formData.res_date, formData.res_start_time, formData.res_end_time]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleDateChange = (date) => setFormData({ ...formData, res_date: date });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.res_date) return;

    const dateStr =
      formData.res_date.getFullYear() +
      "-" +
      String(formData.res_date.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(formData.res_date.getDate()).padStart(2, "0");

    const dataToSend = {
      ...formData,
      res_date: dateStr,
      res_start_time: formData.res_start_time,
      res_end_time: formData.res_end_time,
    };

    axios
      .post("http://127.0.0.1:8000/api/v1/reservations", dataToSend)
      .then(() => {
        setSuccessMessage("Reservation successful! Your booking is confirmed.");
        setFormData({
          first_name: "",
          last_name: "",
          tel_number: "",
          email: "",
          table_id: "",
          res_date: null,
          res_start_time: "",
          res_end_time: "",
          guest_number: "",
        });
        setTables([]);
      })
      .catch((err) => {
        console.error(err.response || err);
        alert(err.response?.data?.message || "Something went wrong. Please try again.");
      });
  };

  return (
    <div className="min-h-screen pl-[250px] relative text-white font-inter p-8">
      {/* Restaurant-themed Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed z-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.6)),
            url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1950&q=80')
          `,
        }}
      ></div>

      <div className="relative z-10 max-w-xl mx-auto">
        <h1 className="text-4xl font-extrabold text-yellow-400 mb-8 text-center drop-shadow-lg">
          Reserve a Table
        </h1>

        {successMessage && (
          <div className="bg-green-600 text-white p-4 rounded mb-6 text-center animate-pulse shadow-lg">
            {successMessage}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="bg-black/40 backdrop-blur-md p-8 rounded-3xl shadow-2xl border border-yellow-500 space-y-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="first_name"
              placeholder="First Name"
              value={formData.first_name}
              onChange={handleChange}
              required
              className="p-3 rounded-2xl border border-yellow-400 bg-black/30 text-white focus:ring-2 focus:ring-yellow-400 transition duration-300"
            />
            <input
              type="text"
              name="last_name"
              placeholder="Last Name"
              value={formData.last_name}
              onChange={handleChange}
              required
              className="p-3 rounded-2xl border border-yellow-400 bg-black/30 text-white focus:ring-2 focus:ring-yellow-400 transition duration-300"
            />
            <input
              type="tel"
              name="tel_number"
              placeholder="Phone Number"
              value={formData.tel_number}
              onChange={handleChange}
              required
              className="p-3 rounded-2xl border border-yellow-400 bg-black/30 text-white focus:ring-2 focus:ring-yellow-400 transition duration-300"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="p-3 rounded-2xl border border-yellow-400 bg-black/30 text-white focus:ring-2 focus:ring-yellow-400 transition duration-300"
            />
          </div>

          <DatePicker
            selected={formData.res_date}
            onChange={handleDateChange}
            dateFormat="yyyy-MM-dd"
            placeholderText="Select Reservation Date"
            className="w-full p-3 rounded-2xl border border-yellow-400 bg-black/30 text-white focus:ring-2 focus:ring-yellow-400 transition duration-300"
            minDate={new Date()}
            required
          />

          <div className="grid grid-cols-2 gap-4">
            <input
              type="time"
              name="res_start_time"
              value={formData.res_start_time}
              onChange={handleChange}
              required
              className="p-3 rounded-2xl border border-yellow-400 bg-black/30 text-white focus:ring-2 focus:ring-yellow-400 transition duration-300"
            />
            <input
              type="time"
              name="res_end_time"
              value={formData.res_end_time}
              onChange={handleChange}
              required
              className="p-3 rounded-2xl border border-yellow-400 bg-black/30 text-white focus:ring-2 focus:ring-yellow-400 transition duration-300"
            />
          </div>

          <select
            name="table_id"
            value={formData.table_id}
            onChange={handleChange}
            required
            className="w-full p-3 rounded-2xl border border-yellow-400 bg-black/30 text-white focus:ring-2 focus:ring-yellow-400 transition duration-300"
          >
            <option value="">Select Table</option>
            {tables.length > 0 ? (
              tables.map((table) => (
                <option key={table.id} value={table.id}>
                  {table.name} ({table.guest_number} guests)
                </option>
              ))
            ) : (
              <option value="" disabled>
                No tables available
              </option>
            )}
          </select>

          <input
            type="number"
            name="guest_number"
            placeholder="Number of Guests"
            value={formData.guest_number}
            onChange={handleChange}
            required
            className="w-full p-3 rounded-2xl border border-yellow-400 bg-black/30 text-white focus:ring-2 focus:ring-yellow-400 transition duration-300"
          />

          <button
            type="submit"
            className="w-full bg-yellow-400 text-black font-bold p-3 rounded-2xl hover:bg-yellow-500 transition-transform hover:scale-105 shadow-lg"
          >
            Reserve Table
          </button>
        </form>
      </div>
    </div>
  );
};

export default Reservations;
