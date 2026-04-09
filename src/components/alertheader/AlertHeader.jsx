import { Link } from "react-router-dom";
import { FiAlertTriangle, FiCheckCircle, FiInfo } from "react-icons/fi";
import styles from "./AlertHeader.module.css";

function AlertHeader({
  message = "A verified case requires urgent public attention",
  link = "/case/1",
  type = "success", // success | error | info
}) {
  const iconMap = {
    success: <FiCheckCircle />,
    error: <FiAlertTriangle />,
    info: <FiInfo />,
  };

  return (
    <div className={`${styles.container} ${styles[type]}`}>
      <div className={styles.inner}>
        <div className={styles.content}>
          {/* Icon */}
          <span className={styles.icon}>{iconMap[type]}</span>

          {/* Text */}
          <p className={styles.text}>
            {message}
            <Link to={link} className={styles.link}>
              View case →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default AlertHeader;
