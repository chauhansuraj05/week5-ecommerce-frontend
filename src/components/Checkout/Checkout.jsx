import React from 'react';

const Checkout = () => (
  <form>
    <h2>Checkout</h2>
    <input placeholder="Name" required />
    <input placeholder="Address" required />
    <button>Place Order</button>
  </form>
);

export default Checkout;
