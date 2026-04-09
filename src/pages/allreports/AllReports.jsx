import Footer from "../../components/footer/Footer";
import HowItWorks from "../../components/howitworks/HowItWorks";
import Navbar from "../../components/navbar/Navbar";
import styles from "./AllReports.module.css";

import { LineChart, Line, ResponsiveContainer } from "recharts";

function AllReports() {
  // 📊 GRAPH DATA
  const data = [
    { year: "2018", reports: 1000 },
    { year: "2019", reports: 3000 },
    { year: "2020", reports: 7000 },
    { year: "2021", reports: 15000 },
    { year: "2022", reports: 40000 },
    { year: "2023", reports: 90000 },
  ];

  return (
    <div className={styles.page}>
      <Navbar />

      {/* HERO / DASHBOARD */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1>Dashboard</h1>
          <p>Track reports and community issues over time</p>

          {/* GRAPH */}
          <div className={styles.graph}>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={data}>
                <Line
                  type="monotone"
                  dataKey="reports"
                  stroke="#22c55e"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* STATS */}
          <div className={styles.stats}>
            <div>
              <h2>7,392,040</h2>
              <p>problems reported</p>
            </div>

            <div>
              <h2 className={styles.green}>2,842,429</h2>
              <p>problems fixed</p>
            </div>
          </div>
        </div>
      </section>

      {/* SEARCH (GLASS CARD) */}
      <div className={styles.searchCard}>
        <h3>Show reports in your area</h3>

        <div className={styles.searchBox}>
          <input placeholder="Enter your area" />
          <button>GO</button>
        </div>
      </div>

      {/* INFO CARDS */}
      <HowItWorks />

      <Footer />
    </div>
  );
}

export default AllReports;
