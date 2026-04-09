import { Link, NavLink } from "react-router-dom";
import { FiMic, FiMenu, FiX } from "react-icons/fi";
import { useState } from "react";
import styles from "./Navbar.module.css";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className={styles.navbar}>
        {/* Logo */}
        <Link to="/" className={styles.logo}>
          <FiMic />
          <span>VoiceUp</span>
        </Link>

        {/* Desktop Links */}
        <div className={styles.navLinks}>
          <NavLink to="/" className={styles.link}>
            Home
          </NavLink>
          <NavLink to="/allreports" className={styles.link}>
            All Reports
          </NavLink>
          <NavLink to="/localalerts" className={styles.link}>
            Local Alerts
          </NavLink>
          <NavLink to="/help" className={styles.link}>
            Help
          </NavLink>
        </div>

        {/* Right */}
        <div className={styles.actions}>
          <Link to="/auth" className={styles.signIn}>
            Sign In
          </Link>

          <button className={styles.menuBtn} onClick={() => setOpen(true)}>
            <FiMenu />
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      {open && (
        <div className={styles.mobileOverlay}>
          <button className={styles.closeBtn} onClick={() => setOpen(false)}>
            <FiX />
          </button>

          <div className={styles.mobileContent}>
            <NavLink to="/" onClick={() => setOpen(false)}>
              Home
            </NavLink>

            <NavLink to="/allreports" onClick={() => setOpen(false)}>
              All Reports
            </NavLink>

            <NavLink to="/localalerts" onClick={() => setOpen(false)}>
              Local Alerts
            </NavLink>

            <NavLink to="/help" onClick={() => setOpen(false)}>
              Help
            </NavLink>

            <Link
              to="/auth"
              className={styles.mobileSignIn}
              onClick={() => setOpen(false)}
            >
              Sign In
            </Link>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
