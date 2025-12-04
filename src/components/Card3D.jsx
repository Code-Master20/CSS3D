import React from "react";
import styles from "./Card3D.module.css";

function Card3D() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <h3 className={styles.title}>3D Card</h3>
        <p className={styles.text}>
          This is a basic 3D-looking card using CSS transforms.
        </p>
      </div>
    </div>
  );
}

export default Card3D;
