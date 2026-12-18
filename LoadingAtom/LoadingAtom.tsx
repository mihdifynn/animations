import styles from "./LoadingAtom.module.css";

import Typography from "@mui/material/Typography";



export default function LoadingAtom() {

  return (
    <div className={styles.loader}>
      <div className={`${styles.load_inner} ${styles.load_one}`}></div>
      <div className={`${styles.load_inner} ${styles.load_two}`}></div>
      <div className={`${styles.load_inner} ${styles.load_three}`}></div>
      <Typography
        variant="h6"
        component="span"
      >
        Loading...
      </Typography>
    </div>
  )
}