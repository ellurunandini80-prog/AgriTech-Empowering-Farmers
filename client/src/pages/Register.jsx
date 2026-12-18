import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import toast from "react-hot-toast";

const Register = () => {
  const { register } = useAuth();
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  const te = language === "te";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "customer",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const words = {
    en: {
      home: "Home",
      title: "Join the AgriTech community",
      subtitle: "Create your account and grow with us.",
      heading: "Create your account",
      description: "Tell us a little about yourself.",
      name: "Full name",
      namePlaceholder: "Enter your full name",
      email: "Email address",
      emailPlaceholder: "Enter your email",
      password: "Password",
      passwordPlaceholder: "Create a password",
      confirm: "Confirm password",
      confirmPlaceholder: "Re-enter your password",
      role: "I want to join as",
      customer: "Customer",
      farmer: "Farmer",
      landowner: "Landowner",
      show: "Show",
      hide: "Hide",
      submit: "Create account",
      submitting: "Creating account...",
      existing: "Already have an account?",
      login: "Sign in",
      mismatch: "Passwords do not match.",
      required: "Please fill in all fields.",
      short: "Password must be at least 6 characters.",
      success: "Account created successfully! Welcome to AgriTech.",
      failed: "Registration failed.",
      error: "Unable to register. Please try again.",
      sideTitle: "A better way to",
      sideHighlight: "grow together.",
      sideText:
        "Connect with farmers, discover fresh produce and explore new agricultural opportunities.",
      tagline: "From the soil to your doorstep.",
    },
    te: {
      home: "హోమ్",
      title: "అగ్రిటెక్ కుటుంబంలో చేరండి",
      subtitle: "మీ ఖాతాను సృష్టించి మాతో అభివృద్ధి చెందండి.",
      heading: "మీ ఖాతాను సృష్టించండి",
      description: "మీ వివరాలను నమోదు చేయండి.",
      name: "పూర్తి పేరు",
      namePlaceholder: "మీ పూర్తి పేరు నమోదు చేయండి",
      email: "ఈమెయిల్ చిరునామా",
      emailPlaceholder: "మీ ఈమెయిల్ నమోదు చేయండి",
      password: "పాస్‌వర్డ్",
      passwordPlaceholder: "పాస్‌వర్డ్ సృష్టించండి",
      confirm: "పాస్‌వర్డ్ నిర్ధారించండి",
      confirmPlaceholder: "మళ్లీ పాస్‌వర్డ్ నమోదు చేయండి",
      role: "మీరు ఏ విధంగా చేరాలనుకుంటున్నారు?",
      customer: "వినియోగదారు",
      farmer: "రైతు",
      landowner: "భూయజమాని",
      show: "చూపించు",
      hide: "దాచు",
      submit: "ఖాతా సృష్టించండి",
      submitting: "ఖాతా సృష్టిస్తోంది...",
      existing: "ఇప్పటికే ఖాతా ఉందా?",
      login: "లాగిన్",
      mismatch: "పాస్‌వర్డ్‌లు సరిపోలడం లేదు.",
      required: "దయచేసి అన్ని వివరాలను నమోదు చేయండి.",
      short: "పాస్‌వర్డ్ కనీసం 6 అక్షరాలు ఉండాలి.",
      success: "ఖాతా విజయవంతంగా సృష్టించబడింది! అగ్రిటెక్‌కు స్వాగతం.",
      failed: "రిజిస్ట్రేషన్ విఫలమైంది.",
      error: "రిజిస్ట్రేషన్ చేయలేకపోయాము. దయచేసి మళ్లీ ప్రయత్నించండి.",
      sideTitle: "కలిసి ఎదుగుదాం,",
      sideHighlight: "కలిసి అభివృద్ధి చెందుదాం.",
      sideText:
        "రైతులతో కలవండి, తాజా పంటలను కనుగొనండి మరియు వ్యవసాయ అవకాశాలను అన్వేషించండి.",
      tagline: "నేల నుంచి మీ ఇంటి వరకు.",
    },
  };

  const t = words[language] || words.en;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, email, password, confirmPassword, role } = formData;

    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      toast.error(t.required);
      return;
    }

    if (password !== confirmPassword) {
      toast.error(t.mismatch);
      return;
    }

    if (password.length < 6) {
      toast.error(t.short);
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await register(
        name.trim(),
        email.trim(),
        password,
        role
      );

      if (result?.success) {
        toast.success(t.success);
        navigate("/dashboard");
      } else {
        toast.error(result?.message || t.failed);
      }
    } catch (err) {
      toast.error(err?.message || t.error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F0E5] text-[#183D2B]">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-5 md:px-14">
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

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setLanguage(te ? "en" : "te")}
            className="rounded-full border border-[#D8D2C5] px-4 py-2 text-sm font-semibold hover:bg-white"
          >
            {te ? "English" : "తెలుగు"}
          </button>

          <Link to="/" className="hidden text-sm font-semibold sm:block">
            ← {t.home}
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <main className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-10 md:grid-cols-2 md:px-14">
        {/* Left Side */}
        <section className="hidden md:block">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-[#C8754D]">
            THE FUTURE OF AGRICULTURE
          </p>

          <h1 className="max-w-lg text-5xl font-bold leading-tight lg:text-6xl">
            {t.sideTitle}
            <span className="mt-2 block font-serif italic text-[#C8754D]">
              {t.sideHighlight}
            </span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-8 text-[#647A55]">
            {t.sideText}
          </p>

          <div className="mt-10 overflow-hidden rounded-[2rem]">
            <img
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1000"
              alt="Beautiful agricultural fields"
              className="h-72 w-full object-cover"
            />
          </div>

          <p className="mt-5 font-serif text-lg italic text-[#647A55]">
            "{t.tagline}"
          </p>
        </section>

        {/* Registration Form */}
        <section className="mx-auto w-full max-w-md">
          <div className="mb-8 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#C8754D]">
              HARVEST & CONNECT
            </p>

            <h2 className="text-3xl font-bold sm:text-4xl">
              {t.title}
            </h2>

            <p className="mt-3 text-sm text-[#647A55]">
              {t.subtitle}
            </p>
          </div>

          <div className="rounded-3xl border border-[#E5DDCE] bg-white p-7 shadow-sm sm:p-9">
            <h3 className="text-2xl font-bold">{t.heading}</h3>

            <p className="mt-2 text-sm text-gray-500">
              {t.description}
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold"
                >
                  {t.name}
                </label>

                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={t.namePlaceholder}
                  autoComplete="name"
                  required
                  className="w-full rounded-xl border border-[#DED8CC] bg-[#FAF9F5] px-4 py-3.5 text-sm outline-none focus:border-[#647A55] focus:ring-2 focus:ring-[#647A55]/20"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold"
                >
                  {t.email}
                </label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={t.emailPlaceholder}
                  autoComplete="email"
                  required
                  className="w-full rounded-xl border border-[#DED8CC] bg-[#FAF9F5] px-4 py-3.5 text-sm outline-none focus:border-[#647A55] focus:ring-2 focus:ring-[#647A55]/20"
                />
              </div>

              {/* Role */}
              <div>
                <label
                  htmlFor="role"
                  className="mb-2 block text-sm font-semibold"
                >
                  {t.role}
                </label>

                <select
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#DED8CC] bg-[#FAF9F5] px-4 py-3.5 text-sm outline-none focus:border-[#647A55] focus:ring-2 focus:ring-[#647A55]/20"
                >
                  <option value="customer">{t.customer}</option>
                  <option value="farmer">{t.farmer}</option>
                  <option value="landowner">{t.landowner}</option>
                </select>
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold"
                >
                  {t.password}
                </label>

                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder={t.passwordPlaceholder}
                    autoComplete="new-password"
                    required
                    className="w-full rounded-xl border border-[#DED8CC] bg-[#FAF9F5] px-4 py-3.5 pr-16 text-sm outline-none focus:border-[#647A55] focus:ring-2 focus:ring-[#647A55]/20"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#647A55]"
                  >
                    {showPassword ? t.hide : t.show}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-2 block text-sm font-semibold"
                >
                  {t.confirm}
                </label>

                <input
                  id="confirmPassword"
                  type={showPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder={t.confirmPlaceholder}
                  autoComplete="new-password"
                  required
                  className="w-full rounded-xl border border-[#DED8CC] bg-[#FAF9F5] px-4 py-3.5 text-sm outline-none focus:border-[#647A55] focus:ring-2 focus:ring-[#647A55]/20"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-full bg-[#183D2B] py-4 text-sm font-bold text-white transition hover:bg-[#647A55] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? t.submitting : t.submit}
                {!isSubmitting && " →"}
              </button>
            </form>

            <div className="my-7 border-t border-[#EAE5DA]" />

            <p className="text-center text-sm text-gray-600">
              {t.existing}{" "}
              <Link
                to="/login"
                className="font-bold text-[#C8754D] hover:underline"
              >
                {t.login}
              </Link>
            </p>
          </div>

          <p className="mt-7 text-center text-xs text-[#647A55]">
            © 2026 AgriTech · Harvest & Connect
          </p>
        </section>
      </main>
    </div>
  );
};

export default Register;
