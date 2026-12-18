import styles from "./Radar.module.css";



export default function Radar() {

  return (
    <div className={styles.radarPattern}>
      <div className={styles.radarCenter}></div>
    </div>
  )
}