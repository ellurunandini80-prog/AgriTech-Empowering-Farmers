
import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../services/api";

const Land = () => {
  const [lands, setLands] = useState([]);
  const [search, setSearch] = useState("");
  const [minAcres, setMinAcres] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchLand();
  }, []);

  const fetchLand = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/land");

      const landData =
        response.data?.data ||
        response.data?.lands ||
        [];

      setLands(Array.isArray(landData) ? landData : []);
    } catch (err) {
      console.error("Land fetching error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load land listings. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const filteredLands = useMemo(() => {
    return lands.filter((land) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        land.title?.toLowerCase().includes(searchText) ||
        land.location?.toLowerCase().includes(searchText) ||
        land.soil?.toLowerCase().includes(searchText);

      const matchesAcres =
        minAcres === "all" ||
        Number(land.acres) >= Number(minAcres);

      return matchesSearch && matchesAcres;
    });
  }, [lands, search, minAcres]);

  const contactOwner = (land) => {
    const email = land.landowner?.email;

    if (!email) {
      toast.error("Owner email is not available.");
      return;
    }

    const subject = encodeURIComponent(
      `Enquiry about ${land.title}`
    );

    const body = encodeURIComponent(
      `Hello,\n\nI am interested in your agricultural land listed on AgriTech.\n\nLand: ${land.title}\nLocation: ${land.location}\nArea: ${land.acres} acres\nMonthly Rent: ₹${Number(
        land.price
      ).toLocaleString("en-IN")}\n\nPlease share more details.\n\nThank you.`
    );

    const gmailUrl =
      `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        email
      )}&su=${subject}&body=${body}`;

    window.open(gmailUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="land-page">
      <style>{`
        .land-page {
          min-height: 100vh;
          background: #faf9f4;
          color: #263d30;
          font-family: Arial, sans-serif;
        }

        .land-navbar {
          height: 76px;
          padding: 0 8%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: #fff;
          border-bottom: 1px solid #eeeae0;
        }

        .land-brand {
          font-size: 22px;
          font-weight: 800;
          color: #234b37;
          text-decoration: none;
        }

        .land-brand span {
          font-size: 10px;
          letter-spacing: 2px;
          display: block;
          color: #a47b4e;
          margin-top: 3px;
        }

        .land-nav-links {
          display: flex;
          gap: 25px;
          align-items: center;
        }

        .land-nav-links a {
          color: #334c3d;
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
        }

        .land-hero {
          background: #174b35;
          color: white;
          padding: 85px 9%;
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          align-items: center;
          gap: 50px;
        }

        .land-hero small {
          color: #e5c15c;
          letter-spacing: 3px;
          font-weight: 700;
        }

        .land-hero h1 {
          font-size: clamp(35px, 5vw, 58px);
          line-height: 1.15;
          margin: 20px 0;
        }

        .land-hero h1 span {
          color: #edc45b;
          font-style: italic;
        }

        .land-hero p {
          line-height: 1.8;
          color: #e1e9e2;
          max-width: 520px;
        }

        .land-hero img {
          width: 100%;
          height: 300px;
          object-fit: cover;
          border-radius: 22px;
        }

        .land-hero-actions {
          display: flex;
          gap: 15px;
          flex-wrap: wrap;
          margin-top: 28px;
        }

        .land-button {
          display: inline-block;
          border: none;
          border-radius: 30px;
          padding: 14px 24px;
          background: #edc34e;
          color: #263d30;
          text-decoration: none;
          font-weight: 700;
          cursor: pointer;
        }

        .land-button-outline {
          background: transparent;
          border: 1px solid white;
          color: white;
        }

        .land-content {
          max-width: 1200px;
          margin: auto;
          padding: 75px 25px;
        }

        .land-heading small {
          color: #a47b4e;
          letter-spacing: 3px;
          font-weight: 700;
        }

        .land-heading h2 {
          font-size: 34px;
          margin: 12px 0;
        }

        .land-heading p {
          color: #718075;
        }

        .land-filters {
          margin: 35px 0;
          background: white;
          padding: 22px;
          border-radius: 15px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          box-shadow: 0 5px 25px rgba(0,0,0,0.04);
        }

        .land-filters label {
          font-size: 13px;
          font-weight: 700;
          display: block;
          margin-bottom: 10px;
        }

        .land-filters input,
        .land-filters select {
          width: 100%;
          padding: 14px;
          border: 1px solid #e5e5dc;
          border-radius: 9px;
          background: #fafaf6;
          outline-color: #397252;
          box-sizing: border-box;
        }

        .land-results-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin: 35px 0 22px;
        }

        .land-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 25px;
        }

        .land-card {
          background: white;
          border-radius: 17px;
          overflow: hidden;
          box-shadow: 0 8px 30px rgba(0,0,0,0.06);
          border: 1px solid #efeee8;
        }

        .land-card-image {
          height: 205px;
          position: relative;
          background: #e9eee6;
        }

        .land-card-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .land-status {
          position: absolute;
          top: 15px;
          left: 15px;
          background: #f4f0df;
          color: #35533d;
          border-radius: 20px;
          padding: 8px 13px;
          font-size: 12px;
          font-weight: 700;
        }

        .land-card-body {
          padding: 22px;
        }

        .land-location {
          color: #a47b4e;
          font-size: 12px;
          margin-bottom: 12px;
        }

        .land-card-body h3 {
          margin: 0 0 12px;
          font-size: 20px;
        }

        .land-description {
          color: #718075;
          font-size: 13px;
          line-height: 1.7;
          min-height: 42px;
        }

        .land-details {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px;
          margin: 23px 0;
        }

        .land-details small {
          color: #879087;
          display: block;
          margin-bottom: 6px;
        }

        .land-details strong {
          font-size: 14px;
        }

        .land-card-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          border-top: 1px solid #eee;
          padding-top: 18px;
        }

        .land-price small {
          color: #7b887d;
          display: block;
          margin-bottom: 5px;
        }

        .land-price strong {
          font-size: 21px;
          color: #234b37;
        }

        .land-contact {
          border: none;
          border-radius: 25px;
          padding: 12px 17px;
          color: white;
          background: #24573c;
          cursor: pointer;
          font-weight: 700;
        }

        .land-contact:hover {
          background: #397252;
        }

        .land-empty {
          background: white;
          border-radius: 16px;
          padding: 65px 20px;
          text-align: center;
          color: #718075;
        }

        .land-empty h3 {
          color: #294a37;
        }

        .land-footer {
          background: #174b35;
          color: white;
          text-align: center;
          padding: 30px 15px;
          font-size: 13px;
        }

        .land-footer a {
          color: #edc34e;
          text-decoration: none;
        }

        @media(max-width: 700px) {
          .land-hero {
            grid-template-columns: 1fr;
            padding: 55px 7%;
          }

          .land-hero img {
            height: 220px;
          }

          .land-filters {
            grid-template-columns: 1fr;
          }

          .land-navbar {
            padding: 0 5%;
          }

          .land-nav-links {
            gap: 12px;
          }

          .land-nav-links a {
            font-size: 12px;
          }
        }
      `}</style>

      {/* Navigation */}
      <nav className="land-navbar">
        <Link to="/" className="land-brand">
          AgriTech.
          <span>LAND CONNECT</span>
        </Link>

        <div className="land-nav-links">
          <Link to="/">Home</Link>
          <Link to="/marketplace">Marketplace</Link>
          <Link to="/dashboard">Dashboard</Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="land-hero">
        <div>
          <small>LAND CONNECT · GROW TOGETHER</small>

          <h1>
            Find the right land.
            <br />
            <span>Grow your future.</span>
          </h1>

          <p>
            Discover agricultural land for lease, explore farming
            opportunities and connect with landowners through AgriTech.
          </p>

          <div className="land-hero-actions">
            <a href="#available-land" className="land-button">
              Find available land ↓
            </a>

            <Link
              to="/add-land"
              className="land-button land-button-outline"
            >
              List your land ↗
            </Link>
          </div>
        </div>

        <img
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1000"
          alt="Beautiful agricultural farmland"
        />
      </section>

      {/* Land listings */}
      <main className="land-content" id="available-land">
        <div className="land-heading">
          <small>EXPLORE OPPORTUNITIES</small>
          <h2>Agricultural land listings.</h2>
          <p>Discover land that matches your farming plans.</p>
        </div>

        {/* Search and filters */}
        <div className="land-filters">
          <div>
            <label>Search by location, name or soil</label>
            <input
              type="text"
              placeholder="Example: Chittoor, Red Soil..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div>
            <label>Minimum land area</label>
            <select
              value={minAcres}
              onChange={(e) => setMinAcres(e.target.value)}
            >
              <option value="all">All land sizes</option>
              <option value="1">1+ acres</option>
              <option value="3">3+ acres</option>
              <option value="5">5+ acres</option>
              <option value="10">10+ acres</option>
            </select>
          </div>
        </div>

        <div className="land-results-heading">
          <h3>Available properties</h3>
          <span>{filteredLands.length} listings</span>
        </div>

        {loading ? (
          <div className="land-empty">
            <h3>Loading land listings...</h3>
            <p>Please wait while we fetch available properties.</p>
          </div>
        ) : error ? (
          <div className="land-empty">
            <h3>Unable to load listings</h3>
            <p>{error}</p>
            <button className="land-button" onClick={fetchLand}>
              Try again
            </button>
          </div>
        ) : filteredLands.length === 0 ? (
          <div className="land-empty">
            <div style={{ fontSize: 35 }}>🌱</div>
            <h3>No land found</h3>
            <p>
              No matching land has been listed yet. Landowners can
              register and add their properties.
            </p>
          </div>
        ) : (
          <div className="land-grid">
            {filteredLands.map((land) => (
              <article className="land-card" key={land._id}>
                <div className="land-card-image">
                  <img
                    src={
                      land.image ||
                      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800"
                    }
                    alt={land.title}
                  />

                  <span className="land-status">
                    Available for lease
                  </span>
                </div>

                <div className="land-card-body">
                  <div className="land-location">
                    📍 {land.location}
                  </div>

                  <h3>{land.title}</h3>

                  <p className="land-description">
                    {land.description ||
                      "Agricultural land available for cultivation and farming."}
                  </p>

                  <div className="land-details">
                    <div>
                      <small>Land area</small>
                      <strong>{land.acres} acres</strong>
                    </div>

                    <div>
                      <small>Soil type</small>
                      <strong>{land.soil}</strong>
                    </div>

                    <div>
                      <small>Water facility</small>
                      <strong>{land.water}</strong>
                    </div>

                    <div>
                      <small>Landowner</small>
                      <strong>
                        {land.landowner?.name || "Landowner"}
                      </strong>
                    </div>
                  </div>

                  <div className="land-card-bottom">
                    <div className="land-price">
                      <small>Monthly rent</small>
                      <strong>
                        ₹{Number(land.price).toLocaleString("en-IN")}
                      </strong>
                    </div>

                    <button
                      className="land-contact"
                      onClick={() => contactOwner(land)}
                    >
                      Contact owner ↗
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      {/* Landowner CTA */}
      <section
        style={{
          textAlign: "center",
          padding: "75px 20px",
          background: "#f0eee5",
        }}
      >
        <small
          style={{
            color: "#a47b4e",
            letterSpacing: "3px",
            fontWeight: "bold",
          }}
        >
          FOR LANDOWNERS
        </small>

        <h2 style={{ fontSize: "34px", color: "#234b37" }}>
          Have agricultural land?
          <br />
          <span style={{ color: "#bd895d", fontStyle: "italic" }}>
            Put it to opportunity.
          </span>
        </h2>

        <p style={{ color: "#718075", lineHeight: 1.8 }}>
          Connect with farmers and people looking for agricultural land.
          Create your account to get started.
        </p>

        <Link
          to="/add-land"
          className="land-button"
          style={{
            background: "#24573c",
            color: "white",
            marginTop: "15px",
          }}
        >
          List your land ↗
        </Link>
      </section>

      {/* Footer */}
      <footer className="land-footer">
        <p>
          © 2026 AgriTech — Harvest & Connect. Growing opportunities
          together.
        </p>

        <Link to="/">Back to Home</Link>
      </footer>
    </div>
  );
};

export default Land;
