import React, { useState } from "react";
import styles from "./FlipBook.module.scss";
import { Page } from "../Page/Page";
console.log(styles);

export const FlipBook = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const nextPage = () =>
    setCurrentPage((prev) => Math.min(prev + 1, page.length - 2));
  const prevPage = () => setCurrentPage((prev) => Math.max(prev - 2, 0));

  return (
    <div className={styles.flipbookWrapper}>
      <div className={styles.magazinViewport}>Cover start</div>
      <Page currentPage={currentPage} />
      <div className={styles.magazinViewport}>Cover end</div>

      <div className={styles.flipButtons}>
        <button type="button" className={styles.prevButton}>
          ← Previous page
        </button>
        <button type="button" className={styles.nextButton}>
          Next page →
        </button>
      </div>
    </div>
  );
};
