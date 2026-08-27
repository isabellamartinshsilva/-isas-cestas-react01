import MiniBio from "./MiniBio";
import styles from "./Profile.module.css";

export default function Profile() {
  return (
    <section className={styles.wrapper}>
      <h1 className={styles.title}>Mini Bio</h1>
      <MiniBio />
    </section>
  );
}
