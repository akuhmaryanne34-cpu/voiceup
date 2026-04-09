import styles from "./HowItWorks.module.css";
import { FiMapPin, FiAlertCircle, FiShield } from "react-icons/fi";

function HowItWorks() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* HEADER */}
        <div className={styles.header}>
          <h2>How it works</h2>
          <p>Report issues in your area in just a few steps</p>
        </div>

        {/* CARDS */}
        <div className={styles.grid}>
          {/* STEP 1 */}
          <div className={styles.card}>
            <div className={styles.icon}>
              <FiMapPin size={22} />
            </div>

            <h4>How to report a problem</h4>
            <p>
              Enter your location, upload a photo and describe the issue. It
              only takes a few seconds.
            </p>

            <span className={styles.step}>01</span>
          </div>

          {/* STEP 2 */}
          <div className={styles.card}>
            <div className={styles.icon}>
              <FiAlertCircle size={22} />
            </div>

            <h4>What you can report</h4>
            <p>
              Bad roads, flooding, insecurity, electricity issues, environmental
              hazards and more.
            </p>

            <span className={styles.step}>02</span>
          </div>

          {/* STEP 3 */}
          <div className={styles.card}>
            <div className={styles.icon}>
              <FiShield size={22} />
            </div>

            <h4>Why your report matters</h4>
            <p>
              Your report helps bring attention to real problems and pushes for
              faster solutions in your community.
            </p>

            <span className={styles.step}>03</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
