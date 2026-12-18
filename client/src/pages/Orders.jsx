
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../services/api";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const user = JSON.parse(localStorage.getItem("agritech-user") || "null");
  const isFarmer = user?.role === "farmer";

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const endpoint = isFarmer
        ? "/orders/farmer-orders"
        : "/orders/my-orders";

      const response = await api.get(endpoint);
      setOrders(response.data.data || []);
    } catch (err) {
      const message =
        err.response?.data?.message ||
        "Unable to load orders. Please try again.";

      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (orderId, status) => {
    try {
      setUpdatingId(orderId);
      setError("");

      await api.patch(`/orders/${orderId}/status`, { status });

      toast.success(`Order ${status.toLowerCase()} successfully!`);

      await fetchOrders();
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Unable to update order status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const pendingOrders = orders.filter(
    (order) => order.status === "Pending"
  ).length;

  const completedOrders = orders.filter(
    (order) => order.status === "Delivered"
  ).length;

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  return (
    <div className="min-h-screen bg-[#F5F0E5] text-[#183D2B]">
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
        <p className="text-xs font-bold tracking-[0.25em] text-[#C8754D]">
          {isFarmer ? "FARMER MARKETPLACE" : "CUSTOMER MARKETPLACE"}
        </p>

        <h1 className="mt-3 text-4xl font-bold">
          {isFarmer ? "Manage your orders." : "My orders."}
        </h1>

        <p className="mt-3 text-[#647A55]">
          {isFarmer
            ? "Review customer purchases and manage your farm deliveries."
            : "Track your purchases and check the status of your orders."}
        </p>

        <section className="mt-10 grid gap-5 sm:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-[#647A55]">Total Orders</p>
            <h2 className="mt-3 text-3xl font-bold">{orders.length}</h2>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-[#647A55]">Pending Orders</p>
            <h2 className="mt-3 text-3xl font-bold">{pendingOrders}</h2>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-[#647A55]">Completed Orders</p>
            <h2 className="mt-3 text-3xl font-bold">{completedOrders}</h2>
          </div>
        </section>

        <section className="mt-8 rounded-2xl bg-white p-6 shadow-sm md:p-8">
          <h2 className="text-xl font-bold">Recent Orders</h2>

          {loading ? (
            <p className="py-12 text-center text-[#647A55]">
              Loading your orders...
            </p>
          ) : error ? (
            <div className="py-10 text-center">
              <p className="text-red-600">{error}</p>
              <button
                onClick={fetchOrders}
                className="mt-4 rounded-full bg-[#183D2B] px-6 py-2 text-white"
              >
                Try Again
              </button>
            </div>
          ) : orders.length === 0 ? (
            <div className="py-14 text-center">
              <div className="text-5xl">📦</div>
              <h3 className="mt-5 text-xl font-bold">No orders yet</h3>
              <p className="mx-auto mt-3 max-w-md text-[#647A55]">
                {isFarmer
                  ? "When customers order your products, their orders will appear here."
                  : "Your purchases will appear here after you place an order."}
              </p>

              <Link
                to="/marketplace"
                className="mt-6 inline-block rounded-full bg-[#183D2B] px-7 py-3 font-semibold text-white hover:bg-[#31563E]"
              >
                Visit Marketplace
              </Link>
            </div>
          ) : (
            <div className="mt-6 space-y-5">
              {orders.map((order) => (
                <article
                  key={order._id}
                  className="rounded-xl border border-[#E8E0D1] p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#C8754D]">
                        Order #{order._id.slice(-6).toUpperCase()}
                      </p>

                      <h3 className="mt-2 text-lg font-bold">
                        {order.product?.name || "Product"}
                      </h3>

                      <p className="mt-1 text-sm text-[#647A55]">
                        Ordered on {formatDate(order.createdAt)}
                      </p>
                    </div>

                    <span className="rounded-full bg-[#EAF0E5] px-4 py-2 text-sm font-semibold">
                      {order.status}
                    </span>
                  </div>

                  <div className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
                    <p>
                      <strong>Quantity:</strong> {order.quantity} {order.unit}
                    </p>

                    <p>
                      <strong>Price:</strong> ₹{order.price} / {order.unit}
                    </p>

                    <p>
                      <strong>Total:</strong> ₹{order.totalAmount}
                    </p>

                    <p>
                      <strong>{isFarmer ? "Customer" : "Farmer"}:</strong>{" "}
                      {isFarmer
                        ? order.customer?.name || "Customer"
                        : order.farmer?.name || "Farmer"}
                    </p>

                    <p className="sm:col-span-2">
                      <strong>Delivery Address:</strong>{" "}
                      {order.deliveryAddress}
                    </p>
                  </div>

                  {isFarmer && order.status === "Pending" && (
                    <div className="mt-5 flex flex-wrap gap-3">
                      <button
                        onClick={() => updateStatus(order._id, "Accepted")}
                        disabled={updatingId === order._id}
                        className="rounded-full bg-[#183D2B] px-5 py-2 text-sm font-semibold text-white hover:bg-[#31563E] disabled:opacity-50"
                      >
                        Accept Order
                      </button>

                      <button
                        onClick={() => updateStatus(order._id, "Rejected")}
                        disabled={updatingId === order._id}
                        className="rounded-full border border-red-300 px-5 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
                      >
                        Reject Order
                      </button>
                    </div>
                  )}

                  {isFarmer && order.status === "Accepted" && (
                    <button
                      onClick={() => updateStatus(order._id, "Processing")}
                      disabled={updatingId === order._id}
                      className="mt-5 rounded-full bg-[#183D2B] px-5 py-2 text-sm font-semibold text-white disabled:opacity-50"
                    >
                      Start Processing
                    </button>
                  )}

                  {isFarmer && order.status === "Processing" && (
                    <button
                      onClick={() => updateStatus(order._id, "Shipped")}
                      disabled={updatingId === order._id}
                      className="mt-5 rounded-full bg-[#183D2B] px-5 py-2 text-sm font-semibold text-white disabled:opacity-50"
                    >
                      Mark as Shipped
                    </button>
                  )}

                  {isFarmer && order.status === "Shipped" && (
                    <button
                      onClick={() => updateStatus(order._id, "Delivered")}
                      disabled={updatingId === order._id}
                      className="mt-5 rounded-full bg-[#183D2B] px-5 py-2 text-sm font-semibold text-white disabled:opacity-50"
                    >
                      Mark as Delivered
                    </button>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Orders;
