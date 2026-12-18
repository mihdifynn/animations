import styles from "./HandLoader.module.css"



export default function HandLoader() {

  return (
    <div className={styles.parent}>
      <div className={styles.finger}></div>
      <div className={styles.finger}></div>
      <div className={styles.finger}></div>
      <div className={styles.finger}></div>
      <div className={styles.palm}></div>		
      <div className={styles.thumb}></div>
    </div>
  )
}