import { useState } from "react";
import styles from "./Auth.module.css";
import Navbar from "../../components/navbar/Navbar";
import Footer from "../../components/footer/Footer";

import { FiMail, FiLock, FiEye, FiEyeOff } from "react-icons/fi";

function Auth() {
  const [mode, setMode] = useState("signin");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // 🔐 HANDLE SUBMIT
  const handleSubmit = () => {
    setError("");
    setMessage("");

    if (!email) {
      setError("Email is required");
      return;
    }

    if (mode === "signup" && password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    setLoading(true);

    // fake delay (simulate backend)
    setTimeout(() => {
      setLoading(false);
      setMessage(
        mode === "signup"
          ? "Account created successfully"
          : "Signed in successfully",
      );
    }, 1500);
  };

  // 🔗 EMAIL LINK LOGIN
  const handleEmailLink = () => {
    setError("");
    setMessage("");

    if (!email) {
      setError("Enter your email first");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setMessage("Login link sent to your email");
    }, 1200);
  };

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <Navbar />

        <div className={styles.container}>
          <div className={styles.card}>
            {/* TABS */}
            <div className={styles.tabs}>
              <button
                className={mode === "signin" ? styles.active : ""}
                onClick={() => setMode("signin")}
              >
                Sign In
              </button>

              <button
                className={mode === "signup" ? styles.active : ""}
                onClick={() => setMode("signup")}
              >
                Create Account
              </button>
            </div>

            {/* SIGN UP */}
            {mode === "signup" && (
              <div className={styles.form}>
                <p className={styles.info}>
                  We collect only the minimum amount of personal data to allow
                  you to manage your reports.
                </p>

                {/* EMAIL */}
                <div className={styles.inputGroup}>
                  <FiMail />
                  <input
                    type="email"
                    placeholder="Your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={error ? styles.errorInput : ""}
                  />
                </div>

                {/* PASSWORD */}
                <div className={styles.inputGroup}>
                  <FiLock />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Choose your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={error ? styles.errorInput : ""}
                  />

                  <span
                    onClick={() => setShowPassword(!showPassword)}
                    className={styles.eye}
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </span>
                </div>

                <small className={styles.hint}>
                  Password must be at least 8 characters
                </small>

                <button onClick={handleSubmit} className={styles.mainBtn}>
                  {loading ? (
                    <span className={styles.loader}></span>
                  ) : (
                    "Create account"
                  )}
                </button>
              </div>
            )}

            {/* SIGN IN */}
            {mode === "signin" && (
              <div className={styles.form}>
                <div className={styles.inputGroup}>
                  <FiMail />
                  <input
                    type="email"
                    placeholder="Your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={error ? styles.errorInput : ""}
                  />
                </div>

                <div className={styles.inputGroup}>
                  <FiLock />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={error ? styles.errorInput : ""}
                  />

                  <span
                    onClick={() => setShowPassword(!showPassword)}
                    className={styles.eye}
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </span>
                </div>

                <button onClick={handleSubmit} className={styles.mainBtn}>
                  {loading ? (
                    <span className={styles.loader}></span>
                  ) : (
                    "Sign in"
                  )}
                </button>

                <button
                  onClick={handleEmailLink}
                  className={styles.secondaryBtn}
                >
                  {loading ? (
                    <span className={styles.loader}></span>
                  ) : (
                    "Email me a link"
                  )}
                </button>
              </div>
            )}

            {/* ERROR */}
            {error && <p className={styles.errorText}>{error}</p>}

            {/* SUCCESS */}
            {message && <p className={styles.success}>{message}</p>}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Auth;
