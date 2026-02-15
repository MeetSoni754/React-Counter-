import Item from "./items"
import Button from "./button"

function plain({ title, price, primary }) {
  return (
    <div className="plan">
      <h2>{title}</h2>

      <div className="features">
        <Item text="1 lorem ipsum" />
        <Item text="Lorem, ipsum dolor." />
        <Item text="Monthly Updates" />
      </div>

      <h1>{price}</h1>

      <Button primary={primary} />
    </div>
  )
}

export default plain
