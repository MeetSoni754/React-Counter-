function Button({ primary }) {
  return (
    <button className={primary ? "button main" : "button"}>
      Get Started
    </button>
  )
}

export default Button
