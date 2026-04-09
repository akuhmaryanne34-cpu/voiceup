import styles from "./Account.module.css";
import Faq from "./Faq";

function Account({ search }) {
  const faq = [
    {
      q: "Do I need an account to use VoiceUp?",
      a: "No, you can report issues without creating an account. However, creating an account allows you to track reports, receive updates, and manage your preferences.",
    },
    {
      q: "How do I manage my notifications?",
      a: "You can choose how you want to receive updates — via WhatsApp, email, or push notifications. These settings can be adjusted anytime.",
    },
    {
      q: "Is my personal information safe?",
      a: "Yes. VoiceUp prioritizes your privacy. Your personal data is securely stored and never shared without your consent.",
    },
    {
      q: "Can I stay anonymous when reporting?",
      a: "Absolutely. You can choose to submit reports anonymously, especially when dealing with sensitive or security-related issues.",
    },
  ];

  const filteredFaq = faq.filter(
    (item) =>
      item.q.toLowerCase().includes(search.toLowerCase()) ||
      item.a.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className={styles.wrapper}>
      {/* HEADER */}
      <div className={styles.header}>
        <h2>Account & Privacy</h2>
        <p>
          Manage your account, control your data, and stay secure while using
          VoiceUp.
        </p>
      </div>

      {/* CONTENT BLOCK */}
      <div className={styles.content}>
        <p>
          Your VoiceUp account is designed to give you full control over how you
          interact with the platform. While it is not mandatory to create an
          account, having one unlocks additional features that improve your
          overall experience.
        </p>

        <p>
          With an account, you can track all your submitted reports, receive
          updates, and stay informed about issues in your area. It also allows
          you to customize how you receive alerts, whether through WhatsApp,
          email, or push notifications.
        </p>

        <p>
          Privacy is a core part of VoiceUp. We understand that many reports can
          be sensitive, and users may not always feel comfortable sharing their
          identity. That is why we provide the option to report anonymously.
          Your safety and comfort always come first.
        </p>

        <p>
          All user data is securely handled and protected using modern
          standards. VoiceUp does not sell or misuse your personal information.
          You remain in control of your data at all times.
        </p>

        <p>
          Additionally, you can manage your preferences easily. Whether you want
          to reduce notifications, update your contact details, or change alert
          methods, everything can be done seamlessly within your account
          settings.
        </p>
      </div>

      {/* HIGHLIGHT BOX */}
      <div className={styles.highlight}>
        <h4>Your Privacy Matters</h4>
        <p>
          You can report issues anonymously and stay protected while
          contributing to your community. VoiceUp ensures your safety comes
          first.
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

export default Account;
