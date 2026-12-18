import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import toast from "react-hot-toast";

const Login = () => {
  const { login } = useAuth();
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  const te = language === "te";

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const words = {
    en: {
      home: "Home",
      welcome: "Welcome back.",
      subtitle: "Sign in to continue to your AgriTech account.",
      login: "Sign in to AgriTech",
      description: "Connect with farmers, customers and opportunities.",
      email: "Email address",
      emailPlaceholder: "Enter your email",
      password: "Password",
      passwordPlaceholder: "Enter your password",
      show: "Show",
      hide: "Hide",
      forgot: "Forgot password?",
      signIn: "Sign in",
      signingIn: "Signing in...",
      noAccount: "Don't have an account?",
      register: "Create an account",
      invalid: "Please enter your email and password.",
      success: "Login successful! Welcome to AgriTech.",
      failed: "Invalid email or password.",
      error: "Unable to sign in. Please try again.",
    },
    te: {
      home: "హోమ్",
      welcome: "తిరిగి స్వాగతం.",
      subtitle: "మీ అగ్రిటెక్ ఖాతాలో కొనసాగడానికి లాగిన్ అవ్వండి.",
      login: "అగ్రిటెక్‌లో లాగిన్ అవ్వండి",
      description: "రైతులు, వినియోగదారులు మరియు అవకాశాలతో కలవండి.",
      email: "ఈమెయిల్ చిరునామా",
      emailPlaceholder: "మీ ఈమెయిల్ నమోదు చేయండి",
      password: "పాస్‌వర్డ్",
      passwordPlaceholder: "మీ పాస్‌వర్డ్ నమోదు చేయండి",
      show: "చూపించు",
      hide: "దాచు",
      forgot: "పాస్‌వర్డ్ మర్చిపోయారా?",
      signIn: "లాగిన్",
      signingIn: "లాగిన్ అవుతోంది...",
      noAccount: "ఖాతా లేదా?",
      register: "కొత్త ఖాతా సృష్టించండి",
      invalid: "దయచేసి ఈమెయిల్ మరియు పాస్‌వర్డ్ నమోదు చేయండి.",
      success: "లాగిన్ విజయవంతమైంది! అగ్రిటెక్‌కు స్వాగతం.",
      failed: "ఈమెయిల్ లేదా పాస్‌వర్డ్ తప్పుగా ఉంది.",
      error: "లాగిన్ చేయలేకపోయాము. దయచేసి మళ్లీ ప్రయత్నించండి.",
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

    if (!formData.email.trim() || !formData.password) {
      toast.error(t.invalid);
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await login(
        formData.email.trim(),
        formData.password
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
            <h2 className="text-xl font-bold tracking-tight">
              AgriTech.
            </h2>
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

          <Link
            to="/"
            className="hidden text-sm font-semibold hover:text-[#C8754D] sm:block"
          >
            ← {t.home}
          </Link>
        </div>
      </nav>

      {/* Centered Login Form */}
      <main className="flex min-h-[80vh] items-center justify-center px-5 py-12">
        <section className="w-full max-w-md">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#183D2B] text-2xl text-white">
              🌱
            </div>

            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#C8754D]">
              HARVEST & CONNECT
            </p>

            <h1 className="text-4xl font-bold tracking-tight">
              {t.welcome}
            </h1>

            <p className="mt-3 text-sm leading-6 text-[#647A55]">
              {t.subtitle}
            </p>
          </div>

          <div className="rounded-3xl border border-[#E5DDCE] bg-white p-7 shadow-sm sm:p-9">
            <h2 className="text-2xl font-bold">
              {t.login}
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              {t.description}
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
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
                  className="w-full rounded-xl border border-[#DED8CC] bg-[#FAF9F5] px-4 py-3.5 text-sm outline-none transition focus:border-[#647A55] focus:ring-2 focus:ring-[#647A55]/20"
                />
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
                    autoComplete="current-password"
                    required
                    className="w-full rounded-xl border border-[#DED8CC] bg-[#FAF9F5] px-4 py-3.5 pr-16 text-sm outline-none transition focus:border-[#647A55] focus:ring-2 focus:ring-[#647A55]/20"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#647A55] hover:text-[#C8754D]"
                  >
                    {showPassword ? t.hide : t.show}
                  </button>
                </div>
              </div>

              <div className="flex justify-end">
                <span className="text-xs text-gray-400">
                  {t.forgot}
                </span>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-full bg-[#183D2B] py-4 text-sm font-bold text-white transition hover:bg-[#647A55] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? t.signingIn : t.signIn}
                {!isSubmitting && " →"}
              </button>
            </form>

            <div className="my-7 border-t border-[#EAE5DA]" />

            <p className="text-center text-sm text-gray-600">
              {t.noAccount}{" "}
              <Link
                to="/register"
                className="font-bold text-[#C8754D] hover:underline"
              >
                {t.register}
              </Link>
            </p>
          </div>

          <p className="mt-7 text-center text-xs tracking-wide text-[#647A55]">
            © 2026 AgriTech · Harvest & Connect
          </p>
        </section>
      </main>
    </div>
  );
};

export default Login;
