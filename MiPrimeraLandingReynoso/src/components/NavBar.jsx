import widget from "./widgetidget"

const NavBar = () => {
  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>
         MiTienda
      </div>

      <widget />
    </nav>
  )
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    backgroundColor: "#222",
    color: "#fff"
  },
  logo: {
    fontSize: "1.5rem",
    fontWeight: "bold"
  }
}

export default NavBar
