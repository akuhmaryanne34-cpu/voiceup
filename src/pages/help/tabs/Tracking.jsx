import styles from "./Tracking.module.css";
import Faq from "./Faq";

function Tracking({ search }) {
  const faq = [
    {
      q: "How do I track my report?",
      a: "Once you submit a report, it is saved and monitored. You will receive updates as your report moves through stages like review, verification, and resolution.",
    },
    {
      q: "What do the report statuses mean?",
      a: "Urgent means immediate attention is needed, ongoing means the issue is being worked on, and resolved means the issue has been fixed.",
    },
    {
      q: "Will I get notified about updates?",
      a: "Yes, updates can be sent via WhatsApp, email, or push notifications based on your preferences.",
    },
    {
      q: "Can I update my report?",
      a: "Currently, reports cannot be edited, but you can submit a new report with updated details.",
    },
  ];

  const filteredFaq = faq.filter(
    (item) =>
      item.q.toLowerCase().includes(search?.toLowerCase() || "") ||
      item.a.toLowerCase().includes(search?.toLowerCase() || ""),
  );

  return (
    <div className={styles.wrapper}>
      {/* HEADER */}
      <div className={styles.header}>
        <h2>Tracking Reports</h2>
        <p>Monitor your reports and stay updated on progress in real-time.</p>
      </div>

      {/* CONTENT */}
      <div className={styles.content}>
        <p>
          After submitting a report on VoiceUp, you don’t just send it into the
          void — you can actively track its progress and stay informed every
          step of the way. Our system is built to ensure transparency and
          accountability.
        </p>

        <p>
          Each report goes through different stages, from submission to
          verification and final resolution. This allows you to understand how
          issues are handled and ensures your voice is not ignored.
        </p>
      </div>

      {/* STATUS CARDS (🔥 VERY IMPORTANT) */}
      <div className={styles.statusGrid}>
        <div className={`${styles.statusCard} ${styles.urgent}`}>
          <h4>Urgent</h4>
          <p>Immediate attention required. High priority issue.</p>
        </div>

        <div className={`${styles.statusCard} ${styles.ongoing}`}>
          <h4>Ongoing</h4>
          <p>The issue is currently being worked on.</p>
        </div>

        <div className={`${styles.statusCard} ${styles.resolved}`}>
          <h4>Resolved</h4>
          <p>The issue has been successfully fixed.</p>
        </div>
      </div>

      {/* HIGHLIGHT */}
      <div className={styles.highlight}>
        <h4>Stay Updated</h4>
        <p>
          Enable notifications to receive real-time updates on your reports and
          never miss important changes.
        </p>
      </div>

      {/* FAQ */}
      <div className={styles.faqSection}>
        <h3>Frequently Asked Questions</h3>

        {filteredFaq.length > 0 ? (
          <Faq data={filteredFaq} />
        ) : (
          <p className={styles.noResult}>No results found for "{search}"</p>
        )}
      </div>
    </div>
  );
}

export default Tracking;
