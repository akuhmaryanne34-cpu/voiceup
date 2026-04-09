import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiMapPin, FiUpload } from "react-icons/fi";
import Navbar from "../navbar/Navbar";
import AlertHeader from "../alertheader/AlertHeader";
import styles from "./Hero.module.css";

function Hero() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [coords, setCoords] = useState(null);
  const [preview, setPreview] = useState(null);

  const navigate = useNavigate();

  // 🔥 MOCK DATA
  const reports = [
    { id: 1, title: "Bullying case in school", lat: 6.5244, lng: 3.3792 },
    { id: 2, title: "Robbery incident", lat: 6.6, lng: 3.35 },
    { id: 3, title: "Poor road condition", lat: 6.53, lng: 3.4 },
  ];

  // 📏 DISTANCE
  const getDistance = (lat1, lng1, lat2, lng2) => {
    return Math.sqrt((lat1 - lat2) ** 2 + (lng1 - lng2) ** 2);
  };

  // 🔍 FILTER
  const filterReports = (lat, lng) => {
    const nearby = reports.filter((r) => {
      const dist = getDistance(lat, lng, r.lat, r.lng);
      return dist < 0.2;
    });

    setResults(nearby);
  };

  // 🌍 SEARCH
  const handleSearch = async () => {
    if (!query) return;

    setLoading(true);

    try {
      const res = await fetch(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${query}.json?access_token=${import.meta.env.VITE_MAPBOX_KEY}`,
      );

      const data = await res.json();

      if (!data.features.length) {
        setResults([]);
        setLoading(false);
        return;
      }

      const [lng, lat] = data.features[0].center;

      setCoords({ lat, lng });
      filterReports(lat, lng);
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  // 📍 CURRENT LOCATION
  const handleLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;

        setCoords({ lat, lng });
        filterReports(lat, lng);
      },
      () => {
        alert("Permission denied or location unavailable");
      },
    );
  };

  // 📤 FILE UPLOAD + PREVIEW
  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const imageUrl = URL.createObjectURL(file);

    // 🔥 SHOW PREVIEW FIRST
    setPreview(imageUrl);

    // 🔥 DELAY THEN NAVIGATE
    setTimeout(() => {
      navigate("/report", {
        state: {
          image: imageUrl,
          file: file,
        },
      });
    }, 800);
  };

  return (
    <section className={styles.hero}>
      <Navbar />

      <div className={styles.container}>
        {/* TOP */}
        <div className={styles.top}>
          <div className={styles.left}>
            <h1>Report, view or discuss local problems</h1>

            <p>
              (Bullying, poor governance, insecurity, terrorism, cultism,
              community issues and more)
            </p>
          </div>

          <div className={styles.right}>
            <AlertHeader
              type="error"
              message="A verified case needs urgent attention"
              link="/case/1"
            />
          </div>
        </div>

        {/* ACTIONS */}
        <div className={styles.actions}>
          {/* LEFT */}
          <div className={styles.leftActions}>
            <h3 className={styles.actionTitle}>
              Enter a nearby postcode or street name and area
            </h3>

            <p className={styles.actionSub}>
              e.g. Lekki Phase 1, Yaba, Ikeja, Abuja Wuse 2
            </p>

            <div className={styles.searchBox}>
              <input
                type="text"
                placeholder="Enter postcode, street or area"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />

              <button onClick={handleSearch} className={styles.goBtn}>
                {loading ? "..." : "Go"}
              </button>
            </div>

            <button onClick={handleLocation} className={styles.locationBtn}>
              <FiMapPin />
              Use my current location
            </button>

            {coords && (
              <p className={styles.resultText}>
                {results.length > 0
                  ? `Found ${results.length} report(s) near you`
                  : "No report found in your area"}
              </p>
            )}
          </div>

          {/* RIGHT */}
          <div className={styles.rightActions}>
            <h3 className={styles.actionTitle}>
              Or start a report with a photo
            </h3>

            <label className={styles.uploadCard}>
              <FiUpload />

              {!preview ? (
                <span>Browse or drag files here to upload</span>
              ) : (
                <img
                  src={preview}
                  alt="preview"
                  className={styles.previewImg}
                />
              )}

              <input
                type="file"
                accept="image/*"
                hidden
                onChange={handleFile}
              />
            </label>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
