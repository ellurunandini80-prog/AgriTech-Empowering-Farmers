
import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

const products = [
  {
    name: "Fresh Red Tomatoes",
    te: "తాజా ఎర్ర టమోటాలు",
    category: "FRESH FROM FARM",
    categoryTe: "తాజా పంట",
    price: "₹30",
    unit: "/ kg",
    location: "Andhra Pradesh",
    image:
      "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=800",
    tag: "Today's harvest",
    tagTe: "నేటి పంట",
  },
  {
    name: "Naturally Grown Mangoes",
    te: "సహజంగా పండించిన మామిడిపండ్లు",
    category: "SEASONAL FRUITS",
    categoryTe: "సీజనల్ పండ్లు",
    price: "₹80",
    unit: "/ kg",
    location: "Chittoor",
    image:
      "https://images.unsplash.com/photo-1553279768-865429fa0078?w=800",
    tag: "Seasonal pick",
    tagTe: "సీజన్ పంట",
  },
  {
    name: "Premium Farm Rice",
    te: "నాణ్యమైన బియ్యం",
    category: "GRAINS & CEREALS",
    categoryTe: "ధాన్యాలు",
    price: "₹55",
    unit: "/ kg",
    location: "Nellore",
    image:
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800",
    tag: "Farm favourite",
    tagTe: "రైతుల ప్రత్యేకం",
  },
];

const categories = [
  {
    number: "01",
    name: "Fresh vegetables",
    te: "తాజా కూరగాయలు",
    symbol: "🥬",
  },
  {
    number: "02",
    name: "Seasonal fruits",
    te: "సీజనల్ పండ్లు",
    symbol: "🥭",
  },
  {
    number: "03",
    name: "Grains & pulses",
    te: "ధాన్యాలు మరియు పప్పులు",
    symbol: "🌾",
  },
  {
    number: "04",
    name: "Agricultural land",
    te: "వ్యవసాయ భూమి",
    symbol: "🌱",
  },
];

