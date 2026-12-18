import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch farmer products
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/products/my-products");
      setProducts(response.data.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load your products. Please log in again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F0E5] text-[#183D2B]">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-5 md:px-12">
        <Link to="/" className="text-2xl font-bold">
          AgriTech<span className="text-[#C8754D]">.</span>
        </Link>

        <Link
          to="/dashboard"
          className="font-semibold hover:text-[#C8754D]"
        >
          ← Back to Dashboard
        </Link>
      </nav>

      <main className="mx-auto max-w-6xl px-6 py-12">
        {/* Page heading */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[0.25em] text-[#C8754D]">
              FARMER MARKETPLACE
            </p>

            <h1 className="mt-3 text-4xl font-bold">
              Manage your products.
            </h1>

            <p className="mt-3 text-[#647A55]">
              Keep your farm products and listings organized.
            </p>
          </div>

          <Link
            to="/products/add"
            className="rounded-full bg-[#183D2B] px-6 py-3 font-semibold text-white hover:bg-[#31563E]"
          >
            + Add Product
          </Link>
        </div>

        {/* Product count */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-[#647A55]">
              Total products
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              {products.length}
            </h2>
          </div>
        </div>

        {/* Loading */}
        {loading ? (
          <section className="mt-10 rounded-2xl bg-white p-10 text-center shadow-sm">
            Loading your products...
          </section>
        ) : error ? (
          <section className="mt-10 rounded-2xl bg-white p-10 text-center shadow-sm">
            <p className="text-red-600">{error}</p>

            <button
              onClick={fetchProducts}
              className="mt-5 rounded-full bg-[#183D2B] px-6 py-3 font-semibold text-white"
            >
              Try again
            </button>
          </section>
        ) : products.length === 0 ? (
          <section className="mt-10 rounded-2xl bg-white p-10 text-center shadow-sm">
            <div className="text-5xl">🌱</div>

            <h2 className="mt-5 text-2xl font-bold">
              Your product listings
            </h2>

            <p className="mx-auto mt-3 max-w-lg text-[#647A55]">
              You haven't listed any products yet. Add your first
              farm product to connect with customers.
            </p>

            <Link
              to="/products/add"
              className="mt-6 inline-block rounded-full bg-[#183D2B] px-7 py-3 font-semibold text-white"
            >
              List your first product
            </Link>
          </section>
        ) : (
          /* Product cards */
          <section className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((item) => (
              <article
                key={item._id}
                className="overflow-hidden rounded-2xl bg-white shadow-sm"
              >
                {/* Product image */}
                {item.image ? (
                  <img
                    src={`http://localhost:5000${item.image}`}
                    alt={item.name}
                    className="h-52 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-52 items-center justify-center bg-[#E8EBDD] text-5xl">
                    🌱
                  </div>
                )}

                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#C8754D]">
                    {item.category}
                  </p>

                  <h2 className="mt-2 text-xl font-bold">
                    {item.name}
                  </h2>

                  <p className="mt-3 text-lg font-bold">
                    ₹{item.price}{" "}
                    <span className="text-sm font-normal text-[#647A55]">
                      / {item.unit}
                    </span>
                  </p>

                  <p className="mt-2 text-sm text-[#647A55]">
                    Quantity: {item.quantity} {item.unit}
                  </p>

                  <p className="mt-2 text-sm text-[#647A55]">
                    📍 {item.location}
                  </p>

                  {item.description && (
                    <p className="mt-3 text-sm text-[#647A55]">
                      {item.description}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}

export default ManageProducts;
