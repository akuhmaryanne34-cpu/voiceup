import { useState } from "react";
import styles from "./LocalAlerts.module.css";
import Navbar from "../../components/navbar/Navbar";
import { FiMapPin, FiBell, FiMail } from "react-icons/fi";
import {localalerts} from "../../Data/localalerts";
import Footer from "../../components/footer/Footer";

function LocalAlerts() {
  const [query, setQuery] = useState("");
  const [method, setMethod] = useState("whatsapp");
  const [message, setMessage] = useState("");

  // 🔥 MOCK REPORTS
  const reports = [
    { id: 1, title: "Flooding in Lekki", location: "Lekki" },
    { id: 2, title: "Bad road in Yaba", location: "Yaba" },
    { id: 3, title: "Power outage in Ikeja", location: "Ikeja" },
  ];

  // 📍 LOCATION
  const handleLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setQuery("Your current location");
      },
      () => {
        alert("Location permission denied");
      },
    );
  };

  // 🔔 SUBSCRIBE
  const handleSubscribe = () => {
    if (!query) {
      setMessage("Enter a location first");
      return;
    }

    const data = { query, method };

    localStorage.setItem("alerts", JSON.stringify(data));

    setMessage("✅ You will now receive alerts!");
  };

  return (
    <div className={styles.page}>
      <Navbar />

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <h1>Stay updated on issues around you</h1>
          <p>Get alerts for problems happening in your area in real-time</p>

          {/* SEARCH */}
          <div className={styles.searchBox}>
            <input
              placeholder="Enter area (Lekki, Yaba...)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button>GO</button>
          </div>

          <button onClick={handleLocation} className={styles.locationBtn}>
            <FiMapPin /> Use my current location
          </button>
        </div>
      </section>

      {/* ALERT METHODS */}
      <section className={styles.methods}>
        <div className={styles.container}>
          <h2>Select how you want to receive alerts</h2>

          <div className={styles.methodGrid}>
            <div
              className={`${styles.methodCard} ${
                method === "whatsapp" ? styles.active : ""
              }`}
              onClick={() => setMethod("whatsapp")}
            >
              <FiMapPin />
              <h4>WhatsApp Alerts</h4>
              <p>Instant updates directly on WhatsApp</p>
            </div>

            <div
              className={`${styles.methodCard} ${
                method === "email" ? styles.active : ""
              }`}
              onClick={() => setMethod("email")}
            >
              <FiMail />
              <h4>Email Alerts</h4>
              <p>Daily or weekly summaries</p>
            </div>

            <div
              className={`${styles.methodCard} ${
                method === "push" ? styles.active : ""
              }`}
              onClick={() => setMethod("push")}
            >
              <FiBell />
              <h4>Push Notifications</h4>
              <p>Real-time alerts on your device</p>
            </div>
          </div>

          <button onClick={handleSubscribe} className={styles.subscribeBtn}>
            Subscribe
          </button>

          {message && <p className={styles.message}>{message}</p>}
        </div>
      </section>

      {/* PREVIEW */}
      <div className={styles.grid}>
        {localalerts.map((r) => (
          <div key={r.id} className={styles.card}>
            <div className={styles.imageWrapper}>
              <img src={r.image} alt={r.title} />

              <span className={`${styles.status} ${styles[r.status]}`}>
                {r.status}
              </span>
            </div>

            <div className={styles.cardContent}>
              <h4>{r.title}</h4>
              <p>{r.location}</p>
              <span className={styles.date}>{r.date}</span>
            </div>
          </div>
        ))}
      </div>
      <Footer />
    </div>
  );
}

export default LocalAlerts;
