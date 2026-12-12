// import React from 'react'

import { useState } from "react"

const ProductCard = ({product, setCount, count}) => {
    const [isClicked, setIsClicked] = useState(false);
    
    function addToCart(){
                setCount(count+1);
                setIsClicked(true)
            }

            function removeFromCart(){
                setCount(count-1);
                setIsClicked(false);
            }

  return (
    <>
    <div className="image-container">
        <img src={product.image} alt="" />
        <h3>{product.name}</h3>
        <p>{product.price}</p>
        {
            isClicked? <button className="remove" onClick={removeFromCart}>Remove from Cart</button> : <button className="add" onClick={addToCart}>Add to Cart</button>
        }
        
        
    </div>
    </>
  )
}

export default ProductCard
