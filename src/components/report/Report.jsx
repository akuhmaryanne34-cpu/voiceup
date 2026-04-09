import { useState } from "react";
import { useLocation } from "react-router-dom";
import { FiMapPin } from "react-icons/fi";
import Navbar from "../navbar/Navbar";
import styles from "./Report.module.css";

function Report() {
  const location = useLocation();
  const image = location.state?.image;

  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // 🔍 HANDLE GO
  const handleSubmit = () => {
    if (!query) return;

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1000);
  };

  // 📍 LOCATION
  const handleLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      () => {
        setQuery("Using your current location...");
      },
      () => {
        alert("Permission denied");
      },
    );
  };

  return (
    <section className={styles.report}>
      <Navbar />

      <div className={styles.container}>
        {/* HEADER */}
        <h1>Report, view or discuss local problems</h1>

        <p className={styles.subText}>
          Thank you for uploading your photo. We now need to locate your
          problem, so please enter a nearby street name or postcode below.
        </p>

        {/* IMAGE PREVIEW */}
        {image && (
          <div className={styles.imageBox}>
            <img src={image} alt="preview" />
          </div>
        )}

        {/* INPUT SECTION */}
        <div className={styles.inputSection}>
          <h3 className={styles.label}>
            Enter a nearby street name or postcode
          </h3>

          <div className={styles.searchBox}>
            <input
              type="text"
              placeholder="e.g. Lekki Phase 1, Yaba"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />

            <button onClick={handleSubmit}>{loading ? "..." : "Go"}</button>
          </div>

          <button onClick={handleLocation} className={styles.locationBtn}>
            <FiMapPin />
            Use my current location
          </button>
        </div>

        {/* SUCCESS */}
        {success && (
          <div className={styles.successBox}>
            Your issue is being processed. We’ll get back to you shortly.
          </div>
        )}
      </div>
    </section>
  );
}

export default Report;
