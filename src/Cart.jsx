import React from 'react'
import { Link } from 'react-router-dom'

export const Cart = ({ cart, setCart }) => {


  const increase = (id) => {
    setCart(cart.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    )
    )
  }


  const decrease = (id)=>{
    setCart(cart.map((item)=>
    item.id === id && item.quantity >1 ? {...item ,quantity : item.quantity -1} : item
  )
    )
  }

  const remove = (id) => {

    const confirmdelete = window.confirm("Do you want to delete this Item ?")

    if (confirmdelete) {
      const updatedcard = cart.filter((item) => item.id !== id)
      setCart(updatedcard)
    }
    else {
      alert("Item not deleted")
    }
  }


  const total = cart.reduce((acc,item) => acc +item.quantity * parseFloat(item.productprice),0).toFixed(2)



  return (
    <div>
      <Link to="/product">Products</Link>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div style={{ display: "flex", gap: "50px", flexWrap: "wrap" }}>
          {cart.map((item) => (
            <div key={item.id} style={{ border: "2px solid gray", borderRadius: "12px", padding: "15px" }}>
              <img src={item.productimage} />
              <h4> {item.productname}</h4>
              <h3>{item.productprice}</h3>
              <p>{item.quantity}</p>
              <button className='button' onClick={() => increase(item.id)}>+</button>
              <button className='button' onClick={() =>decrease(item.id)}>-</button> <br />
              <button className='button' onClick={() => remove(item.id)}>Remove</button>
            </div>
          ))}
     <h2>Total : ${total}</h2>
     
        </div>
      )}

    </div>
  )
}
