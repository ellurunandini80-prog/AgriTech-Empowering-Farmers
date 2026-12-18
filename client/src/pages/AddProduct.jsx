
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../services/api";

function AddProduct() {
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    category: "",
    price: "",
    quantity: "",
    unit: "kg",
    location: "",
    description: "",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setProduct((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5 MB.");
      event.target.value = "";
      return;
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
    toast.success("Image selected successfully!");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Validate required fields
    if (
      !product.name.trim() ||
      !product.category ||
      !product.price ||
      !product.quantity ||
      !product.location.trim()
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }

    // Validate price and quantity
    if (
      !Number.isFinite(Number(product.price)) ||
      !Number.isFinite(Number(product.quantity)) ||
      Number(product.price) <= 0 ||
      Number(product.quantity) <= 0
    ) {
      toast.error("Price and quantity must be greater than zero.");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      Object.entries(product).forEach(([key, value]) => {
        formData.append(key, value);
      });

      if (image) {
        formData.append("image", image);
      }

      const response = await api.post("/products", formData);

      if (response.data.success) {
        toast.success("Product added successfully!");

        setTimeout(() => {
          navigate("/products");
        }, 800);
      } else {
        toast.error(
          response.data.message || "Unable to add product."
        );
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          err.message ||
          "Failed to add product. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F0E5] text-[#183D2B]">
      <header className="border-b border-[#183D2B]/10 bg-white/70">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link to="/" className="text-2xl font-bold">
            AgriTech<span className="text-[#C8754D]">.</span>
          </Link>

          <Link
            to="/dashboard"
            className="text-sm font-semibold hover:text-[#C8754D]"
          >
            ← Back to Dashboard
          </Link>
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-14">
        <div className="mb-10">
          <p className="text-xs font-bold tracking-[0.25em] text-[#C8754D]">
            FARMER MARKETPLACE
          </p>

          <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">
            Add a new product
            <span className="text-[#C8754D]">.</span>
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#647A55]">
            Showcase your harvest, share product details and connect with
            customers looking for fresh farm produce.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-3xl border border-[#183D2B]/10 bg-white p-6 shadow-sm sm:p-10"
        >
          {/* Product Image */}
          <div className="mb-10">
            <h2 className="text-xl font-semibold">
              Product photograph
            </h2>

            <p className="mt-2 text-sm text-[#647A55]">
              Upload a clear photograph of your farm product.
            </p>

            <label className="mt-5 flex min-h-56 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-[#183D2B]/20 bg-[#F5F0E5] transition hover:border-[#C8754D]">
              {preview ? (
                <img
                  src={preview}
                  alt="Product preview"
                  className="h-64 w-full object-contain"
                />
              ) : (
                <>
                  <span className="text-5xl">📷</span>

                  <span className="mt-4 text-sm font-semibold">
                    Click to upload product image
                  </span>

                  <span className="mt-2 text-xs text-[#647A55]">
                    PNG, JPG or WEBP (Max 5 MB)
                  </span>
                </>
              )}

              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>
          </div>

          {/* Product Information */}
          <div className="border-t border-[#183D2B]/10 pt-8">
            <h2 className="text-xl font-semibold">
              Product information
            </h2>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold">
                  Product name *
                </label>

                <input
                  type="text"
                  name="name"
                  value={product.name}
                  onChange={handleChange}
                  placeholder="Example: Fresh Red Tomatoes"
                  required
                  className="w-full rounded-xl border border-[#183D2B]/20 bg-[#F5F0E5] px-4 py-3 outline-none focus:border-[#C8754D]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Product category *
                </label>

                <select
                  name="category"
                  value={product.category}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-[#183D2B]/20 bg-[#F5F0E5] px-4 py-3 outline-none focus:border-[#C8754D]"
                >
                  <option value="">Select category</option>
                  <option value="Vegetables">Vegetables</option>
                  <option value="Fruits">Fruits</option>
                  <option value="Grains">Grains & Cereals</option>
                  <option value="Pulses">Pulses</option>
                  <option value="Dairy">Dairy Products</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Location *
                </label>

                <input
                  type="text"
                  name="location"
                  value={product.location}
                  onChange={handleChange}
                  placeholder="Village, District"
                  required
                  className="w-full rounded-xl border border-[#183D2B]/20 bg-[#F5F0E5] px-4 py-3 outline-none focus:border-[#C8754D]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Price (₹) *
                </label>

                <input
                  type="number"
                  name="price"
                  value={product.price}
                  onChange={handleChange}
                  placeholder="Enter price"
                  min="0.01"
                  step="0.01"
                  required
                  className="w-full rounded-xl border border-[#183D2B]/20 bg-[#F5F0E5] px-4 py-3 outline-none focus:border-[#C8754D]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Available quantity *
                </label>

                <div className="flex gap-2">
                  <input
                    type="number"
                    name="quantity"
                    value={product.quantity}
                    onChange={handleChange}
                    placeholder="Enter quantity"
                    min="0.01"
                    step="0.01"
                    required
                    className="min-w-0 flex-1 rounded-xl border border-[#183D2B]/20 bg-[#F5F0E5] px-4 py-3 outline-none focus:border-[#C8754D]"
                  />

                  <select
                    name="unit"
                    value={product.unit}
                    onChange={handleChange}
                    className="rounded-xl border border-[#183D2B]/20 bg-[#F5F0E5] px-3 py-3 outline-none"
                  >
                    <option value="kg">kg</option>
                    <option value="quintal">Quintal</option>
                    <option value="tonne">Tonne</option>
                    <option value="piece">Piece</option>
                    <option value="litre">Litre</option>
                  </select>
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold">
                  Product description
                </label>

                <textarea
                  name="description"
                  value={product.description}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Describe your product, freshness, harvesting details and other important information..."
                  className="w-full resize-y rounded-xl border border-[#183D2B]/20 bg-[#F5F0E5] px-4 py-3 outline-none focus:border-[#C8754D]"
                />
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap justify-end gap-4 border-t border-[#183D2B]/10 pt-7">
            <Link
              to="/dashboard"
              className="rounded-full border border-[#183D2B]/20 px-7 py-3 text-sm font-semibold transition hover:bg-[#F5F0E5]"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={loading}
              className="rounded-full bg-[#183D2B] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[#C8754D] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Adding product..." : "Add product ↗"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

export default AddProduct;
