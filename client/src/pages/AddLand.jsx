
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import api from "../services/api";

function AddLand() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    title: "",
    location: "",
    acres: "",
    soil: "",
    water: "",
    price: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (user?.role !== "landowner") {
      toast.error("Only registered landowners can list agricultural land.");
      return;
    }

    if (
      !formData.title.trim() ||
      !formData.location.trim() ||
      !formData.acres ||
      !formData.soil ||
      !formData.water ||
      formData.price === ""
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }

    if (
      !Number.isFinite(Number(formData.acres)) ||
      !Number.isFinite(Number(formData.price)) ||
      Number(formData.acres) <= 0 ||
      Number(formData.price) < 0
    ) {
      toast.error("Please enter valid land area and rental price.");
      return;
    }

    try {
      setLoading(true);

      await api.post("/land", {
        ...formData,
        acres: Number(formData.acres),
        price: Number(formData.price),
      });

      toast.success("Your land has been listed successfully!");

      setTimeout(() => {
        navigate("/land");
      }, 800);
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Unable to list your land. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#183D2B]/20 bg-[#F5F0E5] px-4 py-3 text-sm outline-none focus:border-[#C8754D]";

  return (
    <div className="min-h-screen bg-[#F5F0E5] text-[#183D2B]">
      <header className="border-b border-[#183D2B]/10 px-6 py-5">
        <nav className="mx-auto flex max-w-5xl items-center justify-between">
          <Link to="/" className="text-2xl font-bold">
            AgriTech<span className="text-[#C8754D]">.</span>
          </Link>

          <Link
            to="/land"
            className="text-sm font-semibold hover:text-[#C8754D]"
          >
            Back to Land Listings
          </Link>
        </nav>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-12">
        <div className="mb-8">
          <p className="text-xs font-bold tracking-[0.25em] text-[#C8754D]">
            LAND CONNECT
          </p>

          <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">
            List your agricultural land.
          </h1>

          <p className="mt-3 text-sm leading-7 text-[#647A55]">
            Share your property details and connect with people looking for
            agricultural land.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-6 rounded-2xl border border-[#183D2B]/10 bg-white p-6 shadow-sm sm:p-9"
        >
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Land title
            </label>

            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Example: Fertile Agricultural Farmland"
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Location
            </label>

            <input
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Village, District, Andhra Pradesh"
              className={inputClass}
              required
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Land area (acres)
              </label>

              <input
                type="number"
                name="acres"
                min="0.1"
                step="0.1"
                value={formData.acres}
                onChange={handleChange}
                placeholder="Example: 5"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Monthly rent (₹)
              </label>

              <input
                type="number"
                name="price"
                min="0"
                step="0.01"
                value={formData.price}
                onChange={handleChange}
                placeholder="Example: 12000"
                className={inputClass}
                required
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Soil type
            </label>

            <select
              name="soil"
              value={formData.soil}
              onChange={handleChange}
              className={inputClass}
              required
            >
              <option value="">Select soil type</option>
              <option value="Red Soil">Red Soil</option>
              <option value="Black Soil">Black Soil</option>
              <option value="Alluvial Soil">Alluvial Soil</option>
              <option value="Sandy Soil">Sandy Soil</option>
              <option value="Clay Soil">Clay Soil</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Water facility
            </label>

            <select
              name="water"
              value={formData.water}
              onChange={handleChange}
              className={inputClass}
              required
            >
              <option value="">Select water facility</option>
              <option value="Borewell Available">Borewell Available</option>
              <option value="Canal Water">Canal Water</option>
              <option value="Well Water">Well Water</option>
              <option value="Rainwater Dependent">
                Rainwater Dependent
              </option>
              <option value="No Water Facility">
                No Water Facility
              </option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Description
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              placeholder="Describe your land, cultivation possibilities and facilities..."
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#183D2B] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#C8754D] disabled:opacity-60"
          >
            {loading ? "Submitting..." : "Publish Land Listing ↗"}
          </button>
        </form>
      </main>
    </div>
  );
}

export default AddLand;
