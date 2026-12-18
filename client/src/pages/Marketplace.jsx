
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

const categories = [
  "All",
  "Vegetables",
  "Fruits",
  "Grains",
  "Pulses",
  "Dairy",
  "Other",
];

function Marketplace() {
  // Get the currently logged-in user
  const [user] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("agritech-user") || "null"
      );
    } catch {
      return null;
    }
  });

  const isCustomer = user?.role === "customer";

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState("1");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [orderLoading, setOrderLoading] = useState(false);
  const [orderMessage, setOrderMessage] = useState("");
  const [orderError, setOrderError] = useState("");

  // Fetch all marketplace products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get("/products");
        setProducts(response.data.data || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load products. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Search and category filtering
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.location.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  // Only customers can open the order form
  const openOrderForm = (product) => {
    if (!isCustomer) return;

    setSelectedProduct(product);
    setQuantity("1");
    setDeliveryAddress("");
    setOrderMessage("");
    setOrderError("");
  };

  // Place customer order
  const placeOrder = async (e) => {
    e.preventDefault();

    if (!isCustomer) {
      setOrderError("Only customers can place orders.");
      return;
    }

    if (!selectedProduct) return;

    if (
      !quantity ||
      Number(quantity) <= 0 ||
      Number(quantity) > selectedProduct.quantity
    ) {
      setOrderError(
        "Please enter a valid quantity within available stock."
      );
      return;
    }

    if (!deliveryAddress.trim()) {
      setOrderError("Please enter your delivery address.");
      return;
    }

    try {
      setOrderLoading(true);
      setOrderError("");
      setOrderMessage("");

      const response = await api.post("/orders", {
        productId: selectedProduct._id,
        quantity: Number(quantity),
        deliveryAddress: deliveryAddress.trim(),
      });

      setOrderMessage(
        response.data.message ||
          "Your order was placed successfully!"
      );

      setProducts((previousProducts) =>
        previousProducts.map((product) =>
          product._id === selectedProduct._id
            ? {
                ...product,
                quantity:
                  product.quantity - Number(quantity),
              }
            : product
        )
      );

      setSelectedProduct(null);
      setQuantity("1");
      setDeliveryAddress("");
    } catch (err) {
      setOrderError(
        err.response?.data?.message ||
          "Unable to place your order. Please log in as a customer and try again."
      );
    } finally {
      setOrderLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F0E5] text-[#183D2B]">
      {/* Navigation */}
      <header className="flex items-center justify-between px-6 py-5 md:px-16">
        <Link to="/" className="text-2xl font-bold">
          AgriTech<span className="text-[#C8754D]">.</span>
        </Link>

        <Link
          to="/"
          className="text-sm font-semibold hover:text-[#C8754D]"
        >
          ← Back to Home
        </Link>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-10 md:px-16">
        {/* Page heading */}
        <section className="mb-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#C8754D]">
            Direct from the farms
          </p>

          <h1 className="text-4xl font-bold md:text-6xl">
            The Farmers' <br />
            <span className="font-serif italic text-[#647A55]">
              Marketplace.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-gray-600">
            Discover fresh agricultural products, compare prices,
            and connect directly with farmers.
          </p>
        </section>

        {/* Search and categories */}
        <section className="mb-10 rounded-2xl bg-white p-5 shadow-sm">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products or locations..."
            className="w-full rounded-xl border border-gray-200 px-5 py-4 outline-none focus:border-[#647A55]"
          />

          <div className="mt-5 flex flex-wrap gap-3">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                  category === item
                    ? "bg-[#183D2B] text-white"
                    : "bg-[#F5F0E5] text-[#183D2B] hover:bg-[#E8E0D1]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        {/* Order success message */}
        {orderMessage && (
          <p className="mb-6 rounded-xl bg-green-100 p-4 text-green-800">
            {orderMessage}
            <Link
              to="/orders"
              className="ml-2 font-bold underline"
            >
              View Orders
            </Link>
          </p>
        )}

        {/* Products */}
        <section>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold">
              Explore Products
            </h2>

            <span className="text-sm text-gray-500">
              {filteredProducts.length} products found
            </span>
          </div>

          {loading ? (
            <p className="rounded-xl bg-white p-8 text-center">
              Loading fresh products...
            </p>
          ) : error ? (
            <p className="rounded-xl bg-white p-8 text-center text-red-600">
              {error}
            </p>
          ) : filteredProducts.length === 0 ? (
            <p className="rounded-xl bg-white p-8 text-center text-gray-500">
              No products found. Try another search.
            </p>
          ) : (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {filteredProducts.map((product) => (
                <article
                  key={product._id}
                  className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  {/* Product image */}
                  {product.image ? (
                    <img
                      src={`http://localhost:5000${product.image}`}
                      alt={product.name}
                      className="h-52 w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-52 items-center justify-center bg-[#E8EBDD] text-5xl">
                      🌱
                    </div>
                  )}

                  <div className="p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#C8754D]">
                      {product.category}
                    </p>

                    <h3 className="mt-2 text-lg font-bold">
                      {product.name}
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                      📍 {product.location}
                    </p>

                    {/* Farmer name */}
                    <p className="mt-2 text-xs font-medium text-[#647A55]">
                      Farmer: {product.farmer?.name || "Unknown"}
                    </p>

                    <p className="mt-2 text-sm text-gray-500">
                      Available: {product.quantity} {product.unit}
                    </p>

                    <div className="mt-5 flex items-center justify-between">
                      <p className="text-xl font-bold">
                        ₹{product.price}
                        <span className="text-sm font-normal text-gray-500">
                          /{product.unit}
                        </span>
                      </p>

                      <span className="rounded-full bg-[#EAF0E5] px-3 py-1 text-xs font-semibold text-[#183D2B]">
                        Fresh
                      </span>
                    </div>

                    {/* Order button visible only to customers */}
                    {isCustomer && (
                      <button
                        onClick={() => openOrderForm(product)}
                        disabled={product.quantity <= 0}
                        className="mt-5 w-full rounded-xl bg-[#183D2B] px-5 py-3 font-semibold text-white transition hover:bg-[#28583D] disabled:cursor-not-allowed disabled:bg-gray-400"
                      >
                        {product.quantity <= 0
                          ? "Out of Stock"
                          : "Order Now →"}
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Customer order form */}
      {isCustomer && selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-8 w-full max-w-md rounded-2xl bg-white p-7 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold">
                Place Your Order
              </h2>

              <button
                onClick={() => setSelectedProduct(null)}
                className="text-2xl text-gray-500 hover:text-red-600"
              >
                ×
              </button>
            </div>

            <p className="mb-2 font-semibold">
              {selectedProduct.name}
            </p>

            <p className="mb-5 text-sm text-gray-500">
              ₹{selectedProduct.price} / {selectedProduct.unit}
            </p>

            <form onSubmit={placeOrder}>
              <label className="mb-2 block text-sm font-semibold">
                Quantity ({selectedProduct.unit})
              </label>

              <input
                type="number"
                min="0.01"
                max={selectedProduct.quantity}
                step="0.01"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                required
                className="mb-5 w-full rounded-xl border border-gray-300 p-3 outline-none focus:border-[#647A55]"
              />

              <label className="mb-2 block text-sm font-semibold">
                Delivery Address
              </label>

              <textarea
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                placeholder="Enter your complete delivery address"
                required
                rows="3"
                className="mb-5 w-full rounded-xl border border-gray-300 p-3 outline-none focus:border-[#647A55]"
              />

              <div className="mb-5 rounded-xl bg-[#F5F0E5] p-4">
                <p className="text-sm text-gray-600">
                  Estimated total
                </p>

                <p className="text-2xl font-bold">
                  ₹
                  {(
                    Number(quantity || 0) *
                    selectedProduct.price
                  ).toFixed(2)}
                </p>
              </div>

              {orderError && (
                <p className="mb-4 text-sm text-red-600">
                  {orderError}
                </p>
              )}

              <button
                type="submit"
                disabled={orderLoading}
                className="w-full rounded-xl bg-[#183D2B] px-5 py-3 font-semibold text-white hover:bg-[#28583D] disabled:opacity-60"
              >
                {orderLoading
                  ? "Placing Order..."
                  : "Confirm Order"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Marketplace;
