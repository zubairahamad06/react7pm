import React from 'react'
import productdetails from './Productdetails'
import "./App.css"
import { Link } from 'react-router-dom'

export const Product = ({ cart, setCart }) => {


  const addtocart = (item) => {

    const existing = cart.find((p) => p.id === item.id)

    if (existing) {
      setCart(cart.map((p) =>
        p.id === item.id ? { ...p, quantity: p.quantity + 1 } : p
      )
      )

      alert("Item added to cart successfully")
    } else {
      setCart([...cart, { ...item, quantity: 1 }])
      alert("Item added to cart successfully")
    }
  }
  return (
    <div>
      <div>
        <Link to="/cart">Cart  ({cart.length})</Link>
      </div>
      <div style={{ display: "flex", gap: "50px", flexWrap: "wrap" }}>
        {productdetails.map((item) => (
          <div key={item.id} style={{ border: "2px solid gray", borderRadius: "12px", padding: "15px" }}>

            <img src={item.productimage} />
            <h3>{item.productname}</h3>
            <h4>{item.productprice}</h4>
            <button className='button' onClick={() => addtocart(item)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>

  )
}
