import styles from "./Dog.module.css";



export default function Dog() {

  return (
    <div className={styles.main}>
      <div className={styles.dog}>
        <div className={styles.paws}>
          <div className={`${styles.bl_leg} ${styles.leg}`}>
            <div className={`${styles.bl_paw} ${styles.paw}`}></div>
            <div className={`${styles.bl_top} ${styles.top}`}></div>
          </div>
          <div className={`${styles.fl_leg} ${styles.leg}`}>
            <div className={`${styles.fl_paw} ${styles.paw}`}></div>
            <div className={`${styles.fl_top} ${styles.top}`}></div>
          </div>
          <div className={`${styles.fr_leg} ${styles.leg}`}>
            <div className={`${styles.fr_paw} ${styles.paw}`}></div>
            <div className={`${styles.fr_top} ${styles.top}`}></div>
          </div>
        </div>

        <div className={styles.body}>
          <div className={styles.tail}></div>
        </div>

        <div className={styles.head}>
          <div className={styles.snout}>
            <div className={styles.eyes}>
              <div className={styles.eye_l}></div>
              <div className={styles.eye_r}></div>
            </div>
          </div>
        </div>

        <div className={styles.head_c}>
          <div className={styles.ear_r}></div>
          <div className={styles.ear_l}></div>
        </div>
      </div>
    </div>
  )
}