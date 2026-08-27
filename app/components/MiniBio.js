import styles from "./MiniBio.module.css";

export default function MiniBio() {
  return (
    <div className={styles.card}>
      <div className={styles.photo}>
        <span role="img" aria-label="cesta de presente">
          🧺
        </span>
      </div>
      <h2 className={styles.name}>Isa's Cestas</h2>
      <p className={styles.phrase}>
        Presentes com carinho, embalados em cada detalhe.
      </p>
    </div>
  );
}
