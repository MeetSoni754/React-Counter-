import Plan from "./components/plain"

function App() {
  return (
    <div className="container">
      <div className="heading">
      <div>
        <h1 className="head1">
          The Right Plan for <br />
          <span>Your Business</span>
        </h1>
      </div>

      <div className="para">
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
          Numquam<br/>quod in iure vero.
          Facilis magnam, sed officiis commodi labore odit.
        </p>
      </div>
    </div>

      <Plan title="Starter" price="Free" />
      <Plan title="Lorem Plus" price="$32.00" primary />
      <Plan title="Lorem Pro" price="$50.00" />
    </div>
  )
}

export default App