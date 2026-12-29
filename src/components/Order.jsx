import { Link } from 'react-router-dom'

function Order () {
  return (
    <main className="order-page">
      <section className="order-confirmation" aria-labelledby="order-confirmation-title">
        <div className="order-confirmation-icon" aria-hidden="true">✓</div>
        <p className="order-confirmation-eyebrow">Order confirmed</p>
        <h1 id="order-confirmation-title">Your order has been placed successfully.</h1>
        <p className="order-confirmation-message">Thank you for shopping with us. We hope you love your finds.</p>
        <Link className="order-continue" to="/products">Explore more</Link>
      </section>
    </main>
  )
}

export default Order