import { useState } from "react";
import styles from "./Faq.module.css";
import { FiChevronDown } from "react-icons/fi";

function Faq({ data }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className={styles.wrapper}>
      {data.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <div key={index} className={styles.item}>
            {/* QUESTION */}
            <button className={styles.question} onClick={() => toggle(index)}>
              <span>{item.q}</span>

              <FiChevronDown
                className={`${styles.icon} ${isOpen ? styles.rotate : ""}`}
              />
            </button>

            {/* ANSWER */}
            <div
              className={`${styles.answerWrapper} ${isOpen ? styles.open : ""}`}
            >
              <div className={styles.answer}>{item.a}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Faq;
