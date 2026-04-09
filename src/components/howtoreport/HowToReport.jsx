import { FiMapPin, FiUpload, FiSend, FiEye } from "react-icons/fi";
import styles from "./HowToReport.module.css";

const steps = [
  {
    icon: <FiMapPin />,
    title: "Enter location",
    desc: "Provide a postcode, street name or use your current location",
  },
  {
    icon: <FiUpload />,
    title: "Upload photo",
    desc: "Add an image of the issue to help verification",
  },
  {
    icon: <FiSend />,
    title: "Submit report",
    desc: "Send your report to be reviewed and processed",
  },
  {
    icon: <FiEye />,
    title: "Track progress",
    desc: "Follow updates and see when the issue is resolved",
  },
];

function HowToReport() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>How to report a problem</h2>
        <p className={styles.subtitle}>Simple steps to make your voice heard</p>

        <div className={styles.grid}>
          {steps.map((step, i) => (
            <div key={i} className={styles.card}>
              <div className={styles.icon}>{step.icon}</div>

              <h3 className={styles.cardTitle}>
                {i + 1}. {step.title}
              </h3>

              <p className={styles.desc}>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowToReport;
