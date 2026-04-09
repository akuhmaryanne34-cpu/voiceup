import { FiMic, FiTwitter, FiInstagram, FiMail } from "react-icons/fi";
import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* LEFT - BRAND */}
        <div className={styles.brand}>
          <div className={styles.logo}>
            <FiMic />
            <span>
              Vo <FiMic />
              ceUp
            </span>
          </div>

          <p>
            A platform to report, track and solve real problems in your
            community.
          </p>

          {/* SOCIALS */}
          <div className={styles.socials}>
            <FiTwitter />
            <FiInstagram />
            <FiMail />
          </div>
        </div>

        {/* LINKS */}
        <div className={styles.links}>
          <h4>Explore</h4>
          <a href="#">All Reports</a>
          <a href="#">Local Alerts</a>
          <a href="#">Help</a>
        </div>

        {/* CONTACT */}
        <div className={styles.links}>
          <h4>Contact</h4>
          <a href="#">support@voiceup.com</a>
          <a href="#">+234 800 000 0000</a>
        </div>

        {/* NEWSLETTER */}
        <div className={styles.newsletter}>
          <h4>Stay updated</h4>
          <p>Get alerts and updates from your area</p>

          <div className={styles.inputBox}>
            <input type="email" placeholder="Enter your email" />
            <button>Join</button>
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div className={styles.bottom}>
        © {new Date().getFullYear()} VoiceUp. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
