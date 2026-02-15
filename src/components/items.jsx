function Item({ text }) {
  return (
    <div className="feature">
      <span className="checkmark">✔</span>
      <span>{text}</span>
    </div>
  )
}

export default Item
