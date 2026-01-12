const Widget = () => {
  return (
    <div style={styles.cart}>
      🛒 <span>0</span>
    </div>
  )
}

const styles = {
  cart: {
    fontSize: "1.2rem",
    cursor: "pointer"
  }
}

export default Widget
