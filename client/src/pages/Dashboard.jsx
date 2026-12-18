
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import api from "../services/api";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  const role = user?.role || "customer";
  const isFarmer = role === "farmer";
  const isCustomer = role === "customer";
  const isLandowner = role === "landowner";
  const isAdmin = role === "admin";
  const te = language === "te";

  const [dashboardData, setDashboardData] = useState({
    products: 0,
    orders: 0,
    earnings: 0,
    customers: 0,
    delivered: 0,
    spending: 0,
    land: 0,
    users: 0,
  });

  const [loading, setLoading] = useState(true);

  const content = {
    en: {
      welcome: "Welcome back,",
      farmer: "Farmer account",
      customer: "Customer account",
      landowner: "Landowner account",
      admin: "Administrator account",
      farmerSubtitle: "Here's what's happening with your farm today.",
      customerSubtitle: "Discover fresh products and track your purchases.",
      landownerSubtitle: "Manage your agricultural land opportunities.",
      adminSubtitle: "Manage and monitor the AgriTech platform.",
      overview: "Your overview",
      products: "Products listed",
      orders: "Total orders",
      earnings: "Total earnings",
      customers: "Customers",
      delivered: "Delivered orders",
      spending: "Total spending",
      land: "Land listings",
      leases: "Lease requests",
      users: "Platform users",
      quick: "Quick actions",
      add: "Add a product",
      manage: "Manage products",
      viewOrders: "View orders",
      marketplace: "Visit marketplace",
      exploreLand: "Explore land",
      listLand: "List your land",
      activity: "Recent activity",
      activityText: "Your latest AgriTech activity will appear here.",
      home: "Visit homepage",
      logout: "Logout",
      overall: "Overall",
      loading: "Loading...",
      adminProducts: "View products",
      adminLand: "Manage land listings",
      adminMarketplace: "Explore marketplace",
      adminOrders: "View orders",
    },
    te: {
      welcome: "తిరిగి స్వాగతం,",
      farmer: "రైతు ఖాతా",
      customer: "వినియోగదారుల ఖాతా",
      landowner: "భూ యజమాని ఖాతా",
      admin: "అడ్మిన్ ఖాతా",
      farmerSubtitle: "ఈరోజు మీ వ్యవసాయ వివరాలు.",
      customerSubtitle: "తాజా ఉత్పత్తులను కనుగొని మీ కొనుగోళ్లను ట్రాక్ చేయండి.",
      landownerSubtitle: "మీ వ్యవసాయ భూమి అవకాశాలను నిర్వహించండి.",
      adminSubtitle: "AgriTech ప్లాట్‌ఫారమ్‌ను నిర్వహించండి.",
      overview: "మీ వివరాలు",
      products: "జాబితాలోని ఉత్పత్తులు",
      orders: "మొత్తం ఆర్డర్లు",
      earnings: "మొత్తం ఆదాయం",
      customers: "వినియోగదారులు",
      delivered: "పూర్తయిన ఆర్డర్లు",
      spending: "మొత్తం ఖర్చు",
      land: "భూమి జాబితాలు",
      leases: "లీజు అభ్యర్థనలు",
      users: "ప్లాట్‌ఫారమ్ వినియోగదారులు",
      quick: "త్వరిత చర్యలు",
      add: "ఉత్పత్తిని జోడించండి",
      manage: "ఉత్పత్తులను నిర్వహించండి",
      viewOrders: "ఆర్డర్లను చూడండి",
      marketplace: "మార్కెట్‌ను సందర్శించండి",
      exploreLand: "భూమిని అన్వేషించండి",
      listLand: "మీ భూమిని జాబితా చేయండి",
      activity: "ఇటీవలి కార్యకలాపాలు",
      activityText: "మీ తాజా కార్యకలాపాలు ఇక్కడ కనిపిస్తాయి.",
      home: "హోమ్ పేజీ",
      logout: "లాగ్అవుట్",
      overall: "మొత్తం",
      loading: "లోడ్ అవుతోంది...",
      adminProducts: "ఉత్పత్తులను చూడండి",
      adminLand: "భూమి జాబితాలను నిర్వహించండి",
      adminMarketplace: "మార్కెట్‌ను అన్వేషించండి",
      adminOrders: "ఆర్డర్లను చూడండి",
    },
  };

  const t = content[language] || content.en;

  useEffect(() => {
    let active = true;

    const fetchDashboardData = async () => {
      setLoading(true);

      try {
        if (isFarmer) {
          const [productsResponse, ordersResponse] = await Promise.all([
            api.get("/products/my-products"),
            api.get("/orders/farmer-orders"),
          ]);

          const products = productsResponse.data.data || [];
          const orders = ordersResponse.data.data || [];

          const deliveredOrders = orders.filter(
            (order) => order.status === "Delivered"
          );

          const uniqueCustomers = new Set(
            orders
              .map((order) => order.customer?._id)
              .filter(Boolean)
          );

          if (active) {
            setDashboardData({
              products: products.length,
              orders: orders.length,
              earnings: deliveredOrders.reduce(
                (sum, order) => sum + Number(order.totalAmount || 0),
                0
              ),
              customers: uniqueCustomers.size,
              delivered: deliveredOrders.length,
              spending: 0,
              land: 0,
              users: 0,
            });
          }
        } else if (isCustomer) {
          const response = await api.get("/orders/my-orders");
          const orders = response.data.data || [];

          if (active) {
            setDashboardData({
              products: 0,
              orders: orders.length,
              earnings: 0,
              customers: 0,
              delivered: orders.filter(
                (order) => order.status === "Delivered"
              ).length,
              spending: orders.reduce(
                (sum, order) => sum + Number(order.totalAmount || 0),
                0
              ),
              land: 0,
              users: 0,
            });
          }
        } else if (isLandowner) {
          const response = await api.get("/land/my-land");
          const lands = response.data.data || [];

          if (active) {
            setDashboardData((previous) => ({
              ...previous,
              land: lands.length,
            }));
          }
        } else if (isAdmin) {
          // Fetch live administrator statistics
          const response = await api.get("/admin/stats");
          const stats = response.data.data || {};

          if (active) {
            setDashboardData((previous) => ({
              ...previous,
              products: stats.totalProducts ?? 0,
              land: stats.totalLand ?? 0,
              users: stats.totalUsers ?? 0,
              orders: stats.totalOrders ?? 0,
            }));
          }
        }
      } catch (error) {
        console.error("Dashboard loading error:", error);
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchDashboardData();

    return () => {
      active = false;
    };
  }, [role]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const accountLabel = isAdmin
    ? t.admin
    : isFarmer
      ? t.farmer
      : isCustomer
        ? t.customer
        : t.landowner;

  const subtitle = isAdmin
    ? t.adminSubtitle
    : isFarmer
      ? t.farmerSubtitle
      : isCustomer
        ? t.customerSubtitle
        : t.landownerSubtitle;

  const stats = isAdmin
    ? [
        { label: t.products, value: dashboardData.products, icon: "🌾" },
        { label: t.land, value: dashboardData.land, icon: "🌳" },
        { label: t.users, value: dashboardData.users, icon: "👥" },
        { label: t.orders, value: dashboardData.orders, icon: "📦" },
      ]
    : isFarmer
      ? [
          { label: t.products, value: dashboardData.products, icon: "🌾" },
          { label: t.orders, value: dashboardData.orders, icon: "📦" },
          { label: t.earnings, value: `₹${dashboardData.earnings}`, icon: "💰" },
          { label: t.customers, value: dashboardData.customers, icon: "👥" },
        ]
      : isCustomer
        ? [
            { label: t.orders, value: dashboardData.orders, icon: "📦" },
            { label: t.delivered, value: dashboardData.delivered, icon: "🚚" },
            { label: t.spending, value: `₹${dashboardData.spending}`, icon: "💰" },
          ]
        : [
            { label: t.land, value: dashboardData.land, icon: "🌳" },
            { label: t.leases, value: "—", icon: "📋" },
          ];

  const actions = isAdmin
    ? [
        {
          title: t.adminMarketplace,
          icon: "🛒",
          description: "Explore products on AgriTech",
          link: "/marketplace",
        },
        {
          title: t.adminProducts,
          icon: "🌾",
          description: "View available products",
          link: "/products",
        },
        {
          title: t.adminLand,
          icon: "🌳",
          description: "View agricultural land listings",
          link: "/land",
        },
        {
          title: t.adminOrders,
          icon: "📦",
          description: "Open the orders section",
          link: "/orders",
        },
      ]
    : isFarmer
      ? [
          {
            title: t.add,
            icon: "＋",
            description: "List your fresh produce",
            link: "/products/add",
          },
          {
            title: t.manage,
            icon: "🌱",
            description: "Update your farm listings",
            link: "/products",
          },
          {
            title: t.viewOrders,
            icon: "📋",
            description: "Manage customer orders",
            link: "/orders",
          },
          {
            title: t.marketplace,
            icon: "🛒",
            description: "Explore the marketplace",
            link: "/marketplace",
          },
        ]
      : isCustomer
        ? [
            {
              title: t.marketplace,
              icon: "🛒",
              description: "Discover fresh farm products",
              link: "/marketplace",
            },
            {
              title: t.viewOrders,
              icon: "📦",
              description: "Track your purchases",
              link: "/orders",
            },
            {
              title: t.exploreLand,
              icon: "🌳",
              description: "Explore agricultural land",
              link: "/land",
            },
          ]
        : [
            {
              title: t.exploreLand,
              icon: "🌳",
              description: "Explore land opportunities",
              link: "/land",
            },
            {
              title: t.listLand,
              icon: "＋",
              description: "Manage your land opportunities",
              link: "/add-land",
            },
            {
              title: t.viewOrders,
              icon: "📋",
              description: "View your requests",
              link: "/orders",
            },
          ];

  const activityLink = isAdmin
    ? "/marketplace"
    : isFarmer
      ? "/products/add"
      : isCustomer
        ? "/marketplace"
        : "/add-land";

  const activityButton = isAdmin
    ? t.adminMarketplace
    : isFarmer
      ? t.add
      : isCustomer
        ? t.marketplace
        : t.listLand;

  return (
    <div className="min-h-screen bg-[#F5F0E5] text-[#183D2B]">
      <header className="sticky top-0 z-20 border-b border-[#E5DDCE] bg-[#F5F0E5]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#183D2B] text-xl text-white">
              🌱
            </div>

            <div>
              <h2 className="text-xl font-bold">AgriTech.</h2>
              <p className="text-[9px] uppercase tracking-[0.25em] text-[#647A55]">
                Harvest & Connect
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setLanguage(te ? "en" : "te")}
              className="rounded-full border border-[#D8D2C5] px-4 py-2 text-sm font-semibold hover:bg-white"
            >
              {te ? "English" : "తెలుగు"}
            </button>

            <button
              onClick={handleLogout}
              className="rounded-full bg-[#183D2B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#647A55]"
            >
              {t.logout}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-10 md:px-10">
        <section className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#C8754D]">
              {accountLabel}
            </p>

            <h1 className="text-3xl font-bold md:text-5xl">
              {t.welcome}{" "}
              <span className="font-serif italic text-[#C8754D]">
                {user?.name || "User"}
              </span>
            </h1>

            <p className="mt-3 text-sm text-[#647A55]">{subtitle}</p>
          </div>

          <Link
            to="/"
            className="text-sm font-semibold text-[#647A55] hover:text-[#C8754D]"
          >
            ← {t.home}
          </Link>
        </section>

        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-bold">{t.overview}</h2>

          <div
            className={`grid gap-5 sm:grid-cols-2 ${
              stats.length === 3
                ? "lg:grid-cols-3"
                : stats.length === 2
                  ? "lg:grid-cols-2"
                  : "lg:grid-cols-4"
            }`}
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[#E5DDCE] bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-[#647A55]">
                    {stat.label}
                  </span>
                  <span className="text-2xl">{stat.icon}</span>
                </div>

                <h3 className="mt-5 text-3xl font-bold">
                  {loading ? "..." : stat.value}
                </h3>

                <p className="mt-2 text-xs text-gray-400">{t.overall}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-bold">{t.quick}</h2>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {actions.map((action) => (
              <Link
                key={action.title}
                to={action.link}
                className="group rounded-2xl border border-[#E5DDCE] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF0E5] text-2xl">
                  {action.icon}
                </span>

                <h3 className="mt-5 font-bold group-hover:text-[#C8754D]">
                  {action.title}
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  {action.description}
                </p>

                <span className="mt-5 block text-sm font-semibold text-[#647A55]">
                  Explore →
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-[#E5DDCE] bg-white p-7 shadow-sm md:p-10">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">{t.activity}</h2>

            <span className="rounded-full bg-[#EAF0E5] px-4 py-2 text-xs font-semibold text-[#183D2B]">
              {t.overall}
            </span>
          </div>

          <div className="mt-8 rounded-2xl bg-[#F5F0E5] px-6 py-12 text-center">
            <div className="text-4xl">🌿</div>

            <h3 className="mt-4 font-bold">{t.activity}</h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#647A55]">
              {t.activityText}
            </p>

            <Link
              to={activityLink}
              className="mt-6 inline-block rounded-full bg-[#183D2B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#647A55]"
            >
              {activityButton} →
            </Link>
          </div>
        </section>

        <footer className="mt-12 border-t border-[#DED8CC] py-7 text-center text-xs text-[#647A55]">
          © 2026 AgriTech · Harvest & Connect
        </footer>
      </main>
    </div>
  );
};

export default Dashboard;
