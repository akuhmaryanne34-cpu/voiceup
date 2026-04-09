import { useState } from "react";
import styles from "./Help.module.css";
import Navbar from "../../components/navbar/Navbar";
import Footer from "../../components/footer/Footer";

import { FiBook, FiUpload, FiActivity, FiUser } from "react-icons/fi";

import GettingStarted from "./tabs/GettingStarted";
import Reporting from "./tabs/Reporting";
import Tracking from "./tabs/Tracking";
import Account from "./tabs/Account";

function Help() {
  const [activeTab, setActiveTab] = useState("gettingStarted");
  const [search, setSearch] = useState("");

  return (
    <div className={styles.page}>
      {/* HERO */}
      <section className={styles.hero}>
        <Navbar />

        <div className={styles.heroContent}>
          <h1>Help Center</h1>
          <p>Find answers, guides and support for using VoiceUp</p>

          {/* SEARCH */}
          <div className={styles.searchBox}>
            <input
              type="text"
              placeholder="Search for help (e.g. reporting, alerts...)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className={styles.main}>
        <div className={styles.container}>
          {/* SIDEBAR */}
          <div className={styles.sidebar}>
            <button
              className={activeTab === "gettingStarted" ? styles.active : ""}
              onClick={() => setActiveTab("gettingStarted")}
            >
              <FiBook /> Getting Started
            </button>

            <button
              className={activeTab === "reporting" ? styles.active : ""}
              onClick={() => setActiveTab("reporting")}
            >
              <FiUpload /> Reporting Issues
            </button>

            <button
              className={activeTab === "tracking" ? styles.active : ""}
              onClick={() => setActiveTab("tracking")}
            >
              <FiActivity /> Tracking Reports
            </button>

            <button
              className={activeTab === "account" ? styles.active : ""}
              onClick={() => setActiveTab("account")}
            >
              <FiUser /> Account & Privacy
            </button>
          </div>

          {/* CONTENT */}
          <div className={styles.content}>
            <div key={activeTab} className={styles.fade}>
              {activeTab === "gettingStarted" && (
                <GettingStarted search={search} />
              )}

              {activeTab === "reporting" && <Reporting search={search} />}

              {activeTab === "tracking" && <Tracking search={search} />}

              {activeTab === "account" && <Account search={search} />}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Help;
