const container = ({ greeting }) => {
  return (
    <main style={styles.container}>
      <h1>{greeting}</h1>
      <p>Próximamente encontrarás nuestros productos aquí.</p>
    </main>
  )
}

const styles = {
  container: {
    padding: "40px",
    textAlign: "center"
  }
}

export default container
