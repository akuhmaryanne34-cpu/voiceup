import { useEffect } from "react";
import styles from "./Trending.module.css";
import { videos } from "../../Data/videos";

function Trending() {
  useEffect(() => {
    if (
      !document.querySelector('script[src="https://www.tiktok.com/embed.js"]')
    ) {
      const script = document.createElement("script");
      script.src = "https://www.tiktok.com/embed.js";
      script.async = true;
      document.body.appendChild(script);
    } else {
      window.tiktokEmbedLoad && window.tiktokEmbedLoad();
    }
  }, []);

  return (
    <section className={styles.trending}>
      <div className={styles.container}>
        <h2 className={styles.title}>Trending Issues</h2>
        <p className={styles.subtitle}>
          Real problems people are talking about
        </p>

        <div className={styles.grid}>
          {videos.map((video, i) => {
            const videoId = video.split("/video/")[1];

            return (
              <div className={styles.videoCard}>
                <div className={styles.badge}>Emergency</div>

                <blockquote
                  className="tiktok-embed"
                  cite={video}
                  data-video-id={videoId}
                >
                  <section></section>
                </blockquote>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Trending;
