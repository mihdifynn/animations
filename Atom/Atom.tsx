import styles from "./Atom.module.css";



export default function Atom() {

  return (
    <div className={styles.loader}>
      <div className={styles.nucleus}></div>
      <div className={styles.ring}></div>
      <div className={styles.ring}></div>
      <div className={styles.ring}></div>
      <div className={styles.ring}></div>
      <div className={styles.ring}></div>
      <div className={styles.ring}></div>
    </div>

  )
}