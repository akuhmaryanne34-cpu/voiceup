import styles from "./GettingStarted.module.css";
import Faq from "./Faq";

function GettingStarted({ search }) {
  const faq = [
    {
      q: "What is VoiceUp?",
      a: "VoiceUp is a platform that empowers citizens to report real-life issues happening in their communities such as poor roads, flooding, insecurity, and more. It helps bring visibility and accountability to local problems.",
    },
    {
      q: "How do I begin?",
      a: "Simply enter your location or upload an image of the issue. The platform will guide you through submitting your report and tracking its progress.",
    },
    {
      q: "Is VoiceUp free to use?",
      a: "Yes, VoiceUp is completely free. Anyone can report issues and explore community problems without any cost.",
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
        <h2>Getting Started</h2>
        <p>
          Learn how to begin using VoiceUp and make your voice count in your
          community.
        </p>
      </div>

      {/* CONTENT */}
      <div className={styles.content}>
        <p>
          VoiceUp is designed to help individuals identify, report, and track
          real-world problems in their communities. Whether you're dealing with
          infrastructure damage, environmental hazards, or safety concerns, the
          platform provides a simple and effective way to take action.
        </p>

        <p>
          Getting started is easy. You can search for your location, use your
          current location, or upload an image of the issue you want to report.
          Once submitted, your report becomes part of a larger system aimed at
          improving visibility and encouraging faster response.
        </p>

        <p>
          VoiceUp is not just about reporting problems — it’s about creating
          awareness, empowering communities, and driving meaningful change.
          Every report you submit contributes to a more transparent and
          responsive environment.
        </p>
      </div>

      {/* HIGHLIGHT */}
      <div className={styles.highlight}>
        <h4>Start in Seconds</h4>
        <p>
          You don’t need an account to begin. Just enter your location or upload
          a photo and submit your report instantly.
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

export default GettingStarted;
