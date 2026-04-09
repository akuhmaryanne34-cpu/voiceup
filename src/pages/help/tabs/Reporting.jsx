import styles from "./Reporting.module.css";
import Faq from "./Faq";

function Reporting({ search }) {
  const faq = [
    {
      q: "How do I report an issue?",
      a: "You can report an issue by entering your location or uploading a photo directly from your device. Once you provide details, submit your report and it will be processed immediately.",
    },
    {
      q: "What kind of issues can I report?",
      a: "You can report issues such as bad roads, flooding, insecurity, power outages, environmental hazards, and other community problems.",
    },
    {
      q: "Do I need an account to report?",
      a: "No, you can report issues without creating an account. However, having an account allows you to track reports and receive updates.",
    },
    {
      q: "Can I report anonymously?",
      a: "Yes, VoiceUp allows anonymous reporting, especially for sensitive issues where privacy is important.",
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
        <h2>Reporting Issues</h2>
        <p>
          Learn how to report problems quickly and effectively in your
          community.
        </p>
      </div>

      {/* CONTENT */}
      <div className={styles.content}>
        <p>
          VoiceUp makes it simple and accessible for anyone to report real-life
          issues happening in their community. Whether it’s a damaged road,
          flooding, power outage, or a safety concern, you can quickly raise
          awareness and take action.
        </p>

        <p>
          You can start by entering your location manually or using your current
          location. This ensures the issue is mapped correctly and associated
          with the right area.
        </p>

        <p>
          Adding a photo is highly recommended. It provides visual proof and
          helps others understand the seriousness of the issue, making your
          report more impactful and credible.
        </p>
      </div>

      {/* STEPS (🔥 PREMIUM ADDITION) */}
      <div className={styles.steps}>
        <div className={styles.stepCard}>
          <span>01</span>
          <h4>Enter Location</h4>
          <p>Search your area or use your current location.</p>
        </div>

        <div className={styles.stepCard}>
          <span>02</span>
          <h4>Upload Evidence</h4>
          <p>Add a photo to make your report more credible.</p>
        </div>

        <div className={styles.stepCard}>
          <span>03</span>
          <h4>Describe the Issue</h4>
          <p>Clearly explain what is happening and its impact.</p>
        </div>

        <div className={styles.stepCard}>
          <span>04</span>
          <h4>Submit Report</h4>
          <p>Your issue is recorded and ready for tracking.</p>
        </div>
      </div>

      {/* HIGHLIGHT */}
      <div className={styles.highlight}>
        <h4>Tip</h4>
        <p>
          The clearer your report, the faster it can be verified and addressed.
          Always include accurate details and images when possible.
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

export default Reporting;