function Home() {
  const { language, setLanguage } = useLanguage();
  const te = language === "te";

  const words = {
    announcement: te
      ? "మెరుగ్గా పండించండి. తెలివిగా కొనండి. కలిసి ఎదగండి."
      : "GROW BETTER. SOURCE SMARTER. BUILD TOGETHER.",

    marketplace: te ? "మార్కెట్" : "Marketplace",
    explore: te ? "అన్వేషించండి" : "Explore",
    how: te ? "ఇది ఎలా పనిచేస్తుంది" : "How it works",
    land: te ? "భూమి" : "Land",
    login: te ? "లాగిన్" : "Login",
    join: te ? "అగ్రిటెక్‌లో చేరండి ↗" : "Join AgriTech ↗",

    future: te ? "వ్యవసాయ భవిష్యత్తు" : "THE FUTURE OF FARMING",
    hero1: te ? "మంచి ఫలితాలు" : "Good things",
    hero2: te ? "నేల నుంచే" : "grow from",
    hero3: te ? "పుడతాయి." : "the soil.",

    description: te
      ? "రైతులు, వినియోగదారులు మరియు భూయజమానులను కలిపే వ్యవసాయ వేదిక. తాజా పంటలను కనుగొనండి, అవకాశాలను పొందండి, కలిసి ఎదగండి."
      : "A smarter agricultural marketplace connecting farmers, customers and landowners. Discover fresh produce, find opportunities and grow together.",

    exploreMarket: te ? "మార్కెట్‌ను చూడండి ↗" : "Explore marketplace ↗",
    start: te ? "మీ ప్రయాణాన్ని ప్రారంభించండి" : "Start your journey",

    farmMarket: te ? "పొలం నుండి మార్కెట్‌కు" : "Farm to market",
    direct: te ? "నేరుగా కొనుగోలు" : "Direct sourcing",
    landConnect: te ? "భూమి అనుసంధానం" : "Land connect",

    rooted: te ? "లక్ష్యంతో పాతుకుపోయినది" : "ROOTED IN PURPOSE",
    harvestStory: te
      ? "ప్రతి పంటకు ఒక కథ ఉంది."
      : "Every harvest has a story.",
    fromSoil: te ? "నేల నుండి" : "From the soil",

    harvestText: te
      ? "ప్రతి పంట వెనుక ఉన్న రైతులను మీకు మరింత దగ్గర చేస్తాము."
      : "Bringing the people behind every harvest closer to you.",

    looking: te ? "మీకు ఏమి కావాలి?" : "WHAT ARE YOU LOOKING FOR?",
    categories: te ? "వర్గాల వారీగా చూడండి" : "Explore by category",

    categoryDescription: te
      ? "వ్యవసాయ సమాజం నుండి ఉత్పత్తులు మరియు అవకాశాలను కనుగొనండి."
      : "Discover products and opportunities from the agricultural community.",

    discover: te ? "మరిన్ని చూడండి ↗" : "Discover more ↗",

    fresh: te ? "నేరుగా రైతుల నుండి" : "STRAIGHT FROM THE FARM",
    freshEdit: te ? "తాజా పంటలు" : "The fresh edit",

    sample: te
      ? "మా మార్కెట్‌లోని కొన్ని నమూనా ఉత్పత్తులు."
      : "A selection of produce from our sample marketplace.",

    viewAll: te ? "అన్ని ఉత్పత్తులు చూడండి ↗" : "View all products ↗",
    exploreProduct: te ? "ఉత్పత్తిని చూడండి ↗" : "Explore product ↗",

    sampleNote: te
      ? "* ఇవి ప్రదర్శన కోసం ఉంచిన నమూనా ఉత్పత్తులు మరియు ధరలు."
      : "* Sample products and prices for the homepage prototype.",

    simple: te ? "సులభం. నేరుగా. అనుసంధానం." : "SIMPLE. DIRECT. CONNECTED.",
    onePlatform: te ? "ఒకే వేదిక." : "One platform.",
    manyWays: te ? "ఎదగడానికి ఎన్నో మార్గాలు." : "Many ways to grow.",

    farmers: te ? "రైతుల కోసం" : "For farmers",
    farmersText: te
      ? "మీ పంటలను ప్రదర్శించండి, ఉత్పత్తులను నిర్వహించండి మరియు కొనుగోలుదారులతో కలవండి."
      : "Showcase your harvest, manage products and connect with potential buyers.",

    buyers: te ? "కొనుగోలుదారుల కోసం" : "For buyers",
    buyersText: te
      ? "తాజా పంటలను కనుగొనండి, ధరలను పోల్చండి మరియు విక్రేతలతో నేరుగా కలవండి."
      : "Discover fresh produce, compare listings and connect directly with sellers.",

    owners: te ? "భూయజమానుల కోసం" : "For landowners",
    ownersText: te
      ? "వ్యవసాయ భూమిని నమోదు చేసి సాగు చేయాలనుకునే వారితో కలవండి."
      : "List available agricultural land and connect with people looking for farming opportunities.",

    more: te ? "మార్కెట్ కంటే ఎక్కువ" : "MORE THAN A MARKETPLACE",
    landPotential: te ? "భూమికి ఎంతో సామర్థ్యం ఉంది." : "Land has potential.",
    growIt: te ? "దానిని సాగు చేద్దాం." : "Let's grow it.",

    landDescription: te
      ? "వ్యవసాయ భూమి అవకాశాలను కనుగొనండి లేదా మీ భూమిని కౌలుకు ఇవ్వండి. భూయజమానులు మరియు రైతులను ఒకే వేదికపై కలపండి."
      : "Find agricultural land opportunities or list your land for lease. Bring landowners and aspiring farmers together through one connected platform.",

    exploreLand: te
      ? "భూమి అవకాశాలను చూడండి ↗"
      : "Explore land opportunities ↗",

    chapter: te
      ? "మీ కొత్త ప్రయాణం ఇక్కడ ప్రారంభం"
      : "YOUR NEXT CHAPTER STARTS HERE",

    connected: te
      ? "వ్యవసాయాన్ని మరింత అనుసంధానిద్దాం."
      : "Let's make agriculture more connected.",

    community: te
      ? "రైతులు, కొనుగోలుదారులు మరియు భూయజమానుల సమాజంలో చేరండి."
      : "Join a growing community of farmers, buyers and landowners.",

    joinCommunity: te
      ? "అగ్రిటెక్ సమాజంలో చేరండి ↗"
      : "Join the AgriTech community ↗",

    footerText: te
      ? "ప్రతి పంటతో వ్యవసాయానికి కొత్త అవకాశాలను కలుపుతున్నాము."
      : "Connecting agriculture with opportunity, one harvest at a time.",

    footerExplore: te ? "అన్వేషించండి" : "Explore",
    register: te ? "నమోదు" : "Register",

    copyright: te
      ? "© 2026 AgriTech — మెరుగైన వ్యవసాయ భవిష్యత్తు కోసం."
      : "© 2026 AgriTech — Harvest & Connect. Built for a better agricultural future.",
  };

  return (
    <div className="min-h-screen bg-[#F5F0E5] text-[#183D2B]">
      {/* Announcement */}
      <div className="bg-[#183D2B] px-4 py-2 text-center text-xs tracking-[0.15em] text-[#F5F0E5]">
        {words.announcement}
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-[#183D2B]/10 bg-[#F5F0E5]/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#183D2B] text-2xl text-[#F5F0E5]">
              🌿
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight">
                AgriTech<span className="text-[#C8754D]">.</span>
              </h1>
              <p className="text-[9px] tracking-[0.25em] text-[#647A55]">
                HARVEST & CONNECT
              </p>
            </div>
          </Link>

          <div className="flex flex-wrap items-center gap-5 text-sm font-medium">
            <a href="#marketplace" className="hover:text-[#C8754D]">
              {words.marketplace}
            </a>
            <a href="#categories" className="hover:text-[#C8754D]">
              {words.explore}
            </a>
            <a href="#how-it-works" className="hover:text-[#C8754D]">
              {words.how}
            </a>
            <Link to="/land" className="hover:text-[#C8754D]">
              {words.land}
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setLanguage(te ? "en" : "te")}
              className="rounded-full border border-[#183D2B]/20 px-4 py-2 text-sm font-semibold transition hover:bg-[#183D2B] hover:text-white"
            >
              {te ? "English" : "తెలుగు"}
            </button>

            <Link
              to="/login"
              className="text-sm font-semibold hover:text-[#C8754D]"
            >
              {words.login}
            </Link>

            <Link
              to="/register"
              className="rounded-full bg-[#183D2B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#C8754D]"
            >
              {words.join}
            </Link>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[#C8754D]" />
              <p className="text-xs font-bold tracking-[0.25em] text-[#C8754D]">
                {words.future}
              </p>
            </div>

            <h2 className="max-w-xl text-5xl font-semibold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
              {words.hero1}
              <br />
              {words.hero2}
              <br />
              <span className="font-serif italic text-[#C8754D]">
                {words.hero3}
              </span>
            </h2>

            <p className="mt-7 max-w-lg text-base leading-8 text-[#647A55]">
              {words.description}
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#marketplace"
                className="rounded-full bg-[#183D2B] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#C8754D]"
              >
                {words.exploreMarket}
              </a>

              <Link
                to="/register"
                className="rounded-full border border-[#183D2B]/30 px-7 py-4 text-sm font-semibold transition hover:bg-[#183D2B] hover:text-white"
              >
                {words.start}
              </Link>
            </div>

            <div className="mt-14 grid max-w-md grid-cols-3 gap-5 border-t border-[#183D2B]/15 pt-7">
              <div>
                <h3 className="text-2xl font-bold">01</h3>
                <p className="mt-1 text-xs text-[#647A55]">
                  {words.farmMarket}
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold">02</h3>
                <p className="mt-1 text-xs text-[#647A55]">{words.direct}</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold">03</h3>
                <p className="mt-1 text-xs text-[#647A55]">
                  {words.landConnect}
                </p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -right-3 -top-3 h-full w-full rounded-[2rem] border border-[#C8754D]/50" />

            <div className="relative h-[430px] overflow-hidden rounded-[2rem] bg-[#647A55] sm:h-[530px]">
              <img
                src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200"
                alt="Agricultural fields"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#183D2B]/70 via-transparent to-transparent" />

              <div className="absolute bottom-8 left-8 text-white">
                <p className="text-xs tracking-[0.25em] text-[#F5DFA8]">
                  {words.rooted}
                </p>
                <h3 className="mt-2 max-w-xs font-serif text-4xl italic">
                  {words.harvestStory}
                </h3>
              </div>
            </div>

            <div className="absolute -bottom-7 -left-3 max-w-[220px] rounded-2xl bg-[#F5F0E5] p-5 shadow-xl sm:-left-8">
              <p className="text-3xl">🌾</p>
              <p className="mt-2 text-sm font-bold">{words.fromSoil}</p>
              <p className="mt-1 text-xs leading-5 text-[#647A55]">
                {words.harvestText}
              </p>
            </div>

            <div className="absolute -right-2 top-8 rounded-full bg-[#D6A83F] px-5 py-3 text-xs font-bold text-[#183D2B] shadow-lg sm:-right-6">
              {te ? "కలిసి ఎదగండి ✳" : "GROW TOGETHER ✳"}
            </div>
          </div>
        </section>

        {/* Categories */}
        <section id="categories" className="bg-[#EAE4D6] py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
              <div>
                <p className="text-xs font-bold tracking-[0.25em] text-[#C8754D]">
                  {words.looking}
                </p>
                <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
                  {words.categories}
                  <span className="text-[#C8754D]">.</span>
                </h2>
              </div>

              <p className="max-w-sm text-sm leading-6 text-[#647A55]">
                {words.categoryDescription}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {categories.map((category) => (
                <Link
                  to={category.number === "04" ? "/land" : "/marketplace"}
                  key={category.number}
                  className="group rounded-2xl border border-[#183D2B]/10 bg-[#F5F0E5] p-7 transition hover:-translate-y-2 hover:bg-[#183D2B] hover:text-white"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#C8754D]">
                      {category.number}
                    </span>
                    <span className="text-3xl">{category.symbol}</span>
                  </div>

                  <h3 className="mt-10 text-lg font-semibold">
                    {te ? category.te : category.name}
                  </h3>

                  <p className="mt-3 text-sm text-[#647A55] transition group-hover:text-[#F5F0E5]">
                    {words.discover}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Products */}
        <section id="marketplace" className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-xs font-bold tracking-[0.25em] text-[#C8754D]">
                {words.fresh}
              </p>
              <h2 className="mt-3 text-4xl font-semibold">
                {words.freshEdit}
                <span className="text-[#C8754D]">.</span>
              </h2>
              <p className="mt-3 text-sm text-[#647A55]">{words.sample}</p>
            </div>

            <Link
              to="/marketplace"
              className="border-b border-[#183D2B] pb-1 text-sm font-semibold"
            >
              {words.viewAll}
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <article key={product.name} className="group">
                <div className="relative h-72 overflow-hidden rounded-2xl bg-[#EAE4D6]">
                  <img
                    src={product.image}
                    alt={te ? product.te : product.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-[#F5F0E5] px-4 py-2 text-[10px] font-bold tracking-wider">
                    {te ? product.tagTe : product.tag}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-4 pt-5">
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.2em] text-[#C8754D]">
                      {te ? product.categoryTe : product.category}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold">
                      {te ? product.te : product.name}
                    </h3>
                    <p className="mt-2 text-xs text-[#647A55]">
                      📍 {product.location}
                    </p>
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="text-xl font-bold">{product.price}</p>
                    <p className="text-xs text-[#647A55]">{product.unit}</p>
                  </div>
                </div>

                <Link
                  to="/marketplace"
                  className="mt-5 block rounded-full border border-[#183D2B]/20 py-3 text-center text-sm font-semibold transition hover:bg-[#183D2B] hover:text-white"
                >
                  {words.exploreProduct}
                </Link>
              </article>
            ))}
          </div>

          <p className="mt-8 text-center text-xs text-[#647A55]">
            {words.sampleNote}
          </p>
        </section>

        {/* How It Works */}
        <section
          id="how-it-works"
          className="bg-[#183D2B] py-24 text-[#F5F0E5]"
        >
          <div className="mx-auto max-w-7xl px-6">
            <p className="text-xs font-bold tracking-[0.25em] text-[#D6A83F]">
              {words.simple}
            </p>

            <h2 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight sm:text-5xl">
              {words.onePlatform}
              <br />
              {words.manyWays}
            </h2>

            <div className="mt-14 grid gap-10 md:grid-cols-3">
              {[
                {
                  number: "01",
                  title: words.farmers,
                  description: words.farmersText,
                },
                {
                  number: "02",
                  title: words.buyers,
                  description: words.buyersText,
                },
                {
                  number: "03",
                  title: words.owners,
                  description: words.ownersText,
                },
              ].map((item) => (
                <div
                  key={item.number}
                  className="border-t border-white/20 pt-6"
                >
                  <p className="font-serif text-4xl italic text-[#D6A83F]">
                    {item.number}
                  </p>
                  <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/65">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Land Opportunities */}
        <section
          id="land"
          className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2"
        >
          <div className="overflow-hidden rounded-[2rem] bg-[#EAE4D6]">
            <img
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1000"
              alt="Agricultural land"
              className="h-[360px] w-full object-cover sm:h-[430px]"
            />
          </div>

          <div>
            <p className="text-xs font-bold tracking-[0.25em] text-[#C8754D]">
              {words.more}
            </p>

            <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
              {words.landPotential}
              <br />
              <span className="font-serif italic text-[#C8754D]">
                {words.growIt}
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-8 text-[#647A55]">
              {words.landDescription}
            </p>

            <Link
              to="/land"
              className="mt-8 inline-block rounded-full bg-[#183D2B] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#C8754D]"
            >
              {words.exploreLand}
            </Link>
          </div>
        </section>

        {/* Final Call To Action */}
        <section className="bg-[#EAE4D6] px-6 py-24 text-center">
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-bold tracking-[0.25em] text-[#C8754D]">
              {words.chapter}
            </p>

            <h2 className="mt-5 text-4xl font-semibold leading-tight sm:text-6xl">
              {words.connected}
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[#647A55]">
              {words.community}
            </p>

            <Link
              to="/register"
              className="mt-9 inline-block rounded-full bg-[#183D2B] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#C8754D]"
            >
              {words.joinCommunity}
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#183D2B] px-6 py-14 text-[#F5F0E5]">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
          <div>
            <Link to="/" className="text-2xl font-bold">
              AgriTech<span className="text-[#C8754D]">.</span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-7 text-white/60">
              {words.footerText}
            </p>
          </div>

          <div>
            <h3 className="font-semibold">{words.footerExplore}</h3>
            <div className="mt-5 flex flex-col items-start gap-3 text-sm text-white/65">
              <Link to="/marketplace" className="hover:text-[#D6A83F]">
                {words.marketplace}
              </Link>
              <Link to="/land" className="hover:text-[#D6A83F]">
                {words.land}
              </Link>
              <Link to="/login" className="hover:text-[#D6A83F]">
                {words.login}
              </Link>
              <Link to="/register" className="hover:text-[#D6A83F]">
                {words.register}
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold">Harvest & Connect</h3>
            <p className="mt-5 text-sm leading-7 text-white/60">
              {te
                ? "రైతులు, కొనుగోలుదారులు మరియు భూయజమానులను ఒకే వేదికపై కలుపుతున్నాము."
                : "Bringing farmers, buyers and landowners together on one platform."}
            </p>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-7xl border-t border-white/15 pt-6">
          <p className="text-center text-xs text-white/50">
            {words.copyright}
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Home;
